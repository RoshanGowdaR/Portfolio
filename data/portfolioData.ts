export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'AI / RAG' | 'Machine Learning' | 'Full-Stack' | 'Cloud & DevOps';
  description: string;
  problemStatement: string;
  architectureFlow: string[];
  points: string[];
  tags: string[];
  github?: string;
  demo?: string;
  featured: boolean;
  award?: string;
  stats?: { label: string; value: string }[];
  engineeringDecisions?: string[];
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: 'AWS' | 'Hackathons' | 'Research';
  fileUrl: string;
  badge: string;
  description: string;
}

export type Achievement = CertificateItem & {
  organization?: string;
  type?: string;
  verificationLink?: string;
  certificatePdf?: string;
  featured?: boolean;
};

export interface SkillCategory {
  title: string;
  iconName: string;
  description: string;
  skills: { name: string; tier: 'Core Stack' | 'Familiar'; note?: string }[];
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  description: string;
  bullets: string[];
  tech: string[];
  keyMetrics?: string[];
}

export const PERSONAL_INFO = {
  name: "Roshan Gowda RM",
  shortName: "Roshan Gowda",
  title: "Software Engineer",
  subtitle: "Software Engineer — Backend & Full-Stack | Cloud & AI",
  hook: "Building full-stack systems, RAG retrieval pipelines, and DevOps infrastructure that ship under strict deadlines.",
  bio: "Final-year B.E. Computer Science student at Malnad College of Engineering, Hassan (CGPA 8.37, expected 2027). Full-stack engineer across Python/FastAPI backends and React/Next.js frontends, with a completed DevOps internship (Docker, CI/CD, Kubernetes) and hands-on AI/LLM project experience (RAG, LangChain, vector search) as a supporting strength. Comfortable picking up unfamiliar systems fast and shipping working software under deadline pressure — including a 1st-place finish at a 24-hour hackathon.",
  email: "gowdaroshan49@gmail.com",
  phone: "+91 6362943649",
  location: "Hassan, Karnataka, India",
  education: {
    degree: "Bachelor of Engineering (B.E.) in Computer Science & Engineering",
    college: "Malnad College of Engineering, Hassan",
    cgpa: "8.37",
    period: "2023 – 2027",
    coursework: ["Data Structures & Algorithms", "Operating Systems", "Computer Networks", "Database Management", "Cloud Computing", "Machine Learning"],
  },
  socials: {
    github: "https://github.com/RoshanGowdaR",
    linkedin: "https://linkedin.com/in/roshan-gowda-rm",
    email: "mailto:gowdaroshan49@gmail.com",
    whatsapp: "https://wa.me/916362943649",
  },
  resumeUrl: "/Roshan_Gowda_SDE_CV.pdf",
  avatarUrl: "/profile.jpg",
  recruiterSnapshot: {
    targetRoles: ["Software Engineer (SDE I)", "Backend Engineer", "Full-Stack Developer", "DevOps / Cloud Engineer"],
    availability: "Available for Immediate Joining & 2027 Full-Time Roles",
    workPreferences: "Bangalore • Remote • Open to Relocation",
  },
};

