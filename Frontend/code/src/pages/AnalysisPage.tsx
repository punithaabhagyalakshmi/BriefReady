
import { useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  CircleAlert,
  CircleX,
  FileText,
  Sparkles,
} from "lucide-react";
import { Link, useLocation } from "react-router";
import AnalysisProgress from "../components/AnalysisProgress";
import RequirementCard from "../components/RequirementCard";
import { useWorkflow } from "../context/WorkflowContext";
import { api } from "../services/api";
import type { Project, Requirement, RequirementStatus } from "../types";

const groups: {
  status: RequirementStatus;
  title: string;
  description: string;
  icon: typeof CheckCircle2;
}[] = [
  {
    status: "confirmed",
    title: "Confirmed requirements",
    description: "Clear, specific, and ready to move forward.",
    icon: CheckCircle2,
  },
  {
    status: "unclear",
    title: "Unclear requirements",
    description: "Present, but need more detail or a measurable decision.",
    icon: CircleAlert,
  },
  {
    status: "missing",
    title: "Missing requirements",
    description: "Important details that were not included in the original brief.",
    icon: CircleX,
  },
];

export default function AnalysisPage() {
  const { setBrief } = useWorkflow();
  const location = useLocation();

  const projectId = new URLSearchParams(location.search).get("projectId");

  const [project, setProject] = useState<Project | null>(null);
  const [requirements, setRequirements] = useState<Requirement[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadAnalysis() {
      if (!projectId) {
        setError("No project was selected. Please submit a new brief.");
        setLoading(false);
        return;
      }

      setLoading(true);
      setError("");

      try {
        const [savedProject, savedRequirements] = await Promise.all([
          api.getProject(projectId),
          api.getAnalysis(projectId),
        ]);

        if (cancelled) return;

        setProject(savedProject);
        setRequirements(savedRequirements);
        setBrief(api.toBrief(savedProject));
      } catch (err) {
        if (cancelled) return;

        setError(
          err instanceof Error
            ? err.message
            : "Unable to load the project analysis."
        );
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadAnalysis();

    return () => {
      cancelled = true;
    };
  }, [projectId, setBrief]);

  if (loading) {
    return (
      <div className="surface-card p-8 text-center">
        <Sparkles className="mx-auto mb-3 text-blue-600" size={28} />
        <p className="font-semibold text-slate-700">
          Loading your project analysis...
        </p>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="rounded-xl bg-amber-50 p-5 text-sm text-amber-800">
        {error || "Project not found."}
      </div>
    );
  }

  const confirmed = requirements.filter(
    (item) => item.status === "confirmed"
  ).length;

  const unclear = requirements.filter(
    (item) => item.status === "unclear"
  ).length;

  const missing = requirements.filter(
    (item) => item.status === "missing"
  ).length;

  const total = requirements.length;

  const clarity = total
    ? Math.round(
        requirements.reduce(
          (sum, item) =>
            sum + (item.confidence ?? (item.status === "confirmed" ? 100 : 0)),
          0
        ) / total
      )
    : 0;

  return (
    <div className="space-y-6">
      <AnalysisProgress current={2} />

      <section className="grid gap-5 lg:grid-cols-[1.4fr_.6fr]">
        <div className="surface-card p-6 sm:p-7">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-blue-600">
            <Sparkles size={15} /> AI-generated summary
          </div>

          <h2 className="mt-4 text-2xl font-bold tracking-tight">
            {project.name}
          </h2>

          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
            {project.description || "No project description provided."}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {[project.category, project.audience]
              .filter(Boolean)
              .map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-semibold text-slate-600"
                >
                  {tag}
                </span>
              ))}
          </div>
        </div>

        <div className="surface-card p-6">
          <p className="eyebrow">Analysis health</p>

          <div className="mt-4 flex items-end gap-2">
            <span className="text-4xl font-bold tracking-tight">
              {clarity}%
            </span>
            <span className="pb-1 text-sm text-slate-500">
              average confidence
            </span>
          </div>

          <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-blue-600"
              style={{ width: `${clarity}%` }}
            />
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2 text-center">
            {[
              [confirmed, "Clear", "text-emerald-600"],
              [unclear, "Unclear", "text-amber-600"],
              [missing, "Missing", "text-red-600"],
            ].map(([value, label, style]) => (
              <div key={label} className="rounded-xl bg-slate-50 p-2.5">
                <b className={String(style)}>{value}</b>
                <p className="mt-0.5 text-[10px] text-slate-500">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {groups.map(({ status, title, description, icon: Icon }) => {
        const items = requirements.filter(
          (item) => item.status === status
        );

        return (
          <section key={status} className="space-y-3">
            <div className="flex items-center gap-3 px-1">
              <Icon
                size={20}
                className={
                  status === "confirmed"
                    ? "text-emerald-600"
                    : status === "unclear"
                      ? "text-amber-600"
                      : "text-red-600"
                }
              />

              <div>
                <h2 className="font-bold text-slate-900">
                  {title}{" "}
                  <span className="ml-1 text-sm font-medium text-slate-400">
                    {items.length}
                  </span>
                </h2>
                <p className="text-xs text-slate-500">{description}</p>
              </div>
            </div>

            <div className="space-y-3">
              {items.map((item) => (
                <RequirementCard key={item.id} requirement={item} />
              ))}
            </div>
          </section>
        );
      })}

      {requirements.length > 0 && (
        <section className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-blue-100 bg-blue-50 p-5 sm:flex-row sm:items-center sm:p-6">
          <div className="flex gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-blue-600 shadow-sm">
              <FileText size={19} />
            </span>

            <div>
              <h3 className="font-bold text-slate-900">
                Ready to resolve the open details?
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Review the questions generated from your analysis.
              </p>
            </div>
          </div>

          <Link
            to={`/clarifications?projectId=${encodeURIComponent(projectId!)}`}
            className="btn-primary shrink-0"
          >
            Review questions <ArrowRight size={17} />
          </Link>
        </section>
      )}

      {requirements.length === 0 && (
        <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
          No saved analysis results were found for this project.
        </p>
      )}
    </div>
  );
}
