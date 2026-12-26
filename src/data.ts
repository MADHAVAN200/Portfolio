export const profile = {
  name: "Madhavan Nadar",
  headline: "AI & Data Science Engineer | Full-Stack Developer",
  location: "Mumbai, Maharashtra, India",
  bio: "Driven professional passionate about leveraging data and AI to solve complex problems and create impactful business solutions.",
  followers: 245,
  following: 180,
  cgpa: 8.68,
};

export const summary = {
  text: "I studied AI and data science at SIES Graduate School of Technology. My work spans university learning tools, accounting software and construction management. I also led a six-person design team at GDG Mumbai.",
};

export const education = [
  {
    institute: "SIES Graduate School of Technology",
    year: "2022 - 2026",
    degree: "B.E. in Artificial Intelligence and Data Science",
    detail: "CGPA: 8.68 / 10 | Focused on Deep Learning, Big Data Analytics, and Cloud Computing.",
    modules: [
      "Deep Learning & Neural Networks",
      "Data Warehousing & Mining",
      "Advanced Algorithms",
      "Cloud Computing & Microservices",
      "Natural Language Processing",
      "Computer Vision",
      "Reinforcement Learning",
      "Big Data Analytics",
    ],
    achievements: [
      {
        title: "Technical Head | AI & DS Student Council",
        desc: "Elected to lead technical initiatives and curate hands-on workshops. Organized dynamic hackathons and code labs covering NLP, Deep Learning, and computer vision pipelines for 200+ students.",
      },
      {
        title: "Winner | Inter-College Hackathon 2023",
        desc: "Designed and prototyped an automated ML emergency triage priority routing framework, winning 1st place among 40+ engineering groups.",
      },
      {
        title: "Published Researcher | Construction AI",
        desc: "Authored and published a research study on integrating predictive machine learning modeling and automated natural language auditing to optimize construction project delays and safety constraints.",
      },
    ],
  },
  {
    institute: "SIES College of Arts, Science and Commerce, Mumbai",
    year: "2022",
    degree: "Higher Secondary Certificate (HSC)",
    detail: "12th | HSC | Percentage: 54.67 / 100",
  },
  {
    institute: "Our Lady Of Good Counsel High School, Mumbai",
    year: "2020",
    degree: "Secondary School Certificate (SSC)",
    detail: "10th | SSC | Percentage: 81.40 / 100",
  },
];

