'use client';

import React from 'react';
import { Sliders, ShieldCheck, CheckCircle2, UserCheck, Layers, ArrowRight } from 'lucide-react';

export const ApprovalEngineWorkspace: React.FC = () => {
  const policies = [
    { name: 'Tier 1 Operational Threshold', domain: 'PO / Requisition', range: '$0 - $10,000', role: 'INVENTORY_ANALYST', mode: 'Auto-Approve' },
    { name: 'Tier 2 Mid-Range Review', domain: 'PO / Invoice', range: '$10,001 - $100,000', role: 'PROCUREMENT_DIRECTOR', mode: 'Single Approval' },
    { name: 'Tier 3 Executive Board Approval', domain: 'PO / Contract', range: '$100,001 - $10,000,000', role: 'CSCO / VP Supply Chain', mode: 'Parallel Dual Approval' }
  ];

  return (
    <div className="glass-panel p-5 rounded-2xl space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Sliders className="w-4 h-4 text-cyan-400" />
            Configurable Approval Workflow Engine
          </h3>
          <p className="text-xs text-slate-400 font-sans">Role-based approval matrices, financial threshold tiers, and escalation policies</p>
        </div>
        <span className="px-2.5 py-1 rounded bg-cyan-500/20 text-cyan-300 font-mono text-xs font-bold border border-cyan-500/30">
          3 Tier Policies Active
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {policies.map((pol, idx) => (
          <div key={idx} className="glass-panel-interactive p-4 rounded-xl space-y-3 relative overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase font-bold text-cyan-400">Policy Tier {idx + 1}</span>
              <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-300">
                {pol.mode}
              </span>
            </div>
            <h4 className="text-xs font-bold text-white">{pol.name}</h4>
            <div className="space-y-1 font-mono text-xs">
              <div className="text-emerald-400 font-bold">{pol.range}</div>
              <div className="text-slate-400 text-[11px]">Role: <span className="text-white font-semibold">{pol.role}</span></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
