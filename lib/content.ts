export const c = {
  brand: "Centillion Labs",
  wordmark: "Centillion Labs",
  metaTitle: "Centillion Labs — From Ambition to Production Execution",
  email: "connect@centillionlabs.com",
  heroSubtitle:
    "We deliver operational intelligence at mission speed by fusing enterprise data, models, and workflows into a single living decision platform.",
  heroMetaLeft: "Palantir Foundry & Palantir AIP // IMPLEMENTATION PARTNER",
  heroMetaRight: "PHARMA · BFSI · Enterprise Ontology",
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
    eyebrow: "Palantir Foundry & Palantir AIP // DECISION INFRASTRUCTURE",
    title: "Operational Intelligence at Mission Speed",
    body: "Palantir turns complex, dynamic data into decisive action for organizations that can’t afford to guess—whether they’re coordinating field operations, orchestrating supply chains, or managing critical infrastructure. We help organizations implement Palantir to fuse data, models, and workflows into a single operating picture, enabling scenario planning, constraint-aware decisioning, and auditable outcomes. The result is a living decision platform that adapts to real-world change, empowers frontline teams, and meets the highest standards for security and accountability.",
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
    "AML/KYC Entity Resolution",
    "Zero-Downtime Lakehouse & Ledger Sync",
    "Full Data Lineage & Auditability",
  ],

  missionTitle: "From Ambition to Production Execution",
  missionBody:
    "Enterprises rarely fail from a lack of data—they stall in the gap between disconnected platforms and frontline decisions. Centillion Labs bridges that gap by designing, deploying, and governing production environments for Palantir Foundry and Palantir AIP and transferring full technical ownership to your internal teams.",
  missionCta: "Our Offerings",

  pharma: {
    eyebrow: "01 // PHARMA & LIFE SCIENCES",
    title: "Pharma & Clinical Systems",
    image: "/images/centillion-pharma.webp",
    imageAlt:
      "Monochrome architectural view of a pharmaceutical cleanroom and cold-chain logistics facility",
    lines: [
      "Harmonize clinical trial, lab, and manufacturing data into one Ontology.",
      "Plan cold-chain and batch-release scenarios with constraints in mind.",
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
      "Fuse core banking, payments, and risk feeds into a single operating picture.",
      "Resolve complex AML/KYC counterparty graphs in real time.",
      "Automate credit and claims underwriting with governed, auditable AI.",
    ],
    cta: "Explore BFSI Architecture",
  },

  offeringsTitle: "Centillion Labs’ End-to-End Service Offerings",
  offeringsLead:
    "We move organizations from ambition to production by progressing quickly from bootcamp to deployment, validating live use cases on real data, and transferring full operational ownership without endless theoretical pilots.",
  offerings: [
    {
      num: "01",
      title: "Foundry & AIP Deployment",
      body: "Move quickly from bootcamp to production with Palantir Foundry and Palantir AIP by building Ontology-backed pipelines, AIP Logic workflows, and Workshop or OSDK applications for real operational decisions.",
    },
    {
      num: "02",
      title: "Data & AI Strategy",
      body: "Ground AI ambition in operational reality. We pinpoint high-leverage decisions, validate feasibility directly using live enterprise data, and build execution-ready roadmaps without multi-quarter slideware.",
    },
    {
      num: "03",
      title: "Platform Enablement & Acceleration",
      body: "We pair hands-on co-delivery with a structured engineering handoff so your internal teams can move from initial bootcamp validation to confident, independent ownership of the platform.",
    },
    {
      num: "04",
      title: "Palantir Platform Governance",
      body: "We provide the guardrails needed to scale Palantir across the enterprise, including granular Ontology security markings, branching and lineage standards, AIP Evals, FinOps, and value tracking across business units.",
    },
  ],

  greenBook: {
    eyebrow: "PALANTIR GREEN BOOK // 5-LAYER FOUNDRY ARCHITECTURE",
    title: "Inside the Foundry Operational Stack",
    lead: "This interactive master-detail view shows the five Foundry architectural layers, ten core platform modules, and three engineering tracks Centillion deploys, from the Ontology foundation to production AIP.",
    layers: [
      {
        id: "client",
        code: "01",
        name: "Client Layer (UI / OSDK)",
        summary: "This layer provides access to browser-based Foundry workspaces and external OSDK applications over zero-trust TLS.",
        details:
          "Frontline operators, analysts, and executives use operational apps in Workshop, bespoke portals in Slate, exploration boards in Contour, time-series canvases in Quiver, simulation graphs in Vertex, or external React and Python apps built on the Ontology SDK (OSDK).",
        components: ["Workshop", "Slate", "Contour", "Quiver", "Vertex", "OSDK Apps"],
        plane: "North of Ontology",
      },
      {
        id: "compute",
        code: "02",
        name: "Distribution Layer (Processing Fabric)",
        summary: "This layer provides elastic Spark cloud compute, streaming pipelines, and Git-branched dataset versioning.",
        details:
          "This layer executes declarative Python, SQL, and Java Foundry Transforms on autoscaling Spark clusters alongside low-latency streaming topologies, incremental materializations, and containerized model runners for raw and curated datasets.",
        components: ["Spark Transforms", "Streaming Pipelines", "Dataset Branching", "Compute Modules", "Model Runners"],
        plane: "Distributed Compute & Versioning",
      },
      {
        id: "logic",
        code: "03",
        name: "Application Logic Framework",
        summary: "This layer provides transactional Ontology Actions, Functions on Objects, and deterministic AIP orchestration.",
        details:
          "This layer bridges analytics and execution by combining Ontology definitions (Objects, Properties, Link Types, Actions) with TypeScript and Python Functions, Workshop automation, Slate KPI thresholds, Contour ML evaluation, and AIP Logic workflows.",
        components: ["Ontology", "Functions (TS/Py)", "Actions", "AIP Logic", "Scenario Engine"],
        plane: "Core Logic & Execution",
      },
      {
        id: "data",
        code: "04",
        name: "Unified Data Management & Vector Store",
        summary: "This layer provides centralized Foundry Datasets, Object Storage V2, Audit Logs, and Vector Store embeddings for RAG.",
        details:
          "This layer provides centralized, versioned Datasets, Object Storage V2 (OSv2), high-frequency Time Series persistence, granular role-based permissions, immutable Audit/Interaction Logs, and native Vector Store indexing for permission-aware RAG workflows.",
        components: ["Foundry Datasets", "Object Storage V2", "Time Series Store", "Vector Store / RAG", "Audit Logs"],
        plane: "Persistence & AI Memory",
      },
      {
        id: "integrations",
        code: "05",
        name: "External Integrations & Governance",
        summary: "This layer brings together enterprise IAM/SSO, Data Connection, HyperAuto, Data Lineage, Data Health, and the Developer Console.",
        details:
          "This layer integrates enterprise identity providers (Okta, Entra ID, SAML 2.0, OIDC) and KMS encryption with Data Connection (Virtual Table federation or managed ingestion), HyperAuto schema automation, end-to-end Data Lineage, Data Health checks, and the Developer Console.",
        components: ["IAM/SSO", "Data Connection", "HyperAuto", "Data Lineage", "Data Health", "Developer Console"],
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
        summary: "The Ontology is an enterprise digital twin that maps datasets and models into governed business entities, relationships, and write-back actions.",
        details:
          "The Ontology unifies semantic schemas (Objects, Properties, Link Types) with kinetic execution (validated Actions and operational side effects) and dynamic Functions so every app and AI workflow operates on one auditable state.",
      },
      {
        id: "data-connection",
        name: "Data Connection",
        tag: "Zero-Copy Federation vs. Ingestion",
        category: "Core & Data",
        track: "South of Ontology",
        summary: "Data Connection provides hybrid connectivity across cloud lakehouses, streaming buses, and unstructured document repositories.",
        details:
          "Data Connection deploys secure agents and direct connectors so you can choose between managed incremental CDC ingestion into Foundry storage and zero-copy Virtual Table federation for each source, depending on data gravity or residency requirements.",
      },
      {
        id: "pipelines-ts",
        name: "Data Pipelines & Time Series",
        tag: "Batch · Streaming · Telemetry",
        category: "Core & Data",
        track: "South of Ontology",
        summary: "These pipelines pair branch-governed PySpark and SQL transforms with subsecond streaming and high-frequency time-series synchronization.",
        details:
          "Author declarative transformations in Git-branched Code Repositories and Pipeline Builder with CI/CD checks, incremental recomputation, and direct synchronization of time series with Ontology objects.",
      },
      {
        id: "hyperauto",
        name: "HyperAuto",
        tag: "Automated Schema Synthesis",
        category: "Core & Data",
        track: "South of Ontology",
        summary: "HyperAuto automates source-to-Ontology ingestion by inspecting relational schemas and generating production pipelines.",
        details:
          "HyperAuto accelerates onboarding of multi-table enterprise schemas and transactional ledgers by resolving foreign-key joins, standardizing types, and synthesizing maintainable Foundry transforms and object mappings.",
      },
      {
        id: "workshop",
        name: "Workshop",
        tag: "Operational Apps & OSDK",
        category: "Applications",
        track: "North of Ontology",
        summary: "Workshop is a low-code studio for operational applications with native connections to Ontology Objects, Actions, and OSDK frontends.",
        details:
          "Workshop delivers frontline triage consoles and supply-chain command centers or powers bespoke React and Python applications via the Ontology SDK (OSDK), with inline Action forms and embedded AIP workflows.",
      },
      {
        id: "slate",
        name: "Slate",
        tag: "Bespoke Web Studio",
        category: "Applications",
        track: "North of Ontology",
        summary: "Slate gives developers full control over HTML, CSS, and TypeScript when building custom executive portals and multistep interfaces.",
        details:
          "Slate supports pixel-specific visualizations, dynamic KPIs, cross-filtering, and threshold alerts when operational workflows require custom client-side scripting inside Foundry’s zero-trust perimeter.",
      },
      {
        id: "contour",
        name: "Contour",
        tag: "Cohort & Ad Hoc Exploration",
        category: "Applications",
        track: "North of Ontology",
        summary: "Contour is a point-and-click analytical workbench for joins, cohort slicing, and no-code charting across billion-row datasets.",
        details:
          "Contour enables analysts and domain leads to inspect distributions, evaluate tabular expressions, and publish parameterized analytical boards with full upstream lineage.",
      },
      {
        id: "quiver",
        name: "Quiver",
        tag: "Time Series & Object Canvas",
        category: "Applications",
        track: "North of Ontology",
        summary: "Quiver is a visual analytics canvas for rolling time-series signals, linked object-set drill-downs, and cohort comparisons.",
        details:
          "Quiver allows operators to traverse Ontology graph links visually, overlay statistical baselines on clinical or risk telemetry, and embed interactive signal boards inside Workshop applications.",
      },
      {
        id: "vertex",
        name: "Vertex",
        tag: "What-If Simulation Graphs",
        category: "Applications",
        track: "North of Ontology",
        summary: "Vertex uses Ontology Links to display interactive network topologies and simulate cascading what-if scenarios.",
        details:
          "Vertex models physical supply networks, cold-chain lanes, or counterparty risk graphs so planners can simulate node disruptions, test constraint bottlenecks, and compare mitigation options side by side.",
      },
      {
        id: "aip-governance",
        name: "AIP Logic, Evals & Data Governance",
        tag: "AI Agents · Evals · Markings",
        category: "AI & Governance",
        track: "Across Platform",
        summary: "These capabilities support deterministic LLM workflows and autonomous agents with AIP Evals, Vector Store RAG, Data Health, and row-level security markings.",
        details:
          "These controls bind LLM reasoning strictly to Ontology permissions and simulation dry runs while enforcing automated AIP Evals regression suites, Data Health freshness SLAs, end-to-end lineage, and Spark/LLM FinOps governance.",
      },
    ],
    tracks: [
      {
        id: "south",
        code: "01",
        direction: "South of Ontology",
        title: "Data Engineering",
        summary: "Ingest, transform, version, and validate enterprise data before it enters the Ontology.",
        body: "Centillion connects hybrid cloud lakehouses, streaming buses, and unstructured documents through Data Connection, automates relational onboarding via HyperAuto, and maintains branch-governed PySpark/SQL pipelines and Time Series synchronization backed by Data Health SLAs.",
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
        body: "We build low-code operational command centers in Workshop, bespoke executive interfaces in Slate, cohort and time-series analytics in Contour and Quiver, network scenario simulators in Vertex, and external React/Python apps using the Ontology SDK (OSDK) with bidirectional transactional write-back.",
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
          "IAM/SSO & Markings",
        ],
      },
    ],
  },

  backbone: {
    eyebrow: "MODERN DATA PLATFORMS // ONTOLOGY · FOUNDRY · AIP",
    title: "A Living Decision Platform—Not Just a Data Lake",
    body: "Traditional data platforms stop at passive reporting. Centillion builds on Palantir’s fourfold operational architecture—unifying Data, Logic, Action, and Security into a governed Enterprise Ontology so frontline teams and AI agents can simulate scenarios and execute auditable decisions in real time.",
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
        body: "Deliver mission-specific applications for frontline operators with full lineage, branching, and zero-trust governance.",
      },
    ],
    image: "/images/centillion-erp.webp",
    imageAlt:
      "Monochrome architectural view of an enterprise server hall and fiber-optic data infrastructure",
  },

  advisory: {
    title: "Advisory",
    subheadline: "Why Centillion Labs // Bootcamp to Production",
    body: "Centillion assesses the operational decision you need to improve, the systems and constraints behind it, and the architectural options in front of you. You get an unvarnished recommendation, even when Palantir is not the right fit.",
    qualifications: [
      {
        label: "01 · Production-First Bootcamps",
        body: "Validate live pharma or BFSI workflows in days using real enterprise data and without relying on slide decks.",
      },
      {
        label: "02 · Ontology-Grounded AI Safety",
        body: "Every LLM agent inherits Palantir’s granular RBAC, lineage, and human-in-the-loop approval rules.",
      },
      {
        label: "03 · Built for Internal Ownership",
        body: "We provide structured co-delivery, DevOps packaging, and runbooks so your team can scale independently.",
        emphasis: "",
      },
    ],
    timingTitle: "How Advisory Runs",
    timingNote:
      "We scope the engagement to your operational reality. We align on sessions, stakeholders, and deliverables before kickoff—no Palantir license is required to start.",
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
        body: "Score candidate workflows on operational value, Ontology readiness, and time to production to identify the highest-leverage use case for the first bootcamp.",
      },
      {
        num: "04",
        title: "Execute the Production Roadmap",
        body: "Deliver a concrete build plan covering Ontology design, AIP guardrails, and team enablement—or recommend an alternative architecture if another tool fits better.",
      },
    ],
  },

  contact: {
    title: "Let’s Move from Ambition to Execution",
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
    "Use at least 10 characters to describe the decision.",
  ],
  send: "Submit Assessment Request",
  busy: "Validating…",
  success:
    "Your assessment request was validated. Demo mode is active, so no external email was sent.",
  error: "Request failed. Check your entries and try again.",
  demo: "Requests are validated locally. No Palantir license is needed.",
} as const;