export const internships = [
  {
    company: "MitrasAI Inc",
    domain: "AI & NLP Applications",
    role: "AI/ML Intern",
    technologies: [
      "LLMs",
      "RAG / NLP",
      "Python",
      "Speech-to-Text",
      "Prompt Engineering",
      "Fine-Tuning",
      "Model Evaluation"
    ],
    handledAreas: [
      "LLM Application Eng",
      "NLP Feature Integration",
      "Model Accuracy & Eval"
    ],
    summary:
      "Optimized LLM-powered applications used by Westcliff University, UC, and NYU to improve scalability and performance.",
    details: [
      "Designed and optimized LLM prompts to enhance response accuracy by 35% in production clients.",
      "Integrated advanced NLP features, including Speech-to-Text and automated report summary compile pipelines.",
      "Evaluated model performance and accuracy, converting educational business needs into low-latency AI solutions."
    ],
    duration: "Sep 2025 - Jan 2026",
    outcomes:
      "Successfully launched scalable LLM architectures and speech processing modules for major universities.",
    metrics: { institutions: "3 Unis", inference_boost: "+35%", reporting_effort: "-70%" },
    impact: [
      "Shipped production LLM applications for Westcliff, UC, and NYU.",
      "Reduced report compilation effort by 70% via dynamic context builders."
    ],
  },
  {
    company: "KloudKraft",
    domain: "E-Learning & Cloud Tech",
    role: "Software Developer Intern",
    technologies: [
      "React",
      "Express",
      "MySQL",
      "AWS (EC2, RDS, Lambda)",
      "REST APIs",
      "UI/UX Design"
    ],
    handledAreas: [
      "Full-Stack Development",
      "AWS Deployments",
      "Production Reliability"
    ],
    summary:
      "Engineered LabsKraft, an industry e-learning tracking SaaS serving over 1,000 daily active trainees.",
    details: [
      "Built full-stack trainee workflow modules covering skill mapping and performance progress metrics.",
      "Deployed and automated serverless cloud infrastructure on AWS utilizing EC2, RDS, and Lambda.",
      "Secured cross-device responsive UI accessibility and active production bug resolution."
    ],
    duration: "Sep 2025 - March 2026",
    outcomes:
      "Launched full trainee-management portal with sub-second page delivery under concurrent usage.",
    metrics: { active_users: "1,000+", deployment: "On-Time", uptime: "99.9%" },
    impact: [
      "Digitized career training and evaluation workflows for 1,000+ daily active users.",
      "Maintained zero-downtime reliability through proactive queries tuning."
    ],
    links: [
      { label: "LabsKraft Login", url: "https://www.labskraft.com/login", type: "globe" }
    ]
  },
  {
    company: "MANO PPL (Mano Project Pvt. Ltd.)",
    domain: "Construction & HR Tech",
    role: "Full-Stack Dev & AI Engineer Intern",
    technologies: [
      "Node.js",
      "Express",
      "React",
      "React Native",
      "Flutter",
      "RAG / NLP",
      "AWS (EC2, RDS)"
    ],
    handledAreas: [
      "Full-Stack Engineering",
      "RAG Chatbots",
      "Mobile Applications"
    ],
    summary:
      "Built a corporate web ecosystem, AI ERP, custom HRM, and mobile clients serving over 500 daily users.",
    details: [
      "Redesigned the responsive firm portal featuring liquid glass visual panels and Express backend routing.",
      "Shipped full-stack HRM platform and companion attendance mobile apps (React Native & Flutter) to store fronts.",
      "Implemented a RAG-based server chatbot for natural-language questioning over database log metrics."
    ],
    duration: "April 2025 - April 2026",
    outcomes:
      "Automated corporate and HR pipelines, shifting key tracking tasks from manual labor to software.",
    metrics: { daily_users: "500+", cloud_uptime: "99.9%", manual_tasks: "-70%" },
    impact: [
      "Slashed administrative scheduling overhead by 70% with active automation utilities.",
      "Delivered 4 production-grade systems securely hosted on AWS EC2 & RDS."
    ],
    links: [
       { label: "Company Website", url: "https://www.mano.co.in/", type: "globe" },
       { label: "HRM Platform Web", url: "https://attendance.mano.co.in/", type: "globe" },
       { label: "iOS App Store", url: "https://apps.apple.com/ie/app/mano-attendance/id6760896400", type: "appstore" },
       { label: "Android Play Store", url: "https://play.google.com/store/apps/details?id=co.mano.attendance", type: "playstore" }
    ]
  },
];

export interface ProjectSummary {
  slug: keyof typeof import("./projectDetails").projectDetails;
  title: string;
  link: string;
  liveLink?: string;
  playStoreLink?: string;
  appStoreLink?: string;
  tech: string[];
  description: string;
  stats: Record<string, string>;
  category: string;
}

