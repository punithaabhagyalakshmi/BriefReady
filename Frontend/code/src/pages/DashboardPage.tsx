
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  FilePlus2,
  Files,
  Sparkles,
  WandSparkles,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import ProjectBriefCard from "../components/ProjectBriefCard";
import StatCard from "../components/StatCard";
import { useWorkflow } from "../context/WorkflowContext";
import { api } from "../services/api";
import type { Project } from "../types";

type DashboardProject = {
  id: string;
  title: string;
  client: string;
  category: string;
  status: string;
  date: string;
};

export default function DashboardPage() {
  const { user } = useWorkflow();
  const firstName = user?.fullName?.split(" ")[0] ?? "there";

  const [projects, setProjects] = useState<DashboardProject[]>([]);
  const [totalProjects, setTotalProjects] = useState(0);
  const [completedAnalyses, setCompletedAnalyses] = useState(0);
  const [pendingClarifications, setPendingClarifications] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadDashboard() {
      try {
        setLoading(true);
        setError("");

        const savedProjects: Project[] = await api.getProjects();

        const projectDetails = await Promise.all(
          savedProjects.map(async (project) => {
            const [requirements, clarifications] = await Promise.all([
              api.getAnalysis(project.id),
              api.getClarifications(project.id),
            ]);

            const hasAnalysis = requirements.length > 0;
            const hasPendingAnswers = clarifications.some(
              (item) => !item.answer?.trim()
            );

            let status = "Not analyzed";

            if (hasPendingAnswers) {
              status = "Clarifying";
            } else if (hasAnalysis) {
              status = "Completed";
            }

            return {
              project,
              requirements,
              clarifications,
              status,
              hasAnalysis,
              pendingCount: clarifications.filter(
                (item) => !item.answer?.trim()
              ).length,
            };
          })
        );

        if (cancelled) return;

        const dashboardProjects = projectDetails.map((item) => ({
          id: item.project.id,
          title: item.project.name,
          client: item.project.client || "No client",
          category: item.project.category || "Uncategorized",
          status: item.status,
          date: new Date(item.project.created_at).toLocaleDateString(
            "en-IN",
            { day: "numeric", month: "short" }
          ),
        }));

        setProjects(dashboardProjects);
        setTotalProjects(savedProjects.length);

        setCompletedAnalyses(
          projectDetails.filter((item) => item.hasAnalysis).length
        );

        setPendingClarifications(
          projectDetails.reduce(
            (total, item) => total + item.pendingCount,
            0
          )
        );
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load your dashboard."
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadDashboard();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="space-y-7">
      <section className="relative overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-r from-white to-blue-50 p-6 sm:p-8">
        <div className="absolute -right-8 -top-12 size-44 rounded-full bg-blue-100/70 blur-2xl" />

        <div className="relative flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-600">
              <Sparkles size={14} /> Your workspace
            </p>

            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Good morning, {firstName}.
            </h2>

            <p className="mt-2 text-sm text-slate-600">
              {pendingClarifications > 0
                ? `You have ${pendingClarifications} clarification answers waiting for you.`
                : "Your project workspace is ready. Let's get started."}
            </p>
          </div>

          <Link to="/briefs/new" className="btn-primary shrink-0">
            <FilePlus2 size={18} /> Create new brief
          </Link>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <StatCard
          label="Total briefs created"
          value={String(totalProjects)}
          detail="Your saved projects"
          icon={Files}
        />

        <StatCard
          label="Completed analyses"
          value={String(completedAnalyses)}
          detail="Projects with saved AI analysis"
          icon={CheckCircle2}
          tone="green"
        />

        <StatCard
          label="Pending clarifications"
          value={String(pendingClarifications)}
          detail="Questions waiting for answers"
          icon={Clock3}
          tone="amber"
        />
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.5fr_.7fr]">
        <div className="surface-card p-5 sm:p-6">
          <div className="mb-5">
            <h2 className="font-bold text-slate-950">
              Recent project briefs
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Your latest saved projects
            </p>
          </div>

          {loading ? (
            <p className="py-8 text-center text-sm text-slate-500">
              Loading your projects...
            </p>
          ) : error ? (
            <p className="py-8 text-center text-sm text-red-600">
              {error}
            </p>
          ) : projects.length === 0 ? (
            <div className="py-8 text-center">
              <Files className="mx-auto text-slate-300" size={32} />
              <p className="mt-3 text-sm font-semibold text-slate-700">
                No projects yet
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Create your first brief to see it here.
              </p>
              <Link
                to="/briefs/new"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-600"
              >
                Create a brief <ArrowRight size={15} />
              </Link>
            </div>
          ) : (
            <div className="space-y-2.5">
              {projects.slice(0, 5).map((project) => (
                <ProjectBriefCard key={project.id} brief={project} />
              ))}
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="surface-card p-6">
            <span className="grid size-10 place-items-center rounded-xl bg-violet-50 text-violet-600">
              <WandSparkles size={19} />
            </span>

            <h3 className="mt-5 font-bold">Quick analysis</h3>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Paste rough requirements and identify gaps right away.
            </p>

            <Link
              to="/briefs/new"
              className="mt-5 flex items-center gap-2 text-sm font-semibold text-blue-600"
            >
              Start analysis <ArrowRight size={15} />
            </Link>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-blue-50 p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Workspace overview
            </p>

            <div className="mt-3 flex items-end gap-2">
              <span className="text-3xl font-bold text-slate-950">
                {completedAnalyses}
              </span>
              <span className="pb-1 text-sm text-slate-500">
                / {totalProjects} analyzed
              </span>
            </div>

            <div className="mt-4 h-2 rounded-full bg-white">
              <div
                className="h-full rounded-full bg-blue-600 transition-all"
                style={{
                  width: `${
                    totalProjects > 0
                      ? (completedAnalyses / totalProjects) * 100
                      : 0
                  }%`,
                }}
              />
            </div>

            <p className="mt-3 text-xs leading-5 text-slate-600">
              Your actual project analysis progress.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
