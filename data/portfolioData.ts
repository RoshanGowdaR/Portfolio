export type ProjectStatus = 'Ongoing' | 'Completed' | 'Hackathon Winner';

export interface ProjectCaseStudy {
  id: string;
  index: string;
  title: string;
  shortTitle?: string;
  subtitle: string;
  status: ProjectStatus;
  category: 'Voice & AI' | 'Full-Stack' | 'AI / RAG' | 'Machine Learning' | 'Cloud & DevOps';
  summary: string;
  problem: string;
  whatWasBuilt: string;
  architectureFlow: string[];
  features: string[];
  engineeringDecisions: string[];
  techStack: string[];
  github?: string;
  demo?: string;
  award?: string;
  featured: boolean;
  /** Note displayed transparently when a repository could not be inspected live */
  verificationNote?: string;
  /** Structured schematic data faithfully derived from verified docs/implementation */
  visualSchema:
    | {
        kind: 'nudisetu';
      }
    | {
        kind: 'ipms';
      }
    | {
        kind: 'krishimitra';
      }
    | {
        kind: 'studybuddy';
      }
    | {
        kind: 'generic';
        nodes: { label: string; detail: string }[];
      };
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: 'AWS' | 'Hackathons' | 'Internship & Workshops';
  fileUrl: string;
  badge: string;
  certificateId?: string;
  description: string;
}

export interface HonorItem {
  id: string;
  label: string;
  title: string;
  organization: string;
  date: string;
  description: string;
}

