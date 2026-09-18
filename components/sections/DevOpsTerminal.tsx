'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Terminal, CornerDownLeft } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { PERSONAL_INFO } from '@/data/portfolioData';

interface HistoryItem {
  command: string;
  output: React.ReactNode;
}

export default function DevOpsTerminal() {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<HistoryItem[]>([
    {
      command: 'welcome',
      output: (
        <div className="space-y-1">
          <div className="text-cyan-400 font-mono text-xs">
            Last login: Today on pts/0 from aws-cloud-gateway (ap-south-1)
          </div>
          <div className="text-slate-200 text-xs">
            Welcome to <span className="text-amber-400 font-semibold">Roshan Gowda's interactive DevOps terminal</span>.
          </div>
          <div className="text-slate-500 text-xs">
            Type <span className="text-cyan-400 font-mono">help</span> or click preset buttons above to interact.
          </div>
        </div>
      ),
    },
  ]);

  const terminalEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const executeCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    if (!trimmed) return;

    if (trimmed === 'clear') {
      setHistory([]);
      setInputVal('');
      return;
    }

    let output: React.ReactNode;

    switch (trimmed) {
      case 'help':
        output = (
          <div className="space-y-1 text-xs font-mono text-slate-300">
            <div className="text-amber-400 font-semibold mb-1">Available Commands:</div>
            <div>• <span className="text-cyan-400 font-bold">skills</span> — Display core languages, frameworks & cloud tools</div>
            <div>• <span className="text-cyan-400 font-bold">docker ps</span> — List containerized production microservices</div>
            <div>• <span className="text-cyan-400 font-bold">projects</span> — View deployed engineering systems</div>
            <div>• <span className="text-cyan-400 font-bold">education</span> — View university degree, CGPA & coursework</div>
            <div>• <span className="text-cyan-400 font-bold">certifications</span> — View AWS credentials & hackathon trophies</div>
            <div>• <span className="text-cyan-400 font-bold">contact</span> — Get direct recruiter contact channels</div>
            <div>• <span className="text-cyan-400 font-bold">clear</span> — Clear terminal output</div>
          </div>
        );
        break;

      case 'skills':
        output = (
          <div className="space-y-1.5 text-xs font-mono text-slate-300">
            <div><span className="text-amber-400 font-semibold">[Languages]:</span> Python, JavaScript/TypeScript, Java, SQL</div>
            <div><span className="text-cyan-400 font-semibold">[Backend]:</span> FastAPI (Async), REST API Design, Node.js, WebSockets</div>
            <div><span className="text-violet-400 font-semibold">[DevOps & Cloud]:</span> Docker, Kubernetes, Jenkins, GitHub Actions (CI/CD), AWS (S3/EC2), Linux</div>
            <div><span className="text-emerald-400 font-semibold">[AI & Data]:</span> LangChain, FAISS Vector Search, Groq LPU, Supabase, MongoDB, PostgreSQL</div>
          </div>
        );
        break;

      case 'docker ps':
        output = (
          <div className="text-xs font-mono overflow-x-auto text-slate-300 space-y-1">
            <div className="text-slate-500">CONTAINER ID   IMAGE                 STATUS         PORTS                     NAMES</div>
            <div className="text-emerald-400">9c4e2a1b7f01   studybuddy:v2-rag     Up 14 days     0.0.0.0:8000-&gt;8000/tcp   studybuddy-fastapi</div>
            <div className="text-cyan-400">4d8b9e2f1a3c   redrob-ranker:cpu     Up 14 days     0.0.0.0:8501-&gt;8501/tcp   redrob-pipeline</div>
            <div className="text-amber-400">7f2a1b9c4e8d   krishimitra:voice     Up 14 days     0.0.0.0:3000-&gt;3000/tcp   krishimitra-agro</div>
            <div className="text-violet-400">1a3c4d8b9e2f   notify-triage:ci-cd   Up 14 days     0.0.0.0:5000-&gt;5000/tcp   whatsapp-triage</div>
          </div>
        );
        break;

      case 'projects':
        output = (
          <div className="space-y-2 text-xs font-mono text-slate-300">
            <div>
              <span className="text-amber-400 font-bold">1. StudyBuddy:</span> Real-Time AI RAG Learning Ecosystem
              <div className="text-slate-400 pl-4">→ FastAPI, FAISS, Groq LPU, React. Shipped in 24h (🏆 1st Place NeuroNex)</div>
            </div>
            <div>
              <span className="text-cyan-400 font-bold">2. Redrob Candidate Ranking:</span> High-Throughput Ranking Engine
              <div className="text-slate-400 pl-4">→ all-MiniLM-L6-v2 embeddings, scored top 100 in ~64s on CPU</div>
            </div>
            <div>
              <span className="text-emerald-400 font-bold">3. KrishiMitra:</span> Multilingual Smart Agriculture Speech Platform
              <div className="text-slate-400 pl-4">→ Voice STT/TTS, Groq inference, Supabase database</div>
            </div>
            <div>
              <span className="text-violet-400 font-bold">4. Smart Notification Prioritizer:</span> Triage & WhatsApp Alerting
              <div className="text-slate-400 pl-4">→ Twilio webhook, sub-2s emergency dispatch, GitHub Actions CI/CD with Pytest</div>
            </div>
          </div>
        );
        break;

      case 'education':
        output = (
          <div className="space-y-1 text-xs font-mono text-slate-300">
            <div className="text-amber-400 font-semibold">Malnad College of Engineering, Hassan</div>
            <div>Degree: Bachelor of Engineering (B.E.) in Computer Science & Engineering</div>
            <div>CGPA: <span className="text-cyan-400 font-bold">8.37</span> (Class of 2027)</div>
            <div className="text-slate-400">Coursework: Data Structures & Algorithms, Operating Systems, Networks, DBMS</div>
          </div>
        );
        break;

      case 'certifications':
        output = (
          <div className="space-y-1.5 text-xs font-mono text-slate-300">
            <div>🏆 <span className="text-amber-400 font-bold">1st Place Winner:</span> NeuroNex 2026 Inter-College Hackathon (RIT Hassan)</div>
            <div>📜 <span className="text-cyan-400 font-bold">AWS Foundations:</span> Cloud Essentials (Compute, IAM, VPC)</div>
            <div>☁️ <span className="text-cyan-400 font-bold">Amazon S3 Certified:</span> Object Storage Architecture & Policies</div>
            <div>📝 <span className="text-violet-400 font-bold">Research Author:</span> IJSREM Journal (ML Placement Matching System)</div>
          </div>
        );
        break;

      case 'contact':
        output = (
          <div className="space-y-1 text-xs font-mono text-slate-300">
            <div>📧 Email: <a href="mailto:gowdaroshan49@gmail.com" className="text-amber-400 underline">gowdaroshan49@gmail.com</a></div>
            <div>📱 Phone: <span className="text-cyan-400">+91 6362943649</span></div>
            <div>💼 LinkedIn: <a href={PERSONAL_INFO.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline">linkedin.com/in/roshan-gowda-rm</a></div>
            <div>🐙 GitHub: <a href={PERSONAL_INFO.socials.github} target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline">github.com/RoshanGowdaR</a></div>
            <div>📍 Location: Hassan / Bengaluru, Karnataka, India</div>
          </div>
        );
        break;

      default:
        output = (
          <div className="text-xs font-mono text-rose-400">
            Command not found: {trimmed}. Type <span className="text-amber-400 font-semibold underline">help</span> for a list of valid commands.
          </div>
        );
        break;
    }

    setHistory((prev) => [...prev, { command: cmd, output }]);
    setInputVal('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      executeCommand(inputVal);
    }
  };

  return (
    <section className="py-20 relative z-10" id="terminal">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Interactive CLI Sandbox"
          title="DevOps & Cloud"
          highlightText="Playground"
          subtitle="Explore my engineering workflows live. Type commands or click the shortcut chips below to inspect skills, environments, and container statuses."
        />

        {/* Terminal Card */}
        <div className="terminal-card mt-8">
          {/* Header */}
          <div className="terminal-header">
            <div className="flex items-center gap-3">
              <div className="terminal-dots">
                <span className="terminal-dot dot-red" />
                <span className="terminal-dot dot-yellow" />
                <span className="terminal-dot dot-green" />
              </div>
              <div className="text-xs font-mono text-slate-300 flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-amber-400" />
                <span>roshan@devops-node:~ (bash)</span>
              </div>
            </div>

            {/* Preset Action Chips */}
            <div className="flex items-center flex-wrap gap-1.5">
              {['skills', 'docker ps', 'projects', 'education', 'certifications', 'contact', 'clear'].map((preset) => (
                <button
                  key={preset}
                  onClick={() => executeCommand(preset)}
                  className="preset-chip"
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          {/* Terminal Body */}
          <div className="p-4 sm:p-6 font-mono text-xs max-h-[380px] overflow-y-auto space-y-4">
            {history.map((item, idx) => (
              <div key={idx} className="space-y-1">
                {item.command !== 'welcome' && (
                  <div className="flex items-center gap-2 text-slate-400">
                    <span className="text-emerald-400 font-bold">roshan@portfolio:~$</span>
                    <span className="text-white font-semibold">{item.command}</span>
                  </div>
                )}
                <div>{item.output}</div>
              </div>
            ))}
            <div ref={terminalEndRef} />

            {/* Input Row */}
            <div className="flex items-center gap-2 pt-2 border-t border-white/5">
              <span className="text-emerald-400 font-bold shrink-0">roshan@portfolio:~$</span>
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="type 'help', 'skills', or 'docker ps'..."
                className="w-full bg-transparent text-slate-100 placeholder:text-slate-600 focus:outline-none font-mono text-xs"
                autoComplete="off"
                spellCheck="false"
              />
              <button
                onClick={() => executeCommand(inputVal)}
                className="p-1 rounded text-slate-400 hover:text-amber-400 transition-colors"
                aria-label="Submit command"
              >
                <CornerDownLeft className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
