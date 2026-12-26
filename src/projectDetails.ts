export interface ProjectDetails {
  detailedDescription: string;
  features: string[];
  architecture: string[];
  workflow: string[];
  challenges: string[];
  outcomes: string[];
  video?: string;
  videoDuration?: string;
  badge?: string;
}

// Imported only by the project drawer.
export const projectDetails = {
  "accounting-automation": {
    video: "/projects/accounting-automation/video.mp4?v=1790517087238",
    videoDuration: "1:00 Walkthrough",
    badge: "Double-Entry Ledger & Reconciliation",
    detailedDescription:
      "Accounting Automation (LedgerAI) is an audit-grade autonomous financial operating system built on strict double-entry bookkeeping principles. It mathematically guarantees that total debits equal total credits, eliminates duplicate bank feed items via SHA-256 transaction fingerprints, and executes multi-factor fuzzy reconciliation between invoices and bank logs. Featuring 11 integrated modules including real-time general ledger, statutory tax calculation (TDS and GST ITC), maker-checker dual authorization, and an AI SQL-grounded Copilot, the system provides complete financial visibility with zero hardcoded mocks over an embedded SQLite 3 WAL database.",
    features: [
      "Autonomous Double-Entry Core: Enforces mathematical balance invariants across general ledgers and trial balances with zero discrepancies.",
      "SHA-256 Transaction Fingerprinting: Cryptographically hashes transaction attributes to prevent duplicate entries across overlapping bank statement imports.",
      "3-Way Multi-Factor Reconciliation: Correlates bank feeds, purchase invoices, and vendor records using fuzzy matching algorithms and confidence scoring.",
      "Statutory Tax & Compliance Engine: Automatically calculates and validates applicable TDS deductions and GST input tax credit allocations.",
      "Maker-Checker Dual Governance: Segregates duties between transaction drafters and approvers with tamper-evident audit trails and chained logs.",
      "AI Copilot & Natural-Language Queries: Context-aware conversational assistant grounded in SQL schema to query financial metrics and balance sheets in plain English.",
    ],
    architecture: [
      "React 19 & TypeScript Frontend Studio",
      "FastAPI & Python Core Accounting Engine",
      "SQLite 3 WAL Transaction Store",
      "Gemini API for Invoice OCR & SQL Copilot",
      "Multi-Factor Fuzzy Matching Pipeline",
    ],
    workflow: [
      "Accountants upload raw bank feeds or vendor invoices in PDF or CSV formats.",
      "SHA-256 hashes deduplicate rows while OCR extractors parse vendor line items.",
      "The rule engine auto-classifies transactions into balanced double-entry vouchers.",
      "Fuzzy reconciliation aligns bank movements against open accounts payable.",
      "Supervisors review and approve entries under maker-checker access controls.",
    ],
    challenges: [
      "Enforcing strict double-entry balance equality during real-time multi-currency conversions and FX gain/loss adjustments.",
      "Handling non-standard invoice layouts and noisy OCR scans without generating phantom accounting entries.",
      "Maintaining sub-50ms query response times across large general ledger audit trails in an embedded SQLite engine.",
    ],
    outcomes: [
      "Automated 85%+ of manual invoice entry and bank reconciliation cycles for finance teams.",
      "Achieved 100% mathematical ledger balance consistency with automated invariant enforcement.",
      "Streamlined statutory tax audits by maintaining immutable, chained transaction logs.",
    ],
  },
  "ai-research-ops": {
    video: "/projects/ai-research-ops/video.mp4?v=1790517087238",
    videoDuration: "0:32 Walkthrough",
    badge: "Autonomous API Intelligence",
    detailedDescription:
      "AI Research Ops is an enterprise-grade agentic verification system built with FastAPI and React 18. It automates primary developer documentation discovery, 11-claim integration schema extraction (Pydantic v2), tri-rubric scoring (Technical Score, Access Friction, and Agent Readiness), blind dual-agent corroboration, and deterministic human QA reconciliation across 100 enterprise software platforms with a 95.0% verified accuracy benchmark.",
    features: [
      "Autonomous 6-Stage Pipeline: Orchestrates primary documentation discovery, claim extraction, tri-rubric scoring, blind dual-agent verification, human QA audit, and deterministic reconciliation.",
      "100-App Ecosystem Benchmark: Comprehensive multi-dimensional evaluation covering CRM, Developer Tools, Messaging, Payments, and Scraping platforms.",
      "11-Claim Atomic Matrix: Formulates strict Pydantic v2 schemas validating OAuth2/API Key auth, rate limits, SDK availability, sandbox environments, and admin governance.",
      "Model Context Protocol (MCP) Standard: Tracks official vendor MCP servers, open-source community adapters, and direct REST tool-calling readiness.",
      "Live Query & Execution Engine: Real-time interactive terminal executing on-demand research passes with live step logs and streaming updates.",
      "Dual-Layer Blind Verifier: Eliminates AI hallucinations through an independent Stage 4 corroboration agent operating without extraction context.",
    ],
    architecture: [
      "FastAPI Async Agent Backend",
      "Pydantic v2 Strict Claim Validation",
      "Dual-LLM Engine (Groq LLaMA-3 & Gemini)",
      "Blind Independent Corroboration Agent",
      "Deterministic QA Reconciliation Engine",
      "React 18 + Vite High-Performance Dashboard",
    ],
    workflow: [
      "Primary Discovery: Queries 8 documentation vectors for endpoints, SDKs, and auth specifications.",
      "Claim Extraction: Parses and structures 11 atomic claims with primary citations.",
      "Tri-Rubric Scoring: Computes Technical Score (0-10), Friction Level, and Agent Readiness.",
      "Blind Verification: Independent second agent cross-checks claims without extraction context.",
      "Reconciliation: Applies deterministic human QA overrides into the final verified dataset.",
    ],
    challenges: [
      "Preventing LLM hallucinations across complex enterprise authentication and gating rules.",
      "Handling heterogeneous API documentation structures across 100 disparate vendors.",
      "Standardizing emerging Model Context Protocol (MCP) tooling definitions alongside legacy REST/GraphQL APIs.",
    ],
    outcomes: [
      "Achieved 95.0% verified corroboration accuracy across all 100 benchmark applications.",
      "Zero schema defects via strict Pydantic v2 validation and deterministic merge rules.",
      "Sub-second interactive querying across the complete 100-app dataset in React 18.",
    ],
  },
  "text2viz-ai-analytics-visualization-platform": {
    video: "/projects/text2viz-ai-analytics-visualization-platform/video.mp4?v=1790517087238",
    videoDuration: "1:00 Walkthrough",
    badge: "Full Voice & SQL Demo",
    detailedDescription:
      "Voice2Viz is a voice-enabled visual analytics platform that translates English questions and spoke transcripts into structured, secure read-only SQL queries. Using the Web Speech API for voice matching and LLaMA-3 pipelines for schema parsing, the application executes commands against SQLite, MySQL, or PostgreSQL engines. It auto-identifies appropriate coordinates to render charts (Bar, Line, Pie, Area, Scatter, Heatmap, or Treemap) and produces AI business summaries.",
    features: [
      "Voice & Text Workspace: Transcribes spoke queries instantly via Web Speech APIs and pairs them with natural-language text inputs.",
      "Smart Catalog Synchronization: Analyzes and maps table schemas, data fields, and primary/foreign key relations into an interactive local directory.",
      "Auto-Visualization Engine: Recommends and configures appropriate coordinate axes and layout types based on returned dataset structures.",
      "Real-Time Business Summarizer: Generates clear text summaries highlighting trends, peak metrics, and performance ratios from SQL responses.",
      "Strict Transaction Security: Sanitizes generated queries before submission, explicitly blocking modifying commands to preserve read-only selectivity.",
      "Interactive Dashboard Studio: Saves generated visualization blocks into real-time custom layouts with fully adjustable grid boxes.",
    ],
    architecture: [
      "React SPA UI & Web Speech SDK",
      "Express.js Backend & Auth Service",
      "FastAPI Python SQL Execution Engine",
      "Groq Cloud API with LLaMA-3 Pipelines",
      "Adaptive Relational Database Connectors",
    ],
    workflow: [
      "System scans the selected target database to cache schemas, relations, and table outlines.",
      "Users speak or type queries into the workspace, initiating speech-to-text transcription hooks.",
      "FastAPI agents parse the schema metadata using LLaMA-3 logic chains to formulate SQL queries.",
      "SQL security modules inspect syntax lists, discarding unsafe or modifying transaction commands.",
      "Safe queries run against active databases, and dataset results trigger auto-charting blocks with bulleted insights.",
    ],
    challenges: [
      "Tolerating spoken voice typos and acoustic variations to map transcripts to correct database table names.",
      "Developing robust regex patterns to block harmful prompt injection maneuvers without affecting valid SELECT operations.",
      "Mapping diverse relational datasets to correct dimensions for Bar, Line, Scatter, or Treemap graphs.",
    ],
    outcomes: [
      "Designed and deployed a dual-input analytics solution successfully translating speech directly to SQL queries.",
      "Built a secure database proxy checking execution logs and blocking destructive updates, inserts, or deletes.",
      "Automated technical data analysis workflows by compiling instant text insights alongside interactive visual blocks.",
    ],
  },
  "labskraft-assessment-learning-cloud-platform": {
    video: "/projects/labskraft-assessment-learning-cloud-platform/video.mp4?v=1790517087238",
    videoDuration: "0:55 Walkthrough",
    badge: "Cloud Exam & VM Proctor",
    detailedDescription:
      "LabsKraft is an enterprise scholastic engine built for deploying, taking, and reviewing technical evaluations. It supports structured assessment runs including live schema deployment on MySQL, adaptive multi-choice database pooling, proctoring tracks with cameras or screen captures, and direct gateway connections to real cloud resources like virtual machines, console terminals, and interactive labs.",
    features: [
      "Multi-Round Assessment Engine: Drag-and-drop orchestration of custom exams merging SQL tasks, MCQ datasets, file uploads, and online repositories in sequential order.",
      "Execution Runner with Live Sandbox: Integrated browser consoles running active candidates' queries on sandboxed SQL schema layouts with instant feedback loops.",
      "Real-Time Candidate Proctoring: Automated workspace activity trackers utilizing webcam scans and system focus flags to secure evaluation credibility.",
      "Dynamic Media & Dataset Injectors: Multi-format parsing engines generating live database schemas on MySQL, tag classifications, and customized difficulty banks.",
      "High-Fidelity Virtual Machine Control: Secure client console terminals supporting instant provisioning, runtime checks, and lifecycle tasks on AWS compute nodes.",
      "Role-Based Analytics Suites: Comprehensive dashboards mapping performance statistics, user progress matrices, downloadable spreadsheets, and audit journals.",
    ],
    architecture: [
      "Express API with Knex & SQL Services",
      "MySQL 8 & AWS Web Services (Cognito, S3)",
      "React 19, Vite 7 & Tailwind CSS",
      "AWS Virtual Machine & Cloud Console integration",
    ],
    workflow: [
      "Staff define round constraints, assign target cohorts, and deploy live MySQL schemas via zip configurations.",
      "Candidates initiate assessments, and their browser terminal schedules query evaluations against actual server backends.",
      "Background proctor monitors register webcam activity snapshots and track focus events on active windows.",
      "Knex services capture marks, compile total outcomes, and export CSV scorecards for trainer review.",
      "Integrations dynamically spin up AWS lab VMs and route user commands directly to secure shell runtimes.",
    ],
    challenges: [
      "Dynamically mapping and creating isolated, sandboxed MySQL table definitions from arbitrary user zip assets.",
      "Enforcing frame-rate proctoring checks across different browsers without lagging user execution lines.",
      "Coordinating state preservation and countdown timers smoothly during transitions between asynchronous round types.",
    ],
    outcomes: [
      "Delivered an end-to-end full-stack learning and assessment ecosystem tailored for high-volume recruitment pipelines.",
      "Reduced evaluator assessment overhead by 80% by automating SQL queries testing, MCQ banks parsing, and grading runs.",
      "Engineered a premium responsive glassmorphic interface with micro-animations and custom responsive themes.",
    ],
  },
  "aws-manager-automated-cloud-optimization-billing-suite": {
    video: "/projects/aws-manager-automated-cloud-optimization-billing-suite/video.mp4?v=1790517087238",
    videoDuration: "1:00 Walkthrough",
    badge: "DevOps Cost Optimizer",
    detailedDescription:
      "AWS Manager is a robust enterprise dashboard built during the KloudKraft tenure to bring central oversight and fiscal savings to distributed cloud environments. By implementing precise idle metrics scanners, checking CPU utilization patterns through CloudWatch, and linking into Cost Explorer, the platform automatically halts inactive non-whitelisted assets. Featuring regional AWS resource discovery (S3, RDS, EBS, Lambda) alongside automated Google Sheets synchronization, it eliminates resource leakage, lowers bills, and streamlines cost tracking.",
    features: [
      "Dashboard command deck with real-time counters, active node grids, and manual bulk start/stop actions.",
      "Idle-stop automation engine tracking CPU utilization metrics (<4%) and uptime scopes.",
      "Comprehensive action logger and scan history table tracking state changes with detailed criteria.",
      "Detailed organizational cohort group managers executing actions on schedule blocks.",
      "Regional resource maps identifying untagged RDS, S3, Lambdas, and orphaned EBS blocks.",
      "Costing views displaying month-to-date regional spend figures alongside synchronized Google Sheets charts.",
    ],
    architecture: [
      "Boto3 AWS Resource & Billing SDK",
      "Python Flask API with APScheduler",
      "React UI running on custom Vite bundles",
      "Fernet-encrypted SQLite Config Engine",
      "Google Sheets API Integration (gspread)",
    ],
    workflow: [
      "Boto3 handlers inspect all defined regional endpoints to discover active instances.",
      "Cron schedulers compute rolling resource idle percentages via CloudWatch telemetry logs.",
      "Secure whitelists bypass automated stop signals for protected mission-critical instances.",
      "Financial reports are generated, formatted, and written directly into client Spreadsheet cells.",
      "Administrators view consolidated status maps, audit traces, and billing logs from the control deck.",
    ],
    challenges: [
      "Safely managing secure cross-region IAM keys while scanning numerous disjointed accounts.",
      "Retrieving and aggregating cost dimensions in real-time from Cost Explorer APIs efficiently.",
      "Structuring unified, granular tables mapping disparate AWS service resources cleanly.",
    ],
    outcomes: [
      "Engineered automated cost control architectures lowering test environment cloud spendings significantly.",
      "Streamlined technical audits and reports by mapping asset data feeds directly to active Google Sheets.",
      "Built resilient, high-productivity DevOps portals utilizing unified UI grids and bulk task schedules.",
    ],
  },
  "ai-powered-b2b-scraper-analytics-platform": {
    video: "/projects/ai-powered-b2b-scraper-analytics-platform/video.mp4?v=1790517087238",
    videoDuration: "1:00 Walkthrough",
    badge: "Market Intelligence",
    detailedDescription:
      "A robust enterprise-grade B2B market intelligence platform containing stateful scraping engines, heuristic HTML scrapers, rotated user-agents, and automated Llama-3.1 classifiers. The backend utilizes SQL relational schemas (Products, Suppliers, and many-to-many lookups), while the front-end features high-density interactive dashboards with Chart.js visualization cards and live macOS-inspired log terminals driven by HTML5 Server-Sent Events (SSE).",
    features: [
      "Dynamic Multi-Platform Crawlers: Targeted extraction rules for catalog showrooms (IndiaMart, Alibaba, TradeIndia) complete with randomized sleep intervals, header rotation, and polite polling policies.",
      "Resilient AI-Fallback Generator: Auto-switches to real-time synthetic listing engines to generate category-precise catalog item prices and regions if scrapers get rate-limited or blocked by Cloudflare capchas.",
      "Groq LLaMA Standardization: Automatically cleans supplier suffixes, standardizes missing fields, classifies items into structured categories, and maps coordinates using Groq with robust local regex fallbacks.",
      "Relational SQLite Database Schema: Cleans and resets logs on active pipeline runs, persisting data into normalized Products, Suppliers, and product-supplier relationship schemas.",
      "High-Density Dashboard Visualizations: Renders 5 active Chart.js interactive widgets covering price brackets, category breakdown, keyword counts, and region density with zero dependencies on image charts.",
      "SSE Log Terminal Streamer: Provides execution outputs line-by-line via Server-Sent-Events (SSE) displayed within a retro high-fidelity macOS terminal design.",
    ],
    architecture: [
      "Python Multi-Platform Scraper Engine",
      "Groq LLaMA-3.1 Classifier Pipe",
      "SQLite Entity-Relation Database",
      "Flask Server-Sent Events log streamer",
      "HTML5 High-Density Client Dashboard",
    ],
    workflow: [
      "Operators type query keywords or paste direct B2B catalog showroom URLs inside web consoles.",
      "Python scrapers rotate headers to extract cards, or execute sandbox fallbacks to ensure uninterrupted stream workflows.",
      "Batched data payloads undergo Llama-3.1 context parsing to format company profiles, item pricing, and regional names.",
      "Transactional SQLite databases flush historical caches, loading current catalog segments cleanly.",
      "Dynamic dashboards trigger real-time Chart.js transitions and stream output traces directly to client terminal components.",
    ],
    challenges: [
      "Avoiding aggressive bot defenses (captchas, status 403, and geoblocking) cleanly without interrupting pipeline progression.",
      "Correcting unstructured, incomplete seller profiles and country tags into uniform geographic standards.",
      "Synchronizing live thread execution blocks to stream line-by-line logs reliably to standard web interfaces via SSE.",
    ],
    outcomes: [
      "Engineered end-to-end automated B2B scraping and formatting pipelines connecting directly with LLMs and relational databases.",
      "Built resilient hybrid parsers ensuring continuous dashboard visual performance using adaptive sandbox synthetic fallback data generators.",
      "Developed a clean, responsive analytics control desk containing interactive charts and terminal logs.",
    ],
  },
  "ai-ppt-presentation-generator": {
    video: "/projects/ai-ppt-presentation-generator/video.mp4?v=1790517087238",
    videoDuration: "1:00 Walkthrough",
    badge: "AI Presentation Studio",
    detailedDescription:
      "AI PPT Presentation Generator is a high-performance full-stack web application that leverages structured LLM synthesis to instantly create beautifully formatted, presentation-ready PowerPoint (.pptx) slide decks from single prompts. Integrating React 19, Express.js on Node.js, and multi-tier AI execution (Groq LLaMA 3.3 for lightning-fast presentation outlines and structures, Gemini for specialized vector graphics and dynamic imagery), the platform offers custom typographic themes, interactive slide editors, responsive layout canvases, and a local json flat-file database fallback when Supabase persistence is unconfigured.",
    features: [
      "AI Presentation Outline Generator: High-speed structured slide plan drafting with Groq LLaMA 3.3 and automatic failovers to Gemini 3.5 Flash.",
      "Custom Graphic Synthesis: Dynamic visual generation delivering professional AI stock imagery and color-themed vector SVG graphics on-the-fly.",
      "Professional Theme Pairings: Eleven beautifully designed creative categories with precise font pairings, content ratios, and responsive layouts.",
      "Direct pptx Compilation: XML-based presentation compilation via pptxgenjs translating state definitions directly into pure Microsoft .pptx files.",
      "Dual Hybrid Persistence: Seamless SQL schema reads and writes with Supabase, paired with automatic flat-file db.json fallbacks.",
      "Secure Token-Based Authentication: Multi-tier secure login with encrypted JWT session management and user isolation rules.",
    ],
    architecture: [
      "React 19 SPA Frontend",
      "Express.js REST API Server",
      "Groq & Gemini Core Orchestrator",
      "PptxGenJS XML Binary Compiler",
      "Supabase & Hybrid JSON DB Layer",
    ],
    workflow: [
      "Operators submit high-level topics, selecting specific slide limits, target audience styles, and core design theme profiles.",
      "Groq or Gemini systems synthesize comprehensive, structured slide nodes detailing individual point structures and lists.",
      "Visual engines concurrently produce vector SVG blueprints and tailored thematic imagery to embed into slide templates.",
      "The local canvas visualizes fully responsive layouts, letting users adjust, review, and download pure compiled office-ready binaries.",
    ],
    challenges: [
      "Securing clean, fully formatted JSON structures from prompt models under varied, non-standard text inputs.",
      "Rendering consistent 16:9 canvas dimensions adaptively across heavily fragmented responsive web viewports.",
      "Converting nested React state objects into valid Open Office XML boundaries containing custom pixel constraints.",
    ],
    outcomes: [
      "Designed and deployed responsive presentation builder compiling native, fully formatted Microsoft PowerPoint .pptx downloads.",
      "Integrated dual-redundant AI fallback engines ensuring continuous generation capabilities under various API token limitations.",
      "Engineered automated fallback database modules maintaining 100% active operational uptime without throwing service errors.",
    ],
  },
  "mano-workforce-intelligence-platform": {
    video: "/projects/mano-workforce-intelligence-platform/video.mp4?v=1790517087238",
    videoDuration: "1:12 Walkthrough",
    badge: "500+ Active Users | iOS & Android",
    detailedDescription:
      "Mano is a high-density corporate workforce tracking, team communication, and HR administration ecosystem. Optimized with a specialized Obsidian dark aesthetic scaled to a compact 80%-equivalent layout for low visual fatigue during extended monitoring sessions, it encapsulates fine-grained multi-role JWT security, location-validated geofenced check-ins with polygon boundary analysis, real-time encrypted Direct & Group messaging powered by a custom Socket.io hub, end-to-end recruitment pipelines with AI PDF resume parsing, automated HR contract and CTC document compilers, and RAG-driven daily activity log analysis.",
    features: [
      "High-Density Industrial UI: Ultra-compact 'Obsidian' dark theme with 80% equivalent global zoom and 13px bases for maximum screen real estate.",
      "Multi-Tenant JWT Authentication: Robust cookie sessions supporting Super-Admin, Org-Admin, HR staff, and general Employee access rights.",
      "Real-Time Geofenced Monitoring: Instant check-in/out logging with GPS boundary verification and automated out-of-boundary fraud detection.",
      "Full Chat & Collaboration Hub: High-throughput Socket.io direct & group channels with encrypted logs and removed-member access checks.",
      "Careers & AI Parser Portal: Advanced applicant recruitment tracker containing an AI Job Description generator and candidate resume scorer.",
      "HR Document Generation Studio: Automatic document automation compiling Appointment/Offer Letters with full monthly and annual CTC calculators.",
      "Holidays & Leave Management: Multi-category request system with team-wide calendar details, balances calculation, and HR approval paths.",
      "Mano Copilot & AI Chatbot: Groq LLaMA and Xenova all-MiniLM embedding pipelines powering landing widget and internal context guide.",
    ],
    architecture: [
      "Obsidian High-Density React UI",
      "Express 5.x REST API Server",
      "Socket.io Direct & Group Messaging Bus",
      "Redis Cache & Queue Server",
      "Knex.js & MySQL Relational Core",
      "Groq & Xenova AI RAG Pipelines",
    ],
    workflow: [
      "Staff log GPS-verified attendances and list structured task cards on local workspaces.",
      "WebSocket signals instantly alert coordinators of check-ins or unread chat channel activities.",
      "AI pipelines parse incoming candidate PDFs while document studios auto-generate CTC matrices.",
      "Administrative consoles display real-time analytics, database queries tracks, and system alerts.",
    ],
    challenges: [
      "Orchestrating high-density, low-fatigue responsive layouts spanning numerous administrative modules in 13px base fonts.",
      "Designing atomic data sovereignty isolating tenant organization logs and credentials securely.",
      "Controlling real-time direct/group typing states and removed-member timeline visibility cleanly over Socket.io.",
    ],
    outcomes: [
      "Delivered production-grade HRM system live-tested at attendance.mano.co.in with 500+ daily members.",
      "Slashed manual resume analysis and reporting overheads via integrated Groq and document-generator services.",
      "Secured lightning-fast dashboard navigation speed under substantial concurrent data queries.",
    ],
  },
  "ai-powered-forecasting-inventory-optimization": {
    video: "/projects/ai-powered-forecasting-inventory-optimization/video.mp4?v=1790517087238",
    videoDuration: "1:00 Walkthrough",
    badge: "Walmart Sparkathon Finalist",
    detailedDescription:
      "An advanced forecasting and inventory optimization system designed to manage perishable goods. Utilizing high-fidelity predictive modeling and time series analyses, it dynamically updates prices and predicts shelf-lives under various demand fluctuations, maximizing retail efficiency.",
    features: [
      "Dynamic pricing and markdown adjustment algorithms to optimize margins before expiry.",
      "High-precision time series analysis for highly accurate seasonal demand forecasting.",
      "Real-time shelf-life and spoilage predictions utilizing multi-factor classification.",
      "Live supplier and supply-chain track-and-trace analytics with interactive map features.",
      "Automated stock-alert notifications dispatched via REST APIs to warehouse managers.",
    ],
    architecture: [
      "Time Series Prediction Engine",
      "Spoilage Scoring Pipeline",
      "Dynamic Pricing Optimiser",
      "React Dashboard UI",
      "FastAPI REST Backend",
    ],
    workflow: [
      "Inventory updates stream continuously through secure REST API ingestion points.",
      "Time series analytics forecast demand curves relative to seasonal and promotion variables.",
      "Spoilage modules score item risks and automatically adjust dynamic markdowns.",
      "Warehouse leaders check heat maps to rebalance stocks and schedule immediate dispatches.",
    ],
    challenges: [
      "Predicting perishable micro-trends under sparse historical sales distribution datasets.",
      "Harmonizing price elasticities inside the automated discount feedback loop.",
      "Sustaining dashboard response times during heavy multi-node database sync cycles.",
    ],
    outcomes: [
      "Enhanced demand forecasting accuracy to 92%+ for highly volatile perishable groupings.",
      "Simulated a 30% reduction in grocery and inventory spoilage waste.",
      "Improved supply chain transit planning efficiency by 45% using predictive dispatches.",
    ],
  },
  "ai-driven-construction-erp-rag-intelligence": {
    video: "/projects/ai-driven-construction-erp-rag-intelligence/video.mp4?v=1790517087238",
    videoDuration: "1:00 Walkthrough",
    badge: "Enterprise RAG Intelligence",
    detailedDescription:
      "A full-stack, enterprise-grade construction ERP system integrated with RAG (Retrieval-Augmented Generation) intelligence. By parsing text documents and structural databases, it enables natural-language querying and live LLM-based weekly and monthly reporting, cutting down manual administrative cycles while strengthening operational oversight.",
    features: [
      "RAG-based AI chatbot enabling conversational natural-language queries over project documents and databases using FAISS and LangChain.",
      "LLM-powered automated weekly and monthly report generation from live project module data.",
      "Unified ERP modules covering schedule, cost, contracts, quality, and document control.",
      "Role-based multi-stakeholder collaboration with configurable workflow approval chains.",
      "Real-time analytics dashboards visualizing KPIs for schedule variance and cost burn.",
      "Scalable backend architecture deployed on AWS with MySQL relational data storage.",
    ],
    architecture: [
      "FAISS Vector Retrieval Pipeline",
      "LangChain Orchestration Hub",
      "React Frontend Dashboard",
      "Node.js Backend Services",
      "MySQL Relational Data Layer",
      "AWS Cloud Infrastructure",
    ],
    workflow: [
      "Project managers update schedule and cost details within the ERP modules.",
      "System auto-documents edits and feeds them to the FAISS RAG embedding pipeline.",
      "Stakeholders query project databases or PDFs using the natural-language chatbot interface.",
      "LLM summarization engine aggregates weekly modules and auto-compiles executive reviews.",
    ],
    challenges: [
      "Mitigating hallucination risks in RAG answers to ensure project statistics remain strictly accurate.",
      "Designing highly optimized MySQL schemas for complex multi-module enterprise query latency.",
      "Handling real-time token processing limits during high-frequency concurrent stakeholder chats.",
    ],
    outcomes: [
      "Reduced time-to-report generation by 60% through automated LLM drafting.",
      "Enabled natural-language inquiries across 1000+ files with sub-3s response speeds.",
      "Decreased coordination delays by 45% through enhanced multi-team transparency.",
    ],
  },
  "ai-based-crisis-management-system": {
    video: "/projects/ai-based-crisis-management-system/video.mp4?v=1790517087238",
    videoDuration: "1:00 Walkthrough",
    badge: "Disaster Response AI",
    detailedDescription:
      "A life-saving crisis response and disaster management system. By fusing deep learning satellite classification with NLP-based citizen alert tracking, the platform routes critical help where needed. Features map-based route planning and a lightweight offline-first SMS fallback module to ensure operation in infrastructure blackouts.",
    features: [
      "AI/ML image classification over satellite bands for real-time flood, fire, and structural damage detection.",
      "Data fusion engine combining NASA/Sentinel feeds, geo-tagged social signals, and civil alerts.",
      "NLP alert analyzer categorization and entity extraction to prioritize field dispatcher calls.",
      "Graph-based escape route planning to calculate optimal safety paths around danger polygons.",
      "SMS-based communication fallback enabling operations in cellular grid degradation.",
    ],
    architecture: [
      "Deep Learning Satellite Analyzer",
      "NLP Parsing Pipeline",
      "Multi-Source Signal Fusion Engine",
      "Graph-Based Routing Service",
      "SMS Gateway Integrator",
      "React Command Hub UI",
    ],
    workflow: [
      "Ingests live Sentinel-2 tiles, social messaging logs, and government weather feeds.",
      "Computer vision identifies compromised regions and overlays risk heat maps.",
      "NLP prioritizes urgent citizen distress signals and maps key coordinates.",
      "Routing modules compute obstacle-avoiding evacuations and alert users via SMS.",
    ],
    challenges: [
      "Processing and aligning disparate satellite image bands during stormy conditions.",
      "Filtering rumor mills or irrelevant reports from social streams during crisis events.",
      "Structuring high-compression message formats to convey routing over sub-140-character SMS.",
    ],
    outcomes: [
      "Reduced situational tracking response cycles from 45 min down to under 8 min.",
      "Achieved 92% accurate disaster level classification on historic test scenarios.",
      "Built resilient communication framework validated for critical emergency response.",
    ],
  },
  "ai-powered-skill-mapper": {
    video: "/projects/ai-powered-skill-mapper/video.mp4?v=1790517087238",
    videoDuration: "1:00 Walkthrough",
    badge: "Career AI Platform",
    detailedDescription:
      "A dynamic educational tech platform transforming text profiles into modular career expansion pathways. Combining RAG, psychometrics, and vector embeddings, the app discovers individual skill gaps and generates progress dashboards detailing optimal learning roadmaps.",
    features: [
      "Generative AI roadmap creation dynamically mapped using LangChain and RAG pipelines.",
      "Structured skill-gap assessment based on localized corporate credential requirements.",
      "Career simulation tools mapping historical trajectories and wage growth variables.",
      "Psychometric test engine evaluating operational values and problem-solving styles.",
      "Dynamic progress dashboards keeping students on track with responsive UI calendars.",
    ],
    architecture: [
      "RAG Skill Knowledge Base",
      "LangChain Matching Agent",
      "Psychometric Scoring Engine",
      "Career Trajectory Simulator",
      "React Learning Dashboard",
    ],
    workflow: [
      "Users submit general CVs, career ambitions, and perform the psychometric assay.",
      "RAG matching models retrieve ideal target milestones from professional lists.",
      "Generative AI agent structures a personalized, step-by-step career path roadmap.",
      "Dashboard compiles learning targets and tracks calendar progress interactively.",
    ],
    challenges: [
      "Resolving highly divergent career roadmaps without overwhelming the student with choices.",
      "Optimizing response generation speeds of custom embedded LLM chains.",
      "Maintaining high-precision mapping as industry role titles rapidly shift.",
    ],
    outcomes: [
      "Delivered a 94% approval rating across surveyed beta user profiles.",
      "Saved hours of personal counseling by compiling instant structured roadmaps.",
      "Successfully indexed and categorized 500+ dynamic pathways spanning tech, design, and business.",
    ],
  },
  "ai-powered-railway-traffic-optimisation-system": {
    video: "/projects/ai-powered-railway-traffic-optimisation-system/video.mp4?v=1790517087238",
    videoDuration: "1:00 Walkthrough",
    badge: "Sub-50ms Solver",
    detailedDescription:
      "An award-winning railway coordination solution that automates complicated route scheduling, line allocations, and incident recoveries. By pairing hyper-fast mathematical solver algorithms with an intuitive human-in-the-loop design, the platform maintains timing and passenger communication even during heavy grid disruptions.",
    features: [
      "Constrained optimization solvers determining scheduling over complex network junctions.",
      "Greedy and heuristic allocation models facilitating efficient platform changes.",
      "Event-driven recovery simulator evaluating distinct disruption scenarios in parallel.",
      "Human-in-the-loop override panels preserving central operator safety supervision.",
      "Automated commuter broadcast alerts pushing immediate status changes through REST APIs.",
    ],
    architecture: [
      "Injunction Optimizer Engine",
      "Platform Allocator Heuristic",
      "Disruption Scenario Simulator",
      "Event Ingestion Hub",
      "React Dispatch Board UI",
    ],
    workflow: [
      "Live terminal positions stream directly through high-capacity event hubs.",
      "Solvers process thousands of network constraints within millisecond latency.",
      "Disruption modules calculate ranked options for delay mitigation.",
      "The operator reviews outcomes and approves or manually overrides active tracks.",
    ],
    challenges: [
      "Solving large-scale combinatorial scheduling decisions within strict sub-50ms windows.",
      "Visualizing congested platform topologies cleanly on unified operator dashboards.",
      "Guaranteeing safe and deterministic recommendations under simultaneous routing incidents.",
    ],
    outcomes: [
      "Achieved sub-50ms operational calculations on typical edge server hardware.",
      "Simulated 60% average delay mitigation across complex high-congestion trials.",
      "Provided transparent human-supervised safety loops fitting strict railway guidelines.",
    ],
  },
} satisfies Record<string, ProjectDetails>;
