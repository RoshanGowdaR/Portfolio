'use client';

import React, { useState } from 'react';
import { ShieldCheck, Mic, Database, ArrowRight, FileSearch, Layers, Cpu } from 'lucide-react';
import { ProjectCaseStudy } from '@/data/portfolioData';

interface ProjectVisualPlateProps {
  project: ProjectCaseStudy;
}

export default function ProjectVisualPlate({ project }: ProjectVisualPlateProps) {
  const [ipmsTab, setIpmsTab] = useState<'student' | 'admin' | 'security'>('student');

  if (project.visualSchema.kind === 'nudisetu') {
    return (
      <div className="border border-line-dark bg-ink-soft p-6 sm:p-8 lg:p-10 flex flex-col justify-between min-h-[340px] sm:min-h-[390px]">
        <div className="flex items-center justify-between gap-3 pb-4 border-b border-line-dark">
          <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-paper/60">
            Project Status Plate · 01
          </span>
          <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.12em] text-cobalt-soft">
            <span className="w-1.5 h-1.5 rounded-full bg-cobalt-soft" />
            In Development
          </span>
        </div>

        <div className="my-10 flex flex-col items-center text-center">
          <div className="w-16 h-16 border border-line-dark flex items-center justify-center mb-6">
            <Mic className="w-6 h-6 text-paper/85" strokeWidth={1.5} />
          </div>
          <p className="font-serif italic text-3xl sm:text-4xl text-paper tracking-tight">
            NudiSetu
          </p>
          <p className="text-xs font-mono uppercase tracking-[0.16em] text-paper/50 mt-2">
            Voice-Focused Memory Companion
          </p>
          {/* Minimal static waveform lines (architectural motif, no fake live data) */}
          <div className="mt-8 flex items-center gap-1.5 h-8" aria-hidden="true">
            {[10, 18, 28, 16, 32, 22, 14, 26, 20, 12, 24, 16, 10].map((h, i) => (
              <span
                key={i}
                style={{ height: `${h}px` }}
                className="w-[2px] bg-paper/30"
              />
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-line-dark flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-paper/45">
          <span>github.com/RoshanGowdaR/NudiSetu</span>
          <span>Schematic · No unverified claims</span>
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
          { step: '02', label: 'AI Vision OCR Check', detail: 'verify-markscard matches name/USN & computes CGPA' },
          { step: '03', label: 'Live Eligibility Check', detail: 'CGPA, branch, backlogs, required skills & semester' },
          { step: '04', label: 'Proctored Assessment', detail: 'Fullscreen lockdown + local TF.js COCO-SSD scan' },
          { step: '05', label: 'AI Mistake Review', detail: 'generate-feedback produces topic revision notes' },
        ],
      },
      admin: {
        title: 'Placement Officer Workbench',
        rows: [
          { step: '01', label: 'Three-Mode Authoring', detail: 'Manual UI, Gemini 2.5 Flash prompt, or PDF extract' },
          { step: '02', label: 'Retake Question Pool', detail: 'Separate randomized bank with required justification' },
          { step: '03', label: 'Tunable Proctor Config', detail: 'Threshold (0.3–0.9), frames (1–5), grace & allowlist' },
          { step: '04', label: 'Forensic Reports', detail: 'Event timeline, false-positive override & CSV export' },
          { step: '05', label: 'Shortlisting Formula', detail: 'Test Score 40% + CGPA 30% + Improvement 30%' },
        ],
      },
      security: {
        title: 'Database & Access Control',
        rows: [
          { step: '01', label: '10 RLS-Protected Tables', detail: 'profiles, user_roles, companies, tests, audit_logs...' },
          { step: '02', label: 'Isolated RBAC Table', detail: 'Separate user_roles with SECURITY DEFINER has_role()' },
          { step: '03', label: 'Mandatory Admin 2FA', detail: 'TOTP enforced on password and Google OAuth sign-in' },
          { step: '04', label: 'Private Storage Buckets', detail: 'resumes & markscards served via signed URLs only' },
          { step: '05', label: 'Role Session Policies', detail: 'Tab-scoped student session · 1h admin idle timeout' },
        ],
      },
    };

    const current = tabContent[ipmsTab];

    return (
      <div className="border border-line-dark bg-ink-soft flex flex-col">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-5 sm:px-7 py-4 border-b border-line-dark">
          <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-paper/60">
            Verified System Map · From Project Docs
          </span>
          <div className="flex items-center gap-1" role="tablist" aria-label="IPMS Elite architecture views">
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
                className={`px-3 py-1 text-[11px] font-mono uppercase tracking-wider transition-colors border ${
                  ipmsTab === tab.id
                    ? 'bg-paper text-ink border-paper'
                    : 'text-paper/60 border-transparent hover:text-paper hover:border-line-dark'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Active Panel */}
        <div className="p-5 sm:p-7 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              {ipmsTab === 'student' && <Layers className="w-4 h-4 text-cobalt-soft" />}
              {ipmsTab === 'admin' && <FileSearch className="w-4 h-4 text-cobalt-soft" />}
              {ipmsTab === 'security' && <ShieldCheck className="w-4 h-4 text-cobalt-soft" />}
              <h4 className="text-sm font-medium text-paper">{current.title}</h4>
            </div>

            <div className="divide-y divide-line-dark border-y border-line-dark">
              {current.rows.map((row) => (
                <div
                  key={row.step}
                  className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline"
                >
                  <span className="sm:col-span-5 flex items-baseline gap-3 text-[13px] font-medium text-paper">
                    <span className="font-mono text-[11px] text-paper/40">{row.step}</span>
                    <span>{row.label}</span>
                  </span>
                  <span className="sm:col-span-7 text-xs font-mono text-paper/60 pl-7 sm:pl-0">
                    {row.detail}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Verified Spec Strip */}
          <div className="mt-6 grid grid-cols-3 gap-4 pt-2 text-left">
            <div>
              <p className="text-lg sm:text-xl font-medium text-paper font-mono">10</p>
              <p className="text-[11px] text-paper/50 font-mono">Postgres Tables (RLS)</p>
            </div>
            <div>
              <p className="text-lg sm:text-xl font-medium text-paper font-mono">10</p>
              <p className="text-[11px] text-paper/50 font-mono">Deno Edge Functions</p>
            </div>
            <div>
              <p className="text-lg sm:text-xl font-medium text-paper font-mono">Local</p>
              <p className="text-[11px] text-paper/50 font-mono">COCO-SSD Proctoring</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.visualSchema.kind === 'krishimitra') {
    const stages = [
      { label: 'Input Layer', value: 'Browser Speech-to-Text', note: 'Multilingual voice capture' },
      { label: 'API Layer', value: 'Python FastAPI', note: 'Request routing & orchestration' },
      { label: 'Reasoning', value: 'Groq LLM APIs', note: 'Crop-disease & agri guidance' },
      { label: 'Persistence', value: 'Supabase', note: 'Backend database & storage' },
      { label: 'Response', value: 'Browser Text-to-Speech', note: 'Conversational audio output' },
    ];

    return (
      <div className="border border-line-dark bg-ink-soft p-6 sm:p-8 flex flex-col justify-between">
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-line-dark">
          <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-paper/60">
            Voice Pipeline · Architecture Overview
          </span>
          <Mic className="w-4 h-4 text-cobalt-soft" />
        </div>

        <div className="space-y-3">
          {stages.map((s, i) => (
            <div key={s.label} className="flex items-center gap-3">
              <span className="font-mono text-[11px] text-paper/40 w-6 shrink-0">0{i + 1}</span>
              <div className="flex-1 border border-line-dark bg-ink px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-paper/45">
                    {s.label}
                  </p>
                  <p className="text-sm font-medium text-paper">{s.value}</p>
                </div>
                <span className="text-xs font-mono text-paper/55">{s.note}</span>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 pt-4 border-t border-line-dark text-[11px] font-mono text-paper/45">
          Schematic derived from verified resume summary (React · FastAPI · Groq · Supabase · Voice APIs).
        </p>
      </div>
    );
  }

  if (project.visualSchema.kind === 'studybuddy') {
    const ragSteps = [
      { id: '01', label: 'Documents', detail: 'Student notes & study material' },
      { id: '02', label: 'Chunk + Embed', detail: 'LangChain document processing' },
      { id: '03', label: 'FAISS Index', detail: 'Semantic vector similarity search' },
      { id: '04', label: 'FastAPI REST', detail: 'Self-built retrieval endpoints' },
      { id: '05', label: 'Groq + Voice', detail: 'LLM answers with STT/TTS loop' },
    ];

    return (
      <div className="border border-line-dark bg-ink-soft p-6 sm:p-8 flex flex-col justify-between">
        <div className="flex items-center justify-between gap-2 pb-4 mb-6 border-b border-line-dark">
          <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-paper/60">
            RAG Retrieval Pipeline · 24h Build
          </span>
          <span className="text-[11px] font-mono text-cobalt-soft">1st Place · NeuroNex 2026</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {ragSteps.map((step, i) => (
            <div
              key={step.id}
              className={`border border-line-dark bg-ink p-4 flex flex-col justify-between ${
                i === ragSteps.length - 1 ? 'sm:col-span-2' : ''
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[11px] text-paper/40">{step.id}</span>
                {i === 2 ? (
                  <Database className="w-3.5 h-3.5 text-cobalt-soft" />
                ) : i === 4 ? (
                  <Cpu className="w-3.5 h-3.5 text-cobalt-soft" />
                ) : (
                  <ArrowRight className="w-3.5 h-3.5 text-paper/30" />
                )}
              </div>
              <p className="text-sm font-medium text-paper">{step.label}</p>
              <p className="text-xs font-mono text-paper/55 mt-1">{step.detail}</p>
            </div>
          ))}
        </div>

        <p className="mt-6 pt-4 border-t border-line-dark text-[11px] font-mono text-paper/45">
          Schematic derived from verified resume & NeuroNex 2026 hackathon record.
        </p>
      </div>
    );
  }

  return null;
}
