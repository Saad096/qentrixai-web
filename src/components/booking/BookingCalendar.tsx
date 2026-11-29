"use client";

/**
 * Custom-built scheduling calendar for /book: a month grid plus hourly
 * slots. Requesting a slot submits straight to /api/booking, which emails the
 * request the same way the contact form does; we confirm it by email.
 *
 * Call hours (review round 1, defect 1; docs/decisions.md #23). Slots run
 * 13:00 to 19:00 UTC, Monday to Friday: 8 AM to 2 PM New York, 1 to 7 PM
 * London and 2 to 8 PM Berlin in winter. Every slot is shown in the
 * visitor's own zone. No weekends, no Dec 24-26, Dec 31 or Jan 1, and
 * nothing less than 24 hours away.
 *
 * The API contract is unchanged: `dateLabel`, `timeLabel` and
 * `timezone: "PKT"` still carry the slot in Pakistan time, now computed
 * from the UTC slot. The visitor's local date, time and zone go as extra
 * fields. All of this runs after mount, never during SSR.
 */
import * as React from "react";
import { ChevronLeft, ChevronRight, Loader2, Check, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { publicEnv } from "@/lib/env";
import { cn } from "@/lib/utils";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const MONTH_NAMES = [
 "January", "February", "March", "April", "May", "June",
 "July", "August", "September", "October", "November", "December",
];
/** Call start times in UTC: 13:00 to 18:00, so the last call ends by 19:00. */
const UTC_HOURS = [13, 14, 15, 16, 17, 18];
const WINDOW_START_UTC = 13;
const WINDOW_END_UTC = 19;
/** No calls on these dates (month is 1-based), any year. */
const CLOSED_DATES = ["12-24", "12-25", "12-26", "12-31", "1-1"];
/** Nothing can be requested less than this far ahead. */
const MIN_NOTICE_MS = 24 * 60 * 60 * 1000;
const PKT_OFFSET_HOURS = 5; // Asia/Karachi is UTC+5 all year.
const PKT_ZONE = "Asia/Karachi";
/** The reference cities named in the hours line. */
const REFERENCE_ZONES = [
  { label: "New York time", tz: "America/New_York" },
  { label: "London", tz: "Europe/London" },
  { label: "Berlin", tz: "Europe/Berlin" },
];

function isSameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

function formatTime12h(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m).padStart(2, "0")} ${period}`;
}

/** A date in the visitor's own zone (the browser default). */
function formatDateLabel(d: Date) {
  return d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
}

/**
 * A time in the visitor's own zone and their own clock: "11:00 PM" in the
 * US, "23:00" in Germany (review round 3, defect 10). The calendar mounts
 * only in the browser, so the browser's locale is safe to use here.
 */
function formatLocalTime(d: Date) {
  return d.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
}

/** Whether the visitor's locale uses a 12-hour clock. */
function uses12h() {
  try {
    const hc = new Intl.DateTimeFormat(undefined, { hour: "numeric" }).resolvedOptions().hourCycle;
    return hc === "h11" || hc === "h12";
  } catch {
    return true;
  }
}

/** The canonical labels the API has always received: the slot in PKT. */
function pktLabels(slot: Date) {
  const dateLabel = slot.toLocaleDateString("en-US", {
    timeZone: PKT_ZONE,
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  const pktHour = (slot.getUTCHours() + PKT_OFFSET_HOURS) % 24;
  const timeLabel = formatTime12h(`${String(pktHour).padStart(2, "0")}:${String(slot.getUTCMinutes()).padStart(2, "0")}`);
  return { dateLabel, timeLabel };
}

/** A slot's UTC day is a working day: Monday to Friday, not a closed date. */
function isOpenUtcDay(d: Date) {
  const wd = d.getUTCDay();
  if (wd === 0 || wd === 6) return false;
  return !CLOSED_DATES.includes(`${d.getUTCMonth() + 1}-${d.getUTCDate()}`);
}

/**
 * Every bookable slot that falls on `day` in the visitor's zone. A local day
 * can hold slots from the UTC day before, the same day or the day after, so
 * all three are checked.
 */
function slotsOnLocalDay(day: Date, now: Date) {
  const earliest = now.getTime() + MIN_NOTICE_MS;
  const out: Date[] = [];
  for (const shift of [-1, 0, 1]) {
    const utcDay = new Date(Date.UTC(day.getFullYear(), day.getMonth(), day.getDate() + shift));
    if (!isOpenUtcDay(utcDay)) continue;
    for (const h of UTC_HOURS) {
      const slot = new Date(Date.UTC(utcDay.getUTCFullYear(), utcDay.getUTCMonth(), utcDay.getUTCDate(), h));
      if (slot.getTime() >= earliest && isSameDay(slot, day)) out.push(slot);
    }
  }
  return out.sort((a, b) => a.getTime() - b.getTime());
}

/** The first local day, from `from`, that has a bookable slot. */
function firstOpenDay(from: Date, now: Date) {
  for (let i = 0; i < 21; i++) {
    const d = new Date(from.getFullYear(), from.getMonth(), from.getDate() + i);
    if (slotsOnLocalDay(d, now).length > 0) return d;
  }
  return null;
}

/** "8 AM" or "8:30 AM" in a zone; drops ":00". */
function shortTime(d: Date, tz?: string) {
  return d
    .toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", ...(tz ? { timeZone: tz } : {}) })
    .replace(":00", "");
}

/** "8 AM–2 PM", or "1–7 PM" when both ends share AM/PM. */
function timeRange(start: Date, end: Date, tz?: string) {
  const a = shortTime(start, tz);
  const b = shortTime(end, tz);
  const [aNum, aPeriod] = a.split(" ");
  const [, bPeriod] = b.split(" ");
  return aPeriod === bPeriod ? `${aNum}\u2013${b}` : `${a}\u2013${b}`;
}

/**
 * The hours sentence, worked out for the given day so it stays right when
 * the clocks change: "Calls run 8 AM–2 PM New York time, 1–7 PM London,
 * 2–8 PM Berlin, Monday to Friday."
 */
function hoursLine(on: Date) {
  const start = new Date(Date.UTC(on.getFullYear(), on.getMonth(), on.getDate(), WINDOW_START_UTC));
  const end = new Date(Date.UTC(on.getFullYear(), on.getMonth(), on.getDate(), WINDOW_END_UTC));
  try {
    const parts = REFERENCE_ZONES.map((z) => `${timeRange(start, end, z.tz)} ${z.label}`);
    return { text: `Calls run ${parts.join(", ")}, Monday to Friday.`, start, end };
  } catch {
    return { text: "Calls run Monday to Friday, 13:00\u201319:00 UTC.", start, end };
  }
}

/** "Eastern Standard Time" where the browser knows it, else the IANA name. */
function zoneName(tz: string, at: Date) {
  try {
    const part = new Intl.DateTimeFormat("en-US", { timeZone: tz, timeZoneName: "long" })
      .formatToParts(at)
      .find((p) => p.type === "timeZoneName");
    return part?.value ?? tz;
  } catch {
    return tz;
  }
}

type State =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

/**
 * Audit H-08: React #418 on /book. "Today" was computed during render, so
 * the server (UTC, at build time) and the browser (visitor's timezone, now)
 * rendered different months, days and disabled states, and hydration threw.
 *
 * "Today" now exists only in the browser: the server and the first client
 * render both output the same skeleton, and the real calendar mounts after
 * the effect sets the date. The skeleton has the calendar's footprint so
 * the swap does not shift the layout.
 */
export function BookingCalendar() {
  const [today, setToday] = React.useState<Date | null>(null);

  React.useEffect(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    setToday(d);
  }, []);

  if (!today) return <CalendarSkeleton />;
  return <Calendar today={today} />;
}

function CalendarSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12" aria-busy="true">
      <div className="lg:col-span-6">
        <p className="flex min-h-[44px] items-center text-lg font-semibold text-muted">
          Loading times in your time zone
        </p>
        <div className="mt-4 grid grid-cols-7 gap-1 text-center text-xs font-semibold text-muted">
          {WEEKDAYS.map((w) => (
            <div key={w}>{w}</div>
          ))}
        </div>
        <div
          aria-hidden="true"
          className="qx-cal-skeleton mt-1.5"
          style={{ width: "100%", gap: "6px", marginTop: "6px" }}
        >
          {Array.from({ length: 35 }).map((_, i) => (
            <span
              key={i}
              className="aspect-square min-h-[44px] rounded-sm"
              style={{ height: "auto", animationDelay: `${(i % 7) * 70}ms` }}
            />
          ))}
        </div>
      </div>
      <div className="lg:col-span-6">
        <div className="h-full min-h-[420px] rounded-md bg-bg" />
      </div>
    </div>
  );
}

function Calendar({ today }: { today: Date }) {

  // Calendar only mounts in the browser, so these are safe to read here.
  const now = React.useMemo(() => new Date(), []);
  /* Review round 1, defect 20: open on the next day with times, so the
     times are on screen from the first paint instead of an empty box. */
  const firstDay = React.useMemo(() => firstOpenDay(today, now), [today, now]);
  const [viewYear, setViewYear] = React.useState((firstDay ?? today).getFullYear());
  const [viewMonth, setViewMonth] = React.useState((firstDay ?? today).getMonth());
  const [selectedDate, setSelectedDate] = React.useState<Date | null>(firstDay);
  /** The chosen slot, as an instant. Shown in local time, sent as PKT. */
  const [selectedTime, setSelectedTime] = React.useState<Date | null>(null);
  const [state, setState] = React.useState<State>({ status: "idle" });
  const [timeError, setTimeError] = React.useState(false);
  const timesRef = React.useRef<HTMLDivElement>(null);
  const visitorZone = React.useMemo(() => {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    } catch {
      return "";
    }
  }, []);
  const zoneLabel = visitorZone ? zoneName(visitorZone, now) : "your local time";
  const hours = React.useMemo(() => hoursLine(selectedDate ?? firstDay ?? today), [selectedDate, firstDay, today]);
  /* The same window in the visitor's zone, unless they are in one of the
     three reference cities already. */
  const yourHours = REFERENCE_ZONES.some((z) => z.tz === visitorZone)
    ? null
    : `That is ${
        uses12h()
          ? timeRange(hours.start, hours.end)
          : `${formatLocalTime(hours.start)}\u2013${formatLocalTime(hours.end)}`
      } where you are.`;
  const daySlots = React.useMemo(
    () => (selectedDate ? slotsOnLocalDay(selectedDate, now) : []),
    [selectedDate, now]
  );

  const isCurrentMonth = viewYear === today.getFullYear() && viewMonth === today.getMonth();

  const cells = React.useMemo(() => {
    const firstOfMonth = new Date(viewYear, viewMonth, 1);
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const leadingBlanks = (firstOfMonth.getDay() + 6) % 7; // Monday-first offset

    const out: (Date | null)[] = Array.from({ length: leadingBlanks }, () => null);
    for (let day = 1; day <= daysInMonth; day++) {
      out.push(new Date(viewYear, viewMonth, day));
    }
    while (out.length % 7 !== 0) out.push(null);
    return out;
  }, [viewYear, viewMonth]);

  function goPrevMonth() {
    if (isCurrentMonth) return;
    const prev = new Date(viewYear, viewMonth - 1, 1);
    setViewYear(prev.getFullYear());
    setViewMonth(prev.getMonth());
  }

  function goNextMonth() {
    const next = new Date(viewYear, viewMonth + 1, 1);
    setViewYear(next.getFullYear());
    setViewMonth(next.getMonth());
  }

  function selectDate(d: Date) {
    setSelectedDate(d);
    setSelectedTime(null);
    setState({ status: "idle" });
  }

  function selectTime(t: Date) {
    setSelectedTime(t);
    setTimeError(false);
    if (state.status !== "submitting") setState({ status: "idle" });
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!selectedDate || !selectedTime) {
      setTimeError(true);
      timesRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
      return;
    }
    setState({ status: "submitting" });
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;

    if (data.honeypot) {
      setState({ status: "success", message: "Thank you. We'll confirm your time by email shortly." });
      return;
    }

    const { dateLabel, timeLabel } = pktLabels(selectedTime);
    const localWhen = `${formatDateLabel(selectedTime)} at ${formatLocalTime(selectedTime)}`;

    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          // Canonical, unchanged: the slot in Pakistan time.
          dateLabel,
          timeLabel,
          timezone: "PKT",
          // Extra context for the confirmation email; ignored by the API today.
          localDateLabel: formatDateLabel(selectedTime),
          localTimeLabel: formatLocalTime(selectedTime),
          visitorTimezone: visitorZone,
          slotUtc: selectedTime.toISOString(),
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setState({
          status: "error",
          message: json?.message || "We couldn't send your request just now. Please email or call us instead.",
        });
        return;
      }
      // The API's success message names the time in PKT, which would read
      // as a different time to this visitor, so we confirm in their own
      // zone. A 202 with ok:false (mail not configured) keeps its own text.
      setState({
        status: "success",
        message:
          json?.ok === false && json?.message
            ? json.message
            : `Thank you. We have your request for ${localWhen} (${zoneLabel}) and will confirm it by email within one business day.`,
      });
      form.reset();
    } catch {
      setState({ status: "error", message: "Your connection dropped before the request went through. Please try again, or email or call us instead." });
    }
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="lg:col-span-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg text-text">
            {MONTH_NAMES[viewMonth]} {viewYear}
          </h3>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={goPrevMonth}
              disabled={isCurrentMonth}
              aria-label="Previous month"
              className="grid size-11 place-items-center rounded-sm border border-[color:var(--color-border-strong)] text-text transition-[background-color,transform] duration-[var(--motion-fast)] hover:bg-text/[0.06] active:scale-[0.94] disabled:cursor-not-allowed disabled:opacity-30 disabled:active:scale-100 motion-reduce:active:scale-100"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={goNextMonth}
              aria-label="Next month"
              className="grid size-11 place-items-center rounded-sm border border-[color:var(--color-border-strong)] text-text transition-[background-color,transform] duration-[var(--motion-fast)] hover:bg-text/[0.06] active:scale-[0.94] motion-reduce:active:scale-100"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-7 gap-1 text-center text-xs font-semibold text-muted">
          {WEEKDAYS.map((w) => (
            <div key={w}>{w}</div>
          ))}
        </div>

        <div className="mt-1.5 grid grid-cols-7 gap-1.5">
          {cells.map((d, i) => {
            if (!d) return <div key={i} />;
            const isPast = d < today;
            const disabled = isPast || slotsOnLocalDay(d, now).length === 0;
            const selected = selectedDate && isSameDay(d, selectedDate);
            const isToday = isSameDay(d, today);
            return (
              <button
                key={i}
                type="button"
                disabled={disabled}
                onClick={() => selectDate(d)}
                /* The full date, not just "30" (review round 2, defect 22). */
                aria-label={d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
                aria-pressed={selected ? true : disabled ? undefined : false}
                aria-current={isToday ? "date" : undefined}
                className={cn(
                  "aspect-square min-h-[44px] min-w-[44px] rounded-sm font-data text-sm transition-[background-color,color] duration-[var(--motion-fast)]",
                  disabled && "cursor-not-allowed text-muted",
                  !disabled && !selected && "text-text hover:bg-text/[0.06]",
                  selected && "bg-brand font-semibold text-on-brand",
                  !selected && isToday && !disabled && "shadow-1"
                )}
              >
                {d.getDate()}
              </button>
            );
          })}
        </div>

        <p className="mt-4 text-sm text-text-2">
          {[hours.text, yourHours, `Times below are in your time zone (${zoneLabel}).`]
            .filter(Boolean)
            .join(" ")}{" "}
          If none suits you, email us a few times that do.
        </p>

        {selectedDate && (
          <div className="mt-6">
            <p id="booking-time-heading" className="flex items-center gap-2 text-sm font-semibold text-text">
              <Clock aria-hidden="true" className="size-3.5" /> Pick a time on {formatDateLabel(selectedDate)}
            </p>
            {daySlots.length === 0 && (
              <p className="mt-3 text-sm text-muted">No times left on this day. Please pick another.</p>
            )}
            <div
              ref={timesRef}
              role="group"
              aria-label={`Times on ${formatDateLabel(selectedDate)}`}
              /* The label already carries the full date, so the slot buttons
                 are announced inside "Times on Monday, November 30, 2026". */
              aria-describedby={timeError ? "booking-time-error" : undefined}
              className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4"
            >
              {daySlots.map((t) => {
                const selected = selectedTime !== null && t.getTime() === selectedTime.getTime();
                return (
                  <button
                    key={t.toISOString()}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => selectTime(t)}
                    className={cn(
                      "min-h-[44px] rounded-sm border px-3 font-data text-sm transition-[background-color,border-color,color,transform] duration-[var(--motion-fast)] active:scale-[0.97] motion-reduce:active:scale-100",
                      selected
                        ? "border-transparent bg-brand font-semibold text-on-brand"
                        : "border-[color:var(--color-border-strong)] text-text hover:bg-text/[0.06]"
                    )}
                  >
                    {formatLocalTime(t)}
                  </button>
                );
              })}
            </div>
            {timeError && (
              <p id="booking-time-error" role="alert" className="mt-3 text-sm font-semibold text-danger">
                Pick a time first, then send your request.
              </p>
            )}
          </div>
        )}
      </div>

      <div className="lg:col-span-6">
        <form onSubmit={onSubmit} className="grid gap-4">
          <div className="rounded-sm border-l-[3px] border-brand bg-surface-2 px-4 py-3" aria-live="polite">
            <p className="text-sm font-semibold text-muted">Your time</p>
            {selectedTime ? (
              <>
                <p className="mt-1 text-base font-semibold text-text">
                  {formatDateLabel(selectedTime)}, {formatLocalTime(selectedTime)}
                </p>
                <p className="mt-0.5 text-sm text-muted">{zoneLabel}</p>
              </>
            ) : (
              <p className="mt-1 text-base text-text-2">
                {selectedDate ? `Pick a time on ${formatDateLabel(selectedDate)}.` : "Pick a date and a time."}
              </p>
            )}
          </div>

          <input type="text" name="honeypot" autoComplete="off" tabIndex={-1} className="hidden" />

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Name" name="name" type="text" autoComplete="name" required placeholder="Your full name" />
            <Field label="Work email" name="email" type="email" autoComplete="email" required placeholder="you@company.com" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Company (optional)" name="company" type="text" autoComplete="organization" placeholder="Company name" />
            <Field label="Phone (optional)" name="phone" type="tel" autoComplete="tel" placeholder="+1 555 …" />
          </div>
          <Field label="What would you like to discuss? (optional)" name="note" type="textarea" placeholder="The problem, who it affects, and when you'd like it solved." />

          <Button
            type="submit"
            disabled={state.status === "submitting" || state.status === "success"}
            className="w-full sm:w-auto"
          >
            {state.status === "submitting" ? (
              <>
                <Loader2 className="size-4 animate-spin" /> Requesting…
              </>
            ) : state.status === "success" ? (
              <>
                <Check className="size-4" /> Requested
              </>
            ) : (
              <>Request this time</>
            )}
          </Button>

          {state.status === "success" && (
            <div className="rounded-sm border-l-[3px] border-success bg-success/10 px-4 py-3 text-base text-text">
              {state.message}
            </div>
          )}
          {state.status === "error" && (
            <div className="rounded-sm border-l-[3px] border-danger bg-danger/10 px-4 py-3 text-base text-text">
              <p>{state.message}</p>
              <div className="mt-2 flex flex-wrap gap-3">
                <a
                  href={`mailto:${publicEnv.profile.email}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[color:var(--color-border-strong)] px-4 text-sm font-semibold text-text transition-colors duration-[var(--motion-fast)] hover:bg-text/[0.06]"
                >
                  <Mail className="size-3.5" /> Email
                </a>
                {publicEnv.socials.whatsapp && (
                  <a
                    href={publicEnv.socials.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[color:var(--color-border-strong)] px-4 text-sm font-semibold text-text transition-colors duration-[var(--motion-fast)] hover:bg-text/[0.06]"
                  >
                    <BrandIcon name="WhatsApp" tone="current" className="size-3.5" /> WhatsApp
                  </a>
                )}
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

const inputClass =
  "w-full min-h-[48px] rounded-sm border border-[color:var(--color-border-strong)] bg-surface px-3.5 py-3 text-base text-text placeholder:text-muted transition-[border-color,box-shadow] duration-[var(--motion-fast)] hover:border-text/50 focus:border-brand focus-visible:shadow-[0_0_0_1px_rgb(var(--color-brand))]";

function Field({
  label,
  name,
  type,
  required,
  placeholder,
  autoComplete,
}: {
  label: string;
  name: string;
  type: "text" | "email" | "tel" | "textarea";
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
}) {
  return (
    <label className="block">
      <span className="block text-sm font-semibold text-text">
        {label}
        {required && <span className="text-link"> *</span>}
      </span>
      {type === "textarea" ? (
        <textarea
          name={name}
          required={required}
          rows={3}
          placeholder={placeholder}
          className={cn(inputClass, "mt-2 resize-y")}
        />
      ) : (
        <input
          name={name}
          type={type}
          autoComplete={autoComplete}
          required={required}
          placeholder={placeholder}
          className={cn(inputClass, "mt-2")}
        />
      )}
    </label>
  );
}
