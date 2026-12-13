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
  affiliation?: string;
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
  location?: string;
  highlightMetric?: string;
  highlightLabel?: string;
  impactNote?: string;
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
  number: string;
  title: string;
  role: string;
  year: string;
  category: "Community & Relief" | "Campus Leadership";
  organisation?: string;
  summary?: string;
  highlights: string[];
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const PORTFOLIO_CONFIG = {
  name: "Abhinav P Ajith",
  shortMonogram: "",
  headlineRole:
    "Engineer | AI/ML | Embedded Systems | Software & Automation | Data Systems",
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
    "I'm the kind of person who can turn a random question into an entire engineering project. It started with wondering how birds navigate across continents and somehow led me into machine learning! Since then, I've jumped between FPGA-based radar processing, embedded systems, computer vision, software automation and data engineering. I enjoy figuring out how things work, experimenting with ideas and occasionally wondering why they stopped working. Curious by nature, an engineer by choice, and always up for a new rabbit hole.",

  focusAreas: [
    {
      title: "Applied AI & Machine Learning",
      detail: "ML ·NLP ·Computer vision ·Predictive modeling ·Multi-agent LLM orchestration.",
    },
    {
      title: "Digital Design & Embedded Systems",
      detail: "FPGA ·HLS/RTL pipeline ·Microcontrollers ·Hardware-software validation ·HLS ·ESP32.",
    },
    {
      title: "Programming, Testing & Automation",
      detail: "Linux ·Architecture Testing ·Validation ·C ·Python ·Workflow automation.",
    },
    {
      title: "Data Engineering & Analytics",
      detail: "SQL ·Data Processing ·Entity Resolution ·Distributed Systems.",
    },
  ],
};

