
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, Eye, EyeOff, LockKeyhole, Sparkles } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Link, Navigate, useNavigate } from "react-router";
import Brand from "../components/Brand";
import { useWorkflow } from "../context/WorkflowContext";
import type { UserProfile } from "../types";
import { supabase } from "../lib/supabase";

const emptyProfile: UserProfile = {
  fullName: "",
  email: "",
  company: "",
  role: ""
};

export default function LoginPage() {
  const { user, saveUser } = useWorkflow();
  const [mode, setMode] = useState<"signup" | "signin">(user ? "signin" : "signup");
  const [profile, setProfile] = useState<UserProfile>(user ?? emptyProfile);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  if (user && mode === "signup") return <Navigate to="/dashboard" replace />;

  const update = (key: keyof UserProfile, value: string) => {
    setProfile({ ...profile, [key]: value });
    setErrors({ ...errors, [key]: "" });
    setMessage("");
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();

    const next: Record<string, string> = {};

    if (mode === "signup" && profile.fullName.trim().length < 2) {
      next.fullName = "Enter your full name.";
    }

    if (!/^\S+@\S+\.\S+$/.test(profile.email)) {
      next.email = "Enter a valid email address.";
    }

    if (mode === "signup" && !profile.company.trim()) {
      next.company = "Enter your company or team.";
    }

    if (mode === "signup" && !profile.role) {
      next.role = "Select your role.";
    }

    if (password.length < 8) {
      next.password = "Use at least 8 characters.";
    }

    setErrors(next);

    if (Object.keys(next).length > 0) return;

    setLoading(true);
    setMessage("");

    try {
      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email: profile.email.trim(),
          password,
          options: {
            data: {
              full_name: profile.fullName.trim(),
              company: profile.company.trim(),
              role: profile.role
            },
            emailRedirectTo: window.location.origin
          }
        });

        if (error) throw error;

        if (data.session && data.user) {
          saveUser({
            fullName: profile.fullName.trim(),
            email: data.user.email ?? profile.email,
            company: profile.company.trim(),
            role: profile.role
          });

          navigate("/dashboard");
        } else {
          setMessage(
            "Account created! Please check your email and click the confirmation link before signing in."
          );
          setMode("signin");
          setPassword("");
        }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: profile.email.trim(),
          password
        });

        if (error) throw error;

        const metadata = data.user.user_metadata ?? {};

        const loggedInProfile: UserProfile = {
          fullName: metadata.full_name ?? "",
          email: data.user.email ?? profile.email,
          company: metadata.company ?? "",
          role: metadata.role ?? ""
        };

        saveUser(loggedInProfile);
        navigate("/dashboard");
      }
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Something went wrong. Please try again.";

      setErrors({ general: errorMessage });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="grid min-h-screen bg-white lg:grid-cols-[.9fr_1.1fr]">
      <section className="flex min-h-screen flex-col px-5 py-6 sm:px-10 lg:px-16">
        <div className="flex items-center justify-between">
          <Brand />
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-slate-950">
            <ArrowLeft size={16} /> Home
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto my-auto w-full max-w-md py-12"
        >
          <div className="mb-8">
            <span className="grid size-11 place-items-center rounded-2xl bg-blue-50 text-blue-600">
              <LockKeyhole size={21} />
            </span>
            <h1 className="mt-5 text-3xl font-bold tracking-tight">
              {mode === "signup" ? "Create your workspace" : "Welcome back"}
            </h1>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              {mode === "signup"
                ? "Tell us a little about you to personalize BriefReady."
                : "Sign in to continue to your BriefReady workspace."}
            </p>
          </div>

          <div className="mb-6 grid grid-cols-2 rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => {
                setMode("signup");
                setErrors({});
                setMessage("");
              }}
              className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
                mode === "signup" ? "bg-white text-slate-950 shadow-sm" : "text-slate-500"
              }`}
            >
              Create account
            </button>

            <button
              type="button"
              onClick={() => {
                setMode("signin");
                setErrors({});
                setMessage("");
              }}
              className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
                mode === "signin" ? "bg-white text-slate-950 shadow-sm" : "text-slate-500"
              }`}
            >
              Sign in
            </button>
          </div>

          <form onSubmit={submit} className="space-y-4" noValidate>
            {mode === "signup" && (
              <label className="field-label">
                <span>Full name</span>
                <input
                  autoComplete="name"
                  className={`input ${errors.fullName ? "input-error" : ""}`}
                  placeholder="e.g. Alex Kim"
                  value={profile.fullName}
                  onChange={event => update("fullName", event.target.value)}
                />
                {errors.fullName && <small className="text-red-600">{errors.fullName}</small>}
              </label>
            )}

            <label className="field-label">
              <span>Work email</span>
              <input
                autoComplete="email"
                type="email"
                className={`input ${errors.email ? "input-error" : ""}`}
                placeholder="you@company.com"
                value={profile.email}
                onChange={event => update("email", event.target.value)}
              />
              {errors.email && <small className="text-red-600">{errors.email}</small>}
            </label>

            {mode === "signup" && (
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="field-label">
                  <span>Company or team</span>
                  <input
                    autoComplete="organization"
                    className={`input ${errors.company ? "input-error" : ""}`}
                    placeholder="Acme Studio"
                    value={profile.company}
                    onChange={event => update("company", event.target.value)}
                  />
                  {errors.company && <small className="text-red-600">{errors.company}</small>}
                </label>

                <label className="field-label">
                  <span>Your role</span>
                  <select
                    className={`input ${errors.role ? "input-error" : ""}`}
                    value={profile.role}
                    onChange={event => update("role", event.target.value)}
                  >
                    <option value="">Select role</option>
                    <option>Product manager</option>
                    <option>Developer</option>
                    <option>Designer</option>
                    <option>Agency owner</option>
                    <option>Client / stakeholder</option>
                    <option>Other</option>
                  </select>
                  {errors.role && <small className="text-red-600">{errors.role}</small>}
                </label>
              </div>
            )}

            <label className="field-label">
              <span>Password</span>
              <span className="relative">
                <input
                  autoComplete={mode === "signup" ? "new-password" : "current-password"}
                  type={showPassword ? "text" : "password"}
                  className={`input pr-11 ${errors.password ? "input-error" : ""}`}
                  placeholder="At least 8 characters"
                  value={password}
                  onChange={event => {
                    setPassword(event.target.value);
                    setErrors({ ...errors, password: "", general: "" });
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </span>
              {errors.password && <small className="text-red-600">{errors.password}</small>}
            </label>

            {errors.general && (
              <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {errors.general}
              </p>
            )}

            {message && (
              <p className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary mt-2 w-full disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "Please wait..."
                : mode === "signup"
                  ? "Create my workspace"
                  : "Sign in"}
              {!loading && <ArrowRight size={17} />}
            </button>
          </form>
        </motion.div>

        <p className="text-center text-xs text-slate-400">
          By continuing, you agree to our Terms and Privacy Policy.
        </p>
      </section>

      <section className="relative hidden overflow-hidden bg-slate-50 p-12 lg:flex lg:flex-col lg:justify-center">
        <div className="hero-grid absolute inset-0" />
        <div className="absolute left-1/3 top-1/4 size-80 rounded-full bg-blue-100 blur-3xl" />

        <div className="relative mx-auto max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3 py-1.5 text-xs font-bold text-blue-700 shadow-sm">
            <Sparkles size={14} /> Your clearer project workflow
          </span>

          <h2 className="mt-7 text-4xl font-bold tracking-[-0.04em] text-slate-950">
            Better briefs start with better context.
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-600">
            Set up your profile once, then move from raw client notes to a development-ready brief with confidence.
          </p>

          <div className="mt-9 space-y-3">
            {[
              "Keep all project requirements organized",
              "Generate focused clarification questions",
              "Export a brief your entire team can trust"
            ].map(item => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm font-semibold text-slate-700 shadow-sm"
              >
                <span className="grid size-8 place-items-center rounded-lg bg-emerald-50 text-emerald-600">
                  <CheckCircle2 size={17} />
                </span>
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
