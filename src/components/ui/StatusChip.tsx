import type { ComputedStatus } from "@/data/types";
import { STATUS_LABEL } from "@/lib/events";

const styles: Record<ComputedStatus, { chip: string; dot: string }> = {
  enrolling: { chip: "bg-green-50 text-green-700", dot: "bg-green-500 animate-[chip-pulse_1.6s_var(--ease-out)_1]" },
  invitation: { chip: "bg-sky-100 text-navy-900", dot: "bg-star-blue" },
  closed: { chip: "bg-closed text-ink-muted", dot: "border-[1.5px] border-ink-muted" },
  past: { chip: "text-ink-muted px-0", dot: "bg-sky-200" },
};

export function StatusChip({ status, className = "" }: { status: ComputedStatus; className?: string }) {
  const s = styles[status];
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[13px] font-semibold leading-none ${s.chip} ${className}`}
    >
      <span aria-hidden className={`size-2 rounded-full ${s.dot}`} />
      {STATUS_LABEL[status]}
    </span>
  );
}
