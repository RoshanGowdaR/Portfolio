export type ProjectStatus = 'Ongoing' | 'Completed' | 'Hackathon Winner' | 'Academic / Team' | 'Experimental';

export type ProjectCategory =
  | 'AI / Generative AI'
  | 'C++ / Systems'
  | 'Full-Stack Development'
  | 'Backend Engineering'
  | 'Cloud & DevOps'
  | 'Academic & Experimental';

export interface ProjectCaseStudy {
  id: string;
  index: string;
  title: string;
  shortTitle?: string;
  subtitle: string;
  status: ProjectStatus;
  category: ProjectCategory;
  year: string;
  summary: string;
  problem: string;
  whatWasBuilt: string;
  architectureFlow: string[];
  features: string[];
  engineeringDecisions: string[];
  techStack: string[];
  github: string;
  demo?: string;
  award?: string;
  featured: boolean;
  repoName: string;
  visualSchema:
    | { kind: 'nudisetu' }
    | { kind: 'cpp-lb' }
    | { kind: 'ipms' }
    | { kind: 'studybuddy' }
    | { kind: 'krishimitra' }
    | { kind: 'ophelia' }
    | { kind: 'generic'; nodes: { label: string; detail: string }[] };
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
    'Final-year B.E. Computer Science & Engineering student at Malnad College of Engineering, Hassan (Class of 2027, CGPA 8.37/10). Completed a DevOps internship at Crystallize Technologies, building backend systems, full-stack applications, applied AI & voice platforms, and C++20 network infrastructure.',
  focusAreas: [
    { index: '01', label: 'Backend & Systems', detail: 'FastAPI, Node.js, C++20 POSIX' },
    { index: '02', label: 'Full-Stack Web', detail: 'React, Next.js, TypeScript' },
    { index: '03', label: 'AI / ML & Voice', detail: 'RAG, FAISS, Groq, WebRTC VAD' },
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
    'I am a Computer Science undergraduate at Malnad College of Engineering, Hassan, graduating in 2027 with a CGPA of 8.37/10. Most of my time goes into building software end to end — designing APIs, writing low-level systems in C++20, structuring relational databases with strict row-level security, and shipping responsive frontends.',
    'My work centers on backend engineering and full-stack development, supported by a completed DevOps internship at Crystallize Technologies where I worked with Docker, Jenkins, Kubernetes, and Git workflows. Alongside web infrastructure, I build applied AI and multilingual voice systems using RAG, vector search, and deterministic guardrails where they solve real user problems.',
    'I prefer reading documentation closely, writing automated tests for core logic, and delivering working software on schedule — whether that means a placement platform with 84 passing tests, a C++20 reverse proxy tested under ASan/UBSan, or taking a RAG voice assistant to 1st Place inside a 24-hour hackathon.',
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
      'Completed a four-month engineering internship focused on containerization, CI/CD pipeline workflows, Kubernetes fundamentals, and collaborative deployment practices.',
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
    repoName: 'NudiSetu',
    title: 'NudiSetu (ನುಡಿಸೇತು)',
    shortTitle: 'NudiSetu',
    subtitle: 'Self-Hosted Multilingual AI Voice-Agent Platform for Loan Lead Qualification',
    status: 'Ongoing',
    category: 'AI / Generative AI',
    year: 'Nov 2026 – Present',
    summary:
      'Enterprise-style, self-hosted AI voice-agent platform automating loan lead qualification in Kannada, Indian English, and Kanglish (code-switching) — governed by one strict rule: “CODE DECIDES. LLM SPEAKS.”',
    problem:
      'Voice bots in financial workflows break down when LLMs hallucinate eligibility numbers or fail to handle vernacular Kannada-English code-switching reliably with low latency.',
    whatWasBuilt:
      'A deterministic Python 3.14 backend with FastAPI/Uvicorn, PostgreSQL 16 + Alembic migrations, Docker Compose, an Output Response Guard, a frontend Voice Simulator, and Day 6 WebRTC VAD & STT feasibility — backed by 140 passing Python tests (99 unit + 41 integration) and 26 frontend tests.',
    architectureFlow: [
      'WebRTC VAD & STT',
      'Deterministic Python Rules',
      'PostgreSQL 16 + Alembic',
      'LLM Vernacular Interface',
      'Output Response Guard',
    ],
    features: [
      'Deterministic code owns questionnaire progression, FOIR/LTV checks, screening decisions, and callback scheduling — the LLM is prohibited from deciding eligibility.',
      'Supports Personal Loans, Business Loans (MSMEs), and Home Loans / Mortgage document checklists (E-Khata, Mother Deed, EC).',
      'Intercepts every generated reply with an Output Response Guard before speech synthesis.',
      'Verified with 140 passing Python tests (99 unit + 41 PostgreSQL/WebSocket/VAD integration) and 26 frontend tests.',
    ],
    engineeringDecisions: [
      'Enforced “CODE DECIDES. LLM SPEAKS.” so regulated financial calculations never depend on probabilistic model outputs.',
      'Engineered self-hosted PostgreSQL 16 + local Docker Compose workflows targeting modest workstation hardware (RTX 3050 6GB).',
    ],
    techStack: [
      'Python 3.14',
      'FastAPI',
      'PostgreSQL 16',
      'Alembic',
      'Docker Compose',
      'WebRTC VAD',
      'WebSockets',
      'Pytest',
      'TypeScript Frontend',
    ],
    github: 'https://github.com/RoshanGowdaR/NudiSetu',
    featured: true,
    visualSchema: { kind: 'nudisetu' },
  },
  {
    id: 'cpp-load-balancer',
    index: '02',
    repoName: 'WEB-SERVER-LOAD-BALANCER',
    title: 'C++20 HTTP Reverse Proxy & Load Balancer',
    shortTitle: 'C++20 Load Balancer',
    subtitle: 'Multithreaded POSIX Networking, RFC 9112 Parser & Active Health Checking',
    status: 'Completed',
    category: 'C++ / Systems',
    year: 'Oct – Nov 2026',
    summary:
      'A multithreaded HTTP/1.1 reverse proxy and load balancer engineered from scratch in modern C++20 on Linux POSIX sockets — featuring bounded-queue backpressure, health hysteresis, Prometheus metrics, and ASan/UBSan verification.',
    problem:
      'Production proxies like Nginx and Envoy abstract away the socket programming, thread-pool backpressure, streaming HTTP parsing, and security limits required to build reliable concurrent servers.',
    whatWasBuilt:
      'A CMake-built C++20 server core with non-blocking POSIX sockets, a streaming RFC 9112 HTTP state-machine parser, Round Robin & Least Connections load balancers, background HTTP/TCP health probing, Docker & CI workflows, and built-in `/health`, `/metrics` (Prometheus), and `/backends` endpoints.',
    architectureFlow: [
      'POSIX ServerSocket',
      'Polling Accept Loop',
      'Bounded ThreadPool',
      'RFC 9112 HttpParser',
      'RR / LeastConn Proxy',
    ],
    features: [
      'Direct Linux POSIX networking (socket, bind, listen, accept, setsockopt, poll) without third-party networking frameworks.',
      'Bounded task-queue thread pool emitting HTTP 503 + Retry-After: 5 backpressure to prevent thread exhaustion and OOM crashes.',
      'Round Robin and Least Connections load balancing with active background health checks and hysteresis thresholds to avoid flapping.',
      'Hard limits on header size (8 KB) and request bodies (10 MB), synthetic 502/504 errors, X-Forwarded-* headers, and ASan/UBSan sanitizer CI.',
    ],
    engineeringDecisions: [
      'Used modern C++20 RAII resource management, move semantics, and atomic memory models to avoid raw memory leaks under concurrent load.',
      'Built native Prometheus exposition metrics directly into the proxy interception path so observability requires zero external sidecars.',
    ],
    techStack: [
      'C++20',
      'Linux POSIX Sockets',
      'CMake',
      'Multithreading',
      'HTTP/1.1 (RFC 9112)',
      'Prometheus Metrics',
      'ASan / UBSan',
      'Docker',
      'GitHub Actions CI',
    ],
    github: 'https://github.com/RoshanGowdaR/WEB-SERVER-LOAD-BALANCER',
    featured: true,
    visualSchema: { kind: 'cpp-lb' },
  },
  {
    id: 'ipms-elite',
    index: '03',
    repoName: 'Intelligent-Placement-Management-System',
    title: 'Intelligent Placement Management System',
    shortTitle: 'IPMS v3.4',
    subtitle: 'Role-Based Campus Placement, AI Vision OCR & On-Device Proctoring',
    status: 'Completed',
    category: 'Full-Stack Development',
    year: 'Sep – Dec 2026',
    summary:
      'Full-stack, role-based campus placement ecosystem unifying verified student onboarding, live eligibility matching, proctored assessments with in-browser COCO-SSD detection, AI feedback, and auditable reporting — verified by 84 passing Vitest tests.',
    problem:
      'Placement cells juggle spreadsheets, emails, and unproctored forms — leaving eligibility checks error-prone, assessment integrity weak, and false-positive proctoring flags impossible to inspect or reverse.',
    whatWasBuilt:
      'Two role-guarded portals (Student & Admin) backed by Supabase PostgreSQL with Row Level Security across 10 tables, 10 Deno Edge Functions, private signed-URL buckets, mandatory admin TOTP 2FA, Resend emails, Docker support, CI pipelines, and 84 passing Vitest tests.',
    architectureFlow: [
      'React 18 + TS + Vite',
      'Supabase Auth & RLS (10)',
      'TF.js COCO-SSD (Local)',
      '10 Deno Edge Functions',
      'Gemini 2.5 + Resend',
    ],
    features: [
      'On-device webcam proctoring (TensorFlow.js COCO-SSD) detecting unauthorized gadgets locally — zero video leaves the browser.',
      'Per-test tunable proctor settings (confidence 0.3–0.9, consecutive frames 1–5, grace period, allowlist, and second-offense policy).',
      'AI vision marks-card OCR (verify-markscard) matching name/USN and auto-computing CGPA from verified SGPAs.',
      'Forensic Admin Reports with effective proctor_config snapshots, false-positive allowlist overrides, CSV exports, and 40/30/30 weighted leaderboard.',
    ],
    engineeringDecisions: [
      'Isolated roles in a separate user_roles table with SECURITY DEFINER has_role() inside RLS policies to block privilege escalation.',
      'Ran COCO-SSD locally with consecutive-frame dampening to protect student privacy and reduce false positives.',
    ],
    techStack: [
      'React 18.3',
      'TypeScript 5.8',
      'Vite 5',
      'Tailwind CSS',
      'shadcn/ui',
      'Supabase',
      'PostgreSQL + RLS',
      'Deno Edge Functions',
      'TensorFlow.js',
      'Gemini 2.5 Flash',
      'Vitest (84 passed)',
      'Docker',
    ],
    github: 'https://github.com/RoshanGowdaR/Intelligent-Placement-Management-System',
    demo: 'https://intelligent-placement-management-sy.vercel.app',
    featured: true,
    visualSchema: { kind: 'ipms' },
  },
  {
    id: 'studybuddy',
    index: '04',
    repoName: 'Real-Time-AI-Learning-Companion',
    title: 'StudyBuddy',
    subtitle: 'Real-Time AI RAG Learning Ecosystem (1st Place — NeuroNex 2026)',
    status: 'Hackathon Winner',
    category: 'AI / Generative AI',
    year: 'Mar – Nov 2026',
    summary:
      'Full-stack RAG learning platform transforming static academic notes and textbooks into conversational, context-aware voice tutors using FAISS vector search and Groq Llama 3.3 70B — shipped in 24 hours to win 1st Place at NeuroNex 2026.',
    problem:
      'Generic search engines and ungrounded chat models return broad answers that ignore a student’s own syllabus, lecture notes, and PDFs.',
    whatWasBuilt:
      'A React 18 (Vite, Tailwind v4) frontend and asynchronous Python FastAPI backend featuring persistent per-user FAISS vector indices, LangChain retrieval pipelines, Groq Llama 3.3 70B inference, Supabase PostgreSQL persistence, and STT/TTS voice loops.',
    architectureFlow: [
      'Academic Documents',
      'Chunking & LangChain',
      'Persistent FAISS Index',
      'FastAPI REST API',
      'Groq Llama 3.3 + Voice',
    ],
    features: [
      'End-to-end RAG knowledge extraction with localized vector embeddings and persistent per-user FAISS stores.',
      'Asynchronous FastAPI middleware orchestrating Llama 3.3 70B via Groq for low-latency contextual tutoring.',
      'Hands-free voice interaction pipeline (STT/TTS) with cross-browser audio playback debugging.',
      'Built end-to-end inside a 24-hour inter-college hackathon window — 1st Place, NeuroNex 2026.',
    ],
    engineeringDecisions: [
      'Chose local FAISS cosine similarity stores to keep document retrieval fast and self-contained without managed vector DB overhead.',
      'Paired Groq LLM inference with browser audio pipelines so conversational voice replies stay responsive.',
    ],
    techStack: [
      'Python',
      'FastAPI',
      'React 18',
      'Vite',
      'Tailwind CSS v4',
      'LangChain',
      'FAISS',
      'Groq (Llama 3.3 70B)',
      'Supabase',
    ],
    github: 'https://github.com/RoshanGowdaR/Real-Time-AI-Learning-Companion',
    award: '1st Place — NeuroNex 2026 Hackathon',
    featured: true,
    visualSchema: { kind: 'studybuddy' },
  },
  {
    id: 'krishimitra',
    index: '05',
    repoName: 'KrishiMitra',
    title: 'KrishiMitra',
    subtitle: 'AI-Powered Multilingual Smart Agriculture Platform',
    status: 'Completed',
    category: 'Backend Engineering',
    year: 'Mar 2026',
    summary:
      'Multilingual agricultural assistant combining a FastAPI backend (Docker, Pytest, GitHub Actions CI) with Groq LLM reasoning, Supabase persistence, and browser-based voice interaction for farmers.',
    problem:
      'Text-heavy agricultural portals create literacy and usability barriers for farmers who need straightforward conversational guidance on crop disease and farming queries.',
    whatWasBuilt:
      'A cleanly structured FastAPI backend scaffold (routes, config, tests, Dockerfile, and GitHub Actions CI workflow) paired with the documented multilingual React + Groq + Supabase voice consultation stack.',
    architectureFlow: [
      'Browser Voice (STT)',
      'React Interface',
      'FastAPI Backend + CI',
      'Groq LLM APIs',
      'Supabase + Voice TTS',
    ],
    features: [
      'Production-structured FastAPI backend with isolated routes, config module, test suite, Dockerfile, and GitHub Actions CI.',
      'Multilingual conversational guidance workflows designed around browser-based speech-to-text and text-to-speech.',
      'Repository transparently hosts the clean FastAPI backend service scaffold.',
    ],
    engineeringDecisions: [
      'Separated FastAPI routes, config, tests, and containerization early to keep the AgriTech API maintainable and CI-tested.',
    ],
    techStack: ['Python', 'FastAPI', 'Docker', 'GitHub Actions CI', 'Pytest', 'Groq API', 'Supabase', 'Voice APIs'],
    github: 'https://github.com/RoshanGowdaR/KrishiMitra',
    featured: true,
    visualSchema: { kind: 'krishimitra' },
  },
  {
    id: 'ophelia-ai',
    index: '06',
    repoName: 'ophelia-unbound-ai',
    title: 'Ophelia AI',
    subtitle: 'AI-First Artisan Marketplace with Storytelling, Localization & Analytics',
    status: 'Completed',
    category: 'Full-Stack Development',
    year: 'Nov 2025',
    summary:
      'Full-stack artisan marketplace empowering craftspeople worldwide with AI-enhanced product storytelling, multi-language support (i18next), emotional craft discovery filters, voice product descriptions, and artisan analytics.',
    problem:
      'Independent artisans struggle to write compelling global product stories, market handcrafted goods across languages, and reach buyers with provenance trust.',
    whatWasBuilt:
      'A TypeScript/React + Vite + Tailwind + shadcn/ui application backed by Supabase (Auth, Postgres, Edge Functions) featuring buyer & artisan roles, Web Speech voice input for product uploads, AI story/marketing generators, and provenance certificate UI.',
    architectureFlow: [
      'React 18 + TS + i18next',
      'Buyer & Artisan Portals',
      'Supabase Auth & DB',
      'AI Story & Marketing Fns',
      'Vercel Deployment',
    ],
    features: [
      'Marketplace discovery with emotional filters (Joyful, Peaceful, Elegant, Festive), full-text search, and rich story-driven product detail pages.',
      'Artisan dashboard with drag-and-drop image uploads, Web Speech voice input, analytics, and AI Mentor tabs.',
      'AI-powered helpers for description enhancement, product storytelling, and social/email marketing copy.',
      'Multi-language localization with i18next supporting English and Indian languages.',
    ],
    engineeringDecisions: [
      'Adopted Supabase Edge Functions for AI description/story generation so credentials stay off the client bundle.',
    ],
    techStack: ['TypeScript', 'React 18', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'Supabase', 'i18next', 'Web Speech API', 'Vercel'],
    github: 'https://github.com/RoshanGowdaR/ophelia-unbound-ai',
    demo: 'https://ophelia-unbound-ai.vercel.app/',
    featured: true,
    visualSchema: { kind: 'ophelia' },
  },
];

