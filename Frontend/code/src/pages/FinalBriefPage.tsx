
import {
  Check,
  CheckCircle2,
  Clipboard,
  Download,
  FileCheck2,
  HelpCircle,
  ListChecks,
  Printer,
  ShieldCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { useLocation, Link } from "react-router";
import AnalysisProgress from "../components/AnalysisProgress";
import LoadingAnimation from "../components/LoadingAnimation";
import { useWorkflow } from "../context/WorkflowContext";
import { api } from "../services/api";
import type { Clarification, Project, Requirement } from "../types";

export default function FinalBriefPage() {
  const { notify } = useWorkflow();
  const location = useLocation();

  const projectId = new URLSearchParams(location.search).get("projectId");

  const [project, setProject] = useState<Project | null>(null);
  const [requirements, setRequirements] = useState<Requirement[]>([]);
  const [clarifications, setClarifications] = useState<Clarification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadFinalBrief() {
      if (!projectId) {
        setError("Project ID is missing. Please select a project first.");
        setLoading(false);
        return;
      }

      try {
        const [savedProject, savedRequirements, savedClarifications] =
          await Promise.all([
            api.getProject(projectId),
            api.getAnalysis(projectId),
            api.getClarifications(projectId),
          ]);

        if (cancelled) return;

        setProject(savedProject);
        setRequirements(savedRequirements);
        setClarifications(savedClarifications);

        const content = {
          project: api.toBrief(savedProject),
          requirements: savedRequirements,
          clarifications: savedClarifications,
          generatedAt: new Date().toISOString(),
        };

        await api.saveFinalBrief(projectId, content);
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to prepare the final brief."
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadFinalBrief();

    return () => {
      cancelled = true;
    };
  }, [projectId]);

  const answered = clarifications.filter(
    (item) => item.answer.trim()
  );

  const confirmed = requirements.filter(
    (item) => item.status === "confirmed"
  );

  const unclear = requirements.filter(
    (item) => item.status === "unclear"
  );

  const missing = requirements.filter(
    (item) => item.status === "missing"
  );

  const copyBrief = async () => {
    if (!project) return;

    const text = [
      project.name,
      "",
      project.description ?? "",
      "",
      "Confirmed requirements:",
      ...confirmed.map((item) => `- ${item.extracted}`),
      "",
      "Unclear requirements:",
      ...unclear.map((item) => `- ${item.extracted}`),
      "",
      "Missing requirements:",
      ...missing.map((item) => `- ${item.title}`),
      "",
      "Clarification answers:",
      ...answered.map((item) => `Q: ${item.question}\nA: ${item.answer}`),
    ].join("\n");

    try {
      await navigator.clipboard.writeText(text);
      notify("Project brief copied to clipboard.");
    } catch {
      notify("Unable to copy. Please try again.", "error");
    }
  };

  if (loading) {
    return (
      <div className="surface-card">
        <LoadingAnimation label="Preparing your final project brief..." />
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="space-y-4 rounded-xl bg-amber-50 p-5 text-sm text-amber-800">
        <p>{error || "Project not found."}</p>
        {projectId && (
          <Link
            to={`/analysis?projectId=${encodeURIComponent(projectId)}`}
            className="font-semibold underline"
          >
            Return to analysis
          </Link>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <AnalysisProgress current={4} />

      <section className="flex flex-col justify-between gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 sm:flex-row sm:items-center sm:p-6 print:hidden">
        <div className="flex gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-emerald-600 shadow-sm">
            <Check size={20} />
          </span>
          <div>
            <h2 className="font-bold text-emerald-950">
              Your project brief is ready
            </h2>
            <p className="mt-1 text-sm text-emerald-800/70">
              Your saved project details and AI analysis have been organized.
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <button onClick={copyBrief} className="btn-secondary">
            <Clipboard size={16} /> Copy brief
          </button>
          <button onClick={() => window.print()} className="btn-primary">
            <Download size={16} /> Export PDF
          </button>
        </div>
      </section>

      <article
        className="surface-card mx-auto max-w-5xl overflow-hidden"
        id="final-brief"
      >
        <header className="border-b border-slate-200 p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
            <div>
              <p className="eyebrow text-blue-600">Final project brief</p>
              <h1 className="mt-3 text-3xl font-bold tracking-tight">
                {project.name}
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Prepared for {project.client || "Client not specified"} · Version 1.0
              </p>
            </div>
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
              <FileCheck2 size={14} /> Ready for review
            </span>
          </div>
        </header>

        <div className="space-y-10 p-6 sm:p-10">
          <BriefSection icon={FileCheck2} title="Project overview">
            <p>{project.description || "No project description provided."}</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {[
                ["Category", project.category || "Not specified"],
                ["Target audience", project.audience || "Not specified"],
                ["Target deadline", project.deadline || "To be confirmed"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-xl bg-slate-50 p-4">
                  <p className="eyebrow">{label}</p>
                  <p className="mt-1.5 text-sm font-semibold text-slate-800">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </BriefSection>

          <BriefSection icon={CheckCircle2} title="Confirmed requirements">
            {confirmed.length ? (
              <div className="space-y-3">
                {confirmed.map((item, index) => (
                  <RequirementItem key={item.id} item={item} index={index} />
                ))}
              </div>
            ) : (
              <p>No confirmed requirements yet.</p>
            )}
          </BriefSection>

          <BriefSection icon={ListChecks} title="Unclear requirements">
            {unclear.length ? (
              <div className="space-y-3">
                {unclear.map((item, index) => (
                  <RequirementItem key={item.id} item={item} index={index} />
                ))}
              </div>
            ) : (
              <p>No unclear requirements.</p>
            )}
          </BriefSection>

          <BriefSection icon={HelpCircle} title="Missing requirements">
            {missing.length ? (
              <div className="space-y-3">
                {missing.map((item, index) => (
                  <RequirementItem key={item.id} item={item} index={index} />
                ))}
              </div>
            ) : (
              <p>No missing requirements.</p>
            )}
          </BriefSection>

          <BriefSection icon={ListChecks} title="Additional project details">
            <div className="space-y-3">
              <div>
                <p className="font-semibold text-slate-800">Requested features</p>
                <p>{project.features || "Not specified."}</p>
              </div>
              <div>
                <p className="font-semibold text-slate-800">Budget</p>
                <p>{project.budget || "Not specified."}</p>
              </div>
              <div>
                <p className="font-semibold text-slate-800">Original requirements</p>
                <p className="whitespace-pre-wrap">
                  {project.raw_requirements || "Not provided."}
                </p>
              </div>
            </div>
          </BriefSection>

          <BriefSection icon={ShieldCheck} title="Project quality considerations">
            <p>
              Confirm security, accessibility, performance, and responsive
              design expectations with the project stakeholders before
              development begins.
            </p>
          </BriefSection>

          <BriefSection icon={HelpCircle} title="Clarification answers">
            {answered.length ? (
              <div className="space-y-3">
                {answered.map((item) => (
                  <div key={item.id} className="rounded-xl bg-slate-50 p-4">
                    <p className="text-sm font-semibold text-slate-800">
                      {item.question}
                    </p>
                    <p className="mt-1.5 text-sm text-slate-500">
                      {item.answer}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p>No clarification answers have been recorded.</p>
            )}
          </BriefSection>

          <BriefSection icon={Printer} title="Next steps">
            <p>
              Review this brief with the project stakeholders, resolve any
              remaining unclear or missing requirements, and confirm the scope
              before development starts.
            </p>
          </BriefSection>
        </div>
      </article>
    </div>
  );
}

function RequirementItem({
  item,
  index,
}: {
  item: Requirement;
  index: number;
}) {
  return (
    <div className="flex gap-3 rounded-xl border border-slate-200 p-4">
      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-blue-50 text-xs font-bold text-blue-700">
        {index + 1}
      </span>
      <div>
        <h3 className="text-sm font-semibold">{item.title}</h3>
        <p className="mt-1 text-sm text-slate-500">
          {item.extracted || item.original || "No additional detail provided."}
        </p>
      </div>
    </div>
  );
}

function BriefSection({
  icon: Icon,
  title,
  children,
}: {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
}) {
  return (
    <section>
      <div className="mb-4 flex items-center gap-3">
        <span className="grid size-9 place-items-center rounded-xl bg-blue-50 text-blue-600">
          <Icon size={18} />
        </span>
        <h2 className="text-lg font-bold">{title}</h2>
      </div>
      <div className="text-sm leading-7 text-slate-600">{children}</div>
    </section>
  );
}
