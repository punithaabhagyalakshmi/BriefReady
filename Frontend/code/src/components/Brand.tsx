import { Sparkles } from "lucide-react";
import { Link } from "react-router";

export default function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5 font-bold tracking-tight text-slate-950">
      <span className="grid size-9 place-items-center rounded-xl bg-blue-600 text-white shadow-sm shadow-blue-200">
        <Sparkles size={18} strokeWidth={2.5} />
      </span>
      {!compact && <span className="text-lg">BriefReady</span>}
    </Link>
  );
}
