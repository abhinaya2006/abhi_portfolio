import type { BeyondTechStory, ExperienceItem, TechGroup } from "@/content/types";

export const experienceTimeline: ExperienceItem[] = [
  {
    id: "exp-qualizeal",
    period: "Current Internship",
    role: "AI Developer Intern",
    organization: "Qualizeal",
    summary:
      "I work on Agentic QMentisAI, an AI-powered quality engineering platform. I work with webhooks from Jira and Azure DevOps (ADO) to connect events from those tools to automated workflows. I also work on retrieval-augmented generation (RAG) and AI agents to help AI features retrieve relevant context.",
    tags: ["Jira Webhooks", "Azure DevOps Webhooks", "RAG", "AI Agents"],
  },
  {
    id: "exp-research",
    period: "Current Focus",
    role: "Independent AI & Systems Researcher",
    organization: "Field Notebook Lab",
    summary:
      "Leading solo research on zero-shot cognitive cross-pollination alongside creative and scientific interactive tooling.",
    tags: ["Zero-Shot Reasoning", "Interpretability", "Prototyping"],
  },
  {
    id: "exp-collab",
    period: "Collaborative Systems",
    role: "Full-Stack & Applied AI Engineer",
    organization: "Multi-Disciplinary Builds",
    summary:
      "Built continuity-checked screenplay generation workflows, geospatial ocean-float query tools, and sustainability trackers.",
    tags: ["State Tracking", "Data Pipelines", "Product UI"],
  },
  {
    id: "exp-craft",
    period: "Ongoing Craft",
    role: "Interactive World & UI Builder",
    organization: "Morrow & Mint & Visual Lab",
    summary:
      "Designing tactile, accessible web experiences—pairing SVG illustration, crisp typography, and calm stateful interfaces.",
    tags: ["Next.js", "TypeScript", "Design Systems"],
  },
];

export const beyondTechStories: BeyondTechStory[] = [
  {
    id: "qualizeal-team-outing",
    title: "Team Outing Organizer & Anchor · Qualizeal",
    summary:
      "I helped organize a resort outing for nearly 120 colleagues, from planning the trip to running activities on the day. I was one of the main anchors for the games and built the Secret Messages website in one day so colleagues could share messages as part of the event.",
    links: {
      live: "https://secret-msg-orpin.vercel.app/",
      repo: "https://github.com/abhinaya2006/Secret_msg",
    },
    linkLabels: { live: "Open Secret Messages", repo: "View Repository" },
  },
  {
    id: "qe-conclave-testimonials",
    title: "Testimonials Team Volunteer · QE Conclave 2026",
    summary:
      "I volunteered with the Testimonials Team, where I welcomed speakers from multiple companies, guided them to the testimonial room, and helped capture their perspectives on quality engineering. Speaking with people across the QE community taught me how to make guests feel comfortable and give them room to share their experiences.",
  },
];

export const technologyMap: TechGroup[] = [
  {
    id: "ai-reasoning",
    category: "AI Reasoning & NLP",
    description: "Structured prompting, state-aware generation, and stance classification.",
    items: [
      {
        name: "Zero-Shot Analogy & Structured Prompting",
        linkedProjects: [
          {
            label: "Cognitive Cross-Pollination",
            href: "/projects/cognitive-cross-pollination",
          },
        ],
      },
      {
        name: "State-Tracked Narrative Generation",
        linkedProjects: [
          {
            label: "Screenplay Generator",
            href: "/projects/screenplay-generator",
          },
        ],
      },
      {
        name: "Natural Language Stance & Retrieval",
        linkedProjects: [
          { label: "FloatChat", href: "/projects/floatchat" },
          { label: "Lab · Stance Detection", href: "/#lab" },
        ],
      },
    ],
  },
  {
    id: "frontend-craft",
    category: "Interface & Interactive Craft",
    description: "Editorial layouts, accessible controls, and illustrated components.",
    items: [
      {
        name: "Next.js, TypeScript & Tailwind CSS",
        linkedProjects: [
          { label: "Momentum", href: "/projects/momentum" },
          { label: "Morrow & Mint", href: "/projects/morrow-and-mint" },
          { label: "Cognitive Cross-Pollination", href: "/projects/cognitive-cross-pollination" },
        ],
      },
      {
        name: "SVG Illustration & Visual Math",
        linkedProjects: [
          { label: "Morrow & Mint", href: "/projects/morrow-and-mint" },
          { label: "Lab · Quantum Visualizer", href: "/#lab" },
        ],
      },
    ],
  },
  {
    id: "data-systems",
    category: "Data & Domain Pipelines",
    description: "Turning messy real-world datasets into legible summaries.",
    items: [
      {
        name: "Python, Geospatial & Telemetry Querying",
        linkedProjects: [
          { label: "FloatChat", href: "/projects/floatchat" },
          { label: "Momentum", href: "/projects/momentum" },
        ],
      },
      {
        name: "Verification Ledgers & Diff Checks",
        linkedProjects: [
          { label: "Screenplay Generator", href: "/projects/screenplay-generator" },
          { label: "Morrow & Mint", href: "/projects/morrow-and-mint" },
        ],
      },
    ],
  },
];
