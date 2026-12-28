export const site = {
  name: "Shivam Tiwari",
  subtitle: "Software Developer & AI Engineer",
  location: "Mumbai",
  email: "shivam810414@gmail.com",
  github: "https://github.com/tiwarishivam-pixel",
  linkedin: "https://www.linkedin.com/in/shivamtiwaridev",
  x: "https://x.com/ig_shivamtiwari",
  xHandle: "@ig_shivamtiwari",
  resume: "/resume/Shivam_Tiwari_Resume.pdf",
  portrait: "/images/portrait.jpg",
  heroBio:
    "Focused on building production-grade AI systems, scalable SaaS products, and high-impact automation workflows (Next.js, TypeScript, FastAPI, LangGraph, n8n, etc.).",
  about: [
    "I am a final-year B.Tech Computer Engineering student at the University of Mumbai, and I build end-to-end products from idea to production. I specialize in AI systems, automation, and scalable web platforms.",
    "My work spans LLM applications, retrieval pipelines, agent workflows, and full-stack SaaS. I build document-grounded assistants, tool-using agents, and products that connect a clear interface with a reliable backend.",
    "I care about lean delivery: production-grade architecture, measurable automation, and software that reduces operational overhead.",
  ],
};

export const navItems = [
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/#skills", label: "Skills" },
  { href: "/#experience", label: "Experience" },
  { href: "/#contact", label: "Contact" },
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
  detail: string[];
  tech: string[];
  image?: string;
  placeholder: string;
  /**
   * Demo video for the project page.
   * Leave empty until a video exists. Use a site path such as "/videos/senri-ai.mp4"
   * or a full URL. When empty, the page shows the screenshot or placeholder.
   */
  video?: string;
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
    detail: [
      "DocScope RAG is a multi-document assistant for PDFs and contracts.",
      "It combines BM25 and ChromaDB search, FlashRank re-ranking, LangGraph routing, and retrieval faithfulness evaluation.",
    ],
    tech: ["Python", "LangGraph", "ChromaDB", "BM25", "RAG"],
    image: "/projects/placeholder-rag.svg",
    placeholder: "RAG",
    video: "",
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
    detail: [
      "SmileCare Speed-to-Lead recovers missed calls for a dental clinic.",
      "It sends an instant text-back, qualifies the lead with LangGraph, books IST slots, and shows the pipeline in a Next.js dashboard over FastAPI.",
    ],
    tech: ["Next.js", "FastAPI", "LangGraph", "Twilio", "SQLite"],
    image: "/projects/placeholder-speed.svg",
    placeholder: "STL",
    video: "",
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
    detail: [
      "Care Conversation Simulator is hands-free voice practice for respectful care conversations with a fictional resident.",
      "It uses local speech recognition, optional Claude interpretation, and evidence-based feedback.",
    ],
    tech: ["Next.js", "Web Speech API", "Claude", "TypeScript"],
    image: "/projects/placeholder-care.svg",
    placeholder: "CARE",
    video: "",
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
    detail: [
      "Senri AI is an AI career intelligence platform with resume optimization, mock interviews, and contextual career guidance.",
      "It was built as the Error 404 hackathon project.",
    ],
    tech: ["JavaScript", "LLM workflows", "Agentic automation"],
    image: "/projects/senri.png",
    placeholder: "SENRI",
    video: "",
    liveUrl: "https://senri-ai-final.vercel.app",
    githubUrl: "https://github.com/tiwarishivam-pixel/senri-ai",
    sourceNote:
      "GitHub repo senri-ai. Live demo confirmed at senri-ai-final.vercel.app.",
  },
  {
    slug: "launchlab",
    title: "LaunchLab",
    category: "Full-Stack SaaS",
    description:
      "Text-to-app platform that turns natural language prompts into live React interfaces, with iterative editing, preview, and refinement.",
    detail: [
      "LaunchLab turns natural language prompts into live React interfaces.",
      "The flow supports iterative editing, preview, and refinement.",
    ],
    tech: ["Next.js", "TypeScript", "Claude", "Prisma", "PostgreSQL"],
    image: "/projects/launchlab.png",
    placeholder: "LAB",
    video: "",
    liveUrl: "https://launchlab-v2.vercel.app",
    sourceNote:
      "Public profile, local launchlab-v2 README, and live site launchlab-v2.vercel.app. No public GitHub repository named LaunchLab was found.",
  },
  {
    slug: "dinescan",
    title: "DineScan",
    category: "Full-Stack SaaS",
    description:
      "QR menu and table ordering for restaurants. Guests order from a table link, track kitchen status, and staff manage orders from kitchen and admin views.",
    detail: [
      "DineScan is QR menu and table ordering for restaurants.",
      "Guests order from a table link and track kitchen status. Staff manage orders from kitchen and admin views.",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind", "Supabase", "LangGraph"],
    image: "/projects/placeholder-dine.svg",
    placeholder: "DINE",
    video: "",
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
    detail: [
      "Spooky is an open-source Windows assistant.",
      "It points to on-screen controls, teaches on a whiteboard, and explains interactive 3D models. It uses your own Anthropic API key.",
    ],
    tech: ["Python", "PySide6", "Anthropic", "Voice"],
    image: "/projects/spooky-site.png",
    placeholder: "SPK",
    video: "",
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
    detail: [
      "Taal Paper is a local paper trading simulator for Indian equities and index derivatives.",
      "It includes candlestick charts, option strategies, and virtual portfolios.",
    ],
    tech: ["Python", "SQLite", "JavaScript", "Canvas"],
    image: "/projects/paper-trading.png",
    placeholder: "TAAL",
    video: "",
    githubUrl: "https://github.com/tiwarishivam-pixel/paper-trading",
    sourceNote:
      "README and GitHub description for tiwarishivam-pixel/paper-trading. Runs locally; no Vercel demo.",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export const skills = [
  "TypeScript",
  "JavaScript",
  "Python",
  "Next.js",
  "React",
  "FastAPI",
  "Node.js",
  "LangGraph",
  "LangChain",
  "RAG",
  "n8n",
  "PostgreSQL",
  "Prisma",
  "Supabase",
  "Redis",
  "Docker",
  "Tailwind",
  "Claude",
  "OpenAI",
  "Twilio",
];

export const experience = [
  {
    role: "Software Engineering Intern",
    org: "Buddy2Buddy Services Pvt. Ltd.",
    period: "Jan 2026 — Present",
    detail:
      "Building the web and mobile MVP on a shared backend, with Next.js for the public site and admin panel, plus payments, authentication, and role-based accounts.",
  },
  {
    role: "Machine Learning Intern",
    org: "Edunet Foundation",
    period: "Jun 2025 — Aug 2025",
    detail:
      "Built, trained, and evaluated machine learning models in Python, including data cleaning, tuning, and documented results.",
  },
];

export const education = {
  school: "Shree L. R. Tiwari College of Engineering, University of Mumbai",
  degree: "B.Tech in Computer Engineering",
  period: "2023 — 2027",
  detail: "CGPA 8.4 / 10",
};

export const hackathons = [
  {
    name: "Error 404 Hackathon",
    result: "Winner",
    place: "Jai Hind College, Mumbai",
    date: "December 10–11, 2025",
    description:
      "Won Error 404 by building Senri AI, an AI career development platform for assessments, resume analysis, interview practice, and personalized learning insights.",
  },
  {
    name: "TechCrafters Hackathon",
    result: "Winner",
    place: "SLRTCE, Mumbai",
    date: "Confirmed by Shivam Tiwari",
    description:
      "Winner of the TechCrafters Hackathon.",
  },
  {
    name: "Mumbai Hacks",
    result: "Top 50",
    place: "Mumbai",
    date: "October 29, 2025",
    description:
      "Top 50 at Mumbai Hacks. Built a multi-agent AI platform that simulates expert investors to guide new investors through stock-market decisions.",
  },
];

export const openSource = {
  heading: "Open Source",
  body: "Active open-source contributions are starting soon. Current public work, experiments, and project history live on GitHub.",
  href: "https://github.com/tiwarishivam-pixel",
};
