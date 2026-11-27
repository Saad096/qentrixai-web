/**
 * A figure and its label. The figure uses tabular numbers (`font-data`); the
 * label is ordinary text. No opacity on the label: alpha text over a band
 * fails contrast.
 */
import { CountUp } from "@/components/motion/CountUp";

export function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-data text-2xl leading-none">
        <CountUp value={value} />
      </div>
      <div className="mt-2.5 max-w-[18ch] text-sm leading-snug">{label}</div>
    </div>
  );
}
