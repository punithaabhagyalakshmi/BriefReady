import { CheckCircle2, CircleAlert, CircleX } from "lucide-react";
import type { Requirement } from "../types";
import StatusBadge from "./StatusBadge";

const icons = { confirmed: CheckCircle2, unclear: CircleAlert, missing: CircleX };
const iconStyles = {
  confirmed: "bg-emerald-50 text-emerald-600",
  unclear: "bg-amber-50 text-amber-600",
  missing: "bg-red-50 text-red-600",
};

export default function RequirementCard({ requirement }: { requirement: Requirement }) {
  const Icon = icons[requirement.status];
  return (
    <article className="surface-card p-5 transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex gap-4">
        <span className={`mt-0.5 grid size-10 shrink-0 place-items-center rounded-xl ${iconStyles[requirement.status]}`}>
          <Icon size={20} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-semibold text-slate-900">{requirement.title}</h3>
            <StatusBadge status={requirement.status} />
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-slate-50 p-3.5">
              <p className="eyebrow">Original statement</p>
              <p className="mt-1.5 text-sm leading-6 text-slate-600">“{requirement.original}”</p>
            </div>
            <div className="rounded-xl bg-blue-50/60 p-3.5">
              <p className="eyebrow text-blue-600">Extracted requirement</p>
              <p className="mt-1.5 text-sm leading-6 text-slate-700">{requirement.extracted}</p>
            </div>
          </div>
          {requirement.confidence && (
            <div className="mt-4 flex items-center gap-3">
              <span className="text-xs font-medium text-slate-500">AI confidence</span>
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full rounded-full bg-blue-500" style={{ width: `${requirement.confidence}%` }} />
              </div>
              <span className="text-xs font-semibold text-slate-700">{requirement.confidence}%</span>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
