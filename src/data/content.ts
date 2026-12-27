export const site = {
  name: "Shivam Tiwari",
  subtitle: "Software Developer & AI Engineer",
  location: "Mumbai",
  github: "https://github.com/tiwarishivam-pixel",
  x: "https://x.com/_shivamtiwari9",
  xHandle: "@_shivamtiwari9",
  portrait: "/images/portrait.jpg",
  heroBio:
    "Focused on building production-grade AI systems, scalable SaaS products, and high-impact automation workflows (Next.js, TypeScript, FastAPI, LangGraph, n8n, etc.).",
  about: [
    "I am a full-time freelance developer who builds end-to-end products from idea to production. I specialize in AI systems, automation, and scalable web platforms.",
    "My work spans LLM applications, retrieval pipelines, agent workflows, and full-stack SaaS. I partner with startups and businesses to ship products that connect a clear interface with a reliable backend.",
    "I care about lean delivery: production-grade architecture, measurable automation, and software that reduces operational overhead.",
  ],
};

export const navItems = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
] as const;

export type ProjectCategory =
  | "AI / RAG / Automation"
  | "Full-Stack SaaS"
  | "Tools & Utilities";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  description: string;
  tech: string[];
  image?: string;
  placeholder: string;
  liveUrl?: string;
  githubUrl?: string;
  sourceNote: string;
};

export const projects: Project[] = [
  {
    slug: "docscope-rag",
    title: "DocScope RAG",
    category: "AI / RAG / Automation",
    description:
      "Multi-document PDF and contract assistant with hybrid BM25 + ChromaDB search, FlashRank re-ranking, LangGraph routing, and retrieval faithfulness evaluation.",
    tech: ["Python", "LangGraph", "ChromaDB", "BM25", "RAG"],
    image: "/projects/placeholder-rag.svg",
    placeholder: "RAG",
    githubUrl: "https://github.com/tiwarishivam-pixel/docscope-rag",
    sourceNote:
      "GitHub description for tiwarishivam-pixel/docscope-rag. No Vercel homepage is published.",
  },
  {
    slug: "speed-to-lead",
    title: "SmileCare Speed-to-Lead",
    category: "AI / RAG / Automation",
    description:
      "Missed-call recovery for a dental clinic. Instant text-back, LangGraph lead qualification, IST slot booking, and a Next.js dashboard over FastAPI.",
    tech: ["Next.js", "FastAPI", "LangGraph", "Twilio", "SQLite"],
    image: "/projects/placeholder-speed.svg",
    placeholder: "STL",
    githubUrl: "https://github.com/tiwarishivam-pixel/speed-to-lead",
    sourceNote:
      "README and GitHub description for tiwarishivam-pixel/speed-to-lead.",
  },
  {
    slug: "care-conversation-simulator",
    title: "Care Conversation Simulator",
    category: "AI / RAG / Automation",
    description:
      "Hands-free voice practice for respectful care conversations with a fictional resident. Local speech recognition, optional Claude interpretation, and evidence-based feedback.",
    tech: ["Next.js", "Web Speech API", "Claude", "TypeScript"],
    image: "/projects/placeholder-care.svg",
    placeholder: "CARE",
    githubUrl: "https://github.com/tiwarishivam-pixel/care-conversation-simulator",
    sourceNote:
      "GitHub description plus local README. The public GitHub repo is currently empty.",
  },
  {
    slug: "senri-ai",
    title: "Senri AI",
    category: "Full-Stack SaaS",
    description:
      "AI career intelligence platform with resume optimization, mock interviews, and contextual career guidance. Built as the Error 404 hackathon project.",
    tech: ["JavaScript", "LLM workflows", "Agentic automation"],
    image: "/projects/senri.png",
    placeholder: "SENRI",
    liveUrl: "https://senri-ai-final.vercel.app",
    githubUrl: "https://github.com/tiwarishivam-pixel/senri-ai",
    sourceNote:
      "GitHub repo senri-ai. Live demo confirmed at senri-ai-final.vercel.app. Listed homepage placement-ai-chi.vercel.app currently returns 404.",
  },
  {
    slug: "launchlab",
    title: "LaunchLab",
    category: "Full-Stack SaaS",
    description:
      "Text-to-app platform that turns natural language prompts into live React interfaces, with iterative editing, preview, and refinement.",
    tech: ["Next.js", "TypeScript", "Claude", "Prisma", "PostgreSQL"],
    image: "/projects/launchlab.png",
    placeholder: "LAB",
    liveUrl: "https://launchlab-v2.vercel.app",
    githubUrl: "https://github.com/tiwarishivam-pixel",
    sourceNote:
      "Public profile, local launchlab-v2 README, and live site launchlab-v2.vercel.app. No public GitHub repository named LaunchLab was found.",
  },
  {
    slug: "dinescan",
    title: "DineScan",
    category: "Full-Stack SaaS",
    description:
      "QR menu and table ordering for restaurants. Guests order from a table link, track kitchen status, and staff manage orders from kitchen and admin views.",
    tech: ["Next.js", "TypeScript", "Tailwind", "Supabase", "LangGraph"],
    placeholder: "DINE",
    githubUrl: "https://github.com/tiwarishivam-pixel/dineScan",
    sourceNote:
      "README for tiwarishivam-pixel/dineScan. No homepage is set. dinescan.vercel.app is a different product and was not used.",
  },
  {
    slug: "spooky",
    title: "Spooky for Windows",
    category: "Tools & Utilities",
    description:
      "Open-source Windows assistant that points to on-screen controls, teaches on a whiteboard, and explains interactive 3D models. Bring your own Anthropic API key.",
    tech: ["Python", "PySide6", "Anthropic", "Voice"],
    image: "/projects/spooky-site.png",
    placeholder: "SPK",
    liveUrl: "https://getspooky.vercel.app",
    githubUrl: "https://github.com/tiwarishivam-pixel/spooky-windows",
    sourceNote:
      "GitHub README, homepage getspooky.vercel.app, and repository description.",
  },
  {
    slug: "taal-paper",
    title: "Taal Paper",
    category: "Tools & Utilities",
    description:
      "Local paper trading simulator for Indian equities and index derivatives, with candlestick charts, option strategies, and virtual portfolios.",
    tech: ["Python", "SQLite", "JavaScript", "Canvas"],
    image: "/projects/paper-trading.png",
    placeholder: "TAAL",
    githubUrl: "https://github.com/tiwarishivam-pixel/paper-trading",
    sourceNote:
      "README and GitHub description for tiwarishivam-pixel/paper-trading. Runs locally; no Vercel demo.",
  },
];