export const CERTIFICATES: CertificateItem[] = [
  // AWS Certificates
  {
    id: "aws-foundations",
    title: "AWS Foundations: Getting Started with Cloud Essentials",
    issuer: "AWS Training & Certification",
    date: "August 2026",
    category: "AWS",
    fileUrl: "/certificates/AWS Certificates/AWS Foundations Certificate.pdf",
    badge: "AWS Certified",
    description: "Core architectural foundations covering compute (EC2, Lambda), IAM security principles, VPC networking, and cloud design.",
  },
  {
    id: "aws-s3",
    title: "Introduction to Amazon Simple Storage Service (S3)",
    issuer: "AWS Training & Certification",
    date: "August 2026",
    category: "AWS",
    fileUrl: "/certificates/AWS Certificates/Introduction to S3 Bucket AWS Certificate.pdf",
    badge: "AWS S3 Certified",
    description: "Cloud object storage architecture, bucket policies, lifecycle transitions, encryption, and static web hosting.",
  },
  {
    id: "aws-ec2",
    title: "Introduction to EC2 Instance AWS",
    issuer: "AWS Training & Certification",
    date: "September 2026",
    category: "AWS",
    fileUrl: "/certificates/AWS Certificates/Introduction to EC2 Instance AWS Certificate.pdf",
    badge: "AWS Compute",
    description: "Virtual server configurations, EBS volumes, security groups, instance lifecycle, and high-availability architecture.",
  },
  {
    id: "aws-cli",
    title: "AWS Command Line Interface (CLI) Essentials",
    issuer: "AWS Training & Certification",
    date: "September 2026",
    category: "AWS",
    fileUrl: "/certificates/AWS Certificates/AWS CLI Certificate.pdf",
    badge: "AWS Automation",
    description: "Programmatic resource provisioning, IAM profile management, bash scripting, and automated cloud workflows via CLI.",
  },

  // Hackathons & Competitions
  {
    id: "neuronex-hackathon",
    title: "1st Place Champion — NeuroNex 2026 Hackathon",
    issuer: "Dept. of CSE (AI & ML), RIT Hassan",
    date: "2026",
    category: "Hackathons",
    fileUrl: "/certificates/appreciation.pdf",
    badge: "1st Place Winner",
    description: "Conceived, engineered, and shipped StudyBuddy (RAG Voice AI) end-to-end within 24 hours, beating competitive multi-college developer teams.",
  },
  {
    id: "google-hackathon",
    title: "Google Hackathon Certificate (Cohort-2)",
    issuer: "Google Developers Program",
    date: "September 2026",
    category: "Hackathons",
    fileUrl: "/certificates/Hackthons Certificates/Google Hackthon Certificate Cohort-2.pdf",
    badge: "Google Certified",
    description: "Completed Google Hackathon Cohort-2 sprint, engineering scalable cloud solutions and modern web architecture.",
  },
  {
    id: "adobe-hackathon",
    title: "Adobe Hackathon Developer Certificate",
    issuer: "Adobe Developer Program",
    date: "September 2026",
    category: "Hackathons",
    fileUrl: "/certificates/Hackthons Certificates/Adobe Hackthon Certificate.pdf",
    badge: "Adobe Hackathon",
    description: "Built and submitted innovative full-stack digital product experiences under competitive hackathon constraints.",
  },
  {
    id: "national-quiz",
    title: "India's Biggest QUIZ Tech Certification",
    issuer: "National Tech Competition",
    date: "September 2026",
    category: "Hackathons",
    fileUrl: "/certificates/Hackthons Certificates/India's Biggest QUIZ Certificate.jpeg",
    badge: "National Finalist",
    description: "Distinction in computer science fundamentals, algorithmic problem solving, and software engineering concepts.",
  },

  // Research
  {
    id: "research-paper",
    title: "Published Research Paper: AI-Driven Campus Placement Management System",
    issuer: "IJSREM Journal (Vol. 10, Issue 5)",
    date: "2026",
    category: "Research",
    fileUrl: "/certificates/machinelearning.pdf",
    badge: "Peer-Reviewed Author",
    description: "Authored peer-reviewed research analyzing ML-driven skill profiling, marks card OCR verification, and predictive campus placement matching.",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "intelligent-placement",
    title: "Intelligent Placement Management System",
    subtitle: "Proctored AI Assessment & Automated Eligibility Platform",
    category: "Full-Stack",
    description: "Unified, role-based campus placement platform featuring on-device webcam proctoring with TensorFlow.js COCO-SSD, AI vision marks-card OCR verification, and real-time student-to-company eligibility matching.",
    problemStatement: "Campus placement preparation is fragmented across spreadsheets, emails, and unproctored forms where students tab out or cheat. Placement officers waste hundreds of hours manually verifying marks and cross-checking eligibility rules.",
    architectureFlow: ["React 18 & Vite", "Supabase Auth + RLS", "TensorFlow.js (COCO-SSD)", "Gemini 2.5 Edge Functions", "Recharts Analytics"],
    points: [
      "Engineered on-device webcam proctoring using TensorFlow.js & COCO-SSD that detects unauthorized phones, tablets, and laptops locally with zero video leaving the student's browser.",
      "Integrated AI vision OCR edge functions to verify marks cards, match student name and USN, and auto-compute cumulative CGPA from semester SGPAs.",
      "Constructed an automated eligibility matching engine checking CGPA, branch, backlogs, and required skills with Supabase Realtime alerts and Resend transactional emails.",
    ],
    engineeringDecisions: [
      "Ran COCO-SSD on-device with consecutive-frame verification to eliminate network bandwidth choke and false-positive proctoring alerts.",
      "Secured 10 relational tables using Supabase Row Level Security (RLS) with security-definer helper functions to prevent privilege escalation.",
    ],
    tags: ["React 18", "TypeScript", "Tailwind CSS", "Supabase", "FastAPI / Deno", "TensorFlow.js", "COCO-SSD", "Gemini 2.5", "Recharts", "Vercel"],
    github: "https://github.com/RoshanGowdaR/Intelligent-Placement-Management-System",
    demo: "https://intelligent-placement-management-sy.vercel.app/",
    featured: true,
    stats: [
      { label: "Proctoring", value: "On-Device ML" },
      { label: "Verification", value: "AI Vision OCR" },
      { label: "Database", value: "Postgres + RLS" },
    ],
  },
  {
    id: "ophelia-ai",
    title: "Ophelia AI",
    subtitle: "AI-Powered Artisan Marketplace & Real-Time Auction Hub",
    category: "Full-Stack",
    description: "Full-stack AI commerce ecosystem empowering traditional craftspeople to reach global markets, featuring live bidding auctions, an intelligent LLaMA 3.3 70B chatbot assistant, and market trend analytics.",
    problemStatement: "Traditional artisans struggle with market access, pricing transparency, and digital discovery. They need an accessible, multilingual platform with AI market insights and scheduled live auctions to sell directly to global buyers.",
    architectureFlow: ["React 18 (Vite)", "FastAPI Async Backend", "Supabase DB & Storage", "Groq LPU (LLaMA 3.3 70B)", "Resend Email Dispatch"],
    points: [
      "Engineered an asynchronous Python FastAPI backend with JWT role-based access control (RBAC) governing Buyers, Artisans, and Platform Administrators.",
      "Integrated Groq LPU inference (LLaMA 3.3 70B) with automatic backup API key fallback for the Ophelia navigation chatbot and market trend forecasting.",
      "Constructed a real-time artisan auction engine with admin scheduling, approval workflows, live bidding events, and automated transactional emails via Resend.",
    ],
    engineeringDecisions: [
      "Utilized Groq LPU API for instantaneous token generation supporting multilingual English + Kannada queries.",
      "Implemented drag-and-drop artisan product uploads to Supabase Storage with optimistic UI updates and Sonner toast feedback.",
    ],
    tags: ["Python", "FastAPI", "React 18", "Tailwind CSS", "Groq API", "LLaMA 3.3 70B", "Supabase", "Resend", "JWT Auth", "Render"],
    github: "https://github.com/RoshanGowdaR/ophelia-unbound-ai",
    demo: "https://ophelia-unbound-ai.vercel.app/",
    featured: true,
    stats: [
      { label: "AI Model", value: "LLaMA 3.3 70B" },
      { label: "Backend", value: "FastAPI Async" },
      { label: "Auctions", value: "Real-Time Bids" },
    ],
  },
  {
    id: "buildflow-erp",
    title: "BuildFlow ERP",
    subtitle: "Enterprise Construction ERP & 3D Analytics System",
    category: "Full-Stack",
    description: "Complete enterprise-grade Construction Management ERP platform featuring real-time project lifecycle tracking, material inventory, automatic cost & BOQ estimation, finance accounting, and 3D architectural visualizations.",
    problemStatement: "Construction firms struggle with fragmented operations across disconnected spreadsheets for project management, material tracking, manual BOQ estimation, and cost accounting.",
    architectureFlow: ["Next.js 14 & React 18", "Zustand State Store", "Three.js / React Three Fiber", "Laravel 11 REST API", "MySQL & Docker"],
    points: [
      "Architected a Next.js 14 App Router frontend with glassmorphism UI, Framer Motion page transitions, and interactive Three.js/React Three Fiber 3D asset visualizations.",
      "Engineered complete project lifecycle modules: construction estimation with automatic cost & BOQ calculation, material inventory management, and ApexCharts financial analytics.",
      "Configured robust client-side state management with Zustand, type-safe form validation using React Hook Form + Zod, and production containerization with Docker.",
    ],
    engineeringDecisions: [
      "Used React Three Fiber and Drei for interactive 3D site asset models while optimizing render cycles for 60 FPS mobile UI fluidity.",
      "Integrated Zustand with LocalStorage session persistence to handle multi-module state synchronization and real-time dashboard KPI updates.",
    ],
    tags: ["Next.js 14", "React", "TypeScript", "Three.js", "React Three Fiber", "Tailwind CSS", "Laravel 11", "MySQL", "Docker", "Zustand", "ApexCharts"],
    github: "https://github.com/RoshanGowdaR/trackzo",
    featured: true,
    stats: [
      { label: "Frontend", value: "Next.js 14 + R3F" },
      { label: "Core Modules", value: "10 ERP Modules" },
      { label: "Deployment", value: "Docker Container" },
    ],
  },
  {
    id: "studybuddy",
    title: "StudyBuddy",
    subtitle: "Real-Time AI RAG Learning Ecosystem",
    category: "AI / RAG",
    description: "Full-stack application empowering students to query their own textbooks and notes directly with low-latency AI responses and hands-free conversational voice interaction.",
    problemStatement: "Generic search engines give broad, unfocused results. Students needed a zero-latency conversational assistant that answers questions strictly from their own lecture notes and syllabus.",
    architectureFlow: ["React Audio UI", "FastAPI Backend", "Chunking & FAISS Vector Search", "Groq LPU Inference", "Browser Speech Synthesis"],
    points: [
      "Engineered an end-to-end vector retrieval pipeline with semantic chunking and FAISS vector indexing exposed via clean FastAPI REST endpoints.",
      "Integrated real-time speech-to-text (STT) and text-to-speech (TTS) for completely hands-free interaction, resolving cross-browser audio buffer and playback quirks.",
      "Conceived, built, and shipped the complete full-stack product within a strict 24-hour hackathon window — took 1st Place at NeuroNex 2026.",
    ],
    engineeringDecisions: [
      "Decided on FAISS with cosine similarity over expensive cloud vector databases to keep search latencies sub-250ms on modest compute.",
      "Employed Groq LPU API for token generation to achieve instantaneous conversational feedback required for real-time speech interaction.",
    ],
    tags: ["Python", "FastAPI", "React", "LangChain", "FAISS", "Groq API", "Supabase", "REST APIs", "WebSockets"],
    github: "https://github.com/RoshanGowdaR/Real-Time-AI-Learning-Companion",
    featured: true,
    award: "🏆 1st Place — NeuroNex 2026 Inter-College Hackathon",
    stats: [
      { label: "Hackathon Finish", value: "1st Place" },
      { label: "Build Window", value: "24 Hours" },
      { label: "Search Latency", value: "< 250ms" },
    ],
  },
  {
    id: "redrob",
    title: "Redrob Candidate Ranking System",
    subtitle: "High-Throughput Semantic Candidate Ranking Pipeline",
    category: "Machine Learning",
    description: "Automated scoring engine that evaluates candidate pools against 7 structured job requirements using semantic embeddings, activity signals, and rule-based disqualifiers.",
    problemStatement: "Recruiters spend hundreds of hours manually screening unqualified resumes. Existing keyword searches fail to capture semantic skill relevance or penalize missing hard requirements.",
    architectureFlow: ["Candidate Ingestion", "Sentence-Transformers (all-MiniLM-L6-v2)", "Cosine Similarity Matrix", "Activity Signal Scoring", "Streamlit Dashboard & CLI"],
    points: [
      "Engineered a precomputation embedding pipeline with all-MiniLM-L6-v2 to evaluate candidate profiles against 7 weighted job-description requirements.",
      "Constructed a CLI ranking engine alongside an interactive Streamlit recruiter dashboard with instant filtering and candidate deep-dives.",
      "Optimized vector computation and matrix operations to score large candidate pools and output the top 100 ranked candidates in ~64 seconds strictly on CPU.",
    ],
    engineeringDecisions: [
      "Utilized all-MiniLM-L6-v2 due to its optimal balance between dense semantic capture and fast CPU vectorization.",
      "Separated embedding precomputation from interactive filtering to reduce subsequent query times to near-zero.",
    ],
    tags: ["Python", "Sentence-Transformers", "all-MiniLM-L6-v2", "scikit-learn", "Pandas", "Streamlit", "CLI"],
    github: "https://github.com/RoshanGowdaR/redrob-ranker",
    featured: true,
    stats: [
      { label: "CPU Run Time", value: "~64 seconds" },
      { label: "Embedding Model", value: "all-MiniLM-L6-v2" },
      { label: "Criteria Scored", value: "7 JD Requirements" },
    ],
  },
  {
    id: "notification-prioritizer",
    title: "Smart Notification Prioritizer",
    subtitle: "Notification Triage & WhatsApp Emergency Dispatch",
    category: "Cloud & DevOps",
    description: "Full-stack notification prioritization and delivery system with automated WhatsApp dispatch and continuous integration test coverage.",
    problemStatement: "Critical production alerts get drowned inside hundreds of low-severity notifications. Teams need intelligent priority triage and immediate escalation to channels people actually check.",
    architectureFlow: ["FastAPI Event Ingest", "Priority Scoring Engine", "Twilio WhatsApp Webhook", "GitHub Actions CI/CD", "Pytest Suite"],
    points: [
      "Built a Python FastAPI backend and high-performance React (Vite) dashboard for realtime notification triage and delivery tracking.",
      "Engineered automated WhatsApp dispatch via a resilient Twilio webhook integration with error retry logic.",
      "Configured a continuous integration workflow with GitHub Actions running a comprehensive Pytest suite for sync and filtering logic.",
    ],
    engineeringDecisions: [
      "Wrote complete automated Pytest suites inside GitHub Actions to ensure zero regressions in priority scoring rules before merge.",
    ],
    tags: ["Python", "FastAPI", "React (Vite)", "Twilio API", "WhatsApp Webhook", "GitHub Actions", "Pytest", "CI/CD"],
    github: "https://github.com/RoshanGowdaR/Smart_Notification_Prioritizer",
    featured: true,
    stats: [
      { label: "Delivery Speed", value: "< 2s Dispatch" },
      { label: "CI/CD Pipeline", value: "GitHub Actions + Pytest" },
      { label: "Channel", value: "Twilio WhatsApp" },
    ],
  },
  {
    id: "krishimitra",
    title: "KrishiMitra",
    subtitle: "AI-Powered Multilingual Smart Agriculture Platform",
    category: "Full-Stack",
    description: "Multilingual conversational platform connecting farmers directly to crop disease diagnosis, treatment recommendations, and government schemes through speech interaction.",
    problemStatement: "Farmers and rural agricultural workers frequently face technical or literacy barriers when navigating complex text-heavy apps to diagnose crop disease.",
    architectureFlow: ["Browser Voice STT", "FastAPI Gateway", "Groq LPU LLM Reasoning", "Supabase DB", "Multilingual TTS Synthesis"],
    points: [
      "Developed a responsive React interface and FastAPI backend integrated with ultra-low-latency Groq LLM inference.",
      "Implemented browser-based conversational speech interaction (STT/TTS) enabling hands-free, multilingual voice consultations.",
      "Integrated Supabase for historical advisory logs, crop disease telemetry, and farmer location-specific weather guidance.",
    ],
    engineeringDecisions: [
      "Leveraged Web Speech API with automatic fallback to text input to ensure high accessibility across low-bandwidth rural mobile devices.",
    ],
    tags: ["Python", "FastAPI", "React", "Groq API", "Supabase", "Voice APIs", "STT / TTS", "Agritech AI"],
    github: "https://github.com/RoshanGowdaR/KrishiMitra",
    featured: true,
    stats: [
      { label: "Inference Engine", value: "Groq LPU" },
      { label: "Interaction", value: "Voice-First STT/TTS" },
      { label: "Storage", value: "Supabase DB" },
    ],
  },
];

