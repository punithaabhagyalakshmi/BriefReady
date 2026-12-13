
import {
  ArrowLeft,
  ArrowRight,
  Plus,
  RefreshCw,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import AnalysisProgress from "../components/AnalysisProgress";
import LoadingAnimation from "../components/LoadingAnimation";
import { useWorkflow } from "../context/WorkflowContext";
import { api } from "../services/api";
import type { Clarification, Requirement } from "../types";

export default function ClarificationsPage() {
  const { clarifications, setClarifications, notify } = useWorkflow();
  const location = useLocation();
  const navigate = useNavigate();

  const projectId = new URLSearchParams(location.search).get("projectId");

  const [requirements, setRequirements] = useState<Requirement[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadClarifications() {
      if (!projectId) {
        setError("Project ID is missing. Please return to your analysis.");
        setLoading(false);
        return;
      }

      try {
        const savedRequirements = await api.getAnalysis(projectId);

        if (cancelled) return;

        setRequirements(savedRequirements);

        let savedClarifications = await api.getClarifications(projectId);

        if (cancelled) return;

        if (savedClarifications.length === 0) {
          savedClarifications = await api.submitClarifications(
            projectId,
            savedRequirements
          );
        }

        if (!cancelled) {
          setClarifications(savedClarifications);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load clarification questions."
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadClarifications();

    return () => {
      cancelled = true;
    };
  }, [projectId, setClarifications]);

  const answered = clarifications.filter(
    (item) => item.answer.trim()
  ).length;

  const update = (
    id: string,
    field: "question" | "answer",
    value: string
  ) => {
    setClarifications(
      clarifications.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const remove = (id: string) => {
    setClarifications(
      clarifications.filter((item) => item.id !== id)
    );
  };

  const add = () => {
    const newItem: Clarification = {
      id: crypto.randomUUID(),
      question: "",
      answer: "",
    };

    setClarifications([...clarifications, newItem]);
  };

  const saveAnswers = async () => {
    if (!projectId) {
      notify("Project ID is missing.", "error");
      return;
    }

    setSaving(true);

    try {
      const saved = await api.saveClarifications(
        projectId,
        clarifications
      );

      setClarifications(saved);
      notify("Clarification answers saved successfully.");
    } catch (err) {
      notify(
        err instanceof Error ? err.message : "Unable to save answers.",
        "error"
      );
    } finally {
      setSaving(false);
    }
  };

  const complete = async () => {
    if (!projectId) {
      notify("Project ID is missing.", "error");
      return;
    }

    if (!answered) {
      notify("Answer at least one question before continuing.", "error");
      return;
    }

    setSaving(true);

    try {
      const savedClarifications = await api.saveClarifications(
        projectId,
        clarifications
      );

      setClarifications(savedClarifications);

      const updatedRequirements = await api.reanalyze(
        requirements,
        savedClarifications
      );

      await api.saveRequirements(projectId, updatedRequirements);

      notify("Answers saved and requirements updated.");

      navigate(`/final-brief?projectId=${encodeURIComponent(projectId)}`);
    } catch (err) {
      notify(
        err instanceof Error
          ? err.message
          : "Re-analysis failed. Please try again.",
        "error"
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="surface-card">
        <LoadingAnimation label="Loading your clarification questions..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl bg-amber-50 p-5 text-sm text-amber-800">
        {error}
      </div>
    );
  }

  if (saving) {
    return (
      <div className="surface-card">
        <LoadingAnimation label="Saving answers and updating requirements..." />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <AnalysisProgress current={3} />

      <section className="surface-card overflow-hidden">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 bg-slate-50/70 p-5 sm:flex-row sm:items-center sm:p-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600">
              <Sparkles size={14} /> AI-generated questions
            </div>
            <h2 className="mt-2 text-xl font-bold">
              Resolve the important details
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Edit any question before sharing, then record the client's answers.
            </p>
          </div>

          <div className="min-w-40 rounded-xl border border-slate-200 bg-white px-4 py-3">
            <div className="flex justify-between text-xs">
              <span className="text-slate-500">Answered</span>
              <b>{answered}/{clarifications.length}</b>
            </div>
            <div className="mt-2 h-1.5 rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-blue-600 transition-all"
                style={{
                  width: `${
                    clarifications.length
                      ? (answered / clarifications.length) * 100
                      : 0
                  }%`,
                }}
              />
            </div>
          </div>
        </div>

        <div className="space-y-4 p-5 sm:p-6">
          {clarifications.map((item, index) => (
            <article
              key={item.id}
              className="rounded-2xl border border-slate-200 p-4 sm:p-5"
            >
              <div className="flex gap-3">
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-blue-50 text-xs font-bold text-blue-700">
                  {index + 1}
                </span>

                <div className="min-w-0 flex-1 space-y-4">
                  <label className="field-label">
                    <span>Clarification question</span>
                    <input
                      className="input font-medium text-slate-800"
                      value={item.question}
                      onChange={(event) =>
                        update(item.id, "question", event.target.value)
                      }
                    />
                  </label>

                  <label className="field-label">
                    <span>Client answer</span>
                    <textarea
                      className="input min-h-24 resize-y"
                      placeholder="Type or paste the client's answer..."
                      value={item.answer}
                      onChange={(event) =>
                        update(item.id, "answer", event.target.value)
                      }
                    />
                  </label>
                </div>

                <button
                  onClick={() => remove(item.id)}
                  className="icon-btn shrink-0 hover:!border-red-200 hover:!text-red-600"
                  aria-label="Remove question"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </article>
          ))}

          <button
            onClick={add}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 py-4 text-sm font-semibold text-slate-500 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
          >
            <Plus size={17} /> Add another question
          </button>
        </div>
      </section>

      <div className="flex flex-col-reverse items-center justify-between gap-3 sm:flex-row">
        <Link
          to={`/analysis?projectId=${encodeURIComponent(projectId ?? "")}`}
          className="btn-secondary w-full sm:w-auto"
        >
          <ArrowLeft size={17} /> Back to analysis
        </Link>

        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <button
            onClick={saveAnswers}
            disabled={saving}
            className="btn-secondary"
          >
            <RefreshCw size={16} /> Save answers
          </button>

          <button
            onClick={complete}
            disabled={saving}
            className="btn-primary"
          >
            Re-analyze requirements <ArrowRight size={17} />
          </button>
        </div>
      </div>
    </div>
  );
}
