import { motion } from "framer-motion";
import {
  ArrowRight,
  BrainCircuit,
  Check,
  CheckCircle2,
  CircleAlert,
  CircleX,
  Code2,
  FileCheck2,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
  Users,
  WandSparkles,
} from "lucide-react";
import { Link } from "react-router";
import Brand from "../components/Brand";

const features = [
  { icon: BrainCircuit, title: "AI requirement analysis", text: "Turn unstructured client notes into precise, categorized requirements in seconds." },
  { icon: MessageSquareText, title: "Smarter clarifications", text: "Generate targeted questions that resolve ambiguity before it becomes rework." },
  { icon: FileCheck2, title: "Development-ready briefs", text: "Create a structured project brief your whole team can confidently work from." },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-slate-950">
      <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8">
          <Brand />
          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#features" className="hover:text-slate-950">Features</a>
            <a href="#how" className="hover:text-slate-950">How it works</a>
            <a href="#benefits" className="hover:text-slate-950">Benefits</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link to="/login" className="hidden text-sm font-semibold text-slate-600 hover:text-slate-950 sm:block">Sign in</Link>
            <Link to="/login" className="btn-primary !h-10 !px-4">Get started <ArrowRight size={16} /></Link>
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden px-5 pb-20 pt-20 sm:px-8 sm:pt-28">
          <div className="hero-grid absolute inset-0 opacity-55" />
          <div className="absolute left-1/2 top-4 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-blue-100/60 blur-3xl" />
          <div className="relative mx-auto max-w-5xl text-center">
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-xs font-semibold text-blue-700">
              <Sparkles size={14} /> AI-powered project clarity
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }} className="mx-auto mt-7 max-w-4xl text-4xl font-bold tracking-[-0.045em] text-slate-950 sm:text-6xl lg:text-7xl">
              Turn vague ideas into <span className="text-blue-600">clear project requirements.</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }} className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              BriefReady uses AI to identify what’s confirmed, unclear, and missing—so clients and development teams align before work begins.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.24 }} className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to="/login" className="btn-primary !h-12 !px-6">Create your first brief <ArrowRight size={17} /></Link>
              <a href="#features" className="btn-secondary !h-12 !px-6">Explore features</a>
            </motion.div>
            <p className="mt-5 flex items-center justify-center gap-2 text-xs text-slate-500"><Check size={14} className="text-emerald-600" /> No credit card required · Set up in minutes</p>

            <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.6 }} className="relative mx-auto mt-16 max-w-5xl rounded-[1.6rem] border border-slate-200 bg-white p-2 shadow-[0_24px_80px_-32px_rgba(15,23,42,0.25)]">
              <div className="overflow-hidden rounded-[1.15rem] border border-slate-200 bg-slate-50 text-left">
                <div className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-3.5">
                  <div className="flex gap-1.5"><span className="size-2.5 rounded-full bg-red-300" /><span className="size-2.5 rounded-full bg-amber-300" /><span className="size-2.5 rounded-full bg-emerald-300" /></div>
                  <span className="text-[11px] font-semibold text-slate-400">AI ANALYSIS / ACME PORTAL</span><span className="w-10" />
                </div>
                <div className="grid gap-5 p-5 md:grid-cols-[.8fr_1.2fr] md:p-7">
                  <div className="rounded-2xl border border-slate-200 bg-white p-5">
                    <span className="eyebrow">Project summary</span>
                    <h3 className="mt-3 text-lg font-bold">Customer self-service portal</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-500">A responsive account platform for customers to track orders and request support.</p>
                    <div className="mt-5 space-y-3">
                      {[["Scope clarity", "78%"], ["Information quality", "84%"]].map(([label, value]) => <div key={label}><div className="mb-1.5 flex justify-between text-xs"><span className="text-slate-500">{label}</span><b>{value}</b></div><div className="h-1.5 rounded-full bg-slate-100"><div className="h-full w-4/5 rounded-full bg-blue-500" /></div></div>)}
                    </div>
                  </div>
                  <div className="space-y-3">
                    {[
                      [CheckCircle2, "Secure customer login", "Confirmed", "text-emerald-600 bg-emerald-50"],
                      [CircleAlert, "Performance target", "Needs clarity", "text-amber-600 bg-amber-50"],
                      [CircleX, "User roles & permissions", "Missing", "text-red-600 bg-red-50"],
                    ].map(([Icon, title, status, style]) => {
                      const CardIcon = Icon as typeof CheckCircle2;
                      return <div key={String(title)} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3.5"><span className={`grid size-9 place-items-center rounded-lg ${style}`}><CardIcon size={18} /></span><div className="flex-1"><p className="text-sm font-semibold">{String(title)}</p><p className="mt-0.5 text-xs text-slate-400">{String(status)}</p></div><ArrowRight size={15} className="text-slate-300" /></div>;
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="features" className="bg-slate-50 px-5 py-24 sm:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl"><p className="eyebrow text-blue-600">Built for clarity</p><h2 className="section-title mt-3">Every detail your project needs, before development starts.</h2><p className="mt-4 text-slate-600">A focused workflow that turns fragmented conversations into a shared source of truth.</p></div>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {features.map(({ icon: Icon, title, text }) => <div key={title} className="surface-card p-7"><span className="grid size-11 place-items-center rounded-xl bg-blue-50 text-blue-600"><Icon size={21} /></span><h3 className="mt-5 text-lg font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{text}</p></div>)}
            </div>
          </div>
        </section>

        <section id="how" className="px-5 py-24 sm:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="text-center"><p className="eyebrow text-blue-600">How it works</p><h2 className="section-title mt-3">From raw idea to ready brief in four steps.</h2></div>
            <div className="mt-14 grid gap-8 md:grid-cols-4">
              {[
                [WandSparkles, "01", "Share the idea", "Add notes, messages, or an early project description."],
                [BrainCircuit, "02", "Analyze with AI", "Surface confirmed, unclear, and missing requirements."],
                [MessageSquareText, "03", "Resolve questions", "Collect answers with focused clarification prompts."],
                [FileCheck2, "04", "Finalize the brief", "Export a precise document ready for delivery."],
              ].map(([Icon, number, title, text]) => { const StepIcon = Icon as typeof WandSparkles; return <div key={String(number)} className="relative"><span className="text-5xl font-bold text-slate-100">{String(number)}</span><span className="absolute left-3 top-4 grid size-10 place-items-center rounded-xl bg-white text-blue-600 shadow-sm"><StepIcon size={19} /></span><h3 className="mt-4 font-bold">{String(title)}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{String(text)}</p></div>; })}
            </div>
          </div>
        </section>

        <section id="benefits" className="px-5 pb-24 sm:px-8">
          <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 sm:p-10"><span className="grid size-11 place-items-center rounded-xl bg-blue-100 text-blue-700"><Code2 size={22} /></span><h3 className="mt-6 text-2xl font-bold">For development teams</h3><p className="mt-3 text-slate-600">Reduce scope creep and estimation risk with requirements that are explicit, testable, and shared.</p><ul className="mt-6 space-y-3 text-sm text-slate-700">{["More accurate estimates", "Fewer revision cycles", "Stronger project handoffs"].map(item => <li key={item} className="flex gap-2"><CheckCircle2 size={17} className="text-emerald-600" />{item}</li>)}</ul></div>
            <div className="rounded-3xl border border-blue-100 bg-blue-50/70 p-8 sm:p-10"><span className="grid size-11 place-items-center rounded-xl bg-white text-blue-700 shadow-sm"><Users size={22} /></span><h3 className="mt-6 text-2xl font-bold">For clients</h3><p className="mt-3 text-slate-600">Express ideas with confidence and understand exactly what your project will include before you commit.</p><ul className="mt-6 space-y-3 text-sm text-slate-700">{["A guided discovery process", "Clear scope expectations", "Confidence in delivery"].map(item => <li key={item} className="flex gap-2"><ShieldCheck size={17} className="text-blue-600" />{item}</li>)}</ul></div>
          </div>
        </section>

        <section className="px-5 pb-24 sm:px-8"><div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-7 rounded-3xl bg-slate-950 px-8 py-12 text-center text-white sm:px-12 md:flex-row md:text-left"><div><p className="text-2xl font-bold sm:text-3xl">Ready to make your next project clearer?</p><p className="mt-2 text-sm text-slate-300">Create a complete, aligned project brief in minutes.</p></div><Link to="/login" className="inline-flex h-12 shrink-0 items-center gap-2 rounded-xl bg-white px-6 text-sm font-bold text-slate-950 transition hover:bg-blue-50">Start building your brief <ArrowRight size={17} /></Link></div></section>
      </main>
      <footer className="border-t border-slate-200 px-5 py-8 sm:px-8"><div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row"><Brand /><p className="text-xs text-slate-500">A product by <span className="font-semibold text-slate-700">Tech Code Encoders</span> · © 2025</p></div></footer>
    </div>
  );
}
