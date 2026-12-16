export type ProjectSlug =
  | "cognitive-cross-pollination"
  | "screenplay-generator"
  | "floatchat"
  | "momentum"
  | "morrow-and-mint"
  | "duende";

export type ProjectCategory = "featured-research" | "selected-work" | "in-development";

export type CoverIllustrationKind =
  | "notebook-analogy"
  | "screenplay-script"
  | "ocean-floats"
  | "momentum-grid"
  | "morrow-cafe"
  | "beverage-study";

export interface ProjectLinks {
  live?: string;
  repo?: string;
  paper?: string;
  demo?: string;
}

export interface ProjectAsset {
  /** Leave empty to render the intentional illustrated cover placeholder. */
  src: string;
  alt: string;
  caption?: string;
  placeholderNote: string;
}

export interface AnalogyStep {
  stepNumber: number;
  label: string;
  title: string;
  domainTag: string;
  summary: string;
  artifactText: string;
  takeaway: string;
}

export interface ContinuityExample {
  sampleBadge: string;
  sceneHeading: string;
  issueSummary: string;
  beforeLabel: string;
  beforeLines: string[];
  afterLabel: string;
  afterLines: string[];
  trackedState: Array<{ key: string; value: string }>;
}

export interface OceanQueryDemo {
  sampleBadge: string;
  question: string;
  filtersApplied: string[];
  responseHeadline: string;
  responseBody: string;
  provenanceSteps: string[];
}

export interface PlatformFeature {
  id: string;
  title: string;
  summary: string;
  metricLabel: string;
  metricValue: string;
}

export interface PlatformOverview {
  sampleBadge: string;
  architectureSummary: string;
  modules: string[];
  features: PlatformFeature[];
}

export interface BuildJournalEntry {
  entryId: string;
  dateLabel: string;
  title: string;
  note: string;
  moodTag: string;
}

export interface ConceptCarouselSlide {
  id: string;
  tabLabel: string;
  title: string;
  previewBadge: string;
  description: string;
  illustrationKind: "cafe-spending" | "town-ledger";
  sampleRows: Array<{
    item: string;
    category: string;
    amount: string;
  }>;
  footerNote: string;
}

export interface MorrowShowcase {
  statusLabel: string;
  journalTitle: string;
  buildJournal: BuildJournalEntry[];
  carouselTitle: string;
  carouselSubtitle: string;
  conceptSlides: ConceptCarouselSlide[];
}

export type ProjectShowcase =
  | {
      kind: "analogy-walkthrough";
      sectionTitle: string;
      sectionSubtitle: string;
      steps: AnalogyStep[];
    }
  | {
      kind: "continuity-compare";
      sectionTitle: string;
      sectionSubtitle: string;
      example: ContinuityExample;
    }
  | {
      kind: "ocean-query-demo";
      sectionTitle: string;
      sectionSubtitle: string;
      demo: OceanQueryDemo;
    }
  | {
      kind: "platform-overview";
      sectionTitle: string;
      sectionSubtitle: string;
      overview: PlatformOverview;
    }
  | {
      kind: "morrow-concept-journal";
      sectionTitle: string;
      sectionSubtitle: string;
      showcase: MorrowShowcase;
    };

export interface ProjectSection {
  heading: string;
  body: string[];
}

export interface ProjectEntry {
  slug: ProjectSlug;
  fieldCode: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  statusBadge: string;
  role: string;
  timeline: string;
  teamContext: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  coverKind: CoverIllustrationKind;
  asset: ProjectAsset;
  links: ProjectLinks;
  sections: ProjectSection[];
  showcase?: ProjectShowcase;
}

export interface LabExperiment {
  id: string;
  fieldCode: string;
  title: string;
  statusBadge: string;
  summary: string;
  focusArea: string;
  technologies: string[];
  links: ProjectLinks;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  summary: string;
  tags: string[];
}

export interface BeyondTechStory {
  id: string;
  title: string;
  summary: string;
  links?: ProjectLinks;
  linkLabels?: Partial<Record<keyof ProjectLinks, string>>;
}

export interface TechGroupItem {
  name: string;
  linkedProjects: Array<{
    label: string;
    href: string;
  }>;
}

export interface TechGroup {
  id: string;
  category: string;
  description: string;
  items: TechGroupItem[];
}

export interface DeskHotspot {
  id: string;
  objectName: string;
  label: string;
  caption: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  title: string;
  authorName: string;
  notebookStamp: string;
  tagline: string;
  introHeadline: string;
  introLead: string;
  heroPrimaryCta: {
    label: string;
    href: string;
  };
  heroSecondaryCta: {
    label: string;
    href: string;
  };
  navItems: NavItem[];
  deskHotspots: DeskHotspot[];
  about: {
    heading: string;
    paragraphs: string[];
    principles: string[];
  };
  contact: {
    heading: string;
    intro: string;
    availabilityNote: string;
    /** Leave links empty to hide optional buttons until ready. */
    links: {
      email?: string;
      github?: string;
      linkedin?: string;
      resume?: string;
    };
  };
}