export const projects: ProjectSummary[] = [
  {
    slug: "accounting-automation",
    title: "Accounting Automation",
    link: "https://github.com/MADHAVAN200/Accounting-Automation",
    tech: ["React 19", "Vite", "TypeScript", "Tailwind CSS", "Python", "FastAPI", "SQLite 3 (WAL)", "Gemini API", "Double-Entry Engine"],
    description:
      "An audit-grade, AI-driven financial operating system that bridges raw bank statements, invoice documents, and strict double-entry bookkeeping with SHA-256 deduplication and 3-way fuzzy reconciliation.",
    stats: { reconciliation: "3-Way\nFuzzy", invariant: "Debits =\nCredits", dedup: "SHA-256\nHash" },
    category: "Enterprise & Full-Stack Systems",
  },
  {
    slug: "ai-research-ops",
    title: "AI Research Ops: Autonomous Multi-Stage Verification Platform",
    link: "https://github.com/MADHAVAN200/AI-Research-Ops",
    tech: ["FastAPI", "Python", "Pydantic v2", "React 18", "TypeScript", "Groq API", "Google Gemini", "Vite"],
    description:
      "An autonomous 6-stage AI intelligence and verification platform that benchmarks, extracts, and validates 11 atomic API integration claims across 100 enterprise software ecosystems with zero hallucinations.",
    stats: { apps_audited: "100 Apps", accuracy: "95.0% Verified", claims: "11 Atomic Claims" },
    category: "AI & Deep Tech Solutions",
  },
  {
    slug: "text2viz-ai-analytics-visualization-platform",
    title: "Natural Language Analytics & Visualisation Platform",
    link: "https://github.com/MADHAVAN200/Text-to-Visualisation",
    tech: ["React (TypeScript)", "Express.js", "Python FastAPI", "LLaMA-3 (Groq API)", "SQLite / MySQL / PostgreSQL", "Web Speech API", "Recharts", "Tailwind CSS"],
    description:
      "An intelligent workspace that enables non-technical users to query SQL databases in plain English or spoken voice, instantly executing queries, auto-generating charts, and providing AI-driven business insights.",
    stats: { query_mode: "Voice &\nText", auto_viz_chart: "AI Auto-\nSelect", execution: "Safe Read-\nOnly SELECT" },
    category: "AI & Deep Tech Solutions",
  },
  {
    slug: "labskraft-assessment-learning-cloud-platform",
    title: "LabsKraft: Cloud Learning & Assessment Platform",
    link: "",
    tech: ["Node.js", "Express", "MySQL", "AWS Cognito", "AWS S3", "Knex.js", "React 19", "Vite 7", "Framer Motion", "Tailwind CSS"],
    description:
      "A high-performance cloud-based assessment and learning platform for technical education, enabling custom multi-round exams (SQL, MCQ, code environments), live proctoring, and cloud lab gateways.",
    stats: { assessments: "Active", challenge_types: "4 Modular\nFormats", proctoring: "Webcam/\nScreen" },
    category: "Enterprise & Full-Stack Systems",
  },
  {
    slug: "aws-manager-automated-cloud-optimization-billing-suite",
    title: "AWS Manager: Automated Cloud Optimization & Billing Suite",
    link: "",
    tech: ["Python Flask", "Boto3 AWS SDK", "React (Vite)", "SQLite", "gspread (Google Sheets)", "APScheduler", "Fernet Cryptography"],
    description:
      "An enterprise-grade cloud optimization and cost control platform designed to monitor EC2 fleets, audit resource usage, enforce auto-stop scheduling, and stream costing reports directly to Google Sheets.",
    stats: { automation_rate: "70%", average_savings: "30%+", multi_region: "Active" },
    category: "Enterprise & Full-Stack Systems",
  },
  {
    slug: "ai-powered-b2b-scraper-analytics-platform",
    title: "AI-Powered B2B Scraper & Analytics Platform",
    link: "https://github.com/MADHAVAN200/AI-Powered-B2B-Scraper-Analytics-Platform",
    tech: ["Python", "Groq AI LLaMA-3.1", "SQLite", "Flask", "Chart.js", "BeautifulSoup", "HTML Heurist Parsing"],
    description:
      "An end-to-end B2B catalog collection, extraction, and analytical platform that crawls major marketplaces (IndiaMart, Alibaba, TradeIndia), standardizes attributes using Llama-3.1, and presents real-time analytics on a premium web dashboard.",
    stats: { products_processed: "239+", categories: "12+", charts_active: "5" },
    category: "AI & Deep Tech Solutions",
  },
  {
    slug: "ai-ppt-presentation-generator",
    title: "AI PPT Presentation Generator",
    link: "https://github.com/MADHAVAN200/AI-PPT-Generator",
    tech: ["React 19", "Express.js", "Gemini API", "Groq LLaMA", "PptxGenJS", "Supabase", "Tailwind CSS"],
    description:
      "A complete full-stack presentation orchestrator that transforms brief topic prompts into professional, multi-slide PowerPoint decks with AI-synthesized content, theme layouts, and export-ready slides.",
    stats: { generations: "1,500+", outline_speed: "<3s", design_count: "11+" },
    category: "AI & Deep Tech Solutions",
  },
  {
    slug: "mano-workforce-intelligence-platform",
    title: "Mano Workforce Intelligence Platform",
    link: "https://github.com/MADHAVAN200/Attendance-Web",
    liveLink: "https://attendance.mano.co.in/",
    playStoreLink: "https://play.google.com/store/apps/details?id=co.mano.attendance",
    appStoreLink: "https://apps.apple.com/ie/app/mano-attendance/id6760896400",
    tech: ["React 18", "Express 5.x", "Socket.io", "Redis", "Knex.js", "MySQL", "Groq Cloud", "Transformers"],
    description:
      "Mano is an industry-grade, high-density workforce monitoring, attendance tracking, and administrative intelligence platform designed for enterprise-grade team management, daily activity reporting, and organizational collaboration.",
    stats: { active_users: "500+", layout_scale: "80%", latency: "<30ms" },
    category: "Enterprise & Full-Stack Systems",
  },
  {
    slug: "ai-powered-forecasting-inventory-optimization",
    title: "AI-Powered Forecasting, Inventory & Optimisation System",
    link: "https://github.com/MADHAVAN200/AI-Powered-forecasting-inventory-and-optimization-system",
    tech: ["Python", "Time Series", "Predictive Analytics", "React", "REST APIs"],
    description:
      "Intelligent inventory platform for perishables with automated demand forecasting, spoilage prediction, dynamic pricing optimisation, and real-time supply-chain monitoring.",
    stats: { efficiency: "+45%", waste_reduction: "30%", forecast_accuracy: "92%" },
    category: "AI & Deep Tech Solutions",
  },
  {
    slug: "ai-driven-construction-erp-rag-intelligence",
    title: "AI-Driven Construction ERP with RAG Intelligence",
    link: "https://github.com/Mano-Bharathii/MANO-ERP.git",
    tech: ["Python", "LangChain", "FAISS", "Node.js", "React", "MySQL", "AWS"],
    description:
      "Intelligent ERP with LLM-based summarisation and a RAG chatbot for natural-language querying of project databases and documents, reducing manual reporting effort and improving operational visibility.",
    stats: { efficiency: "94%", delay_reduction: "45%", reports_automated: "100%" },
    category: "Enterprise & Full-Stack Systems",
  },
  {
    slug: "ai-based-crisis-management-system",
    title: "AI-Based Crisis Management System",
    link: "https://github.com/MADHAVAN200/DisasterIQ",
    tech: ["Python", "Deep Learning", "NLP", "Multi-source data fusion", "SMS fallback", "React"],
    description:
      "Disaster management system integrating satellite imagery, social-media signals, and official alerts for real-time situational awareness; includes AI/ML damage detection, automated evacuation-route optimisation, and SMS-based fallback for low-connectivity scenarios.",
    stats: { response_speed: "+50%", classification_accuracy: "92%", data_sources: "12+" },
    category: "AI & Deep Tech Solutions",
  },
  {
    slug: "ai-powered-skill-mapper",
    title: "AI-Powered Skill Mapper",
    link: "https://github.com/MADHAVAN200/Career_roadmap.git",
    tech: ["Python", "LangChain", "Generative AI", "RAG", "React"],
    description:
      "Career recommendation system generating personalised learning roadmaps via psychometric analysis, skill-gap detection, AI-driven matching, and career simulation with dynamic progress tracking.",
    stats: { paths_modeled: "500+", recommendation_accuracy: "94%", skill_gaps_mapped: "100+" },
    category: "AI & Deep Tech Solutions",
  },
  {
    slug: "ai-powered-railway-traffic-optimisation-system",
    title: "AI-Powered Railway Traffic Optimisation System",
    link: "https://github.com/MADHAVAN200/Railway_Automations.git",
    tech: [
      "Python",
      "Optimisation Algorithms",
      "Event-driven Workflows",
      "REST APIs",
      "React",
      "Real-time Monitoring",
    ],
    description:
      "Intelligent railway control system automating train scheduling, platform allocation, and disruption recovery using real-time data, optimisation algorithms, and human-in-the-loop control with automated passenger communication.",
    stats: { delay_reduction: "60%", scenarios_evaluated: "10+", decision_latency: "<50ms" },
    category: "AI & Deep Tech Solutions",
  },
];

