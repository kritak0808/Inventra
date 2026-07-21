'use client';

import React from 'react';
import { Award, ShieldCheck, TrendingUp, DollarSign, Activity, AlertTriangle, CheckCircle2, Sparkles, Building } from 'lucide-react';

export const BoardroomCockpit: React.FC = () => {
  const scorecard = [
    { metric: 'Global Supply Chain Health', value: '94.4 / 100', status: 'EXCELLENT', detail: 'Top 5% Global Supply Chain Benchmark' },
    { metric: 'Network OTIF Delivery', value: '98.4%', status: 'ON_TARGET', detail: '+1.2% vs Q2 Target' },
    { metric: 'Cash Conversion Cycle (CCC)', value: '17.5 Days', status: 'ON_TARGET', detail: 'DIO: 28.5d | DSO: 34d | DPO: 45d' },
    { metric: 'Annual Spend Savings', value: '$420,000', status: 'IDENTIFIED', detail: 'Via Vendor Category Consolidation' }
  ];

  return (
    <div className="glass-panel p-6 rounded-2xl space-y-6 border border-cyan-500/40 glow-cyan">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-lg font-bold text-white font-mono flex items-center gap-2">
            BOARDROOM EXECUTIVE COMMAND COCKPIT
            <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-mono border border-cyan-500/40">
              C-SUITE EDITION
            </span>
          </h2>
          <p className="text-xs text-slate-400">Enterprise Decision Intelligence, Global Strategy & Risk Performance</p>
        </div>
        <div className="flex items-center space-x-3 text-xs font-mono">
          <div className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/40 text-emerald-300 font-bold glow-emerald">
            Global Health: 94.4 / 100
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {scorecard.map((item, idx) => (
          <div key={idx} className="glass-panel p-4 rounded-xl space-y-2 font-mono">
            <span className="text-slate-400 text-[10px] block uppercase tracking-wider">{item.metric}</span>
            <div className="text-xl font-bold text-white">{item.value}</div>
            <p className="text-[10px] text-emerald-400 font-sans">{item.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
