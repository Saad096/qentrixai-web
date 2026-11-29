"use client";

/**
 * The brief form. One form on the site: /contact, the FAQ sidebar and the
 * brief dialog all render this, and it posts to /api/contact. Field names
 * are the API contract; don't rename them.
 *
 * Runbook styling: control radius, a border-strong outline (3:1), 16px text
 * so iOS doesn't zoom on focus, and the global focus ring. Optional fields
 * say so; required ones don't need a star.
 *
 * Owner, 2026-11-29 (decision 33): budget bands run from 5k to 300k+ and
 * are shown in the
 * visitor's currency (USD, GBP or EUR, guessed from their time zone after
 * mount, and changeable beside the field; the chosen text, symbol included,
 * is what the email carries).
 * Validation is our own: each error is written under its field, linked by
 * `aria-describedby`, and focus moves to the first invalid field.
 */
import * as React from "react";
import { Loader2, Check, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { publicEnv } from "@/lib/env";
import { cn } from "@/lib/utils";

/* In the owner's words, not service names: the email to us carries the
   choice, so any wording works on our side. */
const problems = [
 "Find out where AI would pay in our business",
 "Answer phone calls or customer emails",
 "Read invoices, orders or other paperwork",
 "Search our own documents and policies",
 "Take a repeated process off our staff",
 "Check quality or safety with cameras",
 "A first working version in six weeks",
 "Look after AI we already use",
 "Something else, or not sure",
];

type Currency = { symbol: string; code: string };
const USD: Currency = { symbol: "$", code: "USD" };
const GBP: Currency = { symbol: "\u00a3", code: "GBP" };
const EUR: Currency = { symbol: "\u20ac", code: "EUR" };

/** European zones outside the euro; every other Europe/* zone except the UK gets EUR. */
const NON_EURO_EUROPE = ["Europe/Zurich", "Europe/Oslo", "Europe/Stockholm", "Europe/Copenhagen", "Europe/Warsaw", "Europe/Prague", "Europe/Budapest", "Europe/Bucharest", "Europe/Sofia", "Europe/Belgrade", "Europe/Istanbul", "Europe/Moscow", "Europe/Kiev", "Europe/Kyiv", "Europe/Minsk"];

function guessCurrency(): Currency {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (["Europe/London", "Europe/Belfast", "Europe/Guernsey", "Europe/Jersey", "Europe/Isle_of_Man"].includes(tz)) return GBP;
    if (tz.startsWith("Europe/") && !NON_EURO_EUROPE.includes(tz)) return EUR;
  } catch {
    /* fall through */
  }
  return USD;
}

function budgetsIn({ symbol: c }: Currency) {
  return [
    `${c}5k \u2013 ${c}15k`,
    `${c}15k \u2013 ${c}50k`,
    `${c}50k \u2013 ${c}100k`,
    `${c}100k \u2013 ${c}300k`,
    `${c}300k or more`,
    "Not sure yet",
  ];
}

type Errors = Partial<Record<"name" | "email" | "message", string>>;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(data: Record<string, string>): Errors {
  const errors: Errors = {};
  if (!data.name?.trim()) errors.name = "Please enter your name.";
  if (!data.email?.trim()) errors.email = "Please enter your work email, so we can reply.";
  else if (!EMAIL_RE.test(data.email.trim())) errors.email = "That email address looks incomplete. Please check it.";
  if (!data.message?.trim()) errors.message = "Please describe the problem in a sentence or two.";
  return errors;
}

type State =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