export interface SkillGroup {
  index: string;
  category: string;
  summary: string;
  items: { name: string; context?: string }[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
  certificateUrl?: string;
}

export const PERSONAL_INFO = {
  name: 'Roshan Gowda RM',
  shortName: 'Roshan Gowda',
  role: 'Software Engineer',
  roleLine: 'Software Engineer · Computer Science Undergraduate',
  headlineLead: 'Building software that turns',
  headlineAccent: 'ideas',
  headlineTail: 'into real-world solutions.',
  location: 'Hassan, Karnataka, India',
  email: 'gowdaroshan49@gmail.com',
  phone: '+91 6362943649',
  siteUrl: 'https://roshangowda.vercel.app',
  resumeUrl: '/Roshan_Gowda_SDE_CV.pdf',
  avatarUrl: '/profile.jpg',
  socials: {
    github: 'https://github.com/RoshanGowdaR',
    linkedin: 'https://www.linkedin.com/in/roshan-gowda-r-m-7222a537b',
    email: 'mailto:gowdaroshan49@gmail.com',
  },
  heroIntro:
    'Final-year B.E. Computer Science & Engineering student at Malnad College of Engineering, Hassan (Class of 2027, CGPA 8.37/10). Completed a DevOps internship at Crystallize Technologies, with hands-on focus across backend engineering, full-stack web applications, AI/ML & generative AI workflows, and cloud infrastructure.',
  focusAreas: [
    { index: '01', label: 'Backend Engineering', detail: 'FastAPI, Node.js, REST APIs' },
    { index: '02', label: 'Full-Stack Development', detail: 'React, Next.js, TypeScript' },
    { index: '03', label: 'AI / ML & GenAI', detail: 'RAG, LangChain, FAISS, LLMs' },
    { index: '04', label: 'Cloud & DevOps', detail: 'AWS, Docker, Kubernetes, CI/CD' },
  ],
  education: {
    degree: 'Bachelor of Engineering (B.E.) in Computer Science & Engineering',
    institution: 'Malnad College of Engineering, Hassan',
    period: '2023 – Expected 2027',
    cgpa: '8.37 / 10',
    location: 'Hassan, Karnataka, India',
    coursework: [
      'Data Structures & Algorithms',
      'Operating Systems',
      'Database Management Systems',
      'Computer Networks',
      'Cloud Computing',
      'Machine Learning',
    ],
  },
  spokenLanguages: ['English', 'Kannada', 'Hindi'],
};

export const ABOUT_NARRATIVE = {
  headlineLead: 'Learning fast, building cleanly, and',
  headlineAccent: 'shipping',
  headlineTail: 'what actually works.',
  paragraphs: [
    'I am a Computer Science undergraduate at Malnad College of Engineering, Hassan, graduating in 2027 with a CGPA of 8.37/10. Most of my time goes into building software end to end — designing APIs, structuring relational databases, wiring up reliable user interfaces, and figuring out how to deploy the whole stack cleanly.',
    'My work leans strongly toward backend engineering and full-stack development, supported by a completed DevOps internship at Crystallize Technologies where I worked with Docker, Jenkins, Kubernetes, and Git workflows. Alongside core web systems, I build applied AI products using retrieval-augmented generation (RAG), vector search, and speech-driven interfaces where they solve a concrete user problem.',
    'I prefer reading documentation closely, breaking unfamiliar systems into small testable pieces, and delivering working software on schedule — whether that means a full placement automation platform with row-level database security or taking a RAG voice assistant from idea to working demo inside a 24-hour hackathon.',
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'DevOps Intern',
    company: 'Crystallize Technologies',
    location: 'Hassan, Karnataka, India',
    period: 'Jan 2024 – Apr 2024',
    type: 'Internship',
    summary:
      'Completed a four-month engineering internship focused on containerization, CI/CD pipeline workflows, Kubernetes basics, and collaborative deployment practices.',
    responsibilities: [
      'Deployed and maintained containerized applications using Docker.',
      'Built and worked on CI/CD pipelines integrating Jenkins with GitHub.',
      'Worked hands-on with Kubernetes orchestration, Pods, and container management.',
      'Used Git-based version control workflows and helped troubleshoot deployment issues within a collaborative engineering team.',
    ],
    technologies: ['Docker', 'Kubernetes', 'Jenkins', 'Git', 'GitHub', 'CI/CD'],
    certificateUrl: '/certificates/devops.pdf',
  },
];

export const FEATURED_PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'nudisetu',
    index: '01',
    title: 'NudiSetu',
    subtitle: 'Ongoing Voice-Focused Memory Companion',
    status: 'Ongoing',
    category: 'Voice & AI',
    summary:
      'An ongoing voice-focused memory companion project currently under active development.',
    problem:
      'Designed around a voice-first interaction model for a personal memory companion experience, prioritizing natural spoken workflows over heavy text entry.',
    whatWasBuilt:
      'Currently in active development in its public repository. Because the live GitHub source could not be inspected during this portfolio build, specific completed modules are intentionally not listed here to keep this portfolio strictly accurate.',
    architectureFlow: ['Voice-First Concept', 'Active Development', 'Repository on GitHub'],
    features: [
      'Ongoing build focused on voice-first memory companion workflows.',
      'Source repository maintained publicly on GitHub under RoshanGowdaR/NudiSetu.',
    ],
    engineeringDecisions: [
      'Intentionally scoped honestly as an ongoing project without claiming unverified or planned capabilities as shipped features.',
    ],
    techStack: ['In Active Development'],
    github: 'https://github.com/RoshanGowdaR/NudiSetu',
    featured: true,
    verificationNote:
      'GitHub connectivity timed out during this audit, so implementation details beyond the confirmed project brief ("ongoing voice-focused memory companion") have not been claimed.',
    visualSchema: { kind: 'nudisetu' },
  },
  {
    id: 'ipms-elite',
    index: '02',
    title: 'Intelligent Placement Management System',
    shortTitle: 'IPMS Elite',
    subtitle: 'Role-Based Campus Placement, Eligibility & On-Device Proctoring Platform',
    status: 'Completed',
    category: 'Full-Stack',
    summary:
      'Full-stack, single-tenant placement platform unifying student onboarding, AI vision marks-card verification, live company eligibility matching, proctored assessments with in-browser COCO-SSD detection, AI feedback, and auditable admin reporting.',
    problem:
      'Campus placement cells rely on fragmented spreadsheets, email threads, and unproctored forms — leaving eligibility checks manual and error-prone, assessment integrity weak, and false-positive proctoring flags impossible to inspect or reverse.',
    whatWasBuilt:
      'Two role-guarded portals (Student & Admin) backed by Supabase PostgreSQL with Row Level Security across 10 tables, 10 Deno Edge Functions, private signed-URL storage buckets, real-time notifications, transactional email via Resend, and a Vitest unit test suite covering anti-cheat, eligibility, scoring, session timeouts, and route guards.',
    architectureFlow: [
      'React 18 + Vite + TS',
      'Supabase Auth & RLS (10 Tables)',
      'TensorFlow.js COCO-SSD (In-Browser)',
      '10 Deno Edge Functions',
      'Gemini 2.5 Flash + Resend',
    ],
    features: [
      'On-device webcam proctoring (TensorFlow.js COCO-SSD) detecting unauthorized gadgets locally — zero video leaves the student’s browser.',
      'Per-test tunable proctor settings (confidence threshold 0.3–0.9, consecutive-frame count 1–5, grace period, allowlist, and second-offense policy).',
      'AI vision marks-card verification (verify-markscard) matching name and USN against the student profile and deriving CGPA from verified SGPAs.',
      'Live eligibility engine checking CGPA, allowed branches, max backlogs, required skills, and semester rules without stale cached flags.',
      'Three-mode test authoring (manual, AI-generated via Gemini 2.5 Flash, PDF extraction) plus a separate randomized retake question pool.',
      'Admin forensic Reports with effective proctor_config snapshots, event timelines, "Mark as false positive" allowlist updates, CSV exports, and audit_logs.',
      'Weighted leaderboard shortlisting formula: Test Score (40%) + CGPA (30%) + Improvement (30%), backed by Recharts analytics.',
      'Mandatory TOTP 2FA on both password and Google OAuth admin sign-in, plus expiring admin invite tokens and OTP password reset.',
    ],
    engineeringDecisions: [
      'Stored roles in a dedicated user_roles table with a SECURITY DEFINER has_role() helper inside RLS policies to prevent recursive lookups and privilege escalation.',
      'Ran COCO-SSD locally with a consecutiveHitsRef counter rather than streaming video to a server, preserving student privacy and reducing false positives.',
      'Separated student sessions (tab-lifecycle scoped) from admin sessions (1-hour idle timeout) to reduce shared-device exposure.',
    ],
    techStack: [
      'React 18',
      'TypeScript',
      'Vite 5',
      'Tailwind CSS',
      'shadcn/ui',
      'Supabase',
      'PostgreSQL + RLS',
      'Deno Edge Functions',
      'TensorFlow.js',
      'COCO-SSD',
      'Gemini 2.5 Flash',
      'Recharts',
      'Resend',
      'Vitest',
      'Vercel',
    ],
    github: 'https://github.com/RoshanGowdaR/Intelligent-Placement-Management-System',
    demo: 'https://intelligent-placement-management-sy.vercel.app/',
    featured: true,
    visualSchema: { kind: 'ipms' },
  },
  {
    id: 'krishimitra',
    index: '03',
    title: 'KrishiMitra',
    subtitle: 'Multilingual Voice-First Smart Agriculture Assistant',
    status: 'Completed',
    category: 'Voice & AI',
    summary:
      'Full-stack multilingual chatbot enabling farmers to get crop-disease and agriculture guidance through browser-based speech-to-text and text-to-speech interaction.',
    problem:
      'Text-heavy agricultural apps create literacy and usability barriers for farmers who need fast, conversational crop-disease and farming guidance in their preferred language.',
    whatWasBuilt:
      'An end-to-end React frontend and Python FastAPI backend integrated with Groq LLM APIs, Supabase persistence, and browser speech APIs (STT/TTS) for conversational voice consultations.',
    architectureFlow: [
      'Browser Speech (STT)',
      'React Frontend',
      'FastAPI Backend',
      'Groq LLM APIs',
      'Supabase + Voice TTS',
    ],
    features: [
      'Multilingual conversational chatbot for crop-disease and agriculture guidance.',
      'Browser-based speech-to-text and text-to-speech interaction pipelines.',
      'FastAPI backend orchestrating Groq LLM APIs with Supabase data storage.',
    ],
    engineeringDecisions: [
      'Built on browser-native speech APIs to keep voice interaction lightweight and accessible across devices without complex client installs.',
      'Decoupled the LLM orchestration behind a FastAPI REST layer to keep prompts, storage, and API credentials server-side.',
    ],
    techStack: ['Python', 'FastAPI', 'React', 'Groq API', 'Supabase', 'Voice APIs (STT/TTS)'],
    github: 'https://github.com/RoshanGowdaR/KrishiMitra',
    featured: true,
    visualSchema: { kind: 'krishimitra' },
  },
  {
    id: 'studybuddy',
    index: '04',
    title: 'StudyBuddy',
    subtitle: 'Real-Time AI RAG Learning Companion',
    status: 'Hackathon Winner',
    category: 'AI / RAG',
    summary:
      'Full-stack RAG learning ecosystem allowing students to query their own study materials directly with hands-free voice interaction — built and shipped in 24 hours to win 1st Place at NeuroNex 2026.',
    problem:
      'Generic search and general-purpose chat models return broad answers that are not grounded in a student’s own syllabus, lecture notes, or textbooks.',
    whatWasBuilt:
      'A complete React frontend and Python FastAPI backend featuring a custom document retrieval pipeline (chunking, embeddings, FAISS vector search), self-built REST APIs, Supabase storage, Groq LLM inference, and real-time speech-to-text/text-to-speech playback.',
    architectureFlow: [
      'Study Material Upload',
      'Chunking & Embeddings',
      'FAISS Vector Search',
      'FastAPI REST API',
      'Groq LLM + Voice STT/TTS',
    ],
    features: [
      'End-to-end RAG retrieval pipeline (chunking, embeddings, FAISS vector search) exposed via self-built FastAPI REST APIs.',
      'Real-time speech-to-text and text-to-speech for hands-free study conversations.',
      'Debugged cross-browser audio playback quirks to deliver reliable live demos under hackathon conditions.',
      'Shipped end-to-end inside a 24-hour window, winning 1st Place at the NeuroNex 2026 Inter-College Hackathon.',
    ],
    engineeringDecisions: [
      'Selected FAISS local vector search to keep the retrieval stack self-contained and fast to deploy within a 24-hour hackathon constraint.',
      'Paired FastAPI REST endpoints with Groq LLM APIs to reduce response wait times during voice-driven back-and-forth sessions.',
    ],
    techStack: ['Python', 'FastAPI', 'React', 'LangChain', 'FAISS', 'Groq API', 'Supabase', 'REST APIs'],
    github: 'https://github.com/RoshanGowdaR/Real-Time-AI-Learning-Companion',
    award: '1st Place — NeuroNex 2026 Hackathon',
    featured: true,
    visualSchema: { kind: 'studybuddy' },
  },
];

