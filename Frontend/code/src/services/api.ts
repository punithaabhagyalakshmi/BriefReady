
import type {
  BriefForm,
  Clarification,
  Project,
  Requirement,
} from "../types";
import { supabase } from "../lib/supabase";

const API_URL =
  import.meta.env.VITE_API_URL ??
  (import.meta.env.DEV
    ? "http://127.0.0.1:8000/api"
    : "/api");

async function getAccessToken(): Promise<string> {
  const {
    data: { session },
    error,
  } = await supabase.auth.getSession();

  if (error || !session?.access_token) {
    throw new Error("Please sign in again to continue.");
  }

  return session.access_token;
}

async function request<T>(
  endpoint: string,
  body: unknown
): Promise<T> {
  const token = await getAccessToken();

  const response = await fetch(`${API_URL}${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const result = await response.json().catch(() => null);
    throw new Error(result?.detail || `Request failed (${response.status})`);
  }

  return response.json() as Promise<T>;
}

function toBrief(project: Project): BriefForm {
  return {
    title: project.name,
    client: project.client ?? "",
    description: project.description ?? "",
    category: project.category ?? "",
    audience: project.audience ?? "",
    features: project.features ?? "",
    budget: project.budget ?? "",
    deadline: project.deadline ?? "",
    rawRequirements: project.raw_requirements ?? "",
  };
}

export const api = {
  baseUrl: API_URL,

  async createBrief(brief: BriefForm): Promise<Project> {
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      throw new Error("Please sign in again to continue.");
    }

    const { data, error } = await supabase
      .from("projects")
      .insert({
        user_id: user.id,
        name: brief.title,
        client: brief.client,
        description: brief.description,
        category: brief.category,
        audience: brief.audience,
        features: brief.features,
        budget: brief.budget,
        deadline: brief.deadline || null,
        raw_requirements: brief.rawRequirements,
      })
      .select()
      .single();

    if (error) throw new Error(error.message);

    return data as Project;
  },

  async getProject(projectId: string): Promise<Project> {
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("id", projectId)
      .single();

    if (error) throw new Error(error.message);

    return data as Project;
  },

  async getProjects(): Promise<Project[]> {
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw new Error(error.message);

    return (data ?? []) as Project[];
  },

  async analyzeRequirements(
    brief: BriefForm
  ): Promise<Requirement[]> {
    const result = await request<{ requirements: Requirement[] }>(
      "/analyze",
      brief
    );

    return result.requirements;
  },

  async saveRequirements(
    projectId: string,
    requirements: Requirement[]
  ): Promise<Requirement[]> {
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      throw new Error("Please sign in again to continue.");
    }

    const rows = requirements.map((item, index) => ({
      project_id: projectId,
      user_id: user.id,
      requirement_key: item.id || `requirement-${index + 1}`,
      status: item.status,
      title: item.title,
      original: item.original,
      extracted: item.extracted,
      confidence: item.confidence ?? null,
    }));

    const { data, error } = await supabase
      .from("requirements")
      .upsert(rows, {
        onConflict: "project_id,requirement_key",
      })
      .select();

    if (error) throw new Error(error.message);

    return (data ?? []) as Requirement[];
  },

  async getAnalysis(projectId: string): Promise<Requirement[]> {
    const { data, error } = await supabase
      .from("requirements")
      .select("*")
      .eq("project_id", projectId);

    if (error) throw new Error(error.message);

    return (data ?? []) as Requirement[];
  },

  async submitClarifications(
    projectId: string,
    requirements: Requirement[]
  ): Promise<Clarification[]> {
    const result = await request<{
      clarifications: Clarification[];
    }>("/clarifications", { requirements });

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      throw new Error("Please sign in again to continue.");
    }

    const rows = result.clarifications.map((item, index) => ({
      project_id: projectId,
      user_id: user.id,
      clarification_key: item.id || `clarification-${index + 1}`,
      question: item.question,
      answer: item.answer ?? "",
    }));

    const { data, error } = await supabase
      .from("clarifications")
      .upsert(rows, {
        onConflict: "project_id,clarification_key",
      })
      .select();

    if (error) throw new Error(error.message);

    return (data ?? []) as Clarification[];
  },

  async getClarifications(projectId: string): Promise<Clarification[]> {
    const { data, error } = await supabase
      .from("clarifications")
      .select("*")
      .eq("project_id", projectId);

    if (error) throw new Error(error.message);

    return (data ?? []) as Clarification[];
  },

  async saveClarifications(
    projectId: string,
    items: Clarification[]
  ): Promise<Clarification[]> {
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      throw new Error("Please sign in again to continue.");
    }

    const rows = items.map((item, index) => ({
      project_id: projectId,
      user_id: user.id,
      clarification_key:
        item.clarification_key || item.id || `clarification-${index + 1}`,
      question: item.question,
      answer: item.answer ?? "",
    }));

    const { data, error } = await supabase
      .from("clarifications")
      .upsert(rows, {
        onConflict: "project_id,clarification_key",
      })
      .select();

    if (error) throw new Error(error.message);

    return (data ?? []) as Clarification[];
  },

  async reanalyze(
    requirements: Requirement[],
    clarifications: Clarification[]
  ): Promise<Requirement[]> {
    const result = await request<{ requirements: Requirement[] }>(
      "/reanalyze",
      { requirements, clarifications }
    );

    return result.requirements;
  },
  async saveFinalBrief(
  projectId: string,
  content: Record<string, unknown>
): Promise<void> {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    throw new Error("Please sign in again to continue.");
  }

  const { error } = await supabase
    .from("final_briefs")
    .upsert(
      {
        project_id: projectId,
        user_id: user.id,
        content,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "project_id" }
    );

  if (error) throw new Error(error.message);
},
  toBrief,
};
