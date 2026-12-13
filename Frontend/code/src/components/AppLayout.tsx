import { AnimatePresence, motion } from "framer-motion";
import {
  Bell,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  FileCheck2,
  FilePlus2,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  Settings,
  X,
} from "lucide-react";
import { useState } from "react";
import { Navigate, NavLink, Outlet, useLocation } from "react-router";
import { useWorkflow } from "../context/WorkflowContext";
import Brand from "./Brand";

const nav = [
  { to: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { to: "/briefs/new", label: "New brief", icon: FilePlus2 },
  { to: "/analysis", label: "AI analysis", icon: FolderKanban },
  { to: "/final-brief", label: "Final briefs", icon: FileCheck2 },
];

const titles: Record<string, [string, string]> = {
  "/dashboard": ["Overview", "Manage briefs and keep projects moving."],
  "/briefs/new": ["Create project brief", "Give AI the context it needs to create clarity."],
  "/analysis": ["AI analysis", "Review what is clear, unclear, and missing."],
  "/clarifications": ["Clarification questions", "Resolve ambiguity with targeted questions."],
  "/final-brief": ["Final project brief", "A structured, development-ready specification."],
  "/profile": ["Your profile", "Manage your personal and workspace details."],
};

export default function AppLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const { toast, user, logout, authLoading } = useWorkflow();
  const title = titles[pathname] ?? titles["/dashboard"];

  if (authLoading) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50">
      <p className="text-sm text-slate-500">Checking your session...</p>
    </div>
  );
}

if (!user) return <Navigate to="/login" replace />;

  const SidebarContent = () => (
    <>
      <div className="flex h-20 items-center justify-between px-5">
        <Brand compact={collapsed} />
        <button onClick={() => setMobileOpen(false)} className="icon-btn lg:hidden" aria-label="Close navigation"><X size={18} /></button>
      </div>
      <nav className="flex-1 space-y-1.5 px-3 py-4">
        {!collapsed && <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">Workspace</p>}
        {nav.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) => `flex h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium transition ${isActive ? "bg-blue-50 text-blue-700" : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"} ${collapsed ? "justify-center" : ""}`}
          >
            <Icon size={19} />
            {!collapsed && label}
          </NavLink>
        ))}
      </nav>
      <div className="space-y-1 border-t border-slate-200 p-3">
        {[{ label: "Help & support", icon: CircleHelp }].map(({ label, icon: Icon }) => (
          <button key={label} className={`flex h-10 w-full items-center gap-3 rounded-xl px-3 text-sm font-medium text-slate-500 transition hover:bg-slate-50 hover:text-slate-900 ${collapsed ? "justify-center" : ""}`}>
            <Icon size={18} /> {!collapsed && label}
          </button>
        ))}
        <NavLink to="/profile" onClick={() => setMobileOpen(false)} className={({ isActive }) => `flex h-10 items-center gap-3 rounded-xl px-3 text-sm font-medium transition ${isActive ? "bg-blue-50 text-blue-700" : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"} ${collapsed ? "justify-center" : ""}`}>
          <Settings size={18} /> {!collapsed && "Profile settings"}
        </NavLink>
        <div className={`mt-3 flex items-center gap-3 rounded-xl bg-slate-50 p-2.5 ${collapsed ? "justify-center" : ""}`}>
          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-blue-600 to-sky-500 text-xs font-bold text-white">{user.fullName.split(" ").map(word => word[0]).slice(0, 2).join("").toUpperCase()}</span>
          {!collapsed && <div className="min-w-0 flex-1"><p className="truncate text-xs font-semibold text-slate-800">{user.fullName}</p><p className="truncate text-[11px] text-slate-500">{user.role}</p></div>}
          {!collapsed && <button onClick={logout} className="text-slate-400 transition hover:text-red-600" aria-label="Sign out"><LogOut size={16} /></button>}
        </div>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <aside className={`fixed inset-y-0 left-0 z-30 hidden border-r border-slate-200 bg-white transition-all duration-300 lg:flex lg:flex-col ${collapsed ? "w-20" : "w-64"}`}><SidebarContent /></aside>
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMobileOpen(false)} className="fixed inset-0 z-40 bg-slate-900/20 backdrop-blur-sm lg:hidden" />
            <motion.aside initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }} className="fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-white shadow-xl lg:hidden"><SidebarContent /></motion.aside>
          </>
        )}
      </AnimatePresence>
      <div className={`transition-all duration-300 ${collapsed ? "lg:pl-20" : "lg:pl-64"}`}>
        <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur-xl sm:px-7">
          <div className="flex items-center gap-3">
            <button onClick={() => setMobileOpen(true)} className="icon-btn lg:hidden" aria-label="Open navigation"><Menu size={20} /></button>
            <button onClick={() => setCollapsed(!collapsed)} className="icon-btn hidden lg:grid" aria-label="Collapse sidebar">{collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}</button>
            <div><h1 className="font-bold tracking-tight text-slate-950">{title[0]}</h1><p className="hidden text-xs text-slate-500 sm:block">{title[1]}</p></div>
          </div>
          <div className="flex items-center gap-2">
            <button className="icon-btn hidden sm:grid" aria-label="Search"><Search size={18} /></button>
            <button className="icon-btn relative" aria-label="Notifications"><Bell size={18} /><span className="absolute right-2 top-2 size-1.5 rounded-full bg-blue-600 ring-2 ring-white" /></button>
          </div>
        </header>
        <AnimatePresence mode="wait">
          <motion.main key={pathname} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }} className="mx-auto max-w-7xl p-4 sm:p-7">
            <Outlet />
          </motion.main>
        </AnimatePresence>
      </div>
      <AnimatePresence>
        {toast && (
          <motion.div initial={{ opacity: 0, y: 20, x: "-50%" }} animate={{ opacity: 1, y: 0, x: "-50%" }} exit={{ opacity: 0, y: 12, x: "-50%" }} className={`fixed bottom-6 left-1/2 z-[60] rounded-xl border bg-white px-4 py-3 text-sm font-semibold shadow-lg ${toast.tone === "success" ? "border-emerald-200 text-emerald-700" : "border-red-200 text-red-700"}`}>
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