export const achievements = [
  "Smart India Hackathon Finalist: Selected in Top 5 among 500+ national project submissions for innovative data solutions.",
  "Intercollege Ideation Hackathon: Achieved 3rd place among 40+ competing teams with automated emergency triage UI concept.",
  "Cognition Project Competition: Secured 1st place in the Departmental Project Presentation Competition for AI-driven risk modeling.",
];

export const responsibilities = [
  {
    title: "Freelancer | AI & Software Solutions (2024 - Present)",
    detail:
      "Delivered 8+ freelance AI and software engagements for clients across requirement analysis, product design, development, and deployment support, spanning LLM integrations, automation pipelines, and full-stack web applications.",
    techStack: ["React", "Node.js", "Python", "LLM APIs", "REST APIs", "Automation Scripting"],
    highlights: [
      "Designed and delivered 8+ end-to-end client projects from discovery to production deployment.",
      "Built LLM-powered automation tools reducing client manual processing workflows by 50%+.",
      "Maintained 100% client satisfaction rate across all delivered engagements through structured delivery.",
    ],
  },
  {
    title: "GDG Mumbai | UI/UX Lead (2025), UI/UX Member (2024)",
    detail:
      "Led design initiatives by managing a 6-person creative team, overseeing branding assets, and driving UI/UX strategy to improve event engagement and grow the community's digital presence across Google Developer Group Mumbai.",
    techStack: ["Figma", "Adobe XD", "Design Systems", "Prototyping", "Brand Strategy"],
    highlights: [
      "Managed a 6-person design team delivering visual assets for 10+ community events and campaigns.",
      "Established a reusable design system reducing brand asset creation time by 40%.",
      "Grew event social media reach by 65% through strategic visual identity and communication campaigns.",
    ],
  },
  {
    title: "SIES GST Council | Design Head (2025), Design Coordinator (2024)",
    detail:
      "Coordinated council activities, student events, and campus initiatives while managing visual communication, strategic planning, and stakeholder engagement for the SIES Graduate School of Technology Student Council.",
    techStack: ["Figma", "Canva", "Event Planning", "Communication Strategy", "Leadership"],
    highlights: [
      "Organized 5+ major campus events with 500+ student participants and cross-departmental coordination.",
      "Redesigned all council communication materials improving brand consistency across channels.",
      "Coordinated multi-department campaigns driving 30% higher student engagement rates year-over-year.",
    ],
  },
];

