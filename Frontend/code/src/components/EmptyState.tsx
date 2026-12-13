import { FileSearch } from "lucide-react";
import { Link } from "react-router";

export default function EmptyState() {
  return (
    <div className="surface-card px-6 py-14 text-center">
      <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-slate-100 text-slate-500"><FileSearch size={22} /></span>
      <h3 className="mt-4 font-semibold text-slate-900">No briefs here yet</h3>
      <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">Create your first project brief to identify missing details before development starts.</p>
      <Link to="/briefs/new" className="btn-primary mt-5">Create a brief</Link>
    </div>
  );
}
