
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { BriefForm, Clarification, UserProfile } from "../types";
import { supabase } from "../lib/supabase";

type Toast = { message: string; tone: "success" | "error" } | null;

const emptyBrief: BriefForm = {
  title: "",
  client: "",
  description: "",
  category: "",
  audience: "",
  features: "",
  budget: "",
  deadline: "",
  rawRequirements: "",
};

type WorkflowValue = {
  brief: BriefForm;
  setBrief: (brief: BriefForm) => void;
  clarifications: Clarification[];
  setClarifications: (items: Clarification[]) => void;
  toast: Toast;
  notify: (message: string, tone?: "success" | "error") => void;
  user: UserProfile | null;
  authLoading: boolean;
  saveUser: (profile: UserProfile) => void;
  logout: () => Promise<void>;
};

const WorkflowContext = createContext<WorkflowValue | null>(null);

export function WorkflowProvider({ children }: { children: ReactNode }) {
  const [brief, setBrief] = useState<BriefForm>(emptyBrief);
  const [clarifications, setClarifications] = useState<Clarification[]>([]);
  const [toast, setToast] = useState<Toast>(null);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        const metadata = session.user.user_metadata ?? {};

        const profile: UserProfile = {
          fullName: metadata.full_name ?? "",
          email: session.user.email ?? "",
          company: metadata.company ?? "",
          role: metadata.role ?? "",
        };

        setUser(profile);
        window.localStorage.setItem(
          "briefready-user",
          JSON.stringify(profile)
        );
      } else {
        setUser(null);
        setBrief(emptyBrief);
        setClarifications([]);
        window.localStorage.removeItem("briefready-user");
      }

      setAuthLoading(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const notify = (message: string, tone: "success" | "error" = "success") => {
    setToast({ message, tone });
    window.setTimeout(() => setToast(null), 3200);
  };

  const saveUser = (profile: UserProfile) => {
    window.localStorage.setItem("briefready-user", JSON.stringify(profile));
    setUser(profile);
  };

  const logout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      notify("Unable to sign out. Please try again.", "error");
      return;
    }

    setUser(null);
    setBrief(emptyBrief);
    setClarifications([]);
    window.localStorage.removeItem("briefready-user");
  };

  const value = useMemo(
    () => ({
      brief,
      setBrief,
      clarifications,
      setClarifications,
      toast,
      notify,
      user,
      authLoading,
      saveUser,
      logout,
    }),
    [brief, clarifications, toast, user, authLoading]
  );

  return (
    <WorkflowContext.Provider value={value}>
      {children}
    </WorkflowContext.Provider>
  );
}

export function useWorkflow() {
  const context = useContext(WorkflowContext);

  if (!context) {
    throw new Error("useWorkflow must be used within WorkflowProvider");
  }

  return context;
}
