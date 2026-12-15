import type { SiteConfig } from "@/content/types";

export const siteConfig: SiteConfig = {
  title: "Field Notebook · Research & Software Portfolio",
  authorName: "Teja",
  notebookStamp: "FIELD NOTEBOOK · VOL. 01",
  tagline: "AI Systems, Narrative Tools & Calm Interactive Software",
  introHeadline: "Notes from an engineer building thoughtful AI systems and quiet software.",
  introLead:
    "I research zero-shot analogical reasoning, design multi-agent creative and oceanographic tools, and craft cozy interactive worlds like Morrow & Mint.",
  heroPrimaryCta: {
    label: "Explore Featured Research",
    href: "/projects/cognitive-cross-pollination",
  },
  heroSecondaryCta: {
    label: "Jump to Selected Work",
    href: "/#selected-work",
  },
  navItems: [
    { label: "Work", href: "/#selected-work" },
    { label: "Experience", href: "/#experience" },
    { label: "Lab", href: "/#lab" },
    { label: "About", href: "/#about" },
    { label: "Contact", href: "/#contact" },
  ],
  deskHotspots: [
    {
      id: "notebook",
      objectName: "Field Notebook",
      label: "Cognitive Cross-Pollination",
      caption: "Solo research on zero-shot structural analogy",
      href: "/projects/cognitive-cross-pollination",
    },
    {
      id: "ocean-map",
      objectName: "Ocean Chart",
      label: "FloatChat",
      caption: "Natural-language exploration of Argo float data",
      href: "/projects/floatchat",
    },
    {
      id: "mini-cafe",
      objectName: "Miniature Café",
      label: "Morrow & Mint",
      caption: "In-development cozy ledger & town sim",
      href: "/projects/morrow-and-mint",
    },
  ],
  about: {
    heading: "About the Practice",
    paragraphs: [
      "I treat software engineering like keeping a well-annotated field notebook: start with clear observations, test ideas against real constraints, and build interfaces that reveal how a system actually thinks.",
      "My work spans solo research on zero-shot cognitive cross-pollination, collaborative AI pipelines for storytelling and oceanography, and small-world product experiments with deliberate tactile craft.",
    ],
    principles: [
      "Make reasoning legible rather than hiding behind black-box magic.",
      "Keep interactive state inspectable, calm, and keyboard-accessible.",
      "Pair rigorous data pipelines with warm, human-scale presentation.",
    ],
  },
  contact: {
    heading: "Open a Margin Note",
    intro:
      "Have a research collaboration, engineering role, or curious software problem in mind? Send a note—optional links appear here as soon as they are published.",
    availabilityNote: "Phase 1 portfolio · Personal contact destinations can be added in src/content/site.ts.",
    links: {
      // Populate any field below when ready; blank fields remain hidden automatically.
      email: "",
      github: "https://github.com/abhinaya2006",
      linkedin: "https://www.linkedin.com/in/teja-abhinayasri-chakka/",
      resume: "",
    },
  },
};