export const ABOUT_DATA = {
  eyebrow: "01 · About Me",
  title: "It usually starts with a 'Wait, but why?'",
  paragraphs: [
    "I've always been the person who doesn't quite stop at the first answer. A random observation, an interesting conversation, or even the smallest everyday occurrence can leave me with a dozen questions.",
    "One question leads to another, and before I realise it, I'm researching something I knew absolutely nothing about a few hours ago. Sometimes it leads to an idea, sometimes an experiment, and occasionally, a completely unexpected rabbit hole.",
    "That's also how I approach the things I work on understanding what's happening beneath the surface, exploring different possibilities, and figuring out how to make something work. I enjoy connecting seemingly unrelated ideas and seeing where a little curiosity can take me.",
    "Outside all that, I'm a football enthusiast, an adventure lover, and someone who enjoys mountain views (preferably without the painfully early morning trek).",
    "I suppose that's just what I am a person who cannot ignore a question once it fascinates me.",
  ],
  sidesHeading: "Four sides of me.",
  sidesSubtitle: "A little more than what meets the eye.",
  fourSides: [
    {
      id: "01",
      number: "01",
      title: "The Questioner",
      subtitle: "Always asking how and why.",
      description:
        "One small observation can turn into hours of exploring, experimenting and finding answers. I'm rarely satisfied with just knowing what something does; I want to understand how and why it works.",
    },
    {
      id: "02",
      number: "02",
      title: "The Midnight Thinker",
      subtitle: "Sleepy, but never out of thoughts.",
      description:
        "From geopolitics and world affairs to football debates and F1 race strategies, my mind has a habit of switching tracks just when it's time to sleep. Hehe!",
    },
    {
      id: "03",
      number: "03",
      title: "The Connector",
      subtitle: "People, conversations & coffee.",
      description:
        "I enjoy meeting new people, building connections and turning a quick introduction into a lasting conversation. Add a cup of coffee and a game of foosball, and you've probably found my kind of networking.",
    },
    {
      id: "04",
      number: "04",
      title: "The Spontaneous Dreamer",
      subtitle: "A diary full of plans. Hehe!",
      description:
        "My diary has mountains to visit, football matches to play and trips to take. Somehow, the plans don't always happen — but something unexpected usually does. And those unplanned moments often make the day worth remembering.",
    },
  ],
  closing: {
    statement: "Tomorrow is another adventure.",
    supporting:
      "New energy, new hopes, new questions. And hopefully, a little closer to yesterday's unfinished plans.",
  },
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "nuvia",
    number: "01",
    organisation: "NUVIA",
    role: "Programming & Automation Intern",
    period: "Sept 2026 – Dec 2026",
    type: "System Validation & GitLab CI Automation",
    highlightMetric: "700+",
    highlightLabel: "parameter validations & 500+ fault checks",
    summary:
      "Worked on Python-based automation and system validation workflows in Linux-based server environments, focusing on hardware/firmware parameter extraction, structured data processing and automated testing. Contributed to building and validating parameter catalogues, implementing JSON/YAML schema checks, executing regression tests and integrating validation workflows into GitLab CI pipelines. Also worked on analysing execution logs, identifying parameter and schema inconsistencies, validating fault definitions and documenting results to support reliable system-level testing.",
    responsibilities: [
      "Executed 700+ parameter-level validations across system test scenarios.",
      "Validated 500+ fault definitions against expected system behaviour.",
      "Monitored system variables and runtime parameters during test execution.",
      "Collected and analysed execution logs to identify errors and inconsistencies.",
      "Investigated schema mismatches and parameter deviations across test outputs.",
      "Worked with Linux-based server environments for testing and validation.",
      "Supported Python-based automation and pytest validation workflows.",
      "Worked with GitLab CI pipelines for automated test execution and reporting.",
    ],
    technicalExposure: [
      "Linux",
      "pytest",
      "JSON Schema",
      "Python",
      "JSON",
      "YAML",
    ],
  },
  {
    id: "medha-servo-drives",
    number: "02",
    organisation: "Medha Servo Drives Pvt. Ltd.",
    role: "Quality Engineering Intern",
    period: "Dec 2025 – June 2026",
    type: "Industrial Control Panel Verification & QA",
    highlightMetric: "06",
    highlightLabel: "core QA & verification workflows",
    summary:
      "Worked with engineering teams on the design, testing and verification of industrial electrical and electronic control panels. Gained practical exposure to quality inspection, product validation, troubleshooting and technical documentation, with a focus on improving product reliability and compliance with engineering requirements.",
    responsibilities: [
      "Performed verification and quality checks against engineering specifications.",
      "Executed structured test procedures and maintained compliance records.",
      "Investigated functional anomalies and supported root-cause analysis during testing cycles.",
      "Coordinated with engineering teams to ensure consistency across testing and validation workflows.",
      "Reviewed test results against predefined acceptance criteria and reported deviations.",
      "Assisted in maintaining test traceability and updating validation documentation across testing cycles.",
    ],
    technicalExposure: [
      "Quality Engineering",
      "System Testing",
      "Troubleshooting",
      "Engineering Documentation",
    ],
  },
];

