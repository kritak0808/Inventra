'use client';

import React from 'react';
import { Award, CheckCircle2, FileText, ShieldCheck } from 'lucide-react';

export const ComplianceCenterWorkspace: React.FC = () => {
  return (
    <div className="glass-panel p-5 rounded-2xl space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Award className="w-4 h-4 text-cyan-400" />
            Enterprise Compliance Center (SOC2 / ISO 27001 / GDPR)
          </h3>
          <p className="text-xs text-slate-400 font-sans">Automated audit readiness, evidence collection, and security policy verification</p>
        </div>
        <span className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 font-mono text-xs font-bold border border-emerald-500/30">
          Compliance Score: 98.5%
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
        <div className="p-4 rounded-xl bg-navy-950 border border-slate-800 space-y-1">
          <span className="text-slate-500 text-[10px]">SOC2 Type II Controls</span>
          <div className="text-lg font-bold text-emerald-400">100% COMPLIANT</div>
        </div>

        <div className="p-4 rounded-xl bg-navy-950 border border-slate-800 space-y-1">
          <span className="text-slate-500 text-[10px]">ISO 27001 Certification</span>
          <div className="text-lg font-bold text-cyan-300">ACTIVE & VERIFIED</div>
        </div>

        <div className="p-4 rounded-xl bg-navy-950 border border-slate-800 space-y-1">
          <span className="text-slate-500 text-[10px]">GDPR Data Privacy Safeguards</span>
          <div className="text-lg font-bold text-purple-300">100% ENFORCED</div>
        </div>
      </div>
    </div>
  );
};