export const ADDITIONAL_PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'ophelia-ai',
    index: '05',
    title: 'Ophelia AI',
    subtitle: 'AI-Powered Artisan Marketplace & Live Auction Platform',
    status: 'Completed',
    category: 'Full-Stack',
    summary:
      'Full-stack marketplace connecting traditional artisans with buyers worldwide, combining multi-role JWT access, real-time auctions, AI market trend analytics, and a LLaMA 3.3 70B assistant.',
    problem:
      'Traditional craftspeople often lack direct global reach, pricing insights, and structured online auction tools to sell handcrafted goods fairly.',
    whatWasBuilt:
      'A React 18 (Vite) frontend paired with a Python FastAPI backend, Supabase PostgreSQL and Storage, Google OAuth, Groq LLaMA 3.3 70B with backup key fallback, Recharts market analytics, and Resend transactional emails for auction lifecycle updates.',
    architectureFlow: ['React 18 + Vite', 'FastAPI + JWT RBAC', 'Supabase DB & Storage', 'Groq (LLaMA 3.3 70B)', 'Resend Email'],
    features: [
      'Role-based access for Buyers, Artisans, and Admins with email/password auth and Google OAuth via Supabase.',
      'Auction workflow: artisan request submission, admin approval & scheduling, live bidding, and winner tracking with email alerts.',
      'Ophelia Chatbot, market trend analytics, and artisan recommendations powered by Groq with automatic backup API key fallback.',
      'English and Kannada interface support with drag-and-drop multi-image uploads.',
    ],
    engineeringDecisions: [
      'Added automatic Groq backup key switching to protect AI endpoints against rate limits or single-key interruptions.',
      'Supported Demo / Cash-on-Delivery mode alongside Razorpay integration for reliable live demonstrations.',
    ],
    techStack: ['React 18', 'Vite', 'Tailwind CSS', 'FastAPI', 'Python', 'Supabase', 'Groq API', 'LLaMA 3.3 70B', 'JWT', 'Resend'],
    github: 'https://github.com/RoshanGowdaR/ophelia-unbound-ai',
    demo: 'https://ophelia-unbound-ai.vercel.app/',
    featured: false,
    visualSchema: {
      kind: 'generic',
      nodes: [
        { label: 'Frontend', detail: 'React 18 + Tailwind + Recharts' },
        { label: 'API Layer', detail: 'FastAPI + JWT RBAC' },
        { label: 'Data & Files', detail: 'Supabase Postgres & Storage' },
        { label: 'AI Engine', detail: 'Groq LLaMA 3.3 70B' },
      ],
    },
  },
  {
    id: 'redrob-ranker',
    index: '06',
    title: 'Redrob Candidate Ranking System',
    subtitle: 'Semantic Candidate Screening & Ranking Pipeline',
    status: 'Completed',
    category: 'Machine Learning',
    summary:
      'Automated scoring engine evaluating candidate pools against 7 structured job-description requirements using semantic embeddings, activity signals, and rule-based disqualifiers.',
    problem:
      'Manual resume screening is slow, and pure keyword matching misses relevant candidate profiles while failing to enforce hard job disqualifiers.',
    whatWasBuilt:
      'A Python precomputation pipeline, CLI ranking engine, and interactive Streamlit dashboard using Sentence-Transformers (all-MiniLM-L6-v2), scikit-learn, and Pandas — returning the top 100 ranked candidates in ~64 seconds on CPU.',
    architectureFlow: ['Candidate Dataset', 'all-MiniLM-L6-v2 Embeddings', '7-Criteria Scoring & Disqualifiers', 'CLI & Streamlit UI'],
    features: [
      'Evaluates candidates against 7 structured job-description requirements using semantic similarity and activity signals.',
      'Enforces rule-based disqualifiers alongside dense embedding scores.',
      'Ships both a CLI ranking engine and an interactive Streamlit dashboard.',
      'Processes a candidate dataset and outputs the top 100 ranked candidates in ~64 seconds on CPU.',
    ],
    engineeringDecisions: [
      'Separated embedding precomputation from interactive ranking so CPU screening remains predictable and fast without requiring a GPU.',
    ],
    techStack: ['Python', 'Sentence-Transformers', 'all-MiniLM-L6-v2', 'scikit-learn', 'Pandas', 'Streamlit'],
    github: 'https://github.com/RoshanGowdaR/redrob-ranker',
    featured: false,
    visualSchema: {
      kind: 'generic',
      nodes: [
        { label: 'Ingest', detail: 'Candidate dataset + 7 JD rules' },
        { label: 'Embed', detail: 'all-MiniLM-L6-v2 on CPU' },
        { label: 'Score', detail: 'Semantic + activity + disqualifiers' },
        { label: 'Output', detail: 'Top 100 in ~64s (CLI / Streamlit)' },
      ],
    },
  },
  {
    id: 'smart-notification-prioritizer',
    index: '07',
    title: 'Smart Notification Prioritizer',
    subtitle: 'Notification Triage, WhatsApp Dispatch & CI Testing',
    status: 'Completed',
    category: 'Cloud & DevOps',
    summary:
      'Full-stack notification prioritization dashboard with automated WhatsApp delivery via Twilio webhook and a GitHub Actions CI workflow running Pytest coverage.',
    problem:
      'Important notifications get buried under low-priority alerts when there is no automated triage or direct escalation channel.',
    whatWasBuilt:
      'A FastAPI backend and React (Vite) dashboard built for a hackathon, integrating Twilio WhatsApp webhooks plus a GitHub Actions CI workflow running a Pytest suite for notification-sync and filtering logic.',
    architectureFlow: ['FastAPI Backend', 'Sync & Filtering Engine', 'Twilio WhatsApp Webhook', 'GitHub Actions + Pytest'],
    features: [
      'Notification triage backend in FastAPI paired with a React (Vite) monitoring dashboard.',
      'Automated WhatsApp message delivery via Twilio webhook integration.',
      'GitHub Actions CI workflow executing Pytest backend tests covering notification-sync and filtering logic.',
    ],
    engineeringDecisions: [
      'Automated filtering and sync tests in GitHub Actions so core prioritization rules stay verified on every change.',
    ],
    techStack: ['Python', 'FastAPI', 'React', 'Vite', 'Twilio API', 'GitHub Actions', 'Pytest'],
    github: 'https://github.com/RoshanGowdaR/Smart_Notification_Prioritizer',
    featured: false,
    visualSchema: {
      kind: 'generic',
      nodes: [
        { label: 'Ingest', detail: 'FastAPI notification API' },
        { label: 'Filter', detail: 'Priority sync & filtering rules' },
        { label: 'Dispatch', detail: 'Twilio WhatsApp webhook' },
        { label: 'CI Gate', detail: 'GitHub Actions + Pytest' },
      ],
    },
  },
  {
    id: 'buildflow-erp',
    index: '08',
    title: 'BuildFlow ERP',
    subtitle: 'Construction Management ERP Interface',
    status: 'Completed',
    category: 'Full-Stack',
    summary:
      'Modular construction ERP covering project tracking, client management, material inventory, cost/BOQ estimation, finance, reports, and calendar workflows.',
    problem:
      'Construction teams often coordinate projects, materials, BOQ estimates, and expenses across disconnected spreadsheets.',
    whatWasBuilt:
      'A Next.js 14 (React + TypeScript) multi-module dashboard using Tailwind CSS, Zustand, React Hook Form + Zod, ApexCharts, and Three.js / React Three Fiber visuals, architected to pair with a Laravel 11 / MySQL backend and Docker deployment.',
    architectureFlow: ['Next.js 14 + TS', 'Zustand + Zod', 'ApexCharts + R3F', 'Laravel 11 / MySQL API', 'Docker'],
    features: [
      '10 core ERP views: Dashboard, Projects, Clients, Estimation/BOQ, Materials, Purchase, Finance, Reports, Calendar, and Settings.',
      'State management via Zustand with React Hook Form and Zod validation.',
      'Container-ready structure with Docker configuration and Laravel 11 REST API integration layer.',
    ],
    engineeringDecisions: [
      'Organized each business module cleanly under Next.js App Router segments for maintainable navigation and code splitting.',
    ],
    techStack: ['Next.js 14', 'React', 'TypeScript', 'Tailwind CSS', 'Zustand', 'Three.js', 'ApexCharts', 'Laravel 11', 'MySQL', 'Docker'],
    github: 'https://github.com/RoshanGowdaR/trackzo',
    featured: false,
    visualSchema: {
      kind: 'generic',
      nodes: [
        { label: 'UI Shell', detail: 'Next.js 14 + TypeScript + Tailwind' },
        { label: 'State & Forms', detail: 'Zustand + React Hook Form + Zod' },
        { label: 'Visuals', detail: 'ApexCharts + React Three Fiber' },
        { label: 'API Layer', detail: 'Laravel 11 + MySQL + Docker' },
      ],
    },
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01',
    category: 'Programming Languages',
    summary: 'Languages used across backend APIs, web apps, data pipelines, and coursework.',
    items: [
      { name: 'Python', context: 'FastAPI, AI/RAG, ML pipelines' },
      { name: 'JavaScript', context: 'ES6+, React, Node.js' },
      { name: 'TypeScript', context: 'Next.js, IPMS Elite' },
      { name: 'Java', context: 'Core language & OOP' },
      { name: 'SQL', context: 'PostgreSQL, RLS, schemas' },
    ],
  },
  {
    index: '02',
    category: 'Frontend Development',
    summary: 'Responsive, component-driven interfaces and modern React applications.',
    items: [
      { name: 'React.js', context: 'SPA, hooks, Vite' },
      { name: 'Next.js', context: 'App Router (familiar)' },
      { name: 'HTML & CSS', context: 'Semantic markup & layouts' },
      { name: 'Tailwind CSS', context: 'Design systems & responsive UI' },
      { name: 'Framer Motion', context: 'UI transitions' },
    ],
  },
  {
    index: '03',
    category: 'Backend Engineering',
    summary: 'REST APIs, authentication flows, webhooks, and backend orchestration.',
    items: [
      { name: 'FastAPI', context: 'Primary Python API framework' },
      { name: 'Node.js', context: 'Runtime & APIs' },
      { name: 'Express.js', context: 'REST routing & middleware' },
      { name: 'REST API Design', context: 'Auth, validation, integration' },
      { name: 'Supabase Edge Functions', context: 'Deno serverless functions' },
    ],
  },
  {
    index: '04',
    category: 'Databases',
    summary: 'Relational, document, serverless, and vector storage systems.',
    items: [
      { name: 'PostgreSQL', context: 'Supabase & NeonDB' },
      { name: 'Supabase', context: 'Auth, RLS, Realtime, Storage' },
      { name: 'MongoDB', context: 'Document database' },
      { name: 'Firebase', context: 'BaaS & auth' },
      { name: 'FAISS', context: 'Vector similarity index' },
    ],
  },
  {
    index: '05',
    category: 'Cloud & DevOps',
    summary: 'Containers, pipelines, version control, and cloud fundamentals.',
    items: [
      { name: 'AWS', context: 'Cloud Essentials, S3, EC2, CLI' },
      { name: 'GCP', context: 'Listed in resume & Gen AI Academy' },
      { name: 'Docker', context: 'Containerization & deployment' },
      { name: 'Kubernetes', context: 'Pods & cluster orchestration' },
      { name: 'Jenkins', context: 'CI/CD pipelines' },
      { name: 'GitHub Actions', context: 'CI workflows & Pytest' },
      { name: 'Linux', context: 'CLI & environment tooling' },
      { name: 'Git & GitHub', context: 'Version control & collaboration' },
    ],
  },
  {
    index: '06',
    category: 'AI & Machine Learning',
    summary: 'Applied LLM integration, retrieval workflows, embeddings, and browser ML.',
    items: [
      { name: 'RAG', context: 'Chunking & grounded retrieval' },
      { name: 'LangChain', context: 'Retrieval & prompt pipelines' },
      { name: 'FAISS', context: 'Local vector search' },
      { name: 'Groq LLM APIs', context: 'LLaMA 3.3 70B & low-latency chat' },
      { name: 'Gemini 2.5 Flash', context: 'Text & vision (IPMS Elite)' },
      { name: 'Sentence-Transformers', context: 'all-MiniLM-L6-v2 embeddings' },
      { name: 'TensorFlow.js', context: 'On-device COCO-SSD detection' },
      { name: 'Prompt Engineering', context: 'Structured JSON & feedback' },
    ],
  },
];