export const PROJECTS_HEADER = {
  eyebrow: "03 · Things I've Built",
  title: "Okay, so here's what I've been up to.",
  paragraphs: [
    "I've never been very good at leaving an interesting question alone. I like pulling things apart, understanding what's happening underneath, and seeing whether I can make something work a little differently.",
    "That habit has taken me through quite a few unexpected directions. Some taught me new skills, some tested my patience, and all of them left me with something new to learn.",
    "This is a collection of those journeys.",
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "payment-reconciliation",
    number: "06",
    title: "Payment Reconciliation and Distributed Data Processing Architecture",
    shortTitle: "Distributed Payment Reconciliation Architecture",
    period: "September 2026 – Present",
    status: "Ongoing",
    role: "Individual",
    affiliation: "Thoughts while sitting home",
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
    role: "Team Lead, Group of 3",
    affiliation: "Amrita Vishwa Vidyapeetham",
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
        "Led the 3-member team; designed and implemented the HLS signal-processing kernels, integrated Verilog RTL and AXI-Stream interfaces in Vivado, benchmarked Architecture A1 vs. A2, and co-authored the ICETCI 2026 paper.",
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
    status: "In-Progress",
    role: "Individual",
    affiliation: "Thoughts while sitting home",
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
        "System is actively in progress; initial normalisation and fuzzy similarity modules are implemented while end-to-end threshold calibration and API integration are underway.",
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
    period: "May 2026 – August 2026",
    status: "Completed",
    role: "Team Lead, Group of 5",
    affiliation: "BITS School of Management - Degree & Certification Course",
    tier: "featured",
    categoryLabel: "Generative AI | Agentic AI | Multi-Agent Systems",
    categories: ["Agentic AI", "AI / ML", "Software / Data Engineering"],
    shortDescription:
      "Hub-and-spoke multi-agent orchestration platform where a central Travel Coordinator aligns 11 specialised domain agents covering flights, hotels, budgets, visas, weather, safety, and local transport into a single conflict-checked itinerary.",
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
      "Led a 5-member team across architecture, shared state, and agent integration",
      "Incorporates shared state, conflict detection, and human-in-the-loop validation",
    ],
    diagramType: "multi-agent-travel",
    caseStudy: {
      overview:
        "Built an AI-powered multi-agent travel planning platform where 11 specialised domain agents collaborate under a central Travel Coordinator to generate consistent, budget-aligned travel itineraries.",
      problemStatement:
        "Travel planning requires coordinating interdependent constraints across destinations, flights, hotels, budgets, weather, visas, food, activities, safety, packing, and local transportation. Conventional platforms present disconnected search results, leaving users to manually resolve schedule and budget conflicts.",
      motivation:
        "Exploring structured multi-agent orchestration with shared state and explicit conflict resolution rather than relying on a single monolithic prompt.",
      proposedSolution:
        "Architect a hub-and-spoke LangGraph system where a central Travel Coordinator decomposes user requirements, dispatches parallel tasks to 11 domain agents, validates cross-agent constraints, and incorporates human-in-the-loop review.",
      technicalArchitecture: [
        "Central Hub - Travel Coordinator Agent: Parses user intent, maintains shared travel state, assigns tasks, resolves cross-agent conflicts, and compiles the final itinerary.",
        "Logistics & Compliance Agents: Flight Agent, Hotel Agent, Local Transport Agent, and Visa Agent.",
        "Context & Experience Agents: Destination Agent, Weather Agent, Activities Agent, Food Agent, Packing Agent, Safety Agent, and Budget Agent.",
        "Execution Layer: LangGraph shared state, tool calling, MCP integrations, Playwright browser automation, and human-in-the-loop validation.",
      ],
      implementationDetails: [
        "Defined typed shared-state structures in Python and LangGraph so specialist agents read and update structured itinerary segments without overwriting peer outputs.",
        "Implemented conflict-detection rules allowing the Budget Agent and Weather Agent to flag infeasible plans back to the Travel Coordinator.",
        "Integrated live tool calling, MCP connectors, Playwright browser workflows, and human-in-the-loop approval checkpoints across a 5-member team.",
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
        "Successfully delivered a 12-agent hub-and-spoke orchestration system capable of generating conflict-checked, budget-aware multi-day travel itineraries.",
        "Validated shared-state consistency and cross-agent constraint resolution across all 11 specialist modules.",
      ],
      myContribution:
        "Served as Team Lead for the 5-member group; led system architecture design, LangGraph shared-state coordination, conflict-resolution logic, and integration across all agent modules.",
      challengesAndLearning:
        "Coordinating 11 specialist agents required strict state boundaries and deterministic conflict-resolution passes so parallel agent outputs remained consistent with total budget and transit timing.",
    },
  },
  {
    id: "bird-migration-prediction",
    number: "03",
    title: "AI-Driven Prediction of Bird Migration Paths Under the Influence of RF Exposure and Climate Change",
    shortTitle: "Bird Migration Prediction (RF & Climate)",
    period: "November 2024 – January 2025",
    status: "Completed",
    role: "Team Lead, Group of 3",
    affiliation: "Amrita Vishwa Vidyapeetham",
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
        "Preprocess historical barnacle goose migration datasets alongside environmental variables, train Multi-Layer Perceptron (MLP) and Linear Regression models for coordinate prediction, and visualise predicted vs. reference paths geographically using Cartopy.",
      technicalArchitecture: [
        "1. Geospatial & Environmental Data Ingestion: Combines migration coordinate records with climate variables and RF exposure context.",
        "2. Numerical Preprocessing: Cleans and structures spatial features using NumPy.",
        "3. Predictive Modeling: Evaluates Linear Regression baselines against Multi-Layer Perceptron (MLP) models for latitude and longitude estimation.",
        "4. Geospatial Visualisation: Maps predicted trajectories against reference migration paths using Cartopy and Matplotlib.",
      ],
      implementationDetails: [
        "Implemented feature preparation and numerical evaluation pipelines in Python using NumPy.",
        "Trained and compared Linear Regression and Multi-Layer Perceptron models on migration trajectory coordinates.",
        "Generated geographical migration overlays using Cartopy to visually inspect spatial alignment.",
      ],
      technologiesUsed: [
        "Python",
        "Multi-Layer Perceptron (MLP)",
        "Linear Regression",
        "NumPy",
        "Matplotlib",
        "Cartopy",
      ],
      resultsAndEvaluation: [
        "Achieved 0.97% longitude prediction error and 0.36% latitude prediction error as reported in the publication.",
        "Published at COACONS 2025.",
      ],
      myContribution:
        "Led the 3-member research group; handled data preprocessing, MLP and Linear Regression model implementation, geospatial Cartopy visualisation, and research paper preparation.",
      challengesAndLearning:
        "Working with geospatial coordinates across migratory corridors underscored the importance of proper feature scaling and domain-aware error evaluation.",
    },
  },
  {
    id: "handwritten-circuit-recognition",
    number: "02",
    title: "Handwritten Circuit Recognition and Hardware Validation",
    shortTitle: "Handwritten Circuit Recognition & Validation",
    period: "November 2024 – March 2025",
    status: "Completed",
    role: "Team Member, Group of 4",
    affiliation: "Google Certification Course (Online - Coursera)",
    tier: "ai-research",
    categoryLabel: "AI/ML | Computer Vision | Embedded Systems",
    categories: ["AI / ML", "Embedded Systems"],
    shortDescription:
      "End-to-end computer vision and embedded verification pipeline built with Python, OpenCV, ML classifiers, LTSpice, and Raspberry Pi GPIO—recognising hand-drawn electronic components at >91.6% accuracy, reconstructing digital netlists for simulation, and achieving 97.6% output agreement on physical hardware.",
    technologies: [
      "Python",
      "OpenCV",
      "Machine Learning",
      "Computer Vision",
      "NumPy",
      "LTSpice",
      "Raspberry Pi",
      "GPIO",
    ],
    keyResults: [
      "91.6%+ component classification accuracy across hand-drawn circuit symbols",
      "97.6% hardware validation agreement with LTSpice simulation outputs",
      "Automated pipeline from Python/OpenCV segmentation to Raspberry Pi GPIO verification",
    ],
    diagramType: "handwritten-circuit",
    caseStudy: {
      overview:
        "Built an end-to-end handwritten circuit recognition and hardware verification pipeline using Python, OpenCV, Machine Learning, LTSpice, and Raspberry Pi GPIO. The system extracts hand-drawn electronic symbols from paper sketches (>91.6% recognition accuracy), reconstructs digital circuit netlists for electrical simulation in LTSpice, and validates physical circuit outputs via Raspberry Pi GPIO pins with 97.6% simulation-to-hardware agreement.",
      problemStatement:
        "Handwritten electronic circuit sketches are fast to draw during early prototyping, but manually translating pen-and-paper schematics into digital netlists for SPICE simulation and physical breadboard verification is slow and error-prone.",
      motivation:
        "Bridging computer vision with electrical simulation and embedded GPIO instrumentation so a hand-drawn schematic can be verified both mathematically in LTSpice and physically on real hardware.",
      proposedSolution:
        "Combine OpenCV image thresholding and contour segmentation with a Python ML symbol classifier (>91.6% accuracy), convert detected nodes into digital circuit representations for LTSpice simulation, and drive/read physical test points via Raspberry Pi GPIO pins (97.6% match).",
      technicalArchitecture: [
        "1. Image Preprocessing & Segmentation (Python + OpenCV + NumPy): Applies adaptive thresholding, noise filtering, and contour extraction to isolate hand-drawn component strokes and wiring nodes.",
        "2. ML Component Classification (>91.6% Accuracy): Classifies segmented electronic symbols (resistors, sources, and passive/active elements) and maps node connectivity.",
        "3. Digital Netlist & LTSpice Simulation: Reconstructs the circuit topology into a structured digital representation and simulates expected node voltages and electrical responses in LTSpice.",
        "4. Raspberry Pi GPIO Hardware Validation (97.6% Agreement): Drives test signals and reads physical circuit responses through Raspberry Pi GPIO pins, comparing measured hardware outputs against LTSpice simulation benchmarks.",
      ],
      implementationDetails: [
        "Engineered Python and OpenCV preprocessing routines (binarisation, morphological cleanup, bounding-box extraction) to normalise variations in pen stroke thickness and sketch angle.",
        "Trained and evaluated the ML symbol classifier in Python, achieving >91.6% component recognition accuracy across test sketches.",
        "Translated recognised circuit topologies into LTSpice schematics to obtain baseline voltage/logic simulation values.",
        "Programmed Raspberry Pi GPIO test scripts in Python to excite physical breadboard circuits, capture real-time pin responses, and verify a 97.6% match against LTSpice predictions.",
      ],
      technologiesUsed: [
        "Python",
        "OpenCV",
        "NumPy",
        "Machine Learning",
        "Computer Vision",
        "LTSpice",
        "Raspberry Pi",
        "GPIO",
      ],
      resultsAndEvaluation: [
        "Achieved >91.6% electronic component recognition accuracy from hand-drawn circuit images using Python, OpenCV, and ML classification.",
        "Recorded 97.6% output agreement between LTSpice electrical simulations and physical hardware measurements captured via Raspberry Pi GPIO.",
      ],
      myContribution:
        "Collaborated within a 4-member team; developed the Python/OpenCV image-segmentation and ML classification pipeline, configured LTSpice simulation checks, and executed Raspberry Pi GPIO hardware validation tests.",
      challengesAndLearning:
        "Handling variations in hand-drawn stroke thickness, junction overlaps, and symbol orientation required careful OpenCV morphological preprocessing before classification and netlist reconstruction.",
    },
  },
  {
    id: "esp32-gesture-automation",
    number: "04",
    title: "Gesture-Controlled Home Automation Using ESP32",
    shortTitle: "ESP32 Gesture-Controlled Automation",
    period: "March 2024 – May 2024",
    status: "Completed",
    role: "Team Lead, Group of 3",
    affiliation: "Amrita Vishwa Vidyapeetham",
    tier: "embedded-cv",
    categoryLabel: "Embedded Systems | IoT | Digital Electronics",
    categories: ["Embedded Systems"],
    shortDescription:
      "Contactless embedded home automation prototype pairing an APDS-9960 optical gesture sensor over I²C with an ESP32 microcontroller to control connected appliances.",
    technologies: ["ESP32", "Embedded C", "APDS-9960", "I²C", "Embedded Systems"],
    keyResults: [
      "Approximately 1.1-second end-to-end response latency",
      "Approximately 85% gesture recognition accuracy",
    ],
    diagramType: "esp32-gesture",
    caseStudy: {
      overview:
        "Developed a contactless embedded home automation prototype using the APDS-9960 gesture recognition sensor interfaced with an ESP32 microcontroller over I²C.",
      problemStatement:
        "Conventional home automation interfaces rely on physical switches or mobile applications, which can be inconvenient when hands are occupied or when quick contactless control is desired.",
      motivation:
        "Exploring low-latency optical gesture sensing and deterministic microcontroller control logic on resource-constrained embedded hardware.",
      proposedSolution:
        "Interface an APDS-9960 gesture sensor with an ESP32 via I²C, decode directional hand gestures in Embedded C, and map recognised gestures to appliance switching actions.",
      technicalArchitecture: [
        "1. Optical Sensing: APDS-9960 detects directional hand movement.",
        "2. Bus Communication: Transmits sensor readings to ESP32 over I²C.",
        "3. Embedded Control Logic: Interprets gesture states and triggers appliance control outputs.",
      ],
      implementationDetails: [
        "Configured I²C communication between the APDS-9960 sensor and ESP32 in Embedded C.",
        "Implemented gesture decoding and debounced state transitions to prevent accidental triggers.",
        "Mapped distinct directional gestures to home appliance control actions.",
      ],
      technologiesUsed: ["ESP32", "Embedded C", "APDS-9960", "I²C", "Embedded Systems"],
      resultsAndEvaluation: [
        "Measured approximately 1.1-second response latency from gesture input to appliance actuation.",
        "Observed approximately 85% gesture recognition accuracy during testing.",
      ],
      myContribution:
        "Led the 3-member team; handled APDS-9960 sensor interfacing over I²C, Embedded C firmware implementation, gesture-to-action mapping, and latency/accuracy testing.",
      challengesAndLearning:
        "Ambient lighting variations and hand distance affected optical sensor readings, reinforcing the need for threshold tuning and state debouncing in embedded firmware.",
    },
  },
  {
    id: "viola-jones-face-auth",
    number: "05",
    title: "Face Authentication and Intruder Detection Using Viola-Jones",
    shortTitle: "Face Authentication & Intruder Detection",
    period: "Sept 2025 – Oct 2025",
    status: "Completed",
    role: "Team Member, Group of 3",
    affiliation: "Amrita Vishwa Vidyapeetham",
    tier: "embedded-cv",
    categoryLabel: "Computer Vision | Security | Image Processing",
    categories: ["AI / ML"],
    shortDescription:
      "Classical computer-vision authentication and security workflow using Viola-Jones face detection with consecutive failure tracking and an automatic three-attempt intruder lockout.",
    technologies: [
      "Python",
      "Viola-Jones",
      "Computer Vision",
      "Image Processing",
      "Face Detection",
    ],
    keyResults: [
      "Tested across 25 intruder images in ~3 seconds",
      "Automatic lockout triggered after 3 consecutive failed attempts",
    ],
    diagramType: "viola-jones",
    caseStudy: {
      overview:
        "Developed a face authentication and intruder detection workflow in Python using the Viola-Jones algorithm with consecutive failed-attempt tracking and automatic lockout.",
      problemStatement:
        "Basic access-control prototypes often verify identity without accounting for repeated unauthorized access attempts or automated intruder flagging.",
      motivation:
        "Implementing a fast, interpretable classical computer-vision detection pipeline paired with deterministic security state-machine logic.",
      proposedSolution:
        "Combine Viola-Jones Haar-cascade face detection and authentication checks with an attempt counter that enforces a lockout and flags an intruder after three consecutive unsuccessful attempts.",
      technicalArchitecture: [
        "1. Image Input & Face Detection: Locates facial regions using Viola-Jones cascade classifiers.",
        "2. Authentication Check: Evaluates detected face input against enrolled reference data.",
        "3. Attempt Counter & Security State: Grants access on valid match or increments failure counter, triggering a three-failure lockout and intruder alert.",
      ],
      implementationDetails: [
        "Implemented Viola-Jones face detection and authentication flow in Python.",
        "Built state tracking to count consecutive failed attempts and enforce a three-failure lockout.",
        "Evaluated throughput and lockout behaviour using a test set of 25 intruder images.",
      ],
      technologiesUsed: [
        "Python",
        "Viola-Jones",
        "Computer Vision",
        "Image Processing",
        "Face Detection",
      ],
      resultsAndEvaluation: [
        "Processed the 25-image intruder test set in approximately 3 seconds.",
        "Reliably triggered lockout behaviour after three unsuccessful authentication attempts.",
      ],
      myContribution:
        "Collaborated in a 3-member team; implemented the Viola-Jones detection pipeline, authentication state logic, three-failure lockout mechanism, and test evaluation.",
      challengesAndLearning:
        "Demonstrated how classical Haar-cascade pipelines achieve rapid CPU execution while highlighting sensitivity to lighting and pose compared to deeper feature representations.",
    },
  },
];

