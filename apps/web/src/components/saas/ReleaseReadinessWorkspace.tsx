'use client';

import React from 'react';
import { Award, CheckCircle2, ShieldCheck, Terminal, Cpu, Server, Code } from 'lucide-react';

export const ReleaseReadinessWorkspace: React.FC = () => {
  const phases = [
    { phase: 'Phase 1: Enterprise Foundation & Multi-Tenant Core', status: 'PASSED (100%)' },
    { phase: 'Phase 2: Procurement, VRM & Strategic Sourcing', status: 'PASSED (100%)' },
    { phase: 'Phase 3: WMS Intelligence & Digital Twin Canvas', status: 'PASSED (100%)' },
    { phase: 'Phase 4: Logistics & Flagship Control Tower', status: 'PASSED (100%)' },
    { phase: 'Phase 5: Executive Intelligence & Scenario Simulator', status: 'PASSED (100%)' },
    { phase: 'Phase 6: Integration Hub & Developer Platform', status: 'PASSED (100%)' },
    { phase: 'Phase 7: Operations, Security, Compliance & Observability', status: 'PASSED (100%)' },
    { phase: 'Phase 8: Commercial SaaS Platform & Release Candidate v1.0.0-RC1', status: 'PASSED (100%)' }
  ];

  return (
    <div className="glass-panel p-6 rounded-2xl space-y-6 border border-emerald-500/40 glow-emerald font-mono text-xs">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-lg font-bold text-white font-mono flex items-center gap-2">
            RELEASE CANDIDATE COMMAND CENTER (v1.0.0-RC1)
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-mono border border-emerald-500/40">
              PRODUCTION READY
            </span>
          </h2>
          <p className="text-xs text-slate-400">Release readiness score, automated master test suite, and Kubernetes / Docker deployment manifests</p>
        </div>
        <div className="flex items-center space-x-3 text-xs font-mono">
          <div className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/40 text-emerald-300 font-bold glow-emerald">
            Readiness Score: 100.0%
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <h4 className="font-bold text-white uppercase text-xs tracking-wider text-cyan-400">
          Master 8-Phase Verification Suite Audit Logs
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {phases.map((p, idx) => (
            <div key={idx} className="p-3.5 rounded-xl bg-navy-950 border border-slate-800 flex items-center justify-between">
              <span className="text-slate-300 text-[11px] font-sans">{p.phase}</span>
              <span className="text-emerald-400 font-bold text-[10px] shrink-0 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> {p.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