export const personalDetails = {
  gender: "Male",
  maritalStatus: "Single",
  address:
    "Mumbai, India",
  dateOfBirth: "19 Sep, 2004",
  languages: ["English", "Tamil", "Marathi", "Hindi"],
  phoneNumbers: ["+91-9869140691"],
  emails: ["madhavannadar23@gmail.com", "madhavancloud1909@gmail.com"],
};

export interface SkillItem {
  name: string;
  level: "Expert" | "Advanced" | "Intermediate";
  experience: string;
  proficiency: number;
}

export const techStackCategories: { title: string; skills: SkillItem[] }[] = [
  {
    title: "AI & Machine Learning",
    skills: [
      { name: "Deep Learning (CNNs, RNNs, Transformers)", level: "Advanced", experience: "2 years", proficiency: 92 },
      { name: "Generative AI Solutions", level: "Advanced", experience: "1.5 years", proficiency: 91 },
      { name: "Natural Language Processing (NLP)", level: "Advanced", experience: "2 years", proficiency: 89 },
      { name: "Federated Learning Integration", level: "Intermediate", experience: "1 year", proficiency: 82 }
    ]
  },
  {
    title: "LLM Systems & RAG Architectures",
    skills: [
      { name: "Multi-Model APIs (GPT, Claude, Gemini, Llama)", level: "Advanced", experience: "1.5 years", proficiency: 93 },
      { name: "Retrieval-Augmented Generation (RAG)", level: "Advanced", experience: "1.5 years", proficiency: 91 },
      { name: "Agent Orchestration (LangChain, LangGraph)", level: "Advanced", experience: "1.5 years", proficiency: 90 },
      { name: "Prompt Optimization & Engineering", level: "Advanced", experience: "1.5 years", proficiency: 92 },
      { name: "HuggingFace Transformers", level: "Intermediate", experience: "1 year", proficiency: 84 }
    ]
  },
  {
    title: "Data Science & Analytics",
    skills: [
      { name: "Technical Math Libraries (Pandas, NumPy)", level: "Advanced", experience: "2 years", proficiency: 91 },
      { name: "Visual Analytics (Matplotlib, Plotly, Seaborn)", level: "Advanced", experience: "2 years", proficiency: 89 },
      { name: "Business BI Platforms (PowerBI)", level: "Intermediate", experience: "1 year", proficiency: 82 },
      { name: "Time Series & Predictive Modeling", level: "Intermediate", experience: "1.5 years", proficiency: 84 }
    ]
  },
  {
    title: "Cloud Services & Backend Systems",
    skills: [
      { name: "AWS Cloud (EC2, S3, RDS, Lambda)", level: "Advanced", experience: "1.5 years", proficiency: 90 },
      { name: "Node.js & Express.js Backends", level: "Advanced", experience: "2 years", proficiency: 92 },
      { name: "SQL Databases (MySQL, PostgreSQL)", level: "Advanced", experience: "2 years", proficiency: 89 },
      { name: "Scalable Restful API Design", level: "Advanced", experience: "2 years", proficiency: 91 },
      { name: "Serverless Solutions Architecture", level: "Intermediate", experience: "1.5 years", proficiency: 86 }
    ]
  },
  {
    title: "UI / UX Design & Web Frameworks",
    skills: [
      { name: "Desktop & Web Apps (React & Vite)", level: "Advanced", experience: "2 years", proficiency: 93 },
      { name: "Cross-Platform Code (Flutter & Dart)", level: "Advanced", experience: "2 years", proficiency: 90 },
      { name: "Visual Prototyping Assets (Figma)", level: "Intermediate", experience: "1.5 years", proficiency: 87 },
      { name: "Human-Centered AI Interaction Design", level: "Intermediate", experience: "1.5 years", proficiency: 85 },
      { name: "Responsive & Accessible Interfaces", level: "Advanced", experience: "2 years", proficiency: 90 }
    ]
  },
  {
    title: "Cybersecurity & Defenses",
    skills: [
      { name: "System & Network Security", level: "Intermediate", experience: "1 year", proficiency: 83 },
      { name: "Web App Defense & Penetration Testing", level: "Intermediate", experience: "1.5 years", proficiency: 85 },
      { name: "Analysis Tools (Burp Suite, Metasploit, Kali)", level: "Intermediate", experience: "1 year", proficiency: 82 },
      { name: "Standard Cryptography & Secure Handshakes", level: "Intermediate", experience: "1 year", proficiency: 80 }
    ]
  }
];