export const EXPERIENCES: Experience[] = [
  {
    role: "DevOps Intern",
    company: "Crystallize Technologies",
    location: "Hassan, Karnataka, India",
    period: "Jan 2024 – Apr 2024",
    type: "Engineering Internship",
    description: "Collaborated with senior infrastructure engineers to containerize production services, automate delivery pipelines, and orchestrate Kubernetes clusters.",
    bullets: [
      "Containerized microservices using Docker, optimizing layer caching to decrease continuous build times by over 30%.",
      "Constructed and maintained automated CI/CD pipelines utilizing Jenkins and GitHub webhooks for reliable continuous deployment.",
      "Gained hands-on experience orchestrating workloads with Kubernetes, configuring deployments, services, pods, and cluster monitoring.",
      "Applied Git-based version control workflows and resolved complex deployment merge conflicts in an agile team environment.",
    ],
    tech: ["Docker", "Kubernetes", "Jenkins", "GitHub Actions", "Git", "Linux CLI", "Bash Scripting", "CI/CD"],
    keyMetrics: [
      "30%+ Build Time Reduction via Docker Layer Caching",
      "Zero-downtime automated Jenkins deployments",
      "Multi-container Kubernetes pod orchestration",
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Languages & Core Systems",
    iconName: "Code2",
    description: "Primary programming languages for backend architectures, systems, and algorithms",
    skills: [
      { name: "Python", tier: "Core Stack", note: "Primary backend & ML language (Async, Typing, OOP)" },
      { name: "JavaScript", tier: "Core Stack", note: "Modern ES6+ frontend & Node.js ecosystem" },
      { name: "TypeScript", tier: "Core Stack", note: "Type-safe interfaces, generics & Next.js" },
      { name: "Java", tier: "Familiar", note: "Object-oriented programming & concurrency" },
      { name: "SQL", tier: "Core Stack", note: "Complex queries, joins, indexing & relational design" },
    ],
  },
  {
    title: "Backend & Microservices",
    iconName: "Server",
    description: "High-performance microservices, REST APIs, asynchronous pipelines & webhooks",
    skills: [
      { name: "FastAPI", tier: "Core Stack", note: "High-throughput async endpoints & Pydantic schemas" },
      { name: "REST API Design", tier: "Core Stack", note: "Idempotency, auth tokens, error handling & OpenAPI" },
      { name: "Node.js", tier: "Core Stack", note: "Event-driven runtime & asynchronous tooling" },
      { name: "Express.js", tier: "Familiar", note: "Middleware pipelines & routing architecture" },
      { name: "WebSockets & Audio", tier: "Core Stack", note: "Real-time bi-directional STT/TTS audio streaming" },
    ],
  },
  {
    title: "Cloud Infrastructure & DevOps",
    iconName: "Cloud",
    description: "Containerization, infrastructure orchestration, and automated CI/CD pipelines",
    skills: [
      { name: "Docker", tier: "Core Stack", note: "Multi-stage builds, containerization & layer caching" },
      { name: "Kubernetes", tier: "Core Stack", note: "Pods, services, deployments & cluster orchestration" },
      { name: "GitHub Actions (CI/CD)", tier: "Core Stack", note: "Automated test suites, linter & deployment workflows" },
      { name: "AWS (S3, EC2, IAM, CLI)", tier: "Core Stack", note: "AWS Certified fundamentals, security policies & cloud storage" },
      { name: "Jenkins", tier: "Core Stack", note: "Continuous integration pipelines & automated triggers" },
      { name: "Git & Linux CLI", tier: "Core Stack", note: "Branching strategies, merge conflict triage & bash scripting" },
    ],
  },
  {
    title: "Applied AI & Vector RAG",
    iconName: "Sparkles",
    description: "Applied LLMs, retrieval-augmented generation (RAG), and semantic pipelines",
    skills: [
      { name: "RAG / FAISS", tier: "Core Stack", note: "End-to-end retrieval pipelines, chunking & re-ranking" },
      { name: "LangChain", tier: "Core Stack", note: "Document loaders, prompt chains & conversational memory" },
      { name: "LLM APIs (Groq / Gemini)", tier: "Core Stack", note: "Ultra-low-latency LPU inference & rate-limit handling" },
      { name: "TensorFlow.js (COCO-SSD)", tier: "Core Stack", note: "On-device browser object detection & proctoring" },
      { name: "Sentence-Transformers", tier: "Core Stack", note: "Semantic embeddings using all-MiniLM-L6-v2" },
    ],
  },
  {
    title: "Modern Web & Frontend",
    iconName: "Layout",
    description: "Responsive, accessible, and reactive user interfaces with modern web standards",
    skills: [
      { name: "React.js", tier: "Core Stack", note: "Custom hooks, state management & reactive UI" },
      { name: "Next.js", tier: "Core Stack", note: "App Router, SSR, layouts & bundle optimization" },
      { name: "Tailwind CSS", tier: "Core Stack", note: "Modern responsive utilities & dark design systems" },
      { name: "Framer Motion", tier: "Core Stack", note: "Fluid micro-interactions & hardware-accelerated animations" },
      { name: "Three.js", tier: "Familiar", note: "WebGL canvases, 3D geometries & particle systems" },
    ],
  },
  {
    title: "Databases & Storage",
    iconName: "Database",
    description: "Relational, document-based, vector, and serverless distributed databases",
    skills: [
      { name: "PostgreSQL (Supabase/NeonDB)", tier: "Core Stack", note: "Relational modeling, migrations & connection pooling" },
      { name: "FAISS (Vector Store)", tier: "Core Stack", note: "Dense vector indexation & cosine similarity search" },
      { name: "MongoDB", tier: "Core Stack", note: "Document collections, indexing & aggregation pipelines" },
      { name: "Redis", tier: "Familiar", note: "In-memory caching & session token storage" },
    ],
  },
];

export const ACHIEVEMENTS: Achievement[] = CERTIFICATES.map((c) => ({
  ...c,
  organization: c.issuer,
  type: c.category,
  certificatePdf: c.fileUrl,
}));

export const RECRUITER_PILLARS = [
  {
    title: "Proven Under Real Deadlines",
    subtitle: "Hackathon Champion & Fast Shipper",
    description: "Built, debugged cross-browser audio STT/TTS, and deployed StudyBuddy within 24 hours, securing 1st Place at NeuroNex 2026.",
    icon: "Trophy",
    metric: "1st Place (24h)",
  },
  {
    title: "Production DevOps Mindset",
    subtitle: "Docker, K8s & CI/CD Pipelines",
    description: "Completed DevOps internship at Crystallize Technologies. Builds software with containerization, Kubernetes orchestration, and automated Jenkins pipelines.",
    icon: "Server",
    metric: "DevOps Intern",
  },
  {
    title: "Pragmatic AI Systems Engineering",
    subtitle: "RAG, Vector Search & Embeddings",
    description: "Designs robust vector retrieval pipelines (FAISS, LangChain, Groq LLMs) and CPU-optimized ranking engines (all-MiniLM-L6-v2) focused on measurable latency.",
    icon: "Sparkles",
    metric: "RAG & FAISS",
  },
  {
    title: "Rigorous CS Foundations",
    subtitle: "Data Structures & Systems",
    description: "Consistently strong academic performance (CGPA 8.37) coupled with peer-reviewed research published in IJSREM journal on ML placement matching.",
    icon: "GraduationCap",
    metric: "8.37 CGPA",
  },
];