export const PUBLICATIONS: PublicationItem[] = [
  {
    id: "pub-icetci-2026",
    number: "01",
    title:
      "Implementation of Range-Doppler Frequency Spectrum Map in FPGA for FMCW Radar Applications",
    conference: "ICETCI 2026",
    year: "2026",
    researchArea: "FPGA Acceleration | Digital Signal Processing | FMCW Radar",
    abstract:
      "Presents a hardware-accelerated Range-Doppler frequency spectrum mapping architecture for FMCW radar signal processing on a Xilinx ZCU104 FPGA. Compares a five-stage mono-channel sequential baseline against a PIPELINE- and DATAFLOW-optimised HLS/RTL architecture with 1D/2D FFT and CFAR target detection, achieving approximately 2× faster computation and over 90% resource efficiency.",
    contribution:
      "Designed and evaluated the sequential baseline and PIPELINE/DATAFLOW-optimised HLS architectures, integrated AXI-Stream and Verilog RTL interfaces in Vivado on ZCU104, and analysed latency and resource efficiency.",
  },
  {
    id: "pub-coacons-2025",
    number: "02",
    title:
      "AI-Driven Prediction of Bird Migration Paths Under the Influence of RF Exposure and Climate Change",
    conference: "COACONS 2025",
    year: "2025",
    researchArea: "Applied Machine Learning | Environmental & RF Analysis | Geospatial Modeling",
    abstract:
      "Investigates geographical migration trajectories of barnacle geese in the context of climate change variables and RF exposure using Multi-Layer Perceptron (MLP) and Linear Regression models, achieving 0.97% longitude prediction error and 0.36% latitude prediction error with Cartopy spatial trajectory visualisations.",
    contribution:
      "Implemented the numerical preprocessing pipeline, trained and evaluated MLP and Linear Regression models, and produced geographical trajectory visualisations using Cartopy and Matplotlib.",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming",
    subtitle: "Languages that I have worked with in software, hardware, and data projects.",
    skills: [
      { name: "C" },
      { name: "Python" },
      { name: "Verilog" },
      { name: "SQL", tag: "Basic" },
    ],
  },
  {
    title: "AI and Machine Learning",
    subtitle: "Model development, computer vision, and multi-agent workflows",
    skills: [
      { name: "TensorFlow" },
      { name: "NumPy" },
      { name: "Pandas" },
      { name: "Matplotlib" },
      { name: "Natural Language Processing" },
      { name: "Machine Learning" },
      { name: "Computer Vision" },
      { name: "Generative AI" },
      { name: "RAG Concepts", tag: "Explored" },
      { name: "Agentic AI Workflows", tag: "Actively Explored" },
    ],
  },
  {
    title: "Embedded Systems and Digital Design",
    subtitle: "FPGA design, hardware synthesis, microcontrollers, and circuit simulation",
    skills: [
      { name: "FPGA" },
      { name: "Xilinx Vivado" },
      { name: "C for HLS" },
      { name: "Verilog RTL" },
      { name: "ESP32" },
      { name: "APDS-9960" },
      { name: "Raspberry Pi" },
      { name: "I²C" },
      { name: "Proteus" },
      { name: "MATLAB" },
    ],
  },
  {
    title: "Data Engineering and Distributed Systems",
    subtitle: "Event streaming, analytical storage, and reconciliation pipelines",
    skills: [
      { name: "Apache Kafka", tag: "Project Exposure" },
      { name: "Apache Avro", tag: "Project Exposure" },
      { name: "Apache Iceberg", tag: "Project Exposure" },
      { name: "Trino" },
      { name: "Webhooks" },
      { name: "REST APIs" },
      { name: "Distributed Processing" },
      { name: "Data Reconciliation" },
      { name: "Event-Driven Architecture", tag: "Concepts Explored" },
    ],
  },
  {
    title: "Tools and Development Environment",
    subtitle: "Daily operating environments, version control, and system validation",
    skills: [
      { name: "Linux", tag: "Used" },
      { name: "Git" },
      { name: "GitHub" },
      { name: "VS Code" },
      { name: "Docker" },
      { name: "System Testing", tag: "Used" },
      { name: "Functional Validation" },
      { name: "Debugging" },
      { name: "Test Documentation" },
      { name: "Log Analysis", tag: "Used" },
      { name: "Automation", tag: "Used" },
    ],
  },
];