export const skills = [
  "TypeScript",
  "Next.js",
  "Python",
  "LangGraph",
  "n8n",
  "FastAPI",
  "PostgreSQL",
  "Docker",
  "React",
  "React Native",
  "Prisma",
  "Tailwind",
  "Supabase",
  "SQLite",
  "MongoDB",
  "Twilio",
  "LangChain",
  "ChromaDB",
  "Node.js",
  "Claude",
];

export const experience = [
  {
    role: "Founder & Full Stack Developer",
    org: "Buddy2Buddy",
    period: "2026 — Present",
    detail:
      "Building the product end to end, from interface and backend architecture to AI-assisted workflows.",
  },
  {
    role: "Software Developer & AI Automation Engineer",
    org: "Freelance",
    period: "2024 — Present",
    detail:
      "Delivering SaaS products, mobile and web apps, and automation systems for startups and businesses.",
  },
  {
    role: "Full Stack Developer",
    org: "Shantabai",
    period: "2025",
    detail: "Full-stack product development listed on the public profile.",
  },
  {
    role: "Software Engineering Intern",
    org: "Compozant",
    period: "Dec 2024 — Jan 2025",
    detail: "Software engineering internship, including Android assignment work.",
  },
];

export const hackathons = [
  {
    name: "Error 404 Hackathon",
    result: "Winner",
    place: "Jai Hind College, Mumbai",
    date: "December 10–11, 2025",
    description:
      "Won Error 404 by building Senri, an AI career development platform for assessments, resume analysis, interview practice, and personalized learning insights.",
    source: "Public profile, LinkedIn post, and Unstop event listing",
  },
  {
    name: "Mumbai Hacks",
    result: "Participant",
    place: "Mumbai",
    date: "October 29, 2025",
    description:
      "Built a multi-agent AI platform that simulates expert investors to guide new investors through stock-market decisions. A Top 50 finish is listed on the public profile and was not independently confirmed.",
    source: "Public profile; independent Top 50 listing not found",
  },
];

export const openSource = {
  heading: "Open Source",
  body: "Active open-source contributions are starting soon. Current public work, experiments, and project history live on GitHub.",
  href: "https://github.com/tiwarishivam-pixel",
};
