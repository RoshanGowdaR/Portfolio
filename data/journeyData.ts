export interface JourneyPhoto {
  id: string;
  src: string;
  filename: string;
  alt: string;
  caption: string;
  aspect: 'wide' | 'standard' | 'portrait';
  /** Use 'contain' for certificates/documents so no text or badge is cropped */
  fit?: 'cover' | 'contain';
  /** Optional photo source attribution */
  source?: string;
  sourceUrl?: string;
  /** Set true only when the real photograph exists in public/ */
  available: boolean;
}

export interface JourneyMilestone {
  id: string;
  date: string;
  periodLabel: string;
  category: 'Education' | 'Internship' | 'Hackathon' | 'Research' | 'Engineering' | 'Ongoing';
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  photos: JourneyPhoto[];
}

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'mce-engineering',
    date: '2023 — 2027',
    periodLabel: 'Education',
    category: 'Education',
    title: 'Malnad College of Engineering, Hassan',
    subtitle: 'B.E. in Computer Science & Engineering · CGPA 8.37 / 10',
    description:
      'Building a strong grounding in data structures, operating systems, computer networks, DBMS, cloud computing, and machine learning while turning coursework concepts into deployed full-stack and systems software.',
    highlights: [
      'Core CS foundations: DSA, Operating Systems, DBMS, Computer Networks.',
      'Completed MSME-registered workshops in Cloud Computing and Machine Learning (AISH Softwares, Sep 2023).',
      'Awarded Best Performer Certificate of Appreciation for workshop engagement (Jan 2023).',
    ],
    photos: [
      {
        id: 'mce-campus',
        src: '/images/journey/mce-campus-01.webp',
        filename: 'mce-campus-01.webp',
        alt: 'Malnad College of Engineering main campus building in Hassan',
        caption: 'Malnad College of Engineering, Hassan — Main Campus',
        aspect: 'wide',
        fit: 'cover',
        source: 'Official MCE Hassan Gallery',
        sourceUrl: 'https://www.mcehassan.ac.in/home/Gallery_College',
        available: true,
      },
      {
        id: 'mce-library',
        src: '/images/journey/mce-library-01.webp',
        filename: 'mce-library-01.webp',
        alt: 'Central Library and Information Centre at Malnad College of Engineering, Hassan',
        caption: 'Central Library and Information Centre — MCE Hassan',
        aspect: 'standard',
        fit: 'cover',
        source: 'Official MCE Hassan Website',
        sourceUrl: 'https://www.mcehassan.ac.in/',
        available: true,
      },
      {
        id: 'mce-profile',
        src: '/profile.jpg',
        filename: 'profile.jpg',
        alt: 'Studio portrait of Roshan Gowda RM',
        caption: 'Roshan Gowda RM — B.E. CSE, Class of 2027',
        aspect: 'standard',
        fit: 'cover',
        available: true,
      },
    ],
  },
  {
    id: 'crystallize-internship',
    date: 'Jan — Apr 2024',
    periodLabel: 'Internship',
    category: 'Internship',
    title: 'DevOps Intern — Crystallize Technologies',
    subtitle: 'Hassan, Karnataka · Signed Internship Certificate (May 1, 2024)',
    description:
      'Four-month hands-on industry internship focused on containerizing applications with Docker, working on CI/CD pipelines with Jenkins and GitHub, learning Kubernetes orchestration, and collaborating through Git workflows.',
    highlights: [
      'Deployed and maintained containerized applications using Docker.',
      'Configured CI/CD pipelines integrating Jenkins with GitHub.',
      'Practiced Kubernetes pod orchestration and collaborative deployment troubleshooting.',
    ],
    photos: [
      {
        id: 'crystallize-office',
        src: '/images/journey/crystallize-internship-01.jpg',
        filename: 'crystallize-internship-01.jpg',
        alt: 'Workspace during DevOps internship at Crystallize Technologies',
        caption: 'Add internship photo at public/images/journey/crystallize-internship-01.jpg',
        aspect: 'standard',
        available: false,
      },
      {
        id: 'crystallize-team',
        src: '/images/journey/crystallize-team-02.jpg',
        filename: 'crystallize-team-02.jpg',
        alt: 'Team moment or certificate handover at Crystallize Technologies',
        caption: 'Add team/certificate photo at public/images/journey/crystallize-team-02.jpg',
        aspect: 'standard',
        available: false,
      },
    ],
  },
  {
    id: 'neuronex-2026',
    date: '2026',
    periodLabel: 'Hackathon Win',
    category: 'Hackathon',
    title: '1st Place — NeuroNex 2026 Hackathon',
    subtitle: 'Dept. of CSE (AI & ML), RIT Hassan · Built StudyBuddy in 24 Hours',
    description:
      'Conceived, architected, and shipped StudyBuddy — a real-time AI RAG learning companion with FAISS vector search, Groq Llama 3.3 70B inference, and hands-free STT/TTS voice interaction — inside a 24-hour inter-college hackathon window.',
    highlights: [
      'Also participated in Google Cloud Gen AI Academy APAC 2026 (Cohort 2 Hackathon), Adobe University Hackathon, and QuizOff 2026.',
      'Debugged cross-browser audio playback quirks live to deliver a smooth end-to-end voice demo.',
    ],
    photos: [
      {
        id: 'neuronex-team',
        src: '/images/journey/neuronex-team-02.jpg',
        filename: 'neuronex-team-02.jpg',
        alt: '24-hour build sprint during NeuroNex 2026',
        caption: 'Add hackathon team/build photo at public/images/journey/neuronex-team-02.jpg',
        aspect: 'standard',
        available: false,
      },
      {
        id: 'neuronex-award',
        src: '/images/journey/neuronex-award-01.webp',
        filename: 'neuronex-award-01.webp',
        alt: 'NeuroNex 1st Place Certificate of Achievement awarded to Roshan Gowda RM by Rajeev Institute of Technology',
        caption: 'NeuroNex 1st Place Certificate of Achievement — RIT Hassan',
        aspect: 'standard',
        fit: 'contain',
        available: true,
      },
    ],
  },
  {
    id: 'research-and-systems',
    date: 'Mid — Late 2026',
    periodLabel: 'Research & Systems',
    category: 'Research',
    title: 'Published Research & Production Systems',
    subtitle: 'IJSREM Journal (Vol. 10, Issue 5) · IPMS v3.4 & C++20 Load Balancer',
    description:
      'Authored a peer-reviewed paper on AI-driven campus placement automation while shipping full-stack and systems engineering projects — from IPMS v3.4 (84 Vitest tests, RLS security, on-device COCO-SSD proctoring) to a multithreaded C++20 HTTP/1.1 reverse proxy on Linux POSIX sockets.',
    highlights: [
      'Published “Intelligent Placement Management System: An AI-Driven Platform for Campus Placement Automation and Assessment” in IJSREM (2026).',
      'Completed AWS Training & Certification modules in Cloud Essentials, S3, CLI, and EC2 (Aug–Sep 2026).',
      'Built and documented 19 public project repositories spanning AI/RAG, full-stack web, Cloud/DevOps, and C++ systems.',
    ],
    photos: [
      {
        id: 'research-photo',
        src: '/images/journey/ijsrem-paper-01.jpg',
        filename: 'ijsrem-paper-01.jpg',
        alt: 'IJSREM 2026 research paper presentation or printed certificate',
        caption: 'Add research/paper photo at public/images/journey/ijsrem-paper-01.jpg',
        aspect: 'standard',
        available: false,
      },
      {
        id: 'systems-desk',
        src: '/images/journey/systems-desk-01.jpg',
        filename: 'systems-desk-01.jpg',
        alt: 'Engineering desk working on IPMS v3.4 and C++20 load balancer',
        caption: 'Add build setup photo at public/images/journey/systems-desk-01.jpg',
        aspect: 'standard',
        available: false,
      },
    ],
  },
  {
    id: 'nudisetu-ongoing',
    date: 'December 2026 – Present',
    periodLabel: 'Active Build',
    category: 'Ongoing',
    title: 'Engineering NudiSetu (ನುಡಿಸೇತು)',
    subtitle: 'Self-Hosted Multilingual AI Voice-Agent Platform',
    description:
      'Currently building NudiSetu — a self-hosted voice-agent platform for intelligent loan lead qualification in Kannada, Indian English, and Kanglish code-switching, governed by the architectural rule: “CODE DECIDES. LLM SPEAKS.”',
    highlights: [
      'Deterministic Python engine owns eligibility, state transitions, and FOIR/LTV checks; LLM handles natural vernacular conversation.',
      'PostgreSQL 16 + Alembic migrations, Docker Compose, Output Response Guard, and WebRTC VAD / STT feasibility established.',
      '140 Python tests and 26 frontend Voice Simulator tests passing as of active development.',
    ],
    photos: [
      {
        id: 'nudisetu-build',
        src: '/images/journey/nudisetu-build-01.jpg',
        filename: 'nudisetu-build-01.jpg',
        alt: 'Developing NudiSetu multilingual voice-agent platform',
        caption: 'Add NudiSetu build photo at public/images/journey/nudisetu-build-01.jpg',
        aspect: 'standard',
        available: false,
      },
      {
        id: 'nudisetu-setup',
        src: '/images/journey/nudisetu-setup-02.jpg',
        filename: 'nudisetu-setup-02.jpg',
        alt: 'Testing setup for NudiSetu WebRTC VAD and STT',
        caption: 'Add testing setup photo at public/images/journey/nudisetu-setup-02.jpg',
        aspect: 'standard',
        available: false,
      },
    ],
  },
];
