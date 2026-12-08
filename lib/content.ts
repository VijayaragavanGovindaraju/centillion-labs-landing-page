export const c = {
  brand: "Centillion Labs",
  wordmark: "Centillion Labs",
  metaTitle: "Centillion Labs — From Ambition to Production Execution",
  email: "connect@centillionlabs.com",
  heroSubtitle:
    "Operational intelligence at mission speed—fusing enterprise data, models, and workflows into a single living decision platform.",
  heroMetaLeft: "PALANTIR FOUNDRY & AIP // IMPLEMENTATION PARTNER",
  heroMetaRight: "PHARMA · BFSI · ENTERPRISE ONTOLOGY",
  heroCta: "Explore Palantir Architecture",
  heroSecondaryCta: "5-Layer Green Book",
  headerCta: "Start Engagement",
  heroDisplay: "CENTILLION LABS",
  heroVideo: "/videos/centillion-hero.mp4",
  heroPoster: "/poster/hero.jpg",

  nav: [
    { label: "Palantir", href: "#palantir" },
    { label: "Green Book", href: "#green-book" },
    { label: "Pharma & BFSI", href: "#pharma" },
    { label: "Offerings", href: "#offerings" },
    { label: "Advisory", href: "#advisory" },
    { label: "Contact", href: "#contact" },
  ],

  palantirSection: {
    eyebrow: "PALANTIR FOUNDRY & AIP // DECISION INFRASTRUCTURE",
    title: "Operational intelligence at mission speed.",
    body: "Palantir turns complex, dynamic data into decisive action for organisations that can’t afford to guess - whether coordinating field operations, orchestrating supply chains, or managing critical infrastructure. We help implement Palantir to fuse data, models, and workflows into a single operating picture, enabling scenario planning, constraint-aware decisioning, and auditable outcomes. The result is a living decision platform that adapts to real-world change, empowers front-line teams, and meets the highest bars for security and accountability.",
    cta: "Explore 5-Layer Green Book Architecture",
    pillars: [
      {
        num: "01 / Understand the System",
        body: "Fuse cloud lakehouse, clinical, and core banking silos into a unified Ontology.",
      },
      {
        num: "02 / Simulate Disruption",
        body: "Run scenario planning and time-series forecasting across supply chains and risk graphs.",
      },
      {
        num: "03 / Decide What to Do Next",
        body: "Execute governed, auditable actions via AIP agents and Workshop applications.",
      },
    ],
  },

  trustStrip: [
    "GxP-Ready Clinical Workflows",
    "AML / KYC Entity Resolution",
    "Zero-Downtime Lakehouse & Ledger Sync",
    "Full Data Lineage & Auditability",
  ],

  missionTitle: "From ambition to production execution.",
  missionBody:
    "Enterprises rarely fail from a lack of data—they stall in the gap between disconnected platforms and frontline decisions. Centillion Labs bridges that gap by architecting, deploying, and governing Palantir Foundry and AIP environments in production, transferring full technical ownership to your internal teams.",
  missionCta: "Our offerings",

  pharma: {
    eyebrow: "01 // PHARMA & LIFE SCIENCES",
    title: "Pharma & Clinical Systems",
    image: "/images/centillion-pharma.webp",
    imageAlt:
      "Monochrome architectural view of a pharmaceutical cleanroom and cold-chain logistics facility",
    lines: [
      "Harmonize clinical trial, lab & manufacturing data into one Ontology.",
      "Run constraint-aware cold-chain & batch-release scenario planning.",
      "Deploy auditable, GxP-ready Palantir AIP triage workflows.",
    ],
    cta: "Explore Pharma Architecture",
  },

  bfsi: {
    eyebrow: "02 // BANKING, FINANCIAL SERVICES & INSURANCE",
    title: "BFSI & Risk Infrastructure",
    image: "/images/centillion-bfsi.webp",
    imageAlt:
      "Monochrome architectural view of a financial headquarters and server vault infrastructure",
    lines: [
      "Fuse core banking, payments & risk feeds into a single operating picture.",
      "Resolve complex AML/KYC counterparty graphs in real time.",
      "Automate credit & claims underwriting with governed, auditable AI.",
    ],
    cta: "Explore BFSI Architecture",
  },

  offeringsTitle: "Centillion Labs’ end-to-end service offerings.",
  offeringsLead:
    "We move organizations from ambition to production through rapid bootcamp-to-production execution—validating live use cases on real data and transferring full operational ownership without endless theoretical pilots.",
  offerings: [
    {
      num: "01",
      title: "Foundry & AIP Deployment",
      body: "Rapid bootcamp-to-production delivery on Palantir Foundry and AIP—building Ontology-backed pipelines, AIP Logic workflows, and Workshop or OSDK applications engineered for real operational decisions.",
    },
    {
      num: "02",
      title: "Data & AI Strategy",
      body: "Ground AI ambition in operational reality. We pinpoint high-leverage decisions, validate feasibility directly against live enterprise data, and build execution-ready roadmaps without multi-quarter slideware.",
    },
    {
      num: "03",
      title: "Platform Enablement & Acceleration",
      body: "Hands-on co-delivery paired with structured engineering transfer so your internal teams move from first bootcamp validation to confident, autonomous ownership of the platform.",
    },
    {
      num: "04",
      title: "Palantir Platform Governance",
      body: "The guardrails required to scale Palantir enterprise-wide—granular Ontology security markings, branching and lineage standards, AIP Evals, FinOps, and value-tracking across business units.",
    },
  ],

  greenBook: {
    eyebrow: "PALANTIR GREEN BOOK // 5-LAYER FOUNDRY ARCHITECTURE",
    title: "Inside the Foundry operational stack.",
    lead: "An interactive master-detail view of the five Foundry architectural layers, ten core platform modules, and three engineering tracks Centillion deploys from Ontology foundation to production AIP.",
    layers: [
      {
        id: "client",
        code: "01",
        name: "Client Layer (UI / OSDK)",
        summary: "Browser-based Foundry workspaces and external OSDK applications over zero-trust TLS.",
        details:
          "Front-line operators, analysts, and executives work through Workshop operational apps, Slate bespoke portals, Contour exploration boards, Quiver time-series canvases, Vertex simulation graphs, or external React and Python apps built on the Ontology SDK (OSDK).",
        components: ["Workshop", "Slate", "Contour", "Quiver", "Vertex", "OSDK Apps"],
        plane: "North of Ontology",
      },
      {
        id: "compute",
        code: "02",
        name: "Distribution Layer (Processing Fabric)",
        summary: "Elastic Spark cloud compute, streaming pipelines, and Git-branched dataset versioning.",
        details:
          "Executes declarative Python, SQL, and Java Foundry Transforms on autoscaling Spark clusters alongside low-latency streaming topologies, incremental materializations, and containerized model runners for raw and curated datasets.",
        components: ["Spark Transforms", "Streaming Pipelines", "Dataset Branching", "Compute Modules", "Model Runners"],
        plane: "Distributed Compute & Versioning",
      },
      {
        id: "logic",
        code: "03",
        name: "Application Logic Framework",
        summary: "Transactional Ontology Actions, Functions on Objects, and deterministic AIP orchestration.",
        details:
          "Bridges analytics and execution by combining Ontology definitions (Objects, Properties, Link Types, Actions) with TypeScript and Python Functions, Workshop automation, Slate KPI thresholds, Contour ML evaluation, and AIP Logic workflows.",
        components: ["Ontology", "Functions (TS/Py)", "Actions", "AIP Logic", "Scenario Engine"],
        plane: "Core Logic & Execution",
      },
      {
        id: "data",
        code: "04",
        name: "Unified Data Management & Vector Store",
        summary: "Centralized Foundry Datasets, Object Storage V2, Audit Logs, and Vector Store embeddings for RAG.",
        details:
          "Provides centralized versioned Datasets, Object Storage V2 (OSv2), high-frequency Time Series persistence, granular Role-Based Permissions, immutable Audit/Interaction Logs, and native Vector Store indexing for permission-aware RAG workflows.",
        components: ["Foundry Datasets", "Object Storage V2", "Time Series Store", "Vector Store / RAG", "Audit Logs"],
        plane: "Persistence & AI Memory",
      },
      {
        id: "integrations",
        code: "05",
        name: "External Integrations & Governance",
        summary: "Enterprise IAM / SSO, Data Connection, HyperAuto, Data Lineage, Data Health, and Developer Console.",
        details:
          "Integrates enterprise identity providers (Okta, Entra ID, SAML 2.0, OIDC) and KMS encryption with Data Connection (Virtual Table federation vs. managed ingestion), HyperAuto schema automation, end-to-end Data Lineage, Data Health checks, and the Developer Console.",
        components: ["IAM / SSO", "Data Connection", "HyperAuto", "Data Lineage", "Data Health", "Developer Console"],
        plane: "Perimeter & Governance",
      },
    ],
    modules: [
      {
        id: "ontology",
        name: "Ontology",
        tag: "Objects · Links · Actions",
        category: "Core & Data",
        track: "Semantic & Kinetic Core",
        summary: "Enterprise digital twin mapping datasets and models into governed business entities, relationships, and write-back actions.",
        details:
          "Unifies semantic schemas (Objects, Properties, Link Types) with kinetic execution (validated Actions and operational side effects) and dynamic Functions so every app and AI workflow operates on one auditable state.",
      },
      {
        id: "data-connection",
        name: "Data Connection",
        tag: "Zero-Copy Federation vs. Ingestion",
        category: "Core & Data",
        track: "South of Ontology",
        summary: "Hybrid connectivity across cloud lakehouses, streaming buses, and unstructured document repositories.",
        details:
          "Deploys secure agents and direct connectors to choose per source between managed incremental CDC ingestion into Foundry storage or zero-copy Virtual Table federation when data gravity or residency dictates.",
      },
      {
        id: "pipelines-ts",
        name: "Data Pipelines & Time Series",
        tag: "Batch · Streaming · Telemetry",
        category: "Core & Data",
        track: "South of Ontology",
        summary: "Branch-governed PySpark and SQL transforms paired with sub-second streaming and high-frequency time-series syncs.",
        details:
          "Authors declarative transformations inside Git-branched Code Repositories and Pipeline Builder with CI/CD checks, incremental recomputation, and time-series synchronization directly onto Ontology objects.",
      },
      {
        id: "hyperauto",
        name: "HyperAuto",
        tag: "Automated Schema Synthesis",
        category: "Core & Data",
        track: "South of Ontology",
        summary: "Automated source-to-Ontology ingestion inspecting relational schemas to generate production pipelines.",
        details:
          "Accelerates onboarding of multi-table enterprise schemas and transactional ledgers by resolving foreign-key joins, standardizing types, and synthesizing maintainable Foundry transforms and object mappings.",
      },
      {
        id: "workshop",
        name: "Workshop",
        tag: "Operational Apps & OSDK",
        category: "Applications",
        track: "North of Ontology",
        summary: "Low-code operational application studio natively wired to Ontology Objects, Actions, and OSDK frontends.",
        details:
          "Delivers frontline triage consoles and supply-chain command centers—or powers bespoke React and Python applications via the Ontology SDK (OSDK)—with inline Action forms and embedded AIP workflows.",
      },
      {
        id: "slate",
        name: "Slate",
        tag: "Bespoke Web Studio",
        category: "Applications",
        track: "North of Ontology",
        summary: "Full-control HTML, CSS, and TypeScript workspace for custom executive portals and multi-step interfaces.",
        details:
          "Supports pixel-specific visualizations, dynamic KPIs, cross-filtering, and threshold alerts when operational workflows require custom client-side scripting inside Foundry's zero-trust perimeter.",
      },
      {
        id: "contour",
        name: "Contour",
        tag: "Cohort & Ad-Hoc Exploration",
        category: "Applications",
        track: "North of Ontology",
        summary: "Point-and-click analytical workbench for joins, cohort slicing, and no-code charting across billion-row datasets.",
        details:
          "Enables analysts and domain leads to inspect distributions, evaluate tabular expressions, and publish parameterized analytical boards with full upstream lineage.",
      },
      {
        id: "quiver",
        name: "Quiver",
        tag: "Time-Series & Object Canvas",
        category: "Applications",
        track: "North of Ontology",
        summary: "Visual analytics canvas for rolling time-series signals, linked object-set drill-downs, and cohort comparisons.",
        details:
          "Allows operators to traverse Ontology graph links visually, overlay statistical baselines on clinical or risk telemetry, and embed interactive signal boards inside Workshop applications.",
      },
      {
        id: "vertex",
        name: "Vertex",
        tag: "What-If Simulation Graphs",
        category: "Applications",
        track: "North of Ontology",
        summary: "Interactive network topology and cascading what-if scenario simulator built on Ontology Links.",
        details:
          "Models physical supply networks, cold-chain lanes, or counterparty risk graphs so planners can simulate node disruptions, test constraint bottlenecks, and compare mitigation options side by side.",
      },
      {
        id: "aip-governance",
        name: "AIP Logic, Evals & Data Governance",
        tag: "AI Agents · Evals · Markings",
        category: "AI & Governance",
        track: "Across Platform",
        summary: "Deterministic LLM workflows and autonomous agents backed by AIP Evals, Vector Store RAG, Data Health, and row-level security markings.",
        details:
          "Binds LLM reasoning strictly to Ontology permissions and simulation dry-runs, while enforcing automated AIP Evals regression suites, Data Health freshness SLAs, end-to-end lineage, and Spark/LLM FinOps governance.",
      },
    ],
    tracks: [
      {
        id: "south",
        code: "01",
        direction: "South of Ontology",
        title: "Data Engineering",
        summary: "Ingest, transform, version, and validate enterprise data before it enters the Ontology.",
        body: "Centillion connects hybrid cloud lakehouses, streaming buses, and unstructured documents through Data Connection, automates relational onboarding via HyperAuto, and maintains branch-governed PySpark/SQL pipelines and Time Series syncs backed by Data Health SLAs.",
        mappedModules: [
          "Data Connection",
          "Data Pipelines & Time Series",
          "HyperAuto",
          "Vector Store / RAG",
          "Data Health",
        ],
      },
      {
        id: "north",
        code: "02",
        direction: "North of Ontology",
        title: "Application Development",
        summary: "Turn governed Ontology Objects, Links, and Actions into frontline decision software.",
        body: "We build low-code operational command centers in Workshop, bespoke executive interfaces in Slate, cohort and time-series analytics in Contour and Quiver, network scenario simulators in Vertex, and external React/Python apps over OSDK with bi-directional transactional write-back.",
        mappedModules: [
          "Ontology",
          "Workshop",
          "Slate",
          "Contour",
          "Quiver",
          "Vertex",
          "OSDK Apps",
        ],
      },
      {
        id: "across",
        code: "03",
        direction: "Across Platform",
        title: "Applied AI & AIP Engineering",
        summary: "Operationalize LLMs and ML models with deterministic guardrails, evals, and zero-trust security.",
        body: "Every AIP Logic function and autonomous agent executes strictly within Ontology permissions, inherits row-level security markings and Mandatory Access Controls, retrieves governed Vector Store embeddings for RAG, and passes automated AIP Evals before reaching production.",
        mappedModules: [
          "AIP Logic, Evals & Data Governance",
          "Vector Store / RAG",
          "Ontology Actions",
          "IAM / SSO & Markings",
        ],
      },
    ],
  },

  backbone: {
    eyebrow: "MODERN DATA PLATFORMS // ONTOLOGY · FOUNDRY · AIP",
    title: "A living decision platform—not just a data lake.",
    body: "Traditional data platforms stop at passive reporting. Centillion builds on Palantir’s four-fold operational architecture—unifying Data, Logic, Action, and Security into a governed Enterprise Ontology so front-line teams and AI agents can simulate scenarios and execute auditable decisions in real time.",
    pillars: [
      {
        title: "01 · Semantic & Kinetic Ontology",
        body: "Model real-world business objects, links, and operational actions—closing the loop between analytics and day-to-day execution.",
      },
      {
        title: "02 · Governed AIP & Logic Guardrails",
        body: "Bind LLMs and ML models directly to your Ontology with role-based permissions, AIP Logic workflows, and production AIP Evals so every AI action is traceable.",
      },
      {
        title: "03 · Workshop & OSDK Operational Apps",
        body: "Deliver mission-specific applications for front-line operators with full lineage, branching, and zero-trust governance.",
      },
    ],
    image: "/images/centillion-erp.webp",
    imageAlt:
      "Monochrome architectural view of an enterprise server hall and fiber-optic data infrastructure",
  },

  advisory: {
    title: "Advisory",
    subheadline: "Why Centillion Labs // Bootcamp to Production.",
    body: "Centillion assesses the operational decision you need to improve, the systems and constraints behind it, and the architectural options in front of you. You get an unvarnished recommendation, including when Palantir is not the right fit.",
    qualifications: [
      {
        label: "01 · Production-First Bootcamps",
        body: "Validate live Pharma or BFSI workflows on real enterprise data in days—not slide decks.",
      },
      {
        label: "02 · Ontology-Grounded AI Safety",
        body: "Every LLM agent inherits Palantir’s granular RBAC, lineage, and human-in-the-loop approval rules.",
      },
      {
        label: "03 · Built for Internal Ownership",
        body: "Structured co-delivery, DevOps packaging, and runbooks so your team scales independently.",
        emphasis: "",
      },
    ],
    timingTitle: "How advisory runs",
    timingNote:
      "Scoped to your operational reality. We align on sessions, stakeholders, and deliverables before kickoff—no Palantir licence is required to start.",
    steps: [
      {
        num: "01",
        title: "Start with the Decision",
        body: "Align with operational leaders on the exact decision or bottleneck that matters most, the constraints around it, and how production impact will be measured.",
      },
      {
        num: "02",
        title: "Audit Data & Constraints",
        body: "Map the source systems, data quality, integration latency, and zero-trust security or GxP/regulatory boundaries a production build must satisfy.",
      },
      {
        num: "03",
        title: "Prioritize High-Impact Use Cases",
        body: "Score candidate workflows on operational value, Ontology readiness, and time-to-production—identifying the highest-leverage first bootcamp use case.",
      },
      {
        num: "04",
        title: "Execute the Production Roadmap",
        body: "Deliver a concrete build plan covering Ontology design, AIP guardrails, and team enablement—or recommend an alternative architecture if another tool fits better.",
      },
    ],
  },

  contact: {
    title: "Let’s move from ambition to execution.",
    triggerLabel: "Request Advisory Assessment",
  },

  footerLinks: [
    { label: "Palantir", href: "#palantir" },
    { label: "Green Book", href: "#green-book" },
    { label: "Architecture", href: "#architecture" },
    { label: "Pharma", href: "#pharma" },
    { label: "BFSI", href: "#bfsi" },
    { label: "Offerings", href: "#offerings" },
    { label: "Advisory", href: "#advisory" },
    { label: "Contact", href: "#contact" },
  ],

  legal:
    "Centillion Labs is an independent consultancy. Palantir, Foundry, and AIP are trademarks of Palantir Technologies Inc.",
} as const;

export const labels = {
  skip: "Skip to content",
  menu: "Menu",
  tabs: ["Pharma & Life Sciences", "BFSI"],
  other: "Other",
  choose: "Select industry",
  fields: [
    "Name",
    "Work email",
    "Company",
    "Industry",
    "What decision are you trying to improve?",
  ],
  errors: [
    "Enter your name.",
    "Enter a valid work email.",
    "Enter your company.",
    "Select an industry.",
    "Describe the decision in at least 10 characters.",
  ],
  send: "Submit Assessment Request",
  busy: "Validating…",
  success:
    "Assessment request validated. Demo mode is active—no external email was dispatched.",
  error: "Request failed. Check your entries and try again.",
  demo: "Requests are validated locally · No Palantir licence is needed.",
} as const;