export const ARCHIVE_PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'examflow',
    index: '07',
    repoName: 'examflow-online-examination-system',
    title: 'ExamFlow Online Examination System',
    subtitle: 'Role-Based Assessment Platform (Admin → Faculty → Student)',
    status: 'Academic / Team',
    category: 'Cloud & DevOps',
    year: 'Nov 2026',
    summary:
      'Team-built (Group 12) online examination platform featuring hierarchical roles, Google Gemini question generation, tamper-proof server-side grading, Docker Compose, AWS ECR & Render deployment guides, and serverless Lambda functions.',
    problem:
      'Academic institutions need secure, scalable exam authoring and grading without exposing answer keys to the client.',
    whatWasBuilt:
      'Full-stack architecture (`web`, `server`, `lambda`) with Docker/Compose definitions, Firebase config, and detailed ECR/Render deployment documentation.',
    architectureFlow: ['Web Client', 'Exam Server API', 'Gemini Question Gen', 'Server-Side Grader', 'Docker / ECR'],
    features: [
      'Hierarchical Admin → Faculty → Student examination management.',
      'AI-assisted question generation powered by Google Gemini.',
      'Server-side automated grading with tamper-proof answer keys.',
    ],
    engineeringDecisions: [
      'Kept grading and answer keys strictly server-side inside containerized services.',
    ],
    techStack: ['TypeScript', 'Docker', 'Docker Compose', 'Google Gemini', 'Firebase', 'AWS Lambda / ECR', 'Render'],
    github: 'https://github.com/RoshanGowdaR/examflow-online-examination-system',
    featured: false,
    visualSchema: {
      kind: 'generic',
      nodes: [
        { label: 'Roles', detail: 'Admin → Faculty → Student' },
        { label: 'AI Authoring', detail: 'Google Gemini API' },
        { label: 'Security', detail: 'Server-side tamper-proof grading' },
        { label: 'Infra', detail: 'Docker, ECR Public, Lambda, Render' },
      ],
    },
  },
  {
    id: 'ooru-utsava',
    index: '08',
    repoName: 'Ooru-Utsava',
    title: 'Ooru Utsava (ಊರು ಉತ್ಸವ)',
    subtitle: 'Hyper-Local Event & Festival Aggregator for Hassan’s 35 Wards',
    status: 'Completed',
    category: 'Full-Stack Development',
    year: 'Dec 2026',
    summary:
      'Full-stack web application built for VTU Problem Statement #56 — centralizing Hassan’s ward-level temple jatres, Yakshagana shows, health camps, and community events with RSVP, calendar views, organizer submission, and admin moderation.',
    problem:
      'Local event announcements in Hassan are fragmented across WhatsApp forwards, pamphlets, and word of mouth.',
    whatWasBuilt:
      'Client, server, and Supabase architecture deployed on Vercel with PRD, architecture docs, organizer poster uploads, day-wise festival schedules, and admin approval workflows.',
    architectureFlow: ['Resident & Organizer UI', 'Node/Express Server', 'Supabase DB & Storage', 'Admin Moderation'],
    features: [
      'Searchable, filterable event discovery across Hassan’s 35 CMC wards.',
      'Day-wise festival schedules, calendar visualization, RSVPs, and bookmarks.',
      'Self-service organizer submissions with admin moderation queue.',
    ],
    engineeringDecisions: [
      'Documented full PRD, design system, and architecture specs directly inside the repository.',
    ],
    techStack: ['JavaScript', 'React', 'Node.js', 'Supabase', 'Vercel'],
    github: 'https://github.com/RoshanGowdaR/Ooru-Utsava',
    demo: 'https://ooru-utsava-2owtex81m-roshan-gowda-rms-projects.vercel.app/',
    featured: false,
    visualSchema: {
      kind: 'generic',
      nodes: [
        { label: 'Discovery', detail: '35 Hassan CMC wards & calendar' },
        { label: 'Engagement', detail: 'RSVP, bookmarks & day-wise schedules' },
        { label: 'Submission', detail: 'Organizer portal & poster uploads' },
        { label: 'Governance', detail: 'Admin moderation workflow' },
      ],
    },
  },
  {
    id: 'faculty-portal',
    index: '09',
    repoName: 'Faculty_Activity_Management_Portal',
    title: 'Faculty Activity Management Portal',
    subtitle: 'Academic Submissions, Approvals, Audit Logs & Bulk ZIP Export',
    status: 'Completed',
    category: 'Full-Stack Development',
    year: 'Jun 2026',
    summary:
      'Full-stack portal built with React, Node.js, and Supabase PostgreSQL/Storage for faculty to submit research papers & FDPs with JWT auth, bcrypt hashing, SMTP resets, verification lockouts, audit logs, and on-the-fly bulk ZIP exports.',
    problem:
      'Academic departments struggle to collect, verify, audit, and package faculty activity records and supporting proofs.',
    whatWasBuilt:
      'Client/server monorepo deployed to Vercel with SQL schema migrations, dynamic category forms, approval workflows, and bulk ZIP attachment compilation.',
    architectureFlow: ['React Client', 'Node.js + JWT API', 'Supabase Postgres & Storage', 'Bulk ZIP Generator'],
    features: [
      'Dynamic forms tailored to Research Papers, FDPs, and academic categories.',
      'bcrypt + JWT authentication with SMTP-based password reset.',
      'Admin verification lockouts, audit logs, and single-click filtered ZIP downloads.',
    ],
    engineeringDecisions: [
      'Streamed uploaded proofs directly to Supabase Storage while recording audit logs in PostgreSQL.',
    ],
    techStack: ['JavaScript', 'React', 'Node.js', 'Supabase', 'PostgreSQL', 'JWT', 'bcrypt', 'Vercel'],
    github: 'https://github.com/RoshanGowdaR/Faculty_Activity_Management_Portal',
    demo: 'https://faculty-activity-management-portal.vercel.app',
    featured: false,
    visualSchema: {
      kind: 'generic',
      nodes: [
        { label: 'Auth', detail: 'bcrypt + JWT + SMTP reset' },
        { label: 'Forms', detail: 'Research papers, FDPs & uploads' },
        { label: 'Storage', detail: 'Supabase PostgreSQL & Storage' },
        { label: 'Export', detail: 'On-the-fly filtered ZIP bundles' },
      ],
    },
  },
  {
    id: 'redrob-ranker',
    index: '10',
    repoName: 'redrob-ranker',
    title: 'Redrob Candidate Ranking System',
    subtitle: 'Offline CPU Semantic Candidate Ranking & Honeypot Pipeline',
    status: 'Completed',
    category: 'AI / Generative AI',
    year: 'Jun – Jul 2026',
    summary:
      'Hackathon ranking pipeline evaluating candidate pools against 7 JD requirements using Sentence-Transformers (all-MiniLM-L6-v2), activity signals, honeypot checks, and rule-based disqualifiers — ranking top 100 in ~64s on CPU.',
    problem:
      'Manual resume screening is slow, while simple keyword filters miss semantic skill alignment and fail to enforce hard disqualifiers.',
    whatWasBuilt:
      'Offline-compatible Python precomputation scripts (`extract_features.py`, `honeypot_checks.py`, `embed_candidates.py`), CLI ranking engine (`rank.py`), validation script, and interactive Streamlit sandbox dashboard.',
    architectureFlow: ['Feature Extract', 'Honeypot Checks', 'all-MiniLM-L6-v2 Cache', 'rank.py (~64s CPU)', 'Streamlit UI'],
    features: [
      'Evaluates candidates across 7 structured job-description requirements.',
      'Logical honeypot checks and rule-based disqualifiers alongside semantic similarity.',
      'Outputs validated top-100 CSV ranking in ~64 seconds on CPU + local Streamlit sandbox.',
    ],
    engineeringDecisions: [
      'Separated ~41-minute one-time embedding precomputation from ~64-second ranking runs for rapid iteration on CPU.',
    ],
    techStack: ['Python', 'Sentence-Transformers', 'all-MiniLM-L6-v2', 'scikit-learn', 'Pandas', 'Streamlit'],
    github: 'https://github.com/RoshanGowdaR/redrob-ranker',
    featured: false,
    visualSchema: {
      kind: 'generic',
      nodes: [
        { label: 'Precompute', detail: 'Features, honeypot & cache' },
        { label: 'Embeddings', detail: 'all-MiniLM-L6-v2 (CPU offline)' },
        { label: 'Ranking', detail: 'rank.py → top 100 in ~64s' },
        { label: 'Sandbox', detail: 'Interactive Streamlit dashboard' },
      ],
    },
  },
  {
    id: 'smart-notification-prioritizer',
    index: '11',
    repoName: 'Smart_Notification_Prioritizer',
    title: 'Smart Notification Prioritizer',
    subtitle: 'Notification Triage Dashboard, Twilio WhatsApp Webhook & CI',
    status: 'Completed',
    category: 'Cloud & DevOps',
    year: 'Apr 2026',
    summary:
      'Hackathon full-stack notification prioritization app pairing a FastAPI backend and React (Vite) dashboard with Twilio WhatsApp webhook delivery and a GitHub Actions CI Pytest suite.',
    problem:
      'Urgent notifications get buried among low-severity updates when there is no automated triage or direct messaging escalation.',
    whatWasBuilt:
      'Two-package project (`smart-notif-backend`, `smart-notif-frontend`) with Twilio WhatsApp webhook integration via ngrok and automated CI unit tests.',
    architectureFlow: ['FastAPI Backend', 'Triage & Filtering', 'Twilio WhatsApp Webhook', 'React Dashboard', 'GitHub Actions'],
    features: [
      'FastAPI notification triage API + React (Vite) monitoring dashboard.',
      'Twilio WhatsApp incoming/outgoing webhook integration.',
      'GitHub Actions CI workflow running Pytest backend sync & filter tests.',
    ],
    engineeringDecisions: [
      'Protected notification sync and priority filtering rules with automated CI tests.',
    ],
    techStack: ['Python', 'FastAPI', 'React', 'Vite', 'Twilio API', 'GitHub Actions', 'Pytest'],
    github: 'https://github.com/RoshanGowdaR/Smart_Notification_Prioritizer',
    featured: false,
    visualSchema: {
      kind: 'generic',
      nodes: [
        { label: 'Backend', detail: 'FastAPI on port 8001' },
        { label: 'Frontend', detail: 'Vite + React dashboard' },
        { label: 'Webhook', detail: 'Twilio WhatsApp dispatch' },
        { label: 'CI/CD', detail: 'GitHub Actions + Pytest' },
      ],
    },
  },
  {
    id: 'buildflow-erp',
    index: '12',
    repoName: 'trackzo',
    title: 'BuildFlow ERP (trackzo)',
    subtitle: 'Construction Management ERP Frontend & Dockerized Next.js 14 App',
    status: 'Completed',
    category: 'Full-Stack Development',
    year: 'Aug 2026',
    summary:
      'Confirmed in repository README as BuildFlow ERP — a modular Next.js 14 construction management system covering projects, clients, BOQ estimation, materials, purchases, finance, reports, calendar, and settings.',
    problem:
      'Construction teams track materials, estimation/BOQ, clients, and finances across fragmented spreadsheets.',
    whatWasBuilt:
      'Next.js 14 + TypeScript application with Tailwind CSS, Framer Motion, React Three Fiber, ApexCharts, Zustand, Dockerfile, and Render deployment configuration.',
    architectureFlow: ['Next.js 14 + TS', 'Zustand + Zod', 'ApexCharts + R3F', 'Docker / Render'],
    features: [
      '10 core ERP modules: Dashboard, Projects, Clients, Estimation/BOQ, Materials, Purchase, Finance, Reports, Calendar, Settings.',
      'Glassmorphism UI with light/dark theme toggle, interactive charts, and 3D assets.',
      'Docker and `render.yaml` deployment setup included.',
    ],
    engineeringDecisions: [
      'Structured modules by App Router directory segments for clean separation and scalability.',
    ],
    techStack: ['Next.js 14', 'React', 'TypeScript', 'Tailwind CSS', 'Zustand', 'ApexCharts', 'React Three Fiber', 'Docker'],
    github: 'https://github.com/RoshanGowdaR/trackzo',
    featured: false,
    visualSchema: {
      kind: 'generic',
      nodes: [
        { label: 'Framework', detail: 'Next.js 14 + TypeScript' },
        { label: 'Modules', detail: '10 Construction ERP views' },
        { label: 'Visuals', detail: 'ApexCharts + R3F + Motion' },
        { label: 'Deploy', detail: 'Dockerfile + render.yaml' },
      ],
    },
  },
  {
    id: 'mini-project-ophelia',
    index: '13',
    repoName: 'Mini_Project',
    title: 'Ophelia AI — Academic Mini Project',
    subtitle: 'Handcrafted Artisan Marketplace (React + FastAPI + MongoDB + Groq)',
    status: 'Academic / Team',
    category: 'Backend Engineering',
    year: 'Mar – Jun 2026',
    summary:
      'Academic mini-project implementation of Ophelia AI built on a separate backend architecture: React (Vite) frontend, Python FastAPI REST API, MongoDB database, Groq-powered chat & market intelligence, and Pytest coverage.',
    problem:
      'Connecting local artisans directly with buyers through dual-role marketplace workflows and AI-assisted market insights.',
    whatWasBuilt:
      'Full `frontend` and `backend` codebase with buyer/artisan documentation, quick-view popup, multi-image uploads, ordering flows, Groq chat, and Pytest tests.',
    architectureFlow: ['React + Vite', 'FastAPI REST', 'MongoDB', 'Groq AI', 'Pytest'],
    features: [
      'Separate buyer and artisan auth flows; artisans can also buy from other artisans.',
      'Marketplace search, filtering, quick-view modal, full product detail, and ordering.',
      'Groq-powered chat and market intelligence endpoints with Pytest suite.',
    ],
    engineeringDecisions: [
      'Kept distinct from the Supabase-based `ophelia-unbound-ai` repo to maintain clean FastAPI + MongoDB separation for academic evaluation.',
    ],
    techStack: ['React', 'JavaScript', 'Vite', 'Tailwind CSS', 'FastAPI', 'MongoDB', 'Groq', 'Pytest'],
    github: 'https://github.com/RoshanGowdaR/Mini_Project',
    featured: false,
    visualSchema: {
      kind: 'generic',
      nodes: [
        { label: 'Frontend', detail: 'React + Vite + Tailwind' },
        { label: 'Backend', detail: 'Python FastAPI' },
        { label: 'Database', detail: 'MongoDB' },
        { label: 'AI & QA', detail: 'Groq API + Pytest' },
      ],
    },
  },
  {
    id: 'search-algorithm-visualizer',
    index: '14',
    repoName: 'Multiple_Search_Algorithm_Comparison',
    title: 'AI Search Visualizer (Multi-Algorithm)',
    subtitle: 'Interactive Side-by-Side Maze Pathfinding Comparison',
    status: 'Completed',
    category: 'Academic & Experimental',
    year: 'May 2026',
    summary:
      'Interactive React/Vite visualizer comparing up to 3 search algorithms simultaneously on the same guaranteed-solvable maze, reporting explored nodes, path length, and execution time.',
    problem:
      'Algorithm comparisons on static slides make it hard to intuitively see trade-offs between BFS, A*, and competing search strategies.',
    whatWasBuilt:
      'Single-page web app with custom start/end point selection, duplicate-preventing algorithm dropdowns, random maze generation, and side-by-side summary metrics.',
    architectureFlow: ['Start/End Selection', 'Maze Generator', 'Parallel Search Runners', 'Node/Time Comparison'],
    features: [
      'Compare up to 3 search algorithms side by side on the same maze.',
      'Guaranteed-path random maze generator and animated exploration playback.',
      'Summary comparing explored nodes, path length, and runtime.',
    ],
    engineeringDecisions: [
      'Prevented duplicate algorithm selections so comparisons stay meaningful.',
    ],
    techStack: ['React 18', 'Vite 5', 'Tailwind CSS', 'JavaScript'],
    github: 'https://github.com/RoshanGowdaR/Multiple_Search_Algorithm_Comparison',
    demo: 'https://bfs-and-a-algorithm-comparison.vercel.app',
    featured: false,
    visualSchema: {
      kind: 'generic',
      nodes: [
        { label: 'Input', detail: 'Custom start & end cells' },
        { label: 'Maze', detail: 'Guaranteed-path generation' },
        { label: 'Compare', detail: 'Up to 3 algorithms at once' },
        { label: 'Metrics', detail: 'Nodes, length & time' },
      ],
    },
  },
  {
    id: 'ai-chat-assistant',
    index: '15',
    repoName: 'Ai-Assistant-Chat-Bot',
    title: 'AI Assistant Chat Bot',
    subtitle: 'Authenticated Conversational Web App with Session History',
    status: 'Completed',
    category: 'AI / Generative AI',
    year: 'Sep 2025',
    summary:
      'React 18 + TypeScript chat application featuring Supabase Auth/RLS, persistent conversation history, webhook-powered AI responses, markdown code rendering, copy buttons, and dark mode.',
    problem:
      'Building a clean, authenticated multi-session chat UI with secure per-user history persistence.',
    whatWasBuilt:
      'TypeScript React SPA backed by Supabase Auth & PostgreSQL RLS with syntax-highlighted markdown rendering and user profiles.',
    architectureFlow: ['React 18 + TS', 'Supabase Auth + RLS', 'AI Webhook', 'Chat History DB'],
    features: [
      'Email verification auth and per-user RLS-isolated chat sessions.',
      'Markdown rendering with syntax highlighting and one-click code copy.',
      'Custom user profiles and responsive dark mode interface.',
    ],
    engineeringDecisions: [
      'Applied Supabase Row Level Security so users only access their own message sessions.',
    ],
    techStack: ['TypeScript', 'React 18', 'Vite', 'Tailwind CSS', 'Supabase Auth & RLS'],
    github: 'https://github.com/RoshanGowdaR/Ai-Assistant-Chat-Bot',
    demo: 'https://ai-assistant-chat-bot-jdbt.vercel.app/',
    featured: false,
    visualSchema: {
      kind: 'generic',
      nodes: [
        { label: 'UI', detail: 'React 18 + TS + Markdown' },
        { label: 'Auth', detail: 'Supabase email auth' },
        { label: 'AI', detail: 'Webhook integration' },
        { label: 'Security', detail: 'Row Level Security (RLS)' },
      ],
    },
  },
  {
    id: 'wanderlust-explorer',
    index: '16',
    repoName: 'wanderlust-explorer-voyages',
    title: 'Wanderlust Explorer',
    subtitle: 'Expedition Travel Discovery & Booking Web App',
    status: 'Completed',
    category: 'Full-Stack Development',
    year: 'Jul – Nov 2025',
    summary:
      'Responsive expedition travel platform with destination discovery, vessel showcases, booking availability tracking, interactive galleries, and Google OAuth authentication via Supabase.',
    problem:
      'Presenting complex voyage itineraries, vessels, and availability in a clean responsive booking experience.',
    whatWasBuilt:
      'React + TypeScript + Tailwind + shadcn/ui application backed by Supabase Auth/OAuth and deployed on Vercel.',
    architectureFlow: ['React + TS SPA', 'Supabase Google OAuth', 'Voyage Catalog', 'Booking Flows'],
    features: [
      'Destination discovery with detailed pages and image galleries.',
      'Vessel showcase and voyage booking availability interface.',
      'Google OAuth account login via Supabase.',
    ],
    engineeringDecisions: [
      'Leveraged reusable shadcn/ui primitives for accessible responsive galleries and booking forms.',
    ],
    techStack: ['TypeScript', 'React', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'Supabase', 'Vercel'],
    github: 'https://github.com/RoshanGowdaR/wanderlust-explorer-voyages',
    demo: 'https://wanderlust-explorer-voyages.vercel.app',
    featured: false,
    visualSchema: {
      kind: 'generic',
      nodes: [
        { label: 'Frontend', detail: 'React + TypeScript + shadcn/ui' },
        { label: 'Auth', detail: 'Supabase Google OAuth' },
        { label: 'Catalog', detail: 'Destinations & vessels' },
        { label: 'Deploy', detail: 'Vercel' },
      ],
    },
  },
  {
    id: 'image-compressor',
    index: '17',
    repoName: 'Image-Compressor',
    title: 'Image Compressor',
    subtitle: 'Browser-Side Image & File Compression Utility',
    status: 'Experimental',
    category: 'Academic & Experimental',
    year: 'Nov 2025',
    summary:
      'Client-side React 18 + Vite utility supporting configurable quality/dimension compression, before/after preview, light/dark theme switching, and one-click download across image and document types.',
    problem:
      'Quickly shrinking image dimensions and file sizes without uploading files to unknown third-party servers.',
    whatWasBuilt:
      'Responsive Vite + React + Tailwind/Bootstrap web tool with real-time compression preview and download.',
    architectureFlow: ['Local File Drop', 'Compression Controls', 'Live Preview', 'Direct Download'],
    features: [
      'Adjustable quality, size, width, and height controls.',
      'Real-time before/after preview and one-click download.',
      'Light/dark theme switching and responsive mobile layout.',
    ],
    engineeringDecisions: [
      'Processed previews client-side to keep basic compression quick and private.',
    ],
    techStack: ['JavaScript', 'React 18', 'Vite', 'Tailwind CSS', 'Bootstrap 5'],
    github: 'https://github.com/RoshanGowdaR/Image-Compressor',
    featured: false,
    visualSchema: {
      kind: 'generic',
      nodes: [
        { label: 'Input', detail: 'JPG, PNG, GIF, PDF, DOCX' },
        { label: 'Controls', detail: 'Quality, width & height' },
        { label: 'Preview', detail: 'Side-by-side comparison' },
        { label: 'Export', detail: 'One-click download' },
      ],
    },
  },
  {
    id: 'gadget-and-home-haven',
    index: '18',
    repoName: 'gadget-and-home-haven',
    title: 'Gadget & Home Haven',
    subtitle: 'Lovable-Scaffolded Frontend Prototype',
    status: 'Experimental',
    category: 'Academic & Experimental',
    year: 'Jun 2025',
    summary:
      'Early Vite + React + TypeScript + shadcn/ui + Supabase storefront prototype originally scaffolded with Lovable.',
    problem:
      'Rapid UI prototyping for a home and gadget storefront layout using Radix/shadcn components.',
    whatWasBuilt:
      'Standard Vite + React + TS + Supabase template structure with custom components and Tailwind config. Kept honestly labeled as an experimental prototype.',
    architectureFlow: ['Vite + React + TS', 'shadcn/ui (Radix)', 'Supabase Config'],
    features: [
      'Frontend prototype using Radix UI primitives and Tailwind CSS.',
      'Listed accurately as an experimental prototype rather than a production app.',
    ],
    engineeringDecisions: [
      'Explicitly disclosed Lovable-origin scaffold rather than misrepresenting it as a custom production system.',
    ],
    techStack: ['TypeScript', 'React', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'Supabase'],
    github: 'https://github.com/RoshanGowdaR/gadget-and-home-haven',
    featured: false,
    visualSchema: {
      kind: 'generic',
      nodes: [
        { label: 'Scaffold', detail: 'Vite + React + TS + shadcn/ui' },
        { label: 'Status', detail: 'Early storefront prototype' },
      ],
    },
  },
  {
    id: 'spotify-clone',
    index: '19',
    repoName: 'Spotify',
    title: 'Spotify Web Player Experiment',
    subtitle: 'HTML/CSS/JS Audio Player UI with Node Server',
    status: 'Experimental',
    category: 'Academic & Experimental',
    year: 'Oct – Nov 2025',
    summary:
      'Early frontend learning project recreating a music player layout using vanilla HTML, CSS, JavaScript, local audio folders (`songs/`), and a lightweight Node (`server.js`) helper.',
    problem:
      'Practicing DOM audio APIs, responsive CSS layouts, and local static track serving without frontend frameworks.',
    whatWasBuilt:
      'Static `index.html`, `css/`, `js/`, `img/`, `songs/` structure paired with `server.js`.',
    architectureFlow: ['Static HTML/CSS', 'Vanilla JS Audio API', 'Local Node server.js'],
    features: [
      'Hands-on web fundamentals experiment in DOM manipulation and audio playback.',
      'Grouped cleanly under Academic & Experimental projects.',
    ],
    engineeringDecisions: [
      'Included transparently as a foundational learning project without overstating scope.',
    ],
    techStack: ['HTML', 'CSS', 'JavaScript', 'Node.js'],
    github: 'https://github.com/RoshanGowdaR/Spotify',
    featured: false,
    visualSchema: {
      kind: 'generic',
      nodes: [
        { label: 'UI', detail: 'Vanilla HTML & CSS' },
        { label: 'Logic', detail: 'JavaScript Audio API' },
        { label: 'Serve', detail: 'Local Node server.js' },
      ],
    },
  },
];

