'use client';

import React, { useState } from 'react';
import { 
  Layers, 
  Server, 
  Cpu, 
  Sparkles, 
  Workflow, 
  CheckCircle2, 
  ArrowRight,
  Terminal,
  FileCode
} from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';

interface Discipline {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  badge: string;
  pipeline: string[];
  designRationale: string;
  keyTradeoff: string;
  codeSnippet: string;
  metrics: { label: string; value: string }[];
}

const DISCIPLINES: Discipline[] = [
  {
    id: 'backend',
    title: 'High-Throughput Backend',
    subtitle: 'Asynchronous microservices, OpenAPI schemas & event dispatch',
    icon: <Server className="w-5 h-5 text-slate-300" />,
    badge: 'FastAPI & AsyncIO',
    pipeline: ['Client HTTP/WebSocket', 'Pydantic Strict Validation', 'Async Task Queue', 'PostgreSQL / Supabase'],
    designRationale: 'Chose FastAPI for asynchronous non-blocking event loops, native OpenAPI auto-docs, and Pydantic v2 data validation to handle simultaneous concurrent request bursts with minimal CPU memory footprint.',
    keyTradeoff: 'Opted for native asyncio task pooling over heavier Celery brokers for hackathon deployment to eliminate external Redis dependencies while keeping sub-10ms response latencies.',
    codeSnippet: `@app.post("/api/v1/triage", response_model=TriageResponse)
async def triage_event(payload: EventPayload, background_tasks: BackgroundTasks):
    # Strict Pydantic validation & priority calculation
    priority_score = calculate_urgency(payload.telemetry)
    if priority_score >= THRESHOLD_CRITICAL:
        background_tasks.add_task(dispatch_whatsapp_alert, payload)
    return {"status": "enqueued", "priority": priority_score}`,
    metrics: [
      { label: 'Avg Latency', value: '< 15ms' },
      { label: 'Validation', value: 'Pydantic v2' },
      { label: 'Framework', value: 'FastAPI' },
    ],
  },
  {
    id: 'devops',
    title: 'Production DevOps & CI/CD',
    subtitle: 'Automated test runners, multi-stage Docker & Kubernetes manifests',
    icon: <Cpu className="w-5 h-5 text-slate-300" />,
    badge: 'Docker • K8s • Jenkins',
    pipeline: ['Git Push', 'GitHub Actions / Jenkins', 'Automated Pytest Suite', 'Docker Build (Layer Cache)', 'K8s Cluster Deploy'],
    designRationale: 'Engineered multi-stage Docker builds to decouple dependencies and dev-tools from final runtime images, cutting final image footprints by over 60% and speeding pipeline deployments.',
    keyTradeoff: 'Configured automated Pytest gates directly inside CI pipelines so zero pull requests are merged or deployed without passing synchronization and priority-filtering unit tests.',
    codeSnippet: `# Multi-stage Docker optimization for production
FROM python:3.11-slim AS builder
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir --user -r requirements.txt

FROM python:3.11-slim AS runner
WORKDIR /app
COPY --from=builder /root/.local /root/.local
COPY ./src ./src
ENV PATH=/root/.local/bin:$PATH
CMD ["uvicorn", "src.main:app", "--host", "0.0.0.0", "--port", "8000"]`,
    metrics: [
      { label: 'Build Time Cut', value: '30-40%' },
      { label: 'Test Gate', value: '100% Pytest Pass' },
      { label: 'Orchestrator', value: 'Kubernetes' },
    ],
  },
  {
    id: 'ai-rag',
    title: 'Applied AI & Vector RAG',
    subtitle: 'Semantic embeddings, FAISS vector indexing & Groq LPU inference',
    icon: <Sparkles className="w-5 h-5 text-slate-300" />,
    badge: 'FAISS • LangChain • Groq',
    pipeline: ['Document Upload', 'Recursive Text Chunking', 'all-MiniLM Vector Embedding', 'FAISS Cosine Similarity', 'Groq LPU Synthesis'],
    designRationale: 'Implemented in-memory FAISS vector indexing with dense semantic chunking. Kept embeddings precomputed locally on CPU, ensuring instant context retrieval without paying expensive managed vector cloud bills.',
    keyTradeoff: 'Selected Groq LPU API for token generation to achieve sub-second conversational latency, which was strictly required to feed the real-time browser text-to-speech audio loop in StudyBuddy.',
    codeSnippet: `def retrieve_and_synthesize(query: str, vector_store: FAISS) -> str:
    # Sub-250ms vector similarity lookup
    relevant_chunks = vector_store.similarity_search(query, k=4)
    context = "\\n\\n".join([chunk.page_content for chunk in relevant_chunks])
    
    # Ultra-fast token generation with Groq LPU
    return groq_client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[{"role": "system", "content": SYSTEM_PROMPT.format(context=context)},
                  {"role": "user", "content": query}]
    ).choices[0].message.content`,
    metrics: [
      { label: 'Vector Search', value: '< 250ms' },
      { label: 'Hackathon Result', value: '1st Place' },
      { label: 'Embedding Model', value: 'all-MiniLM' },
    ],
  },
  {
    id: 'frontend',
    title: 'Reactive Full-Stack & Speech Web',
    subtitle: 'Responsive Next.js/React, Web Speech API & WebSockets',
    icon: <Workflow className="w-5 h-5 text-slate-300" />,
    badge: 'React • Next.js • Web Speech',
    pipeline: ['Voice Input (Microphone)', 'Web Speech STT', 'FastAPI WebSocket / REST', 'Reactive State Update', 'Browser Audio TTS'],
    designRationale: 'Architected browser speech recognition with graceful text-input fallbacks and optimistic UI updates, ensuring smooth usability on low-bandwidth mobile networks for agricultural users (KrishiMitra) and students (StudyBuddy).',
    keyTradeoff: 'Managed speech audio buffers client-side to prevent Safari and mobile browser audio permission blocking.',
    codeSnippet: `const initSpeechRecognition = () => {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) return false;
  
  const recognition = new SpeechRecognition();
  recognition.continuous = false;
  recognition.interimResults = false;
  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    handleQuerySubmit(transcript);
  };
  return recognition;
};`,
    metrics: [
      { label: 'Client Performance', value: '60 FPS' },
      { label: 'Speech Mode', value: 'Hands-Free' },
      { label: 'Styling', value: 'Tailwind CSS' },
    ],
  },
];

