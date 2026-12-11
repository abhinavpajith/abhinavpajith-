export type ProjectCategory =
  | "All Projects"
  | "AI / ML"
  | "Embedded Systems"
  | "FPGA / Digital Design"
  | "Software / Data Engineering"
  | "Agentic AI"
  | "Research";

export interface BenchmarkRow {
  metric: string;
  result: string;
}

export interface ProjectCaseStudy {
  overview: string;
  problemStatement: string;
  motivation: string;
  proposedSolution: string;
  technicalArchitecture: string[];
  implementationDetails: string[];
  technologiesUsed: string[];
  resultsAndEvaluation: string[];
  myContribution: string;
  challengesAndLearning: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  period: string;
  status: string;
  role?: string;
  publication?: string;
  tier: "featured" | "ai-research" | "embedded-cv";
  categoryLabel: string;
  categories: Exclude<ProjectCategory, "All Projects">[];
  shortDescription: string;
  technologies: string[];
  keyResults: string[];
  diagramType:
    | "fmcw-radar"
    | "handwritten-circuit"
    | "bird-migration"
    | "esp32-gesture"
    | "viola-jones"
    | "payment-reconciliation"
    | "entity-resolution"
    | "multi-agent-travel";
  benchmarkTable?: {
    disclaimer: string;
    rows: BenchmarkRow[];
  };
  referenceRepo?: {
    url: string;
    note: string;
  };
  implementationStatusNote?: {
    implemented: string[];
    plannedOrInProgress: string[];
  };
  caseStudy: ProjectCaseStudy;
}

export interface ExperienceItem {
  id: string;
  number: string;
  organisation: string;
  role: string;
  period: string;
  type: string;
  summary: string;
  responsibilities: string[];
  technicalExposure: string[];
}

export interface PublicationItem {
  id: string;
  number: string;
  title: string;
  conference: string;
  year: string;
  researchArea: string;
  abstract: string;
  contribution: string;
  publicationLink?: string;
}

export interface SkillCategory {
  title: string;
  subtitle: string;
  skills: { name: string; tag?: string }[];
}

