/**
 * Email and both phone numbers as one compact block, the same everywhere
 * they appear together (footer "Talk to us", /contact, /book).
 *
 * Owner, 2026-11-29: the second number added a line of its own and the
 * block stood taller than the address columns beside it. Now every line
 * has the same height as an address line from `md` up (text-base, 1.6),
 * so the block sits level with its neighbours. The two numbers share one
 * label | number grid, so they line up with each other. On phones each line
 * keeps a 44px tap target.
 *
 * The email and WhatsApp lines say what they are, so they need no label;
 * the phone lines are labelled by place, "US" and "Lahore", as in the
 * header strip.
 */
import { publicEnv } from "@/lib/env";
import { formatPhone, telHref, whatsappHref } from "@/lib/phone";
import { cn } from "@/lib/utils";

const ROW =
  "flex min-h-[44px] items-center underline-offset-4 hover:underline md:min-h-0";

export function ContactLines({
  whatsapp = false,
  valueClassName = "text-text",
  className,
}: {
  /** Add the WhatsApp line (contact and booking pages). */
  whatsapp?: boolean;
  /** Text colour of the values: text on the page, text-2 in the footer. */
  valueClassName?: string;
  className?: string;
}) {
  const p = publicEnv.profile;
  const [user, ...domain] = p.email.split("@");
  const phones = [
    { label: "US", number: p.phone },
    { label: "Lahore", number: p.phone2 },
  ].filter((x) => x.number);

  return (
    <ul className={cn("text-base", className)}>
      <li>
        <a href={`mailto:${p.email}`} className={cn(ROW, valueClassName, "hover:text-link")}>
          {/* May break after the "@", never inside the domain's hyphen. */}
          <span>
            {user}@<wbr />
            <span className="whitespace-nowrap">{domain.join("@")}</span>
          </span>
        </a>
      </li>
      {phones.map(({ label, number }) => (
        <li key={number}>
          <a href={telHref(number)} className={cn(ROW, "group gap-3", valueClassName, "hover:text-link")}>
            <span className="w-[3.75rem] shrink-0 text-muted">{label}</span>
            <span className="whitespace-nowrap font-data">{formatPhone(number)}</span>
          </a>
        </li>
      ))}
      {whatsapp && p.whatsapp && (
        <li>
          <a
            href={whatsappHref(p.whatsapp)}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(ROW, valueClassName, "hover:text-link")}
          >
            Message us on WhatsApp
          </a>
        </li>
      )}
    </ul>
  );
}