export const ALL_PROJECTS: ProjectCaseStudy[] = [...FEATURED_PROJECTS, ...ARCHIVE_PROJECTS];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01',
    category: 'Programming Languages',
    summary: 'Languages verified across shipped APIs, C++20 systems code, web apps, and coursework.',
    items: [
      { name: 'Python', context: 'FastAPI, NudiSetu, AI/RAG, ML' },
      { name: 'C++ (C++20)', context: 'POSIX sockets, RAII, Load Balancer' },
      { name: 'TypeScript', context: 'IPMS v3.4, Next.js, Ophelia AI' },
      { name: 'JavaScript', context: 'React, Node.js, ES6+' },
      { name: 'Java', context: 'Core OOP & CS fundamentals' },
      { name: 'SQL', context: 'PostgreSQL 16, RLS, schemas' },
    ],
  },
  {
    index: '02',
    category: 'Frontend Development',
    summary: 'Accessible, responsive, component-driven web interfaces.',
    items: [
      { name: 'React.js', context: 'React 18, hooks, Vite' },
      { name: 'Next.js', context: 'Next.js 14 App Router' },
      { name: 'HTML & CSS', context: 'Semantic markup & layouts' },
      { name: 'Tailwind CSS', context: 'Design systems & responsive UI' },
      { name: 'shadcn/ui', context: 'Radix primitives' },
      { name: 'Framer Motion', context: 'Scroll & UI choreography' },
    ],
  },
  {
    index: '03',
    category: 'Backend & Systems Engineering',
    summary: 'REST APIs, low-level networking, authentication flows, and serverless functions.',
    items: [
      { name: 'FastAPI', context: 'Primary Python API framework' },
      { name: 'Linux POSIX Sockets', context: 'RFC 9112 HTTP/1.1 proxy' },
      { name: 'Node.js & Express', context: 'REST APIs & middleware' },
      { name: 'Supabase Edge Functions', context: 'Deno serverless functions' },
      { name: 'WebSockets & WebRTC VAD', context: 'Real-time voice streaming' },
      { name: 'Testing (Pytest & Vitest)', context: '140 Pytest · 84 Vitest verified' },
    ],
  },
  {
    index: '04',
    category: 'Databases & Migrations',
    summary: 'Relational, document, serverless, and local vector stores.',
    items: [
      { name: 'PostgreSQL 16', context: 'Supabase, NeonDB, local Docker' },
      { name: 'Alembic', context: 'Schema migrations (NudiSetu)' },
      { name: 'Supabase', context: 'Auth, RLS, Realtime, Storage' },
      { name: 'MongoDB', context: 'Ophelia Mini Project' },
      { name: 'Firebase', context: 'Auth & ExamFlow config' },
      { name: 'FAISS', context: 'Persistent vector search' },
    ],
  },
  {
    index: '05',
    category: 'Cloud, DevOps & Tooling',
    summary: 'Containers, automated CI pipelines, sanitizers, and cloud fundamentals.',
    items: [
      { name: 'AWS', context: 'Cloud Essentials, S3, EC2, CLI' },
      { name: 'GCP', context: 'Resume & Gen AI Academy' },
      { name: 'Docker & Compose', context: 'Containerized stacks' },
      { name: 'Kubernetes', context: 'Pods & cluster basics' },
      { name: 'Jenkins & GitHub Actions', context: 'CI/CD pipelines' },
      { name: 'CMake / ASan / UBSan', context: 'C++20 builds & memory safety' },
      { name: 'Prometheus Metrics', context: '/metrics exposition' },
      { name: 'Linux & Git', context: 'CLI, workflows & collaboration' },
    ],
  },
  {
    index: '06',
    category: 'AI, Voice & Machine Learning',
    summary: 'Applied LLM integration, retrieval pipelines, embeddings, and browser ML.',
    items: [
      { name: 'RAG & LangChain', context: 'Grounded document retrieval' },
      { name: 'FAISS', context: 'Local semantic vector search' },
      { name: 'Groq LLM APIs', context: 'Llama 3.3 70B & fast inference' },
      { name: 'Gemini 2.5 Flash', context: 'Text & vision OCR (IPMS v3.4)' },
      { name: 'Sentence-Transformers', context: 'all-MiniLM-L6-v2 embeddings' },
      { name: 'TensorFlow.js', context: 'On-device COCO-SSD detection' },
      { name: 'STT / TTS & Speech APIs', context: 'Voice companions & agri apps' },
      { name: 'Deterministic Guardrails', context: 'Output Response Guard (NudiSetu)' },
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
    title: '“Intelligent Placement Management System: An AI-Driven Platform for Campus Placement Automation and Assessment”',
    organization: 'IJSREM Journal — Vol. 10, Issue 5',
    date: '2026',
    description:
      'Published peer-reviewed research paper authored by Roshan Gowda RM covering AI-assisted campus placement automation, OCR verification, and assessment integrity.',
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
