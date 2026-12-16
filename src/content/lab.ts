import type { LabExperiment } from "@/content/types";

export const labExperiments: LabExperiment[] = [
  {
    id: "quantum-state-visualizer",
    fieldCode: "LAB-01",
    title: "Quantum State Visualizer",
    statusBadge: "Interactive Study",
    summary:
      "Compact visual sandbox exploring single-qubit rotations, Bloch sphere intuition, and measurement probability shifts step by step.",
    focusArea: "Physics & Visual Math",
    technologies: ["TypeScript", "SVG Geometry", "Linear Algebra"],
    links: {
      live: "",
      repo: "https://github.com/abhinaya249/Quantum_State_Visualizer",
    },
  },
  {
    id: "fake-news-stance-detection",
    fieldCode: "LAB-02",
    title: "Fake News & Stance Detection",
    statusBadge: "NLP Experiment",
    summary:
      "Headline-versus-body stance classification pipeline comparing claim agreement, contradiction, and unrelated framing across news corpora.",
    focusArea: "Natural Language Processing",
    technologies: ["Python", "Transformers", "Scikit-Learn"],
    links: {
      live: "",
      repo: "",
    },
  },
  {
    id: "billtracker",
    fieldCode: "LAB-04",
    title: "BillTracker",
    statusBadge: "Side Project",
    summary: "A tool I built for my roommates to track our electricity bills and see how much we’re paying.",
    focusArea: "Shared Household",
    technologies: [],
    links: { live: "http://localhost:3000/" },
  },
];