export default function ArchitecturePlayground() {
  const [activeTab, setActiveTab] = useState<string>('backend');
  const current = DISCIPLINES.find((d) => d.id === activeTab) || DISCIPLINES[0];

  return (
    <section className="py-24 relative z-10" id="architecture">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Interactive Engineering Workbench"
          title="System Architecture &"
          highlightText="Engineering Decisions"
          subtitle="Inspect real system design decisions, data flow pipelines, and production code patterns across my 4 primary engineering disciplines."
        />

        {/* Discipline Selector Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-12 mb-8">
          {DISCIPLINES.map((d) => {
            const isActive = d.id === activeTab;
            return (
              <button
                key={d.id}
                onClick={() => setActiveTab(d.id)}
                className={`p-4 rounded-xl text-left transition-all duration-200 flex flex-col justify-between ${
                  isActive
                    ? 'bg-slate-900 border-2 border-emerald-500/60 shadow-[0_0_20px_rgba(16,185,129,0.2)]'
                    : 'hud-panel hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 rounded-lg bg-white/5">
                    {d.icon}
                  </div>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                    isActive ? 'bg-emerald-500/20 text-emerald-300' : 'bg-white/5 text-slate-400'
                  }`}>
                    {d.badge}
                  </span>
                </div>
                <div>
                  <div className="text-sm font-bold text-white leading-tight">
                    {d.title}
                  </div>
                  <div className="text-[11px] text-slate-400 font-mono mt-1 line-clamp-1">
                    {d.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Discipline Deep-Dive Canvas */}
        <div className="hud-panel p-6 sm:p-8 rounded-2xl border border-white/10 relative overflow-hidden">
          
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                {current.icon}
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  {current.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 font-mono mt-0.5">
                  {current.subtitle}
                </p>
              </div>
            </div>

            {/* Benchmark Stats */}
            <div className="flex items-center gap-3 font-mono">
              {current.metrics.map((m, idx) => (
                <div key={idx} className="px-3 py-1.5 rounded-xl bg-white/[0.02] border border-white/[0.06] text-right">
                  <div className="text-[10px] text-slate-500 uppercase">{m.label}</div>
                  <div className="text-xs sm:text-sm font-bold text-white">{m.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Data Flow Pipeline */}
          <div className="mb-8">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2 font-semibold">
              <Workflow className="w-3.5 h-3.5 text-slate-300" />
              <span>End-to-End System Pipeline</span>
            </div>
            <div className="flex flex-wrap items-center gap-2 p-4 rounded-xl bg-black/40 border border-white/[0.06]">
              {current.pipeline.map((step, idx) => (
                <React.Fragment key={step}>
                  <div className="flow-step font-semibold text-slate-200">
                    <span className="text-emerald-400 font-mono">0{idx + 1}.</span>
                    <span>{step}</span>
                  </div>
                  {idx < current.pipeline.length - 1 && (
                    <ArrowRight className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* 2-Column: Architectural Decisions & Code Artifact */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left: Design Rationale & Tradeoffs */}
            <div className="lg:col-span-6 space-y-5">
              <div className="p-4 rounded-xl bg-slate-900/60 border border-white/[0.06]">
                <div className="text-xs font-mono text-slate-200 uppercase tracking-wider font-semibold mb-2 flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Why This Architecture?</span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {current.designRationale}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/60 border border-white/[0.06]">
                <div className="text-xs font-mono text-slate-200 uppercase tracking-wider font-semibold mb-2 flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-slate-300" />
                  <span>Key Tradeoff & Performance Safeguard</span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {current.keyTradeoff}
                </p>
              </div>
            </div>

            {/* Right: Code Artifact Snippet */}
            <div className="lg:col-span-6">
              <div className="rounded-xl bg-[#030508] border border-white/10 overflow-hidden font-mono text-xs">
                <div className="px-4 py-2.5 bg-slate-900/80 border-b border-white/10 flex items-center justify-between text-slate-400">
                  <span className="flex items-center gap-1.5 text-slate-300 font-medium">
                    <FileCode className="w-3.5 h-3.5 text-emerald-400" />
                    <span>production-artifact.py</span>
                  </span>
                  <span className="text-[10px] text-slate-500">SYNTAX VERIFIED</span>
                </div>
                <pre className="p-4 text-slate-300 overflow-x-auto leading-relaxed text-[11px] sm:text-xs">
                  <code>{current.codeSnippet}</code>
                </pre>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
