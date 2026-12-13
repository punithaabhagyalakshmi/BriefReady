
import { ArrowRight, Info, Sparkles } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router";
import LoadingAnimation from "../components/LoadingAnimation";
import { useWorkflow } from "../context/WorkflowContext";
import { api } from "../services/api";
import type { BriefForm } from "../types";

const fields: {
  key: keyof BriefForm;
  label: string;
  placeholder: string;
  type?: string;
  optional?: boolean;
}[] = [
  { key: "title", label: "Project title", placeholder: "e.g. Acme customer portal" },
  { key: "client", label: "Client name", placeholder: "Company or client name" },
  { key: "category", label: "Project category", placeholder: "Select a category" },
  { key: "audience", label: "Target audience", placeholder: "Who will use this product?" },
  { key: "budget", label: "Budget", placeholder: "e.g. $20,000 – $35,000", optional: true },
  { key: "deadline", label: "Target deadline", placeholder: "", type: "date", optional: true },
];

export default function CreateBriefPage() {
  const { brief, setBrief, notify } = useWorkflow();
  const [form, setForm] = useState(brief);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const update = (key: keyof BriefForm, value: string) => {
    setForm({ ...form, [key]: value });
    setErrors({ ...errors, [key]: "" });
  };

 
const submit = async (event: FormEvent) => {
  event.preventDefault();

  const nextErrors: Record<string, string> = {};

  if (!form.title.trim()) nextErrors.title = "Add a project title.";
  if (!form.client.trim()) nextErrors.client = "Add the client name.";
  if (!form.description.trim()) {
    nextErrors.description = "Add a short project description.";
  }
  if (form.rawRequirements.trim().length < 30) {
    nextErrors.rawRequirements =
      "Add at least 30 characters of client requirements.";
  }

  setErrors(nextErrors);

  if (Object.keys(nextErrors).length > 0) {
    notify("Please complete the required fields.", "error");
    return;
  }

  setLoading(true);

  try {
    const savedProject = await api.createBrief(form);

    const requirements = await api.analyzeRequirements(form);

    await api.saveRequirements(savedProject.id, requirements);

    setBrief(form);

    notify("Project saved and AI analysis completed.");

    navigate(`/analysis?projectId=${savedProject.id}`);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Something went wrong.";

    notify(message, "error");
  } finally {
    setLoading(false);
  }
};

  if (loading) {
    return (
      <div className="surface-card">
        <LoadingAnimation />
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-6">
      <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50/70 p-4 text-sm text-blue-800">
        <Sparkles size={18} className="mt-0.5 shrink-0" />
        <p>
          <b>Tip:</b> Add as much context as you have. BriefReady will organize
          it and show you what still needs clarification.
        </p>
      </div>

      <section className="surface-card p-5 sm:p-7">
        <div className="mb-7">
          <h2 className="text-lg font-bold">Project basics</h2>
          <p className="mt-1 text-sm text-slate-500">
            Start with the high-level details and business context.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {fields.map(({ key, label, placeholder, type, optional }) => (
            <label key={key} className="field-label">
              <span>
                {label} {optional && <em>Optional</em>}
              </span>

              {key === "category" ? (
                <select
                  className="input"
                  value={form[key]}
                  onChange={(event) => update(key, event.target.value)}
                >
                  <option value="">Select a category</option>
                  <option>Web application</option>
                  <option>Mobile application</option>
                  <option>Website</option>
                  <option>Internal tool</option>
                  <option>Other</option>
                </select>
              ) : (
                <input
                  className={`input ${errors[key] ? "input-error" : ""}`}
                  type={type ?? "text"}
                  placeholder={placeholder}
                  value={form[key]}
                  onChange={(event) => update(key, event.target.value)}
                />
              )}

              {errors[key] && (
                <small className="text-red-600">{errors[key]}</small>
              )}
            </label>
          ))}

          <label className="field-label sm:col-span-2">
            <span>Project description</span>
            <textarea
              className={`input min-h-24 resize-y ${errors.description ? "input-error" : ""}`}
              placeholder="Describe the problem this project should solve..."
              value={form.description}
              onChange={(event) => update("description", event.target.value)}
            />
            {errors.description && (
              <small className="text-red-600">{errors.description}</small>
            )}
          </label>

          <label className="field-label sm:col-span-2">
            <span>Expected features <em>Optional</em></span>
            <textarea
              className="input min-h-24 resize-y"
              placeholder="List key features, one per line or separated by commas..."
              value={form.features}
              onChange={(event) => update("features", event.target.value)}
            />
          </label>
        </div>
      </section>

      <section className="surface-card p-5 sm:p-7">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold">Raw client requirements</h2>
            <p className="mt-1 text-sm text-slate-500">
              Paste emails, call notes, messages, or the client’s own words.
            </p>
          </div>
          <Info size={18} className="shrink-0 text-slate-400" />
        </div>

        <textarea
          className={`input min-h-56 resize-y !leading-7 ${errors.rawRequirements ? "input-error" : ""}`}
          value={form.rawRequirements}
          onChange={(event) => update("rawRequirements", event.target.value)}
          placeholder="Paste the client's original requirements here..."
        />

        <div className="mt-2 flex justify-between">
          <small className={errors.rawRequirements ? "text-red-600" : "text-slate-400"}>
            {errors.rawRequirements ||
              "The original statement will be preserved in your analysis."}
          </small>
          <small className="text-slate-400">
            {form.rawRequirements.length} characters
          </small>
        </div>
      </section>

      <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
        <button type="submit" className="btn-primary w-full sm:w-auto">
          <Sparkles size={17} /> Analyze requirements <ArrowRight size={17} />
        </button>
      </div>
    </form>
  );
}
