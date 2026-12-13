import type { RequirementStatus } from "../types";

const styles = {
  confirmed: "border-emerald-200 bg-emerald-50 text-emerald-700",
  unclear: "border-amber-200 bg-amber-50 text-amber-700",
  missing: "border-red-200 bg-red-50 text-red-700",
};

export default function StatusBadge({
  status,
  label,
}: {
  status: RequirementStatus;
  label?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold capitalize ${styles[status]}`}>
      <span className="size-1.5 rounded-full bg-current" />
      {label ?? status}
    </span>
  );
}