export const HONORS: HonorItem[] = [
  {
    id: 'neuronex-2026',
    label: 'Hackathon Winner',
    title: '1st Place — NeuroNex 2026 Inter-College Hackathon',
    organization: 'Dept. of CSE (AI & ML), RIT Hassan',
    date: '2026',
    description:
      'Designed, built, and shipped StudyBuddy (a real-time AI RAG learning companion with voice interaction) end-to-end within a 24-hour hackathon window.',
  },
  {
    id: 'ijsrem-2026',
    label: 'Research Publication',
    title: '“AI-Driven Campus Placement Management System”',
    organization: 'IJSREM Journal — Vol. 10, Issue 5',
    date: '2026',
    description:
      'Published research paper authored by Roshan Gowda RM on automating campus placement workflows, assessment, and candidate eligibility matching.',
  },
];

export const CERTIFICATES: CertificateItem[] = [
  // AWS Training & Certification (verified directly from PDFs)
  {
    id: 'aws-ec2',
    title: 'Introduction to Amazon EC2',
    issuer: 'AWS Training & Certification',
    date: 'September 15, 2026',
    category: 'AWS',
    fileUrl: '/certificates/AWS Certificates/Introduction to EC2 Instance AWS Certificate.pdf',
    badge: 'AWS Completion',
    description: 'Completion certificate covering Amazon EC2 virtual compute instances and core fundamentals.',
  },
  {
    id: 'aws-cli',
    title: 'AWS Command Line Interface (AWS CLI) Getting Started',
    issuer: 'AWS Training & Certification',
    date: 'September 01, 2026',
    category: 'AWS',
    fileUrl: '/certificates/AWS Certificates/AWS CLI Certificate.pdf',
    badge: 'AWS Completion',
    description: 'Completion certificate covering AWS CLI setup, configuration, and command-line workflows.',
  },
  {
    id: 'aws-foundations',
    title: 'AWS Foundations: Getting Started with the AWS Cloud Essentials',
    issuer: 'AWS Training & Certification',
    date: 'August 31, 2026',
    category: 'AWS',
    fileUrl: '/certificates/AWS Certificates/AWS Foundations Certificate.pdf',
    badge: 'AWS Completion',
    description: 'Completion certificate covering core AWS cloud concepts, services, security, and architecture basics.',
  },
  {
    id: 'aws-s3',
    title: 'Introduction to Amazon Simple Storage Service (S3)',
    issuer: 'AWS Training & Certification',
    date: 'August 29, 2026',
    category: 'AWS',
    fileUrl: '/certificates/AWS Certificates/Introduction to S3 Bucket AWS Certificate.pdf',
    badge: 'AWS Completion',
    description: 'Completion certificate covering Amazon S3 object storage concepts and bucket fundamentals.',
  },

  // Hackathons & Competitions (verified directly from PDFs / JPEG)
  {
    id: 'google-cloud-genai-hackathon',
    title: 'Google Cloud Gen AI Academy APAC 2026 — Cohort 2 Hackathon',
    issuer: 'Google Cloud · Powered by Hack2skill',
    date: 'August 31, 2026',
    category: 'Hackathons',
    fileUrl: '/certificates/Hackthons Certificates/Google Hackthon Certificate Cohort-2.pdf',
    badge: 'Participation',
    certificateId: '2026H2S08GCGENAIAPACC2H-P00723',
    description: 'Applied Generative AI and Google Cloud technologies to build solutions for real-world challenges.',
  },
  {
    id: 'adobe-hackathon',
    title: 'Adobe University Hackathon',
    issuer: 'Adobe · Hosted on Unstop',
    date: 'August 09, 2026',
    category: 'Hackathons',
    fileUrl: '/certificates/Hackthons Certificates/Adobe Hackthon Certificate.pdf',
    badge: 'Participation',
    description: 'Certificate of participation representing Malnad College of Engineering (MCE), Karnataka.',
  },
  {
    id: 'quizoff-2026',
    title: "QuizOff 2026: India's Biggest AI Quiz",
    issuer: 'CampusCrew · Hosted on Unstop',
    date: 'July 19, 2026',
    category: 'Hackathons',
    fileUrl: "/certificates/Hackthons Certificates/India's Biggest QUIZ Certificate.jpeg",
    badge: 'Participation',
    description: 'Competed among 525,000+ students from 48,500+ institutions in the AI quiz hosted on Unstop.',
  },

  // Internship & Workshops (verified directly from PDFs)
  {
    id: 'crystallize-devops-internship',
    title: 'Certificate of Internship — DevOps',
    issuer: 'Crystallize Technologies, Hassan',
    date: 'May 01, 2024',
    category: 'Internship & Workshops',
    fileUrl: '/certificates/devops.pdf',
    badge: 'Internship',
    description: 'Completed DevOps internship from 1st January 2024 to 30th April 2024.',
  },
  {
    id: 'aish-ml-workshop',
    title: 'Machine Learning Workshop Certificate',
    issuer: 'AISH Softwares',
    date: 'September 05, 2023',
    category: 'Internship & Workshops',
    fileUrl: '/certificates/machinelearning.pdf',
    badge: 'Workshop',
    certificateId: 'AIINT/2023/W1026',
    description: 'Certificate of excellence for completing the Machine Learning workshop conducted on 02/09/2023.',
  },
  {
    id: 'aish-cloud-workshop',
    title: 'Cloud Computing Workshop Certificate',
    issuer: 'AISH Softwares',
    date: 'September 05, 2023',
    category: 'Internship & Workshops',
    fileUrl: '/certificates/cloud computing.pdf',
    badge: 'Workshop',
    certificateId: 'AIINT/2023/W00029',
    description: 'Certificate of excellence for completing the Cloud Computing workshop conducted on 01/09/2023.',
  },
  {
    id: 'aish-appreciation',
    title: 'Certificate of Appreciation — Best Performer',
    issuer: 'AISH Softwares',
    date: 'January 23, 2023',
    category: 'Internship & Workshops',
    fileUrl: '/certificates/appreciation.pdf',
    badge: 'Best Performer',
    description: 'Awarded for outstanding participation and active engagement in technical workshops.',
  },
];
