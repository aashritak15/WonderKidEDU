/**
 * Mock recommendation engine for the homepage chat box.
 *
 * DESIGN-ONLY: this uses simple keyword matching over hardcoded data.
 * To plug in a real API later, keep the `getRecommendations` signature
 * (query in, Promise<Recommendations> out) and replace the body.
 */

export type Category = "Communication" | "Behavior" | "IEP" | "Skills";

export interface InternalResource {
  id: string;
  title: string;
  category: Category;
  benefit: string;
  duration: string; // e.g. "19 min watch" / "6 min read"
  href: string; // internal route
}

export interface ExternalResource {
  site: string;
  description: string;
  href: string;
}

export interface Recommendations {
  query: string;
  internal: InternalResource[];
  external: ExternalResource[];
}

/* ------------------------------------------------------------------ */
/* Wonder Kid EDU resources (ids match routes in /learn/:id)           */
/* ------------------------------------------------------------------ */

const R = {
  iep: {
    id: "iep",
    title: "IEP & 504 Plans: A Parent and Teacher Guide (with Fran Boyle)",
    category: "IEP",
    benefit: "Know your rights and walk into the meeting prepared.",
    duration: "19 min watch",
    href: "/learn/1",
  },
  aacCole: {
    id: "aac-cole",
    title: "Enhancing Communication for AAC Users (with Allie Cole)",
    category: "Communication",
    benefit: "Practical ways to model AAC at home every day.",
    duration: "13 min watch",
    href: "/learn/2",
  },
  assistiveTech: {
    id: "assistive-tech",
    title: "Assistive Technology & AAC",
    category: "Communication",
    benefit: "Compare low- and high-tech tools that give your child a voice.",
    duration: "10 min read",
    href: "/learn/3",
  },
  pecs: {
    id: "pecs",
    title: "Picture Exchange Communication System (PECS)",
    category: "Communication",
    benefit: "Start communicating with pictures in six clear phases.",
    duration: "7 min read",
    href: "/learn/4",
  },
  naturalistic: {
    id: "naturalistic",
    title: "Naturalistic Intervention Strategies",
    category: "Skills",
    benefit: "Turn playtime and routines into learning moments.",
    duration: "6 min read",
    href: "/learn/5",
  },
  fct: {
    id: "fct",
    title: "Modeling & Functional Communication Training",
    category: "Behavior",
    benefit: "Replace challenging behavior with a way to ask for what they need.",
    duration: "10 min read",
    href: "/learn/6",
  },
  taskAnalysis: {
    id: "task-analysis",
    title: "Task Analysis",
    category: "Skills",
    benefit: "Break everyday tasks like handwashing into small, teachable steps.",
    duration: "6 min read",
    href: "/learn/7",
  },
  rir: {
    id: "rir",
    title: "Response Interruption & Redirection (RIR)",
    category: "Behavior",
    benefit: "Gently redirect repetitive behaviors toward something useful.",
    duration: "6 min read",
    href: "/learn/8",
  },
  reinforcement: {
    id: "reinforcement",
    title: "Reinforcement",
    category: "Behavior",
    benefit: "Use rewards that build skills without creating dependence.",
    duration: "6 min read",
    href: "/learn/9",
  },
  prompting: {
    id: "prompting",
    title: "Prompting Techniques for Skill Acquisition",
    category: "Skills",
    benefit: "Give just enough help, then fade it as your child grows.",
    duration: "5 min read",
    href: "/learn/10",
  },
} satisfies Record<string, InternalResource>;

/* ------------------------------------------------------------------ */
/* Outside resources                                                   */
/* ------------------------------------------------------------------ */

const X = {
  understood: {
    site: "Understood.org",
    description: "Plain-language guides for families on learning and thinking differences.",
    href: "https://www.understood.org/",
  },
  understoodIep: {
    site: "Understood.org",
    description: "An IEP meeting checklist and sample parent concerns letter.",
    href: "https://www.understood.org/en/articles/the-iep-meeting-an-overview",
  },
  childMind: {
    site: "Child Mind Institute",
    description: "Expert articles on behavior, anxiety and development.",
    href: "https://childmind.org/",
  },
  wrightslaw: {
    site: "Wrightslaw",
    description: "Special education law and advocacy explained for parents.",
    href: "https://www.wrightslaw.com/",
  },
  asha: {
    site: "ASHA",
    description: "What AAC is and how speech-language pathologists support it.",
    href: "https://www.asha.org/public/speech/disorders/aac/",
  },
  pbis: {
    site: "PBIS.org",
    description: "Positive Behavioral Interventions & Supports: tools for home and school.",
    href: "https://www.pbis.org/",
  },
  afirm: {
    site: "AFIRM Modules",
    description: "Free step-by-step modules on evidence-based practices.",
    href: "https://afirm.fpg.unc.edu/",
  },
} satisfies Record<string, ExternalResource>;

/* ------------------------------------------------------------------ */
/* Keyword topics, checked in order; first match wins                  */
/* ------------------------------------------------------------------ */

interface Topic {
  keywords: string[];
  internal: InternalResource[];
  external: ExternalResource[];
}

const TOPICS: Topic[] = [
  {
    keywords: ["iep", "504", "school meeting", "meeting", "accommodation", "evaluation"],
    internal: [R.iep, R.taskAnalysis, R.prompting],
    external: [X.understoodIep, X.wrightslaw, X.childMind],
  },
  {
    keywords: [
      "aac", "nonverbal", "non-verbal", "communicat", "speech", "talk", "words",
      "pecs", "device", "tablet", "language",
    ],
    internal: [R.aacCole, R.assistiveTech, R.pecs],
    external: [X.asha, X.understood, X.childMind],
  },
  {
    keywords: [
      "reward", "reinforce", "motivat", "praise", "token", "sticker",
    ],
    internal: [R.reinforcement, R.prompting, R.fct],
    external: [X.pbis, X.afirm, X.childMind],
  },
  {
    keywords: [
      "behavior", "behaviour", "tantrum", "meltdown", "hitting", "aggress",
      "stimming", "repetitive", "redirect", "outburst", "pbis",
    ],
    internal: [R.fct, R.rir, R.reinforcement],
    external: [X.pbis, X.childMind, X.understood],
  },
  {
    keywords: [
      "skill", "everyday", "routine", "dress", "brush", "wash", "toilet",
      "potty", "chore", "independen", "task", "prompt", "teach", "play",
    ],
    internal: [R.taskAnalysis, R.prompting, R.naturalistic],
    external: [X.afirm, X.understood, X.childMind],
  },
];

const DEFAULT_TOPIC: Omit<Topic, "keywords"> = {
  internal: [R.iep, R.aacCole, R.reinforcement],
  external: [X.understood, X.childMind],
};

const MOCK_LATENCY_MS = 1000;

export async function getRecommendations(query: string): Promise<Recommendations> {
  const q = query.toLowerCase();
  const topic = TOPICS.find((t) => t.keywords.some((k) => q.includes(k))) ?? DEFAULT_TOPIC;

  await new Promise((resolve) => setTimeout(resolve, MOCK_LATENCY_MS));

  return { query, internal: topic.internal, external: topic.external };
}
