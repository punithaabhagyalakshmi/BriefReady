import { Building2, Mail, Save, UserRound } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useWorkflow } from "../context/WorkflowContext";

export default function ProfilePage() {
  const { user, saveUser, notify } = useWorkflow();
  const [profile, setProfile] = useState(user!);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    saveUser(profile);
    notify("Your profile details have been saved.");
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <section className="surface-card overflow-hidden">
        <div className="h-28 bg-gradient-to-r from-blue-50 via-sky-50 to-slate-50" />
        <div className="px-5 pb-6 sm:px-8">
          <span className="-mt-10 grid size-20 place-items-center rounded-2xl border-4 border-white bg-gradient-to-br from-blue-600 to-sky-500 text-2xl font-bold text-white shadow-sm">{profile.fullName.split(" ").map(word => word[0]).slice(0, 2).join("").toUpperCase()}</span>
          <h2 className="mt-4 text-xl font-bold">{profile.fullName}</h2>
          <p className="mt-1 text-sm text-slate-500">{profile.role} at {profile.company}</p>
        </div>
      </section>
      <form onSubmit={submit} className="surface-card p-5 sm:p-8">
        <div className="mb-7"><h2 className="text-lg font-bold">Personal details</h2><p className="mt-1 text-sm text-slate-500">These details personalize your BriefReady workspace and are saved on this device.</p></div>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="field-label"><span className="flex items-center gap-2"><UserRound size={15} /> Full name</span><input className="input" value={profile.fullName} onChange={event => setProfile({ ...profile, fullName: event.target.value })} required /></label>
          <label className="field-label"><span className="flex items-center gap-2"><Mail size={15} /> Work email</span><input className="input" type="email" value={profile.email} onChange={event => setProfile({ ...profile, email: event.target.value })} required /></label>
          <label className="field-label"><span className="flex items-center gap-2"><Building2 size={15} /> Company or team</span><input className="input" value={profile.company} onChange={event => setProfile({ ...profile, company: event.target.value })} required /></label>
          <label className="field-label"><span>Your role</span><select className="input" value={profile.role} onChange={event => setProfile({ ...profile, role: event.target.value })} required><option>Product manager</option><option>Developer</option><option>Designer</option><option>Agency owner</option><option>Client / stakeholder</option><option>Other</option></select></label>
        </div>
        <div className="mt-7 flex justify-end"><button className="btn-primary" type="submit"><Save size={17} /> Save changes</button></div>
      </form>
    </div>
  );
}