export interface LeadershipItem {
  title: string;
  role: string;
  organisation?: string;
  highlights: string[];
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const PORTFOLIO_CONFIG = {
  name: "Abhinav P Ajith",
  shortMonogram: "",
  headlineRole:
    "Electronics & Communication Engineer | AI/ML | Embedded Systems | Software & Automation | Data Systems",
  education: {
    degree: "Bachelor of Technology in Electronics and Communication Engineering",
    institution: "Amrita Vishwa Vidyapeetham, Bengaluru",
    cgpa: "8.06 / 10",
    standing: "B.Tech ECE Graduate",
  },
  location: "India",
  availability:
    "Open to opportunities in Bengaluru, Hyderabad, and PAN-India, including graduate roles and entry-level engineering positions.",
  email: "abhinavachus@gmail.com",
  github: "https://github.com/abhinavpajith",
  linkedin: "https://www.linkedin.com/in/abhinav-p-ajith-945042289",
  resumePdfPath: `${basePath}/Abhinav_Master_CV1.pdf`,
};

export const HERO_DATA = {
  roleTag: "HARDWARE, SOFTWARE & EVERYTHING IN BETWEEN",
  headline: "I ask 'why?' a lot. 'What if?' even more",
  intro:
    "I'm the kind of person who can turn a random question into an entire engineering project. It started with wondering how birds navigate across continents and somehow led me into machine learning!",
    "Since then, I've jumped between FPGA-based radar processing, embedded systems, computer vision, software automation and data engineering. I enjoy figuring out how things work, experimenting with ideas and occasionally wondering why they stopped working.",
    "Curious by nature, an engineer by choice, and always up for a new rabbit hole.",
  focusAreas: [
    {
      title: "AI & Machine Learning",
      detail: "Computer vision, predictive modeling, and multi-agent LLM orchestration.",
    },
    {
      title: "Embedded Systems & Digital Design",
      detail: "FPGA HLS/RTL pipelines, microcontrollers, and hardware-software validation.",
    },
    {
      title: "Software Engineering & Automation",
      detail: "Linux system testing, workflow automation, and structured backend services.",
    },
    {
      title: "Data & Distributed Systems",
      detail: "Event-driven streaming, analytical lakehouses, and entity resolution.",
    },
  ],
};

export const ABOUT_DATA = {
  title: "Curiosity has always been my starting point.",
  paragraphs: [
    "I have had the tendency to ask questions that could be left unanswered. The kind that go, ::But why?:: followed by, ::Well, what if...:: and before you know it, three hours have already passed.",
    "Curiosity can arise out of the blue from an observation, from a discussion, or from nothing at all. For me, there isn't much of an on/off switch in my brain.",
    "Curiosity about how everything works, and the unexpected connections that lie beneath everything else, are traits which intrigue me very much. I like to venture into unknown territory, to try new things, even make mistakes while learning from my experiences. (Trial and error deserves some credit too..)",
    "But then, life is not only about wires and displays. I am a football fan, an adventure lover, and a person who likes mountain views – preferably, without getting out of bed at ungodly hours to get them.",
    "I suppose that's just what I am a person who cannot ignore a question once it fascinates me."
  ],
  approachSteps: [
    { step: "01", label: "Understand the problem" },
    { step: "02", label: "Explore the possibilities" },
    { step: "03", label: "Build the system" },
    { step: "04", label: "Test what actually works" },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "nuvia",
    number: "01",
    organisation: "Nuvia",
    role: "Programming & Automation Intern",
    period: "September 2026 – Present",
    type: "System-Level Engineering & Testing",
    summary:
      "Currently working in the area of programming, automation and system architecture testing in a Linux/server environment.",
    responsibilities: [
      "Executing architecture-level test cases.",
      "Testing expected system behaviour.",
      "Monitoring system variables during execution.",
      "Collecting and analysing output logs.",
      "Documenting test observations and results.",
      "Investigating unexpected behaviour.",
      "Working with Linux/server environments.",
      "Supporting testing and automation workflows.",
    ],
    technicalExposure: [
      "Linux",
      "Programming",
      "System Testing",
      "Automation",
      "Log Analysis",
      "Architecture Validation",
    ],
  },
  {
    id: "medha-servo-drives",
    number: "02",
    organisation: "Medha Servo Drives",
    role: "Quality Engineering Intern",
    period: "December 2025 – July 2026",
    type: "Quality Engineering, Validation & Process Verification",
    summary:
      "Worked on quality engineering, testing, validation and structured engineering processes across hardware-software verification workflows.",
    responsibilities: [
      "Performing verification, testing, and quality validation checks against engineering specifications.",
      "Executing structured test procedures and documenting quality observations and compliance records.",
      "Troubleshooting functional anomalies and supporting root-cause analysis during testing cycles.",
      "Collaborating with engineering teams to maintain consistency across testing and validation workflows.",
    ],
    technicalExposure: [
      "Quality Engineering",
      "System Testing",
      "Validation Workflows",
      "Troubleshooting",
      "Engineering Documentation",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "payment-reconciliation",
    number: "06",
    title: "Payment Reconciliation and Distributed Data Processing Architecture",
    shortTitle: "Distributed Payment Reconciliation Architecture",
    period: "September 2026 – Present",
    status: "Ongoing",
    tier: "featured",
    categoryLabel: "FinTech | Data Engineering | Distributed Systems",
    categories: ["Software / Data Engineering"],
    shortDescription:
      "Event-driven distributed payment reconciliation pipeline ingesting gateway webhooks through Kafka and Avro into Apache Iceberg and Trino to detect settlement mismatches, missing records, and fee discrepancies.",
    technologies: [
      "Python",
      "Kafka",
      "Apache Avro",
      "Apache Iceberg",
      "Trino",
      "SQL",
      "Linux",
      "Webhooks",
      "Distributed Systems",
    ],
    keyResults: [
      "~13.3 million transactions processed in development benchmarks",
      "224,237 messages/sec Kafka producer throughput (dev benchmark)",
      "89.98% end-to-end reconciliation rate in benchmark runs",
    ],
    diagramType: "payment-reconciliation",
    benchmarkTable: {
      disclaimer:
        "Note: The figures below are reported development benchmarks captured during controlled system testing, not production-scale deployment claims.",
      rows: [
        { metric: "Transactions processed", result: "~13.3 million" },
        { metric: "Kafka producer throughput", result: "224,237 messages/sec" },
        { metric: "Kafka-to-Iceberg ingestion", result: "12,832 rows/sec" },
        { metric: "Benchmark mix gate", result: "94.71%" },
        { metric: "End-to-end reconciliation", result: "89.98%" },
      ],
    },
    caseStudy: {
      overview:
        "Designed and developed a distributed payment reconciliation architecture that processes gateway events and bank settlement records, validates transaction amounts, and identifies discrepancies across asynchronous financial ledgers.",
      problemStatement:
        "Every digital payment generates records across multiple independent systems. A payment gateway may report collecting ₹1,000, while the bank settlement record shows ₹976.40 after deductions such as MDR and GST. Without automated reconciliation, missing transactions, duplicate records, amount mismatches, settlement delays, and incorrect deductions remain undetected.",
      motivation:
        "Financial ledger accuracy requires deterministic validation across high-throughput, failure-prone event streams where retries, schema changes, and partial settlements occur routinely.",
      proposedSolution:
        "Build a decoupled, schema-enforced streaming pipeline using webhooks, Apache Kafka, Avro, Apache Iceberg, and Trino paired with a reconciliation engine that explicitly models MDR and GST deductions and flags exceptions for investigation.",
      technicalArchitecture: [
        "1. Webhook Ingestion: Receives payment gateway events, parses incoming transaction payloads, and validates structural integrity.",
        "2. Kafka Event Streaming: Publishes validated payment events to partitioned Kafka topics processed by consumer groups.",
        "3. Avro Schema Management: Enforces structured event serialization using schema IDs, compatibility rules, and controlled schema evolution.",
        "4. Reliability Mechanisms: Implements retry handling, dead-letter queues (DLQ), idempotency keys, duplicate suppression, supervisor-loop concepts, and failure monitoring.",
        "5. Data Ingestion & Storage: Streams validated records into Apache Iceberg tables for structured analytical storage.",
        "6. Query & Reconciliation Engine: Queries records via Trino and SQL, comparing gateway values against bank settlements while accounting for MDR and GST.",
      ],
      implementationDetails: [
        "Implemented Python producers and consumers with idempotent state checks to avoid double-counting retried webhook deliveries.",
        "Configured Avro schema validation prior to analytical sink commits so malformed payloads route cleanly to dead-letter queues.",
        "Authored SQL reconciliation queries in Trino to classify records into matched settlements, missing transactions, duplicates, fee/tax variances, and manual investigation queues.",
      ],
      technologiesUsed: [
        "Python",
        "Apache Kafka",
        "Apache Avro",
        "Apache Iceberg",
        "Trino",
        "SQL",
        "Linux",
        "Webhooks",
        "Distributed Systems",
      ],
      resultsAndEvaluation: [
        "Processed ~13.3 million transactions in development benchmark runs.",
        "Recorded 224,237 messages/sec Kafka producer throughput and 12,832 rows/sec Kafka-to-Iceberg ingestion in development benchmarks.",
        "Achieved 94.71% benchmark mix gate and 89.98% end-to-end reconciliation in controlled testing.",
      ],
      myContribution:
        "End-to-end architecture design, streaming pipeline implementation, schema validation workflow, reconciliation logic, and benchmark instrumentation.",
      challengesAndLearning:
        "Balancing ingestion throughput with strict idempotency and schema evolution taught practical lessons in backpressure handling, dead-letter isolation, and financial rounding/deduction modeling.",
    },
  },
  {
    id: "fpga-fmcw-radar",
    number: "01",
    title: "FPGA-Based Range-Doppler Frequency Spectrum Mapping for FMCW Radar Applications",
    shortTitle: "FPGA Range-Doppler Processing for FMCW Radar",
    period: "September 2025 – May 2026",
    status: "Completed and Published",
    publication: "ICETCI 2026",
    tier: "featured",
    categoryLabel: "FPGA | Embedded Systems | Digital Signal Processing",
    categories: ["FPGA / Digital Design", "Embedded Systems", "Research"],
    shortDescription:
      "Hardware-accelerated Range-Doppler frequency spectrum mapping pipeline for FMCW radar on Xilinx ZCU104 using High-Level Synthesis (HLS), Verilog RTL, AXI-Stream interconnects, and CFAR detection.",
    technologies: [
      "C",
      "C for HLS",
      "Verilog",
      "Xilinx Vivado",
      "ZCU104",
      "FFT",
      "FPGA",
      "AXI",
      "CFAR",
    ],
    keyResults: [
      "Approximately 2× faster computation over sequential baseline",
      "More than 90% resource efficiency reported in project evaluation",
      "Published at ICETCI 2026",
    ],
    diagramType: "fmcw-radar",
    caseStudy: {
      overview:
        "Implemented an FPGA-based Range-Doppler frequency spectrum mapping architecture for FMCW radar applications using High-Level Synthesis and RTL design, comparing sequential and hardware-optimised architectures.",
      problemStatement:
        "FMCW radar systems generate continuous beat-frequency signal data that must undergo 2D spectral transformation and thresholding to determine target distance and relative velocity. Traditional sequential processing architectures introduce computational latency and limit real-time processing performance.",
      motivation:
        "Exploring how hardware-level parallelism, pipelining, and dataflow scheduling on an FPGA can accelerate multi-stage radar signal processing compared to sequential execution.",
      proposedSolution:
        "Design and evaluate two FPGA architectures on the Xilinx ZCU104 platform—a five-stage mono-channel sequential baseline (Architecture A1) and a PIPELINE/DATAFLOW-optimised architecture (Architecture A2)—integrating 1D/2D FFT and CFAR target detection over AXI-Stream.",
      technicalArchitecture: [
        "Architecture A1 (Five-Stage Mono-Channel Baseline): Sequential baseline implementing the core radar signal-processing pipeline to profile stage-by-stage latency.",
        "Architecture A2 (Optimised Architecture): Applies HLS PIPELINE and DATAFLOW pragmas to enable concurrent stage execution and hardware-level acceleration.",
        "System Integration: Connects HLS IP blocks with Verilog RTL wrappers via Vivado IP Integrator using AXI Interconnect and AXI-Stream interfaces on ZCU104.",
      ],
      implementationDetails: [
        "Developed 1D FFT (range compression) and 2D FFT (Doppler velocity spectrum) processing blocks in C for HLS.",
        "Integrated Constant False Alarm Rate (CFAR) thresholding logic for adaptive target detection.",
        "Configured AXI interconnect and AXI-Stream data movement in Xilinx Vivado IP Integrator targeting the ZCU104 board.",
        "Evaluated timing, latency, and hardware resource utilisation between Architecture A1 and Architecture A2.",
      ],
      technologiesUsed: [
        "C",
        "C for HLS",
        "Verilog RTL",
        "Xilinx Vivado",
        "ZCU104 FPGA",
        "1D/2D FFT",
        "AXI / AXI-Stream",
        "CFAR",
      ],
      resultsAndEvaluation: [
        "Achieved approximately 2× faster computation with the optimised PIPELINE/DATAFLOW architecture compared to the sequential baseline.",
        "Reported more than 90% resource efficiency in the project evaluation.",
        "Research findings accepted and published at ICETCI 2026.",
      ],
      myContribution:
        "Designed and implemented the HLS signal-processing kernels, integrated Verilog RTL and AXI-Stream interfaces in Vivado, benchmarked Architecture A1 vs. A2, and co-authored the ICETCI 2026 paper.",
      challengesAndLearning:
        "Managing streaming data dependencies across 1D and 2D FFT stages under DATAFLOW constraints highlighted how memory partitioning and AXI-Stream backpressure directly govern hardware throughput.",
    },
  },
  {
    id: "borrower-entity-resolution",
    number: "07",
    title: "Borrower Entity Resolution Across Fragmented Credit Bureau Records",
    shortTitle: "Borrower Entity Resolution Engine",
    period: "October 2026 – Present",
    status: "In Development",
    tier: "featured",
    categoryLabel: "FinTech | Data Engineering | Entity Resolution",
    categories: ["Software / Data Engineering", "AI / ML"],
    shortDescription:
      "Probabilistic and deterministic record-linkage pipeline designed to consolidate inconsistent borrower identities across fragmented credit bureau pulls into traceable unified borrower profiles.",
    technologies: [
      "Python",
      "Record Linkage",
      "RapidFuzz",
      "PostgreSQL",
      "FastAPI",
      "Data Normalisation",
      "Probabilistic Matching",
    ],
    keyResults: [
      "7-stage normalisation, blocking, scoring, and resolution workflow",
      "Audit-friendly classification: Match, Non-match, and Manual Review",
      "Maintains lineage back to raw source bureau records",
    ],
    diagramType: "entity-resolution",
    referenceRepo: {
      url: "https://github.com/dedupeio/dedupe",
      note: "External open-source reference repository studied for probabilistic deduplication concepts — not my own implementation.",
    },
    implementationStatusNote: {
      implemented: [
        "Schema design for multi-source borrower records and lineage metadata.",
        "Field normalisation rules for names, addresses, and formatting variations.",
        "Initial fuzzy string similarity experimentation using RapidFuzz.",
      ],
      plannedOrInProgress: [
        "Blocking key optimisation to reduce pairwise comparison complexity at scale.",
        "Calibrated probabilistic scoring thresholds and manual-review queue routing.",
        "PostgreSQL persistence layer and FastAPI resolution endpoints.",
      ],
    },
    caseStudy: {
      overview:
        "Developing an entity-resolution system to identify potentially matching borrower records across fragmented financial datasets and consolidate them into unified, traceable borrower profiles.",
      problemStatement:
        "A borrower frequently appears across multiple credit bureau pulls with variations in spelling, initials, address formatting, and secondary identifiers. Exact string matching misses legitimate links, producing fragmented borrower profiles and duplicate credit identities.",
      motivation:
        "Accurate credit assessment and deduplication in financial systems depend on resolving noisy real-world identity records without falsely merging distinct individuals.",
      proposedSolution:
        "Implement a multi-stage entity-resolution workflow combining domain-specific field normalisation, candidate blocking, multi-attribute fuzzy similarity comparison, and threshold-based deterministic/probabilistic classification.",
      technicalArchitecture: [
        "1. Data Ingestion: Collects structured borrower records and validates incoming schema fields.",
        "2. Normalisation: Standardises names, cleans addresses, resolves abbreviations, and handles spelling variations.",
        "3. Blocking: Groups candidate records sharing blocking keys to avoid quadratic all-pairs comparisons.",
        "4. Record Comparison: Computes multi-attribute similarity scores using fuzzy string matching.",
        "5. Entity Resolution & Classification: Applies deterministic rules and probabilistic confidence thresholds to classify pairs into Match, Non-match, or Requires Manual Review.",
        "6. Unified Identity: Consolidates matched records while preserving full traceability to source records.",
      ],
      implementationDetails: [
        "Building normalisation pipelines in Python to clean noisy name and address tokens prior to comparison.",
        "Evaluating RapidFuzz string similarity metrics alongside record-linkage scoring strategies.",
        "Designing PostgreSQL relational schemas and FastAPI interfaces for querying unified borrower clusters and audit trails.",
        "Studied dedupeio/dedupe as an external reference implementation for active-learning and probabilistic entity linkage concepts.",
      ],
      technologiesUsed: [
        "Python",
        "Record Linkage",
        "RapidFuzz",
        "PostgreSQL",
        "FastAPI",
        "Probabilistic Matching",
      ],
      resultsAndEvaluation: [
        "System is actively in development; initial normalisation and fuzzy similarity modules are implemented while end-to-end threshold calibration and API integration are in progress.",
      ],
      myContribution:
        "Designing the 7-stage resolution architecture, building Python normalisation and similarity scoring prototypes, and structuring the PostgreSQL/FastAPI service design.",
      challengesAndLearning:
        "Tuning blocking keys and similarity thresholds requires careful trade-offs between recall (catching noisy spelling variations) and precision (preventing false merges between family members sharing addresses).",
    },
  },
  {
    id: "multi-agent-travel-planner",
    number: "08",
    title: "AI-Powered Multi-Agent Travel Planning System",
    shortTitle: "Multi-Agent Travel Planning Platform",
    period: "2026 – Present",
    status: "In Development",
    role: "Team Leader, 5-member team",
    tier: "featured",
    categoryLabel: "Generative AI | Agentic AI | Multi-Agent Systems",
    categories: ["Agentic AI", "AI / ML", "Software / Data Engineering"],
    shortDescription:
      "Hub-and-spoke multi-agent orchestration platform where a central Travel Coordinator aligns 11 specialised domain agents—covering flights, hotels, budgets, visas, weather, safety, and local transport—into a single conflict-checked itinerary.",
    technologies: [
      "Python",
      "LangGraph",
      "LLM Integration",
      "Multi-Agent Orchestration",
      "Shared State",
      "Tool Calling",
      "MCP Integrations",
      "Playwright",
    ],
    keyResults: [
      "12-agent hub-and-spoke architecture led by a central Travel Coordinator",
      "Leading a 5-member engineering team across architecture and agent integration",
      "Incorporates shared state, conflict detection, and human-in-the-loop validation",
    ],
    diagramType: "multi-agent-travel",
    implementationStatusNote: {
      implemented: [
        "System architecture blueprint, shared state schema, and LangGraph orchestration graph.",
        "Core Travel Coordinator delegation logic and initial specialised agent prototypes.",
      ],
      plannedOrInProgress: [
        "Full integration of all 11 domain agents with live tool calling and MCP connectors.",
        "Automated Playwright browser data collection workflows and budget/schedule conflict resolution.",
        "Human-in-the-loop approval checkpoints prior to final itinerary consolidation.",
      ],
    },
    caseStudy: {
      overview:
        "Developing an AI-powered multi-agent travel planning platform where 11 specialised agents collaborate under a central Travel Coordinator to generate consistent, budget-aligned travel itineraries.",
      problemStatement:
        "Travel planning requires coordinating interdependent constraints across destinations, flights, hotels, budgets, weather, visas, food, activities, safety, packing, and local transportation. Conventional platforms present disconnected search results, leaving users to manually resolve schedule and budget conflicts.",
      motivation:
        "Exploring structured multi-agent orchestration with shared state and explicit conflict resolution rather than relying on a single monolithic prompt.",
      proposedSolution:
        "Architect a hub-and-spoke LangGraph system where a central Travel Coordinator decomposes user requirements, dispatches parallel tasks to 11 domain agents, validates cross-agent constraints, and incorporates human-in-the-loop review.",
      technicalArchitecture: [
        "Central Hub — Travel Coordinator Agent: Parses user intent, maintains shared travel state, assigns tasks, resolves cross-agent conflicts, and compiles the final itinerary.",
        "Logistics & Compliance Agents: Flight Agent, Hotel Agent, Local Transport Agent, and Visa Agent.",
        "Context & Experience Agents: Destination Agent, Weather Agent, Activities Agent, Food Agent, Packing Agent, Safety Agent, and Budget Agent.",
        "Execution Layer: LangGraph shared state, tool calling, MCP integrations, Playwright browser automation, and human-in-the-loop validation.",
      ],
      implementationDetails: [
        "Defined typed shared-state structures in Python and LangGraph so specialist agents read and update structured itinerary segments without overwriting peer outputs.",
        "Designed conflict-detection rules allowing the Budget Agent and Weather Agent to flag infeasible plans back to the Travel Coordinator.",
        "Coordinating a 5-member team across agent modules, tool integrations, and validation workflows.",
      ],
      technologiesUsed: [
        "Python",
        "LangGraph",
        "LLMs",
        "Multi-Agent Orchestration",
        "Tool Calling",
        "MCP Integrations",
        "Playwright",
        "Human-in-the-Loop",
      ],
      resultsAndEvaluation: [
        "Project is actively in development; core coordinator orchestration and agent interfaces are built while full tool integrations, Playwright workflows, and end-to-end conflict resolution are under active development.",
      ],
      myContribution:
        "Serving as Team Leader of the 5-member team; leading system architecture design, LangGraph shared-state coordination, and integration across all agent modules.",
      challengesAndLearning:
        "Coordinating 11 specialist agents requires strict state boundaries and deterministic conflict-resolution passes so parallel agent outputs remain consistent with total budget and transit timing.",
    },
  },
  {
    id: "bird-migration-prediction",
    number: "03",
    title: "AI-Driven Prediction of Bird Migration Paths Under the Influence of RF Exposure and Climate Change",
    shortTitle: "Bird Migration Prediction (RF & Climate)",
    period: "November 2024 – January 2025",
    status: "Completed and Published",
    publication: "COACONS 2025",
    tier: "ai-research",
    categoryLabel: "Machine Learning | Research | RF and Environmental Analysis",
    categories: ["AI / ML", "Research"],
    shortDescription:
      "Machine-learning analysis investigating geographical migration trajectories of barnacle geese alongside climate variables and RF exposure context using MLP and Linear Regression models.",
    technologies: [
      "Python",
      "MLP",
      "Linear Regression",
      "Machine Learning",
      "NumPy",
      "Matplotlib",
      "Cartopy",
    ],
    keyResults: [
      "Longitude prediction error: 0.97%",
      "Latitude prediction error: 0.36%",
      "Published at COACONS 2025",
    ],
    diagramType: "bird-migration",
    caseStudy: {
      overview:
        "Developed a machine-learning-based prediction approach to analyse geographical migration patterns of barnacle geese and investigate environmental, climate-related, and RF exposure relationships.",
      problemStatement:
        "Avian migration routes respond to shifting environmental conditions, geographical cues, and climate-related variables. Modeling spatial trajectories across varying environmental contexts requires combining geospatial data analysis with predictive machine learning.",
      motivation:
        "Combining an interest in electromagnetic/RF environments with environmental data science to explore whether regression and neural network models can accurately track migratory coordinate shifts.",
      proposedSolution:
        "Preprocess historical barnacle goose migration datasets alongside environmental variables, train Multi-Layer Perceptron (MLP) and Linear Regression models for coordinate