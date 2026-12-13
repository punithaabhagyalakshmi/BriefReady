
import { ArrowUpRight, FileText } from "lucide-react";
import { Link } from "react-router";

export default function ProjectBriefCard({
  brief,
}: {
  brief: {
    id: string;
    title: string;
    client: string;
    category: string;
    status: string;
    date: string;
  };
}) {
  const statusTone =
    brief.status === "Completed"
      ? "text-emerald-700 bg-emerald-50"
      : brief.status === "Clarifying"
        ? "text-amber-700 bg-amber-50"
        : "text-blue-700 bg-blue-50";

  return (
    <Link
      to={`/analysis?projectId=${encodeURIComponent(brief.id)}`}
      className="group flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-blue-200 hover:shadow-sm"
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-slate-100 text-slate-500 group-hover:bg-blue-50 group-hover:text-blue-600">
        <FileText size={19} />
      </span>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-slate-900">
          {brief.title}
        </p>
        <p className="mt-0.5 text-xs text-slate-500">
          {brief.client} · {brief.category}
        </p>
      </div>

      <span
        className={`hidden rounded-full px-2.5 py-1 text-xs font-semibold sm:block ${statusTone}`}
      >
        {brief.status}
      </span>

      <span className="hidden w-14 text-right text-xs text-slate-400 md:block">
        {brief.date}
      </span>

      <ArrowUpRight
        size={17}
        className="text-slate-300 transition group-hover:text-blue-600"
      />
    </Link>
  );
}
