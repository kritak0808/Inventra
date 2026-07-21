'use client';

import React, { useState } from 'react';
import { ToggleLeft, ToggleRight, Cpu, DollarSign, Activity, CheckCircle2 } from 'lucide-react';

export const PlatformAdminWorkspace: React.FC = () => {
  const [flags, setFlags] = useState([
    { key: 'ENABLE_PHASE_7_OBSERVABILITY', title: 'Real-Time Observability Engine', enabled: true },
    { key: 'ENABLE_WHAT_IF_SIMULATOR', title: 'Digital What-If Disruption Simulator', enabled: true },
    { key: 'ENABLE_AI_COPILOT_STREAMING', title: 'AI Copilot Response Streaming', enabled: true }
  ]);

  const toggleFlag = (key: string) => {
    setFlags(flags.map(f => f.key === key ? { ...f, enabled: !f.enabled } : f));
  };

  return (
    <div className="glass-panel p-5 rounded-2xl space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Cpu className="w-4 h-4 text-cyan-400" />
            Platform Administration & AI LLMOps Cost Console
          </h3>
          <p className="text-xs text-slate-400 font-sans">Global feature flag toggles, tenant quotas, and LLM prompt token cost monitoring</p>
        </div>
        <span className="px-2.5 py-1 rounded bg-purple-500/20 text-purple-300 font-mono text-xs font-bold border border-purple-500/30">
          AI LLMOps Cost: $4.85 / 24h
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Feature Flags */}
        <div className="glass-panel p-4 rounded-xl space-y-3 font-mono text-xs border border-slate-800">
          <h4 className="font-bold text-white text-xs uppercase tracking-wider text-cyan-400">Global Feature Flags (Dark Launch)</h4>
          {flags.map((f, idx) => (
            <div key={idx} className="flex justify-between items-center p-2 rounded bg-navy-950 border border-slate-800">
              <span className="text-slate-300 text-[11px]">{f.title}</span>
              <button onClick={() => toggleFlag(f.key)} className="text-cyan-400 hover:text-cyan-300">
                {f.enabled ? <ToggleRight className="w-6 h-6 text-emerald-400" /> : <ToggleLeft className="w-6 h-6 text-slate-600" />}
              </button>
            </div>
          ))}
        </div>

        {/* LLMOps Analytics */}
        <div className="glass-panel p-4 rounded-xl space-y-3 font-mono text-xs border border-slate-800">
          <h4 className="font-bold text-white text-xs uppercase tracking-wider text-purple-400">LLMOps Prompt Analytics & Costs</h4>
          <div className="space-y-2 text-[11px]">
            <div className="flex justify-between text-slate-300">
              <span>Prompts Processed (24h):</span>
              <span className="text-cyan-300 font-bold">1,840 Prompts</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Total Tokens Consumed:</span>
              <span className="text-purple-300 font-bold">945,000 Tokens</span>
            </div>
            <div className="flex justify-between text-slate-300 border-t border-slate-800 pt-1">
              <span>Copilot Satisfaction Score:</span>
              <span className="text-emerald-400 font-bold">99.2%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
