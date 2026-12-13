import type { BriefForm, Clarification, Requirement } from "../types";

export const starterBrief: BriefForm = {
  title: "Acme Customer Portal",
  client: "Acme Industries",
  description: "A self-service portal that helps customers manage orders and support requests.",
  category: "Web application",
  audience: "Existing Acme customers and account administrators",
  features: "Secure login, order tracking, support tickets, account management",
  budget: "$20,000 – $35,000",
  deadline: "2025-08-29",
  rawRequirements:
    "We need a clean customer portal where users can log in, see their recent orders and contact support. It should feel fast and work well on phones. Our team may also need reports, but we have not decided which ones.",
};

export const requirements: Requirement[] = [
  {
    id: "r1",
    status: "confirmed",
    title: "Secure customer authentication",
    original: "users can log in",
    extracted: "Registered customers must be able to securely sign in and access a private account.",
    confidence: 96,
  },
  {
    id: "r2",
    status: "confirmed",
    title: "Order history",
    original: "see their recent orders",
    extracted: "Customers can view a chronological list of recent orders and their current status.",
    confidence: 94,
  },
  {
    id: "r3",
    status: "confirmed",
    title: "Responsive experience",
    original: "work well on phones",
    extracted: "The portal must support responsive layouts for mobile, tablet, and desktop.",
    confidence: 91,
  },
  {
    id: "r4",
    status: "unclear",
    title: "Performance expectations",
    original: "It should feel fast",
    extracted: "Page response and loading performance targets require measurable thresholds.",
    confidence: 68,
  },
  {
    id: "r5",
    status: "unclear",
    title: "Internal reporting",
    original: "Our team may also need reports",
    extracted: "Internal stakeholders may require operational or customer activity reports.",
    confidence: 61,
  },
  {
    id: "r6",
    status: "missing",
    title: "User roles and permissions",
    original: "No role definitions provided",
    extracted: "Define customer, account administrator, support, and internal staff access levels.",
  },
  {
    id: "r7",
    status: "missing",
    title: "Support response workflow",
    original: "contact support",
    extracted: "Specify ticket priorities, status options, notifications, and response targets.",
  },
];

export const initialClarifications: Clarification[] = [
  { id: "q1", question: "What page-load time should the portal target under normal traffic?", answer: "" },
  { id: "q2", question: "Which reports should internal teams be able to view or export?", answer: "" },
  { id: "q3", question: "Which user roles are required, and what can each role access?", answer: "" },
  { id: "q4", question: "Should customers receive email notifications when a support ticket changes?", answer: "" },
];

export const recentBriefs = [
  { id: "1", title: "Acme Customer Portal", client: "Acme Industries", category: "Web app", status: "In analysis", date: "Today" },
  { id: "2", title: "Retail Inventory Mobile App", client: "North & Pine", category: "Mobile app", status: "Clarifying", date: "Yesterday" },
  { id: "3", title: "Healthcare Booking Platform", client: "Vera Health", category: "Web app", status: "Completed", date: "May 18" },
  { id: "4", title: "Marketing Site Refresh", client: "Orbit Labs", category: "Website", status: "Completed", date: "May 15" },
];
