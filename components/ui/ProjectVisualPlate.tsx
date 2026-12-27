'use client';

import React, { useState } from 'react';
import {
  ShieldCheck,
  Mic,
  Database,
  ArrowRight,
  FileSearch,
  Layers,
  Cpu,
  Server,
  Globe,
  Sparkles,
} from 'lucide-react';
import { ProjectCaseStudy } from '@/data/portfolioData';

interface ProjectVisualPlateProps {
  project: ProjectCaseStudy;
}

export default function ProjectVisualPlate({ project }: ProjectVisualPlateProps) {
  const [ipmsTab, setIpmsTab] = useState<'student' | 'admin' | 'security'>('student');

  if (project.visualSchema.kind === 'nudisetu') {
    const layers = [
      { id: '01', name: 'WebRTC VAD & STT', note: 'Kannada · Indian English · Kanglish' },
      { id: '02', name: 'Deterministic Engine', note: 'FOIR / LTV rules & state machine' },
      { id: '03', name: 'LLM Interface', note: 'Conversational phrasing & repairs only' },
      { id: '04', name: 'Output Response Guard', note: 'Validates reply before speech synthesis' },
    ];

    return (
      <div className="border border-line-dark bg-ink-soft p-6 sm:p-8 flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-line-dark">
          <span className="text-xs font-mono uppercase tracking-[0.14em] text-chalk-muted">
            Architecture Schematic · Active Build
          </span>
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.12em] text-cobalt-soft font-medium">
            <span className="w-2 h-2 rounded-full bg-cobalt-soft" />
            Ongoing
          </span>
        </div>

        <div className="my-7">
          <div className="flex items-center gap-3 mb-2">
            <Mic className="w-5 h-5 text-cobalt-soft shrink-0" />
            <p className="font-serif italic text-3xl sm:text-[2.2rem] text-chalk leading-none">
              &ldquo;CODE DECIDES. LLM SPEAKS.&rdquo;
            </p>
          </div>
          <p className="text-sm text-chalk-soft mt-3 leading-relaxed">
            Core engineering axiom governing every Kannada, English, and Kanglish loan-qualification turn.
          </p>

          <div className="mt-6 space-y-3">
            {layers.map((l) => (
              <div
                key={l.id}
                className="border border-line-dark bg-ink px-4 py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5"
              >
                <div className="flex items-baseline gap-3">
                  <span className="text-xs font-mono text-cobalt-soft">{l.id}</span>
                  <span className="text-[15px] font-medium text-chalk">{l.name}</span>
                </div>
                <span className="text-xs sm:text-[13px] font-mono text-chalk-muted pl-7 sm:pl-0">
                  {l.note}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 pt-5 border-t border-line-dark">
          <div>
            <p className="text-xl font-semibold text-chalk font-mono">140</p>
            <p className="text-xs font-mono text-chalk-muted mt-0.5">Python Tests</p>
          </div>
          <div>
            <p className="text-xl font-semibold text-chalk font-mono">26</p>
            <p className="text-xs font-mono text-chalk-muted mt-0.5">Frontend Tests</p>
          </div>
          <div>
            <p className="text-xl font-semibold text-chalk font-mono">PG 16</p>
            <p className="text-xs font-mono text-chalk-muted mt-0.5">Docker + Alembic</p>
          </div>
        </div>
      </div>
    );
  }

  if (project.visualSchema.kind === 'cpp-lb') {
    const pipeline = [
      { id: '01', label: 'ServerSocket', detail: 'POSIX socket / SO_REUSEPORT / poll()' },
      { id: '02', label: 'Bounded ThreadPool', detail: 'Fixed workers · 503 backpressure' },
      { id: '03', label: 'RFC 9112 HttpParser', detail: 'Streaming state machine · 8 KB hdr limit' },
      { id: '04', label: 'ILoadBalancer', detail: 'Round Robin & Least Connections' },
      { id: '05', label: 'HealthChecker', detail: 'Active probes + hysteresis recovery' },
    ];

    return (
      <div className="border border-line-dark bg-ink-soft p-6 sm:p-8 flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-line-dark">
          <span className="text-xs font-mono uppercase tracking-[0.14em] text-chalk-muted">
            Architecture Schematic · C++20 Core
          </span>
          <Server className="w-4 h-4 text-cobalt-soft" />
        </div>

        <div className="my-6 space-y-3">
          {pipeline.map((node) => (
            <div
              key={node.id}
              className="border border-line-dark bg-ink px-4 py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-cobalt-soft">{node.id}</span>
                <span className="text-[15px] font-medium text-chalk">{node.label}</span>
              </div>
              <span className="text-xs sm:text-[13px] font-mono text-chalk-muted pl-7 sm:pl-0">
                {node.detail}
              </span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-4 pt-5 border-t border-line-dark">
          <div>
            <p className="text-lg font-semibold text-chalk font-mono">/health</p>
            <p className="text-xs font-mono text-chalk-muted mt-0.5">JSON Status</p>
          </div>
          <div>
            <p className="text-lg font-semibold text-chalk font-mono">/metrics</p>
            <p className="text-xs font-mono text-chalk-muted mt-0.5">Prometheus</p>
          </div>
          <div>
            <p className="text-lg font-semibold text-chalk font-mono">ASan</p>
            <p className="text-xs font-mono text-chalk-muted mt-0.5">Leak-Checked</p>
          </div>
        </div>
      </div>
    );
  }

  if (project.visualSchema.kind === 'ipms') {
    const tabContent = {
      student: {
        title: 'Student Assessment Lifecycle',
        rows: [
          { step: '01', label: 'Ordered Onboarding', detail: 'Identity & skills → resume → marks cards' },
          { step: '02', label: 'AI Vision OCR Check', detail: 'verify-markscard matches name/USN & CGPA' },
          { step: '03', label: 'Live Eligibility Engine', detail: 'CGPA, branch, backlogs, skills & semester' },
          { step: '04', label: 'Proctored Assessment', detail: 'Fullscreen lock + local TF.js COCO-SSD' },
          { step: '05', label: 'AI Mistake Review', detail: 'generate-feedback topic revision plan' },
        ],
      },
      admin: {
        title: 'Placement Officer Workbench',
        rows: [
          { step: '01', label: 'Three-Mode Authoring', detail: 'Manual, Gemini 2.5 Flash, or PDF extract' },
          { step: '02', label: 'Retake Question Pool', detail: 'Separate bank + written justification' },
          { step: '03', label: 'Tunable Proctor Config', detail: 'Threshold 0.3–0.9 · frames 1–5 · allowlist' },
          { step: '04', label: 'Forensic Reports', detail: 'Timeline, false-positive override & CSV' },
          { step: '05', label: 'Shortlisting Formula', detail: 'Score 40% + CGPA 30% + Improvement 30%' },
        ],
      },
      security: {
        title: 'Database & Access Control',
        rows: [
          { step: '01', label: '10 RLS-Protected Tables', detail: 'profiles, user_roles, tests, audit_logs...' },
          { step: '02', label: 'Isolated RBAC Table', detail: 'SECURITY DEFINER has_role() helper' },
          { step: '03', label: 'Mandatory Admin 2FA', detail: 'TOTP enforced on password & OAuth' },
          { step: '04', label: 'Private Storage Buckets', detail: 'Signed URLs only for resumes & marks' },
          { step: '05', label: 'Role Session Policies', detail: 'Tab-scoped student · 1h admin timeout' },
        ],
      },
    };

    const current = tabContent[ipmsTab];

    return (
      <div className="border border-line-dark bg-ink-soft flex flex-col">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-4 border-b border-line-dark">
          <span className="text-xs font-mono uppercase tracking-[0.14em] text-chalk-muted">
            Architecture Map · Interactive
          </span>
          <div className="flex items-center gap-1.5" role="tablist" aria-label="IPMS architecture views">
            {([
              { id: 'student', label: 'Student' },
              { id: 'admin', label: 'Admin' },
              { id: 'security', label: 'Security' },
            ] as const).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={ipmsTab === tab.id}
                onClick={() => setIpmsTab(tab.id)}
                className={`px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider transition-colors border ${
                  ipmsTab === tab.id
                    ? 'bg-chalk text-ink border-chalk font-medium'
                    : 'text-chalk-soft border-transparent hover:text-chalk hover:border-line-dark'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-5 sm:p-7 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              {ipmsTab === 'student' && <Layers className="w-4 h-4 text-cobalt-soft" />}
              {ipmsTab === 'admin' && <FileSearch className="w-4 h-4 text-cobalt-soft" />}
              {ipmsTab === 'security' && <ShieldCheck className="w-4 h-4 text-cobalt-soft" />}
              <h4 className="text-base font-medium text-chalk">{current.title}</h4>
            </div>

            <div className="divide-y divide-line-dark border-y border-line-dark">
              {current.rows.map((row) => (
                <div
                  key={row.step}
                  className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline"
                >
                  <span className="sm:col-span-5 flex items-baseline gap-3 text-[15px] font-medium text-chalk">
                    <span className="font-mono text-xs text-cobalt-soft">{row.step}</span>
                    <span>{row.label}</span>
                  </span>
                  <span className="sm:col-span-7 text-xs sm:text-[13px] font-mono text-chalk-soft pl-7 sm:pl-0">
                    {row.detail}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-4 pt-2">
            <div>
              <p className="text-xl font-semibold text-chalk font-mono">84</p>
              <p className="text-xs text-chalk-muted font-mono mt-0.5">Vitest Passed</p>
            </div>
            <div>
              <p className="text-xl font-semibold text-chalk font-mono">10</p>
              <p className="text-xs text-chalk-muted font-mono mt-0.5">Edge Functions</p>
            </div>
            <div>
              <p className="text-xl font-semibold text-chalk font-mono">Local</p>
              <p className="text-xs text-chalk-muted font-mono mt-0.5">COCO-SSD ML</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.visualSchema.kind === 'studybuddy') {
    const ragSteps = [
      { id: '01', label: 'Documents', detail: 'Student notes, PDFs & syllabus' },
      { id: '02', label: 'Chunk + Embed', detail: 'LangChain document processing' },
      { id: '03', label: 'FAISS Index', detail: 'Persistent per-user vector store' },
      { id: '04', label: 'FastAPI REST', detail: 'Async Python retrieval middleware' },
      { id: '05', label: 'Groq + Voice', detail: 'Llama 3.3 70B with STT/TTS loop' },
    ];

    return (
      <div className="border border-line-dark bg-ink-soft p-6 sm:p-8 flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-line-dark">
          <span className="text-xs font-mono uppercase tracking-[0.14em] text-chalk-muted">
            RAG Schematic · 24h Hackathon Build
          </span>
          <span className="text-xs font-mono text-cobalt-soft font-medium">1st Place · NeuroNex 2026</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {ragSteps.map((step, i) => (
            <div
              key={step.id}
              className={`border border-line-dark bg-ink p-4 flex flex-col justify-between ${
                i === ragSteps.length - 1 ? 'sm:col-span-2' : ''
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-xs text-cobalt-soft">{step.id}</span>
                {i === 2 ? (
                  <Database className="w-4 h-4 text-cobalt-soft" />
                ) : i === 4 ? (
                  <Cpu className="w-4 h-4 text-cobalt-soft" />
                ) : (
                  <ArrowRight className="w-4 h-4 text-chalk-muted" />
                )}
              </div>
              <p className="text-[15px] font-medium text-chalk">{step.label}</p>
              <p className="text-xs sm:text-[13px] font-mono text-chalk-soft mt-1">{step.detail}</p>
            </div>
          ))}
        </div>

        <p className="mt-6 pt-4 border-t border-line-dark text-xs font-mono text-chalk-muted">
          Illustration derived from StudyBuddy repository README & NeuroNex 2026 record.
        </p>
      </div>
    );
  }

  if (project.visualSchema.kind === 'krishimitra') {
    const stages = [
      { label: 'Input', value: 'Browser Speech-to-Text', note: 'Multilingual voice capture' },
      { label: 'API Service', value: 'Python FastAPI + CI', note: 'Docker, Pytest & GitHub Actions' },
      { label: 'Reasoning', value: 'Groq LLM APIs', note: 'Crop-disease & agri guidance' },
      { label: 'Persistence', value: 'Supabase', note: 'Structured data storage' },
      { label: 'Output', value: 'Browser Text-to-Speech', note: 'Conversational audio reply' },
    ];

    return (
      <div className="border border-line-dark bg-ink-soft p-6 sm:p-8 flex flex-col justify-between">
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-line-dark">
          <span className="text-xs font-mono uppercase tracking-[0.14em] text-chalk-muted">
            Voice Pipeline · Architecture Schematic
          </span>
          <Mic className="w-4 h-4 text-cobalt-soft" />
        </div>

        <div className="space-y-3">
          {stages.map((s, i) => (
            <div key={s.label} className="flex items-center gap-3">
              <span className="font-mono text-xs text-cobalt-soft w-6 shrink-0">0{i + 1}</span>
              <div className="flex-1 border border-line-dark bg-ink px-4 py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.12em] text-chalk-muted">
                    {s.label}
                  </p>
                  <p className="text-[15px] font-medium text-chalk">{s.value}</p>
                </div>
                <span className="text-xs sm:text-[13px] font-mono text-chalk-soft">{s.note}</span>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 pt-4 border-t border-line-dark text-xs font-mono text-chalk-muted">
          Schematic combining verified FastAPI backend repo scaffold and resume architecture.
        </p>
      </div>
    );
  }

  if (project.visualSchema.kind === 'ophelia') {
    const blocks = [
      { id: '01', label: 'Localization', detail: 'English + Indian languages (i18next)' },
      { id: '02', label: 'Buyer Marketplace', detail: 'Emotional filters, search & craft stories' },
      { id: '03', label: 'Artisan Studio', detail: 'Drag-and-drop uploads + Web Speech input' },
      { id: '04', label: 'AI Helpers', detail: 'Description, story & marketing copy fns' },
      { id: '05', label: 'Supabase Backend', detail: 'Auth, roles, analytics & Edge Functions' },
    ];

    return (
      <div className="border border-line-dark bg-ink-soft p-6 sm:p-8 flex flex-col justify-between">
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-line-dark">
          <span className="text-xs font-mono uppercase tracking-[0.14em] text-chalk-muted">
            Platform Schematic · Ophelia AI
          </span>
          <div className="flex items-center gap-2 text-cobalt-soft">
            <Globe className="w-4 h-4" />
            <Sparkles className="w-4 h-4" />
          </div>
        </div>

        <div className="space-y-3">
          {blocks.map((b) => (
            <div
              key={b.id}
              className="border border-line-dark bg-ink px-4 py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-cobalt-soft">{b.id}</span>
                <span className="text-[15px] font-medium text-chalk">{b.label}</span>
              </div>
              <span className="text-xs sm:text-[13px] font-mono text-chalk-soft pl-7 sm:pl-0">
                {b.detail}
              </span>
            </div>
          ))}
        </div>

        <p className="mt-6 pt-4 border-t border-line-dark text-xs font-mono text-chalk-muted">
          Illustration derived from ophelia-unbound-ai repository README.
        </p>
      </div>
    );
  }

  return null;
}