export function ContactForm({
  compact = false,
}: {
  /**
   * Single-column fields, for a narrow slot such as the FAQ sidebar.
   *
   * The paired rows use `sm:grid-cols-2`, which is a viewport query rather
   * than a container one -- in a 480px column on a 1440px screen they would
   * still go two-up and give each field about 230px. This opts out.
   */
  compact?: boolean;
} = {}) {
  const [state, setState] = React.useState<State>({ status: "idle" });
  const [errors, setErrors] = React.useState<Errors>({});
  const [currency, setCurrency] = React.useState<Currency>(USD);
  const uid = React.useId();
  const pair = compact ? "grid gap-4" : "grid gap-4 sm:grid-cols-2";

  React.useEffect(() => setCurrency(guessCurrency()), []);

  const clearError = (name: keyof Errors) =>
    setErrors((e) => (e[name] ? { ...e, [name]: undefined } : e));

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;

    const found = validate(data);
    setErrors(found);
    const firstBad = (["name", "email", "message"] as const).find((k) => found[k]);
    if (firstBad) {
      form.querySelector<HTMLElement>(`[name="${firstBad}"]`)?.focus();
      return;
    }

    setState({ status: "submitting" });
    if (data.honeypot) {
      setState({ status: "success", message: SUCCESS });
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setState({
          status: "error",
          message:
            json?.message ||
            `Your message didn't send. Please try again, or email it to ${publicEnv.profile.email}.`,
        });
        return;
      }
      setState({
        status: "success",
        message: SUCCESS,
      });
      form.reset();
    } catch {
      setState({
        status: "error",
        message: `Your message didn't send because the connection dropped. Please try again, or email it to ${publicEnv.profile.email}.`,
      });
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4">
      <input
        type="text"
        name="honeypot"
        autoComplete="off"
        tabIndex={-1}
        aria-hidden="true"
        aria-label="Leave this field empty"
        className="hidden"
      />

      <div className={pair}>
        <Field label="Name" name="name" type="text" required autoComplete="name" error={errors.name} errorId={`${uid}-name`} onEdit={() => clearError("name")} />
        <Field
          label="Work email"
          name="email"
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          placeholder="you@company.com"
          error={errors.email}
          errorId={`${uid}-email`}
          onEdit={() => clearError("email")}
        />
      </div>
      <div className={pair}>
        <Field label="Company" optional name="company" type="text" autoComplete="organization" />
        <Field label="Phone" optional name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+1 555 000 0000" />
      </div>
      <div className={pair}>
        <Select label="What would you like help with?" optional name="service" options={problems} />
        <BudgetField currency={currency} onCurrency={setCurrency} />
      </div>
      <Field
        label="Describe the problem"
        name="message"
        type="textarea"
        required
        hint="What takes your staff too long today, what you've tried, and when you'd like it solved."
        error={errors.message}
        errorId={`${uid}-message`}
        onEdit={() => clearError("message")}
      />

      {/* Left-aligned with the fields; full width on a phone, where a
          thumb wants a bar rather than a pill. */}
      <div className={cn("mt-1 flex flex-col gap-3", !compact && "sm:flex-row sm:items-center sm:gap-5")}>
        <Button
          type="submit"
          size="lg"
          disabled={state.status === "submitting" || state.status === "success"}
          className={cn("w-full", !compact && "sm:w-auto sm:shrink-0")}
        >
          {state.status === "submitting" ? (
            <>
              <Loader2 aria-hidden="true" className="size-4 animate-spin" /> Sending…
            </>
          ) : state.status === "success" ? (
            <>
              <Check aria-hidden="true" className="size-4" /> Message sent
            </>
          ) : (
            "Send my message"
          )}
        </Button>
        <p className="text-sm text-muted">
          A consultant replies within one business day.
        </p>
      </div>

      <div aria-live="polite">
        {state.status === "success" && (
          <div className="rounded-sm border border-success/40 bg-success/10 px-4 py-3 text-base text-text">
            {state.message}
          </div>
        )}
        {state.status === "error" && (
          <div role="alert" className="rounded-sm border border-danger/40 bg-danger/10 px-4 py-3 text-base text-text">
            <p>{state.message}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button href={`mailto:${publicEnv.profile.email}`} variant="secondary" size="sm">
                Email us
              </Button>
              {publicEnv.socials.whatsapp && (
                <a
                  href={publicEnv.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[color:var(--color-border-strong)] px-4 text-sm font-semibold text-text transition-colors duration-[var(--motion-fast)] hover:bg-text/[0.06]"
                >
                  <BrandIcon name="WhatsApp" tone="current" className="size-4" /> Message us on WhatsApp
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </form>
  );
}

const SUCCESS =
  "Thank you, your message has arrived. A consultant will reply by email within one business day, with any questions and a few times to talk.";

const inputClass =
  "w-full min-h-[48px] rounded-sm border border-[color:var(--color-border-strong)] bg-bg px-3.5 py-3 text-base text-text placeholder:text-muted transition-[border-color,box-shadow] duration-[var(--motion-fast)] hover:border-text/50 focus:border-brand focus-visible:shadow-[0_0_0_1px_rgb(var(--color-brand))]";

const labelClass = "block text-sm font-semibold text-text";
const optionalTag = <span className="font-normal text-muted"> (optional)</span>;

function Field({
  label,
  name,
  type,
  required,
  optional,
  autoComplete,
  inputMode,
  placeholder,
  hint,
  error,
  errorId,
  onEdit,
}: {
  label: string;
  name: string;
  type: "text" | "email" | "tel" | "textarea";
  required?: boolean;
  optional?: boolean;
  autoComplete?: string;
  inputMode?: "text" | "email" | "tel" | "numeric" | "url";
  placeholder?: string;
  hint?: string;
  error?: string;
  errorId?: string;
  onEdit?: () => void;
}) {
  const a11y = {
    "aria-required": required || undefined,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error && errorId ? errorId : undefined,
    onInput: onEdit,
  };
  const cls = cn(inputClass, error && "border-danger");
  return (
    <label className="block">
      <span className={labelClass}>
        {label}
        {optional && optionalTag}
      </span>
      {hint && <span className="mt-1 block text-sm text-muted">{hint}</span>}
      {type === "textarea" ? (
        <textarea
          name={name}
          autoComplete={autoComplete}
          rows={5}
          placeholder={placeholder}
          className={cn(cls, "mt-2 resize-y")}
          {...a11y}
        />
      ) : (
        <input
          name={name}
          type={type}
          autoComplete={autoComplete}
          inputMode={inputMode}
          placeholder={placeholder}
          className={cn(cls, "mt-2")}
          {...a11y}
        />
      )}
      {error && (
        <span id={errorId} className="mt-1.5 block text-sm font-semibold text-danger">
          {error}
        </span>
      )}
    </label>
  );
}

const CURRENCIES = [USD, GBP, EUR];

/**
 * The budget bands with the currency beside them. The currency starts as a
 * guess from the visitor's time zone, and the visitor can change it, so a
 * UK or German buyer isn't asked to think in dollars (review round 3,
 * defect 9). Only the band is sent, with its symbol in the text.
 */
function BudgetField({
  currency,
  onCurrency,
}: {
  currency: Currency;
  onCurrency: (c: Currency) => void;
}) {
  const id = React.useId();
  return (
    <div>
      <label htmlFor={`${id}-band`} className={cn(labelClass, "block")}>
        Budget range
        {optionalTag}
      </label>
      <div className="mt-2 flex gap-2">
        <span className="relative block w-[6.5rem] shrink-0">
          <select
            aria-label="Currency"
            value={currency.code}
            onChange={(e) => onCurrency(CURRENCIES.find((c) => c.code === e.target.value) ?? USD)}
            className={cn(inputClass, "appearance-none pr-9")}
          >
            {CURRENCIES.map((c) => (
              <option key={c.code} value={c.code} className="bg-surface text-text">
                {c.code}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted"
          />
        </span>
        <span className="relative block min-w-0 flex-1">
          <select id={`${id}-band`} name="budget" defaultValue="" className={cn(inputClass, "appearance-none pr-10")}>
            <option value="" disabled className="bg-surface text-text">
              Choose one
            </option>
            {/* Keyed by position, so a chosen band stays chosen when the
                currency changes. */}
            {budgetsIn(currency).map((o, i) => (
              <option key={i} value={o} className="bg-surface text-text">
                {o}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted"
          />
        </span>
      </div>
    </div>
  );
}

function Select({
  label,
  name,
  options,
  optional,
}: {
  label: string;
  name: string;
  options: string[];
  optional?: boolean;
}) {
  return (
    <label className="block">
      <span className={labelClass}>
        {label}
        {optional && optionalTag}
      </span>
      <span className="relative mt-2 block">
        <select name={name} defaultValue="" className={cn(inputClass, "appearance-none pr-10")}>
          <option value="" disabled className="bg-surface text-text">
            Choose one
          </option>
          {options.map((o) => (
            <option key={o} value={o} className="bg-surface text-text">
              {o}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted"
        />
      </span>
    </label>
  );
}
