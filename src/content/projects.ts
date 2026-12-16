import type { ProjectEntry, ProjectSlug } from "@/content/types";

export const projects: ProjectEntry[] = [
  {
    slug: "cognitive-cross-pollination",
    fieldCode: "FN-01 · SOLO RESEARCH",
    title: "Zero-Shot Cognitive Cross-Pollination",
    subtitle: "Breaking recommender filter bubbles by bridging familiar hobbies to distant scientific domains through zero-shot structural analogies.",
    category: "featured-research",
    statusBadge: "Featured Solo Research",
    role: "Sole Researcher & Systems Architect",
    timeline: "Solo Research Study & Full-Stack Engine",
    teamContext: "Independent Solo Project",
    summary:
      "A serendipity recommender and active-learning engine grounded in Gentner’s Structure-Mapping Theory and Conceptual Blending Theory. It measures semantic distance with local embeddings, uses language-model agents to explain distant scientific concepts through familiar hobbies, and tests understanding with rubric-graded micro-challenges. The pipeline requires no task-specific training.",
    highlights: [
      "Far-Band discovery uses local embeddings to find scientific concepts outside a learner’s usual interests.",
      "Separate agents extract a relational schema and translate it into the learner’s hobby.",
      "Rubric-graded challenges track how well learners apply the analogy, and an exponential moving average adapts future recommendations.",
      "SQLite caches retrieval and model responses for repeat queries.",
    ],
    technologies: ["Python", "FastAPI", "Next.js", "TypeScript", "Tailwind CSS", "Groq (Llama 3.1)", "Sentence-Transformers (all-MiniLM-L6-v2)", "SQLite"],
    coverKind: "notebook-analogy",
    asset: {
      src: "",
      alt: "Illustrated field-notebook diagram showing cross-domain structural mapping",
      caption: "Illustrated placeholder for the seven-layer pipeline diagram, Far-Band vs. Near-Band comparison, and SQLite cache benchmarks.",
      placeholderNote: "ILLUSTRATED PLACEHOLDER · RESEARCH FIGURES PENDING",
    },
    links: {
      live: "https://zeroshot-cognitive-cross-pollinatio-sooty.vercel.app/",
      demo: "",
      paper: "",
      repo: "https://github.com/abhinaya2006/Zeroshot-cognitive-cross-pollination",
    },
    sections: [
      {
        heading: "Research Question",
        body: [
          "Similarity-based recommendations can keep learners within familiar topics. Distant topics offer more novelty, but they can be hard to understand without a familiar starting point.",
          "Can a recommender balance surprise and comprehensibility by extracting how a scientific system works and rebuilding that explanation through a learner’s hobby? The project tests this through structured analogies and short problems that ask learners to apply what they understood.",
        ],
      },
      {
        heading: "Methodology & Design",
        body: [
          "The FastAPI backend runs a seven-layer pipeline alongside a gamified Next.js dashboard. Discovery ranks Near-, Mid-, and Far-Band candidates using local all-MiniLM-L6-v2 embeddings, with a TF-IDF fallback. Retrieval grounds the chosen topic with material from Wikipedia, arXiv, or DuckDuckGo.",
          "Structure Mapping uses an Abstractor to extract a domain-neutral JSON schema and a Translator to express it in the learner’s hobby. The Serendipity Evaluator scores unexpectedness × utility and retries with another candidate when the score falls below 0.40.",
          "The last three layers generate a micro-challenge, grade it on a nine-point rubric, and update a 1.0–5.0 mastery estimate using an exponential moving average (α = 0.2). SQLite stores learner progress, XP, and streaks and caches retrieval and model responses.",
        ],
      },
      {
        heading: "Reported Prototype Benchmark Results",
        body: [
          "Across eight hobby categories, Far-Band selection reported a mean cosine distance of 0.78, a serendipity score of 0.65, analogy utility of 0.83, and 73.3% challenge success. The Academic prompt variant reported 0.88 utility and 85.0% challenge success. Across ten repeated runs per hobby, the reported standard deviation in semantic distance was 0.04.",
          "In the reported cache comparison, end-to-end latency dropped from 4.82 s to 0.72 s on a SQLite cache hit, about an 85% reduction. Groq usage dropped from 2,450 tokens across three API calls to zero tokens on the cached run.",
        ],
      },
    ],
    showcase: {
      kind: "analogy-walkthrough",
      sectionTitle: "Interactive Analogy Walkthrough",
      sectionSubtitle:
        "This illustrative walkthrough shows how the system connects baking bread to mycorrhizal networks without task-specific training examples.",
      steps: [
        {
          stepNumber: 1,
          label: "Step 01 · Discovery & Grounding",
          title: "Discover & Ground a Far-Band Concept",
          domainTag: "Baking Bread → Mycorrhizal Networks",
          summary:
            "Embed the learner’s interest in baking bread using all-MiniLM-L6-v2 and select a semantically distant concept. Retrieve source material about mycorrhizal networks before generating the analogy.",
          artifactText:
            "A similarity-based system might recommend cakes or pizza. The distance filter opens up ecology, and retrieval supplies facts for the next step.",
          takeaway: "Choose a distant topic and ground it in retrieved material before mapping the analogy.",
        },
        {
          stepNumber: 2,
          label: "Step 02 · Structural Skeleton",
          title: "Extract the Domain-Neutral Schema",
          domainTag: "Agent A · Abstractor",
          summary:
            "The Abstractor turns the source material into a JSON schema of entities, rules, and causal relationships.",
          artifactText:
            "The schema captures fungal threads, tree roots, carbon, and nutrients. It records how the system exchanges resources and how availability shapes those exchanges.",
          takeaway: "Keep the relationships and rules the analogy needs to preserve.",
        },
        {
          stepNumber: 3,
          label: "Step 03 · Transfer & Challenge",
          title: "Translate the Analogy & Test Understanding",
          domainTag: "Agent B · Translator",
          summary:
            "The Translator builds the Flour-Sharing Net. Fungal threads become a shared pantry, trees become bakers, and carbon and phosphorus become flour and sugar.",
          artifactText:
            "After the analogy passes the serendipity check, the learner works through flour and sugar shortages across five bakers. The rubric grades rule application, contextual coherence, and analogical understanding, then updates the mastery estimate.",
          takeaway: "Use the learner’s response to see how they apply the scientific concept.",
        },
      ],
    },
  },
  {
    slug: "screenplay-generator",
    fieldCode: "FN-02 · TEAM CASE STUDY",
    title: "Screenplay Generator",
    subtitle: "Continuity-aware multi-scene screenplay drafting with explicit state memory.",
    category: "selected-work",
    statusBadge: "Team Case Study",
    role: "Co-Builder · Continuity & Generation Pipeline",
    timeline: "Collaborative Build",
    teamContext: "Team Project",
    summary:
      "A collaborative story-drafting system designed to stop scene-to-scene drift—tracking character locations, props, injuries, and emotional beats across multi-act screenplays.",
    highlights: [
      "Maintains a structured scene-state ledger alongside standard script formatting.",
      "Catches vanished props, premature knowledge, and abrupt location jumps before export.",
      "Built for writers to inspect and override tracked continuity facts directly.",
    ],
    technologies: ["Python", "Structured Outputs", "State Tracking", "Next.js", "TypeScript"],
    coverKind: "screenplay-script",
    asset: {
      src: "",
      alt: "Illustrated screenplay manuscript with redline continuity annotations",
      caption: "Illustrated cover placeholder · Final workspace capture will replace this drawing.",
      placeholderNote: "ILLUSTRATED PLACEHOLDER · UI CAPTURE PENDING",
    },
    links: {
      live: "",
      demo: "",
      repo: "",
    },
    sections: [
      {
        heading: "The Continuity Problem",
        body: [
          "Standard LLM script generators treat each new scene as a fresh prose completion. Even when the dialogue sounds lively, small physical facts slip: a rain-soaked coat dries instantly, a locked brass key appears in the wrong pocket, or a character references an event they weren't present to witness.",
          "As a team, we paired narrative drafting with an explicit state ledger updated at every scene boundary so continuity rules act as guardrails rather than afterthoughts.",
        ],
      },
      {
        heading: "Team Architecture",
        body: [
          "Each scene pass reads the outgoing state snapshot, generates the candidate beat, and verifies prop ownership and character knowledge before committing the revision.",
        ],
      },
    ],
    showcase: {
      kind: "continuity-compare",
      sectionTitle: "Before & After Continuity Example",
      sectionSubtitle:
        "Toggle between the unconstrained draft and the state-tracked pass on a sample scene transition.",
      example: {
        sampleBadge: "Sample Data · Scene Continuity Comparison",
        sceneHeading: "SCENE 07 — INT. ARCHIVE VAULT — NIGHT",
        issueSummary:
          "Prior scene established Maya dropped her lantern in the stairwell and sprained her left wrist.",
        beforeLabel: "Before (Unconstrained Draft)",
        beforeLines: [
          "MAYA",
          "(sweeping the heavy lantern overhead with both hands)",
          "Look at the frescoes—the ink is still wet.",
          "She casually pockets the spare vault key she left at the café.",
        ],
        afterLabel: "After (State-Tracked Pass)",
        afterLines: [
          "MAYA",
          "(cradling her left wrist, squinting by phone-screen glow)",
          "Careful—my lantern's still back on the landing.",
          "She nudges the latch open with her right elbow; no spare key in sight.",
        ],
        trackedState: [
          { key: "Light Source", value: "Lantern left in Scene 06 stairwell -> Phone screen" },
          { key: "Character State", value: "Maya: sprained left wrist (active)" },
          { key: "Prop Ledger", value: "Vault key: remains at Station Café" },
        ],
      },
    },
  },
  {
    slug: "floatchat",
    fieldCode: "FN-03 · OCEAN DATA",
    title: "FloatChat",
    subtitle: "Making ocean science accessible through conversational AI.",
    category: "selected-work",
    statusBadge: "Selected Work",
    role: "Full-Stack & Data Query Engineer",
    timeline: "Proof of concept · Indian Ocean Argo data",
    teamContext: "Oceanographic Data Interface",
    summary:
      "FloatChat helps people explore Argo ocean observations in plain language. It combines geospatial retrieval, specialized agents, and statistical analysis so users can see what the data suggests, how uncertain the estimate is, and which records support it.",
    highlights: [
      "Geo-RAG combines semantic search with geographic and time filters.",
      "Specialized agents interpret questions, retrieve records, generate SQL, validate data, and prepare visualizations.",
      "Bayesian analysis expresses uncertainty, while a provenance trail shows where answers came from.",
      "An educational comic library explains ocean concepts through visual storytelling.",
    ],
    technologies: ["Python", "NetCDF", "PostgreSQL / PostGIS", "Geo-RAG", "Bayesian Analysis"],
    coverKind: "ocean-floats",
    asset: {
      src: "",
      alt: "Illustrated bathymetric chart with Argo float drift markers",
      caption: "Illustrated cover placeholder · Replace with live FloatChat query screenshot when ready.",
      placeholderNote: "ILLUSTRATED PLACEHOLDER · SCREENSHOT PENDING",
    },
    links: {
      live: "",
      demo: "",
      repo: "",
    },
    sections: [
      {
        heading: "Making Argo Profiles Approachable",
        body: [
          "Argo float profiles record measurements such as temperature, salinity, and pressure. Working with the underlying NetCDF files can require programming and specialized tools.",
          "The proof of concept focuses on the Indian Ocean. Researchers, educators, and students can ask a question in plain language and review the query filters and the records behind the answer.",
        ],
      },
      {
        heading: "From Question to Evidence",
        body: [
          "The pipeline separates data preparation, query interpretation, geospatial retrieval, scientific validation, and presentation. Float IDs, coordinates, timestamps, and quality-control flags provide context for interpreting the result.",
          "The provenance trail makes retrieval and processing decisions visible. Credible intervals express uncertainty in estimates, and the number of contributing floats helps readers assess how much of a region the sample represents.",
        ],
      },
      {
        heading: "Next Research Questions",
        body: [
          "Evaluate how reliably the system resolves ambiguous place names, retrieves relevant records, and communicates missing data and uncertainty. Future work includes custom NetCDF uploads, additional ocean data sources, and benchmarking retrieval accuracy and user comprehension.",
        ],
      },
    ],
    showcase: {
      kind: "ocean-query-demo",
      sectionTitle: "Ocean-Data Question & System Response",
      sectionSubtitle:
        "Illustrative output from the prototype. The figures have not been independently validated as scientific results.",
      demo: {
        sampleBadge: "Sample Data · Representative Argo Query",
        question:
          "What was the salinity in the Arabian Sea on August 22, 2025?",
        filtersApplied: [
          "Region: Arabian Sea",
          "Date: August 22, 2025",
          "Variable: Salinity",
        ],
        responseHeadline: "Estimated salinity in the retrieved sample",
        responseBody:
          "The prototype estimated a mean of 35.08 PSU, with a 95% credible interval of 35.04–35.11 PSU, from 508 observations contributed by one float.",
        provenanceSteps: [
          "The query agent extracted the region, date, and measured variable.",
          "Geo-RAG retrieved 10 candidate matches.",
          "The SQL agent generated a structured database query.",
          "Statistical analysis estimated the mean and its credible interval.",
        ],
      },
    },
  },
  {
    slug: "momentum",
    fieldCode: "FN-04 · SUSTAINABILITY PLATFORM",
    title: "Momentum",
    subtitle: "Visual sustainability platform turning everyday habit logs into shared local impact.",
    category: "selected-work",
    statusBadge: "Selected Work",
    role: "Product Design & Full-Stack Engineering",
    timeline: "Platform Case Study",
    teamContext: "Sustainability Platform",
    summary:
      "A calm, transparent sustainability platform built to help individuals and neighborhood groups track low-carbon habits, compare resource footprints, and sustain realistic weekly goals without guilt-driven dark patterns.",
    highlights: [
      "Breaks abstract CO2 figures into tangible daily commutes, energy, and meal choices.",
      "Combines personal streak journals with neighborhood-level collective milestones.",
      "Designed around legible visual cards instead of noisy gamification.",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Data Visualization", "REST APIs"],
    coverKind: "momentum-grid",
    asset: {
      src: "",
      alt: "Illustrated blueprint of the Momentum sustainability dashboard",
      caption: "Illustrated cover placeholder · Product screenshots will be added in Phase 2.",
      placeholderNote: "ILLUSTRATED PLACEHOLDER · PRODUCT SCREENSHOTS PENDING",
    },
    links: {
      live: "",
      demo: "",
      repo: "https://github.com/abhinaya2006/Momentum",
    },
    sections: [
      {
        heading: "Platform Overview",
        body: [
          "Most climate trackers overwhelm people with dense spreadsheets or shallow badges that fade after a week. Momentum focuses on clarity: showing how small repeated shifts—transit swaps, repair choices, off-peak appliance runs—compound across a community.",
          "The interface organizes action around gentle weekly rhythms, clear trade-offs, and honest sample baselines.",
        ],
      },
    ],
    showcase: {
      kind: "platform-overview",
      sectionTitle: "Visual Overview & Key Platform Features",
      sectionSubtitle:
        "Core functional pillars of Momentum with representative sample telemetry clearly labeled.",
      overview: {
        sampleBadge: "Sample Data · Illustrative Platform Metrics",
        architectureSummary:
          "Input loggers normalize transit, household energy, and consumption entries into a unified weekly ledger, feeding community milestone boards and personal trend notes.",
        modules: [
          "Habit Check-In Ledger",
          "Carbon & Energy Estimator",
          "Neighborhood Goal Board",
          "Repair & Reuse Directory",
        ],
        features: [
          {
            id: "commute-ledger",
            title: "Commute & Transit Swaps",
            summary:
              "One-tap logging for rail, bike, and carpool trips paired with route-level savings estimates.",
            metricLabel: "Sample Weekly Shift",
            metricValue: "-14.2 kg CO2e",
          },
          {
            id: "home-baseline",
            title: "Household Energy Rhythm",
            summary:
              "Visualizes peak vs. off-peak electricity habits alongside seasonal heating benchmarks.",
            metricLabel: "Sample Off-Peak Share",
            metricValue: "68% load",
          },
          {
            id: "local-circles",
            title: "Neighborhood Action Circles",
            summary:
              "Aggregates anonymized member logs into tangible community targets like tool-lending drives.",
            metricLabel: "Sample Circle Goal",
            metricValue: "82% reached",
          },
          {
            id: "calm-digest",
            title: "No-Guilt Weekly Digest",
            summary:
              "Summarizes wins and realistic next steps in a printable field-note card rather than push spam.",
            metricLabel: "Cadence",
            metricValue: "1x / week",
          },
        ],
      },
    },
  },
  {
    slug: "morrow-and-mint",
    fieldCode: "FN-05 · IN DEVELOPMENT",
    title: "Morrow & Mint",
    subtitle: "A cozy miniature town ledger and café management world currently in the sketchbook.",
    category: "in-development",
    statusBadge: "In Development",
    role: "Creator · Worldbuilding, Systems & UI",
    timeline: "Active Build",
    teamContext: "Solo Creative Project",
    summary:
      "Morrow & Mint blends gentle café bookkeeping with a living neighborhood town ledger—letting players balance mint-tea margins, pantry restocks, and quirky civic favors inside a tactile paper-and-ink interface.",
    highlights: [
      "Treats cozy budgeting and town storytelling as one unified tactile ledger.",
      "Interactive concept preview carousel contrasting Café spending and Town ledger views.",
      "Documented openly via a whimsical build journal as mechanics take shape.",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Interactive State", "SVG Illustration"],
    coverKind: "morrow-cafe",
    asset: {
      src: "",
      alt: "Illustrated miniature corner café with striped awning and ledger stamp",
      caption: "Concept cover illustration · Live playable build in active development.",
      placeholderNote: "CONCEPT PREVIEW · IN DEVELOPMENT",
    },
    links: {
      live: "",
      demo: "",
      repo: "https://github.com/abhinaya2006/Morrow-and-Mint",
    },
    sections: [
      {
        heading: "Why a Cozy Ledger World?",
        body: [
          "Spreadsheets and cozy town games share a secret delight: watching small numbers, seasonal ingredients, and neighborhood relationships click into balance. Morrow & Mint leans directly into that feeling with crisp ink borders, stamp-like entries, and gentle consequences.",
          "Because the project is actively evolving, this page serves as both a transparent build journal and a manual concept preview.",
        ],
      },
    ],
    showcase: {
      kind: "morrow-concept-journal",
      sectionTitle: "Build Journal & Concept Preview",
      sectionSubtitle:
        "Switch manually between the Café spending and Town ledger concept previews using the buttons or arrow keys.",
      showcase: {
        statusLabel: "CONCEPT PREVIEW · IN DEVELOPMENT",
        journalTitle: "Whimsical Build Journal",
        buildJournal: [
          {
            entryId: "log-01",
            dateLabel: "Entry 01 · Sketchbook",
            title: "The Mint-Leaf Margin Rule",
            moodTag: "Economy Sketch",
            note: "Settled on the core loop: morning herb deliveries cost brass coins up front, but fresh pot-brewed tea earns neighborhood goodwill stamps that unlock evening lantern repairs.",
          },
          {
            entryId: "log-02",
            dateLabel: "Entry 02 · Paper UI",
            title: "Hand-Stamped Receipts & Civic Rumors",
            moodTag: "UI Craft",
            note: "Replaced generic modal popups with receipt slips and margin notes. Every town expense leaves a tiny trail—like funding the ferry bell rope or fixing the baker's awning.",
          },
          {
            entryId: "log-03",
            dateLabel: "Entry 03 · Current Focus",
            title: "Balancing Café Till vs. Town Ledger",
            moodTag: "In Progress",
            note: "Testing how daily café surpluses flow into shared town upkeep without turning cozy mornings into stressful min-maxing.",
          },
        ],
        carouselTitle: "Concept Preview Panels",
        carouselSubtitle:
          "Manual preview only (autoplay disabled). Use Previous / Next or Left / Right arrow keys.",
        conceptSlides: [
          {
            id: "cafe-spending",
            tabLabel: "Café Spending",
            title: "Morning Till & Pantry Ledger",
            previewBadge: "CONCEPT PREVIEW · SAMPLE DATA",
            description:
              "Tracks daily ingredient orders, kettle fuel, and counter treats against cozy café margins.",
            illustrationKind: "cafe-spending",
            sampleRows: [
              { item: "Fresh Garden Mint (2 bundles)", category: "Pantry", amount: "-14 coins" },
              { item: "Cardamom Oat Loaves (tray)", category: "Bakery", amount: "-22 coins" },
              { item: "Morning Window Tables (11 orders)", category: "Sales", amount: "+64 coins" },
            ],
            footerNote: "Net morning balance: +28 coins · 1 goodwill stamp tucked beside the till.",
          },
          {
            id: "town-ledger",
            tabLabel: "Town Ledger",
            title: "Neighborhood Commons & Upkeep",
            previewBadge: "CONCEPT PREVIEW · SAMPLE DATA",
            description:
              "Shows how café contributions and guild dues fund lanterns, canal planters, and seasonal festivals.",
            illustrationKind: "town-ledger",
            sampleRows: [
              { item: "Harbor Lantern Wick Restock", category: "Civic Upkeep", amount: "-18 coins" },
              { item: "Mint-Alley Chalkboard Sign", category: "Commons", amount: "-10 coins" },
              { item: "Bookbinder Guild Tea Tab", category: "Town Dues", amount: "+35 coins" },
            ],
            footerNote: "Town commons mood: Warm & dry · Next milestone: Autumn Lantern Walk.",
          },
        ],
      },
    },
  },
  {
    slug: "duende",
    fieldCode: "FN-06 · SOLO RESEARCH",
    title: "Duende",
    subtitle: "Understanding taste. Exploring possibilities.",
    category: "featured-research",
    statusBadge: "Research Project",
    role: "Solo Researcher & Creator",
    timeline: "Beverage discovery and sensory simulation",
    teamContext: "Solo Project",
    summary:
      "Duende explores how evolving preferences, mood, regional drinking cultures, and food science can make beverage discovery more personal and reduce ingredient waste. It pairs adaptive recommendations with a What-If Simulator for exploring combinations before preparation.",
    highlights: [
      "Adaptive personalization considers long-term preferences, recent choices, and current mood.",
      "The What-If Simulator estimates bitterness, sweetness, acidity, aroma, and body as ingredients or preparation methods change.",
      "Regional knowledge accounts for drinking traditions, local ingredients, affordability, and available equipment in India and elsewhere.",
      "An evolving taste profile learns from user feedback.",
      "Safety-aware recommendations consider known allergens, dietary restrictions, estimated caffeine intake, and ingredient precautions.",
      "Explanations show why a beverage is recommended and how preparation choices may affect the result.",
      "Experimentation covers instant coffee, traditional household methods, and specialty brewing.",
    ],
    technologies: ["Lightweight ML", "Food-science models", "Contextual recommendation", "Knowledge retrieval"],
    coverKind: "beverage-study",
    asset: {
      src: "",
      alt: "Field-notebook illustration of a cup and notes on beverage characteristics",
      caption: "Illustrated placeholder for the beverage recommendation and simulation research.",
      placeholderNote: "ILLUSTRATED PLACEHOLDER · BEVERAGE RESEARCH",
    },
    links: { repo: "https://github.com/abhinaya2006/Duende" },
    sections: [
      {
        heading: "The Problem",
        body: [
          "Taste changes with mood, habits, and circumstances. Beverage recommendations often miss those shifts, along with regional drinking habits, dietary restrictions, and which ingredients or equipment someone has on hand.",
          "Trying an unfamiliar combination also takes time and can waste ingredients when the result falls short of expectations.",
        ],
      },
      {
        heading: "The Idea",
        body: [
          "Duende combines personalized recommendations with a predictive What-If Simulator. A user could find a drink suited to their current context, then explore how changes to ingredients, brewing methods, or preparation might affect it.",
          "The taste profile is designed to adapt as the user makes choices and gives feedback. It draws on historical preferences, recent behavior, and current mood.",
        ],
      },
      {
        heading: "Technical Approach",
        body: [
          "The proposed architecture combines lightweight machine learning, deterministic food-science models, contextual recommendations, temporal preference modeling, and evidence-grounded retrieval.",
          "The system would estimate a beverage’s sensory characteristics first, then assess how well those characteristics fit an individual’s preferences. A structured knowledge base drawing on scientific literature, regional sources, and verified ingredient information would help address limited beverage datasets.",
        ],
      },
      {
        heading: "Sustainability",
        body: [
          "The architecture prioritizes lightweight models, reusable simulation results, offline access, and limited dependence on large language models.",
          "Virtual experimentation aims to reduce ingredient waste and help users work with locally available ingredients and the equipment they already own.",
        ],
      },
      {
        heading: "Research Direction",
        body: [
          "Duende investigates how recommendations that adapt over time and account for drinking culture can work with evidence-grounded sensory simulation under limited-data conditions.",
          "The long-term goal is to extend the approach beyond coffee to a wider range of beverages.",
        ],
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectEntry | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedResearchProjects(): ProjectEntry[] {
  return projects.filter((project) => project.category === "featured-research");
}

export function getSelectedWorkProjects(): ProjectEntry[] {
  return projects.filter((project) => project.category === "selected-work");
}

export function getInDevelopmentProject(): ProjectEntry {
  const inDev = projects.find((project) => project.category === "in-development");
  return inDev ?? projects[projects.length - 1];
}

export function getAllProjectSlugs(): ProjectSlug[] {
  return projects.map((project) => project.slug);
}
