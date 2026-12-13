import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";
import Brand from "../components/Brand";

export default function NotFoundPage() {
  return <main className="grid min-h-screen place-items-center bg-slate-50 p-6"><div className="text-center"><div className="mb-10 flex justify-center"><Brand /></div><p className="text-7xl font-bold tracking-tighter text-blue-100">404</p><h1 className="mt-4 text-2xl font-bold">This page isn’t ready</h1><p className="mt-2 text-sm text-slate-500">The page you requested could not be found.</p><Link to="/" className="btn-primary mt-6"><ArrowLeft size={17} /> Back to home</Link></div></main>;
}
