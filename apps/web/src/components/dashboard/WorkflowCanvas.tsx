'use client';

import React from 'react';
import { GitBranch, Play, Plus, Zap, ArrowRight, Bell, Database } from 'lucide-react';

export const WorkflowCanvas: React.FC = () => {
  return (
    <div className="glass-panel p-5 rounded-2xl space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-cyan-400" />
            Visual Automation Workflow Canvas
          </h3>
          <p className="text-xs text-slate-400">Node-based rule triggers and automated event actions</p>
        </div>
        <button className="px-3 py-1.5 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 text-xs font-semibold hover:bg-cyan-500/30 flex items-center gap-1.5 transition glow-cyan">
          <Plus className="w-3.5 h-3.5" />
          Add Custom Rule Node
        </button>
      </div>

      {/* Visual Graph Node Representation */}
      <div className="w-full bg-navy-950/90 border border-slate-800 rounded-xl p-6 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Background dots grid */}
        <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:16px_16px] opacity-30" />

        {/* Node 1: Trigger */}
        <div className="z-10 w-full md:w-64 glass-panel p-4 rounded-xl border border-amber-500/40 glow-amber space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-wider font-bold text-amber-400 font-mono flex items-center gap-1">
              <Zap className="w-3 h-3" /> Event Trigger
            </span>
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          </div>
          <h4 className="text-xs font-bold text-white">Stock &lt; Safety Threshold</h4>
          <p className="text-[10px] text-slate-400">Monitors DOI across facility ledger balance</p>
        </div>

        <ArrowRight className="w-6 h-6 text-slate-600 z-10 shrink-0 hidden md:block" />

        {/* Node 2: AI Evaluator */}
        <div className="z-10 w-full md:w-64 glass-panel p-4 rounded-xl border border-cyan-500/40 glow-cyan space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-wider font-bold text-cyan-400 font-mono flex items-center gap-1">
              <Database className="w-3 h-3" /> LangGraph Evaluator
            </span>
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
          </div>
          <h4 className="text-xs font-bold text-white">Auto-Draft Purchase Order</h4>
          <p className="text-[10px] text-slate-400">Matches optimal supplier by OTIF & price</p>
        </div>

        <ArrowRight className="w-6 h-6 text-slate-600 z-10 shrink-0 hidden md:block" />

        {/* Node 3: Multi-Channel Action */}
        <div className="z-10 w-full md:w-64 glass-panel p-4 rounded-xl border border-emerald-500/40 glow-emerald space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-wider font-bold text-emerald-400 font-mono flex items-center gap-1">
              <Bell className="w-3 h-3" /> Dispatch Action
            </span>
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
          </div>
          <h4 className="text-xs font-bold text-white">Slack Alert + PO Approval Email</h4>
          <p className="text-[10px] text-slate-400">Dispatches webhook payload to Procurement Dir</p>
        </div>
      </div>
    </div>
  );
};
