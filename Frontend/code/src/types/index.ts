
export type RequirementStatus = "confirmed" | "unclear" | "missing";

export type BriefForm = {
  title: string;
  client: string;
  description: string;
  category: string;
  audience: string;
  features: string;
  budget: string;
  deadline: string;
  rawRequirements: string;
};

export type Project = {
  id: string;
  user_id: string;
  name: string;
  client: string | null;
  description: string | null;
  category: string | null;
  audience: string | null;
  features: string | null;
  budget: string | null;
  deadline: string | null;
  raw_requirements: string | null;
  status: string;
  created_at: string;
  updated_at: string;
};

export type Requirement = {
  id: string;
  requirement_key?: string;
  project_id?: string;
  user_id?: string;
  status: RequirementStatus;
  title: string;
  original: string;
  extracted: string;
  confidence?: number;
};

export type Clarification = {
  id: string;
  clarification_key?: string;
  project_id?: string;
  user_id?: string;
  question: string;
  answer: string;
};

export type UserProfile = {
  fullName: string;
  email: string;
  company: string;
  role: string;
};
