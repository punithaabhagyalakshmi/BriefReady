import { Check } from "lucide-react";

export default function AnalysisProgress({ current = 2 }: { current?: number }) {
  const steps = ["Brief created", "AI analysis", "Clarification", "Final brief"];
  return (
    <div className="surface-card flex overflow-x-auto p-4">
      {steps.map((step, index) => (
        <div key={step} className="flex min-w-fit flex-1 items-center">
          <div className="flex items-center gap-2">
            <span className={`grid size-7 place-items-center rounded-full text-xs font-bold ${index < current ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-400"}`}>
              {index < current - 1 ? <Check size={14} /> : index + 1}
            </span>
            <span className={`text-xs font-semibold ${index < current ? "text-slate-800" : "text-slate-400"}`}>{step}</span>
          </div>
          {index < steps.length - 1 && <span className={`mx-3 h-px min-w-8 flex-1 ${index < current - 1 ? "bg-blue-300" : "bg-slate-200"}`} />}
        </div>
      ))}
    </div>
  );
}