export const LEADERSHIP_ROLES: LeadershipItem[] = [
  {
    number: "01",
    role: "Youth Convenor",
    title: "Kerala Flood Relief – Hyderabad Operations",
    year: "2018 - 2019",
    category: "Community & Relief",
    summary:
      "Coordinated youth volunteers and relief contributions from Hyderabad to support flood-affected communities in Kerala.",
    highlights: [
      "Coordinated with associations and teams in Hyderabad and Kerala.",
      "Mobilised contributions of food kits, health kits and essential supplies.",
      "Organised collection and sorting of relief materials at the warehouse.",
      "Coordinated loading and dispatch of supplies through trucks to Kerala.",
    ],
  },
  {
    number: "02",
    role: "Youth Volunteer",
    title: "COVID-19 Relief & Community Support",
    year: "2020 - 2023",
    category: "Community & Relief",
    summary:
      "Worked with the Telangana Association for Youth Seva as part of youth-led COVID-19 relief initiatives.",
    highlights: [
      "Supported the arrangement and distribution of oxygen cylinders, food kits and health supplies.",
      "Assisted with patient support, medical check-up arrangements and essential services.",
      "Coordinated travel support for migrant workers returning to their respective states.",
      "Worked alongside association members and coordinated with IAS officers and Telangana government ministers.",
    ],
  },
  {
    number: "03",
    role: "Fest Chairperson",
    title: "Dastaan - National-Level Multifest",
    year: "2025 - 2026",
    category: "Campus Leadership",
    organisation: "Amrita Vishwa Vidyapeetham, Bengaluru",
    highlights: [
      "Led event planning and end-to-end operational execution.",
      "Led a team of 50 members and a total footfall of 5,000 participants.",
      "Coordinated multiple student teams and institutional stakeholders.",
      "Managed sponsorship outreach, client engagement and budget coordination.",
      "Oversaw resource allocation and event execution.",
    ],
  },
  {
    number: "04",
    role: "Overall Coordinator",
    title: "Aarohan - Annual School Science Fest",
    year: "2024 - 2025",
    category: "Campus Leadership",
    organisation: "Amrita Vishwa Vidyapeetham, Bengaluru",
    highlights: [
      "Managed event scheduling and operational planning.",
      "Led student teams and delegated responsibilities.",
      "Coordinated inter-team activities and on-ground execution.",
    ],
  },
  {
    number: "05",
    role: "Overall Coordinator",
    title: "Prakalp - National Science Exhibition",
    year: "2025",
    category: "Campus Leadership",
    organisation: "Amrita Vishwa Vidyapeetham, Bengaluru",
    highlights: [
      "Coordinated exhibition planning and logistics.",
      "Managed on-ground event execution.",
      "Collaborated with participating teams and exhibitors.",
    ],
  },
];

export const CURRENTLY_EXPLORING = [
  "Generative AI and RAG architectures",
  "Multi-agent systems",
  "Distributed data processing",
  "Financial technology systems",
  "Linux-based automation and testing",
  "Embedded systems and FPGA optimisation",
];

export const OPEN_ROLES = [
  "AI/ML opportunities",
  "Embedded Systems opportunities",
  "Software Engineering roles",
  "Data Engineering opportunities",
  "System Testing and Automation roles",
  "Research collaborations",
];