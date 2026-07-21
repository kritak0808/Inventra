'use client';

import React from 'react';
import { Leaf, ShieldCheck, Zap, Activity } from 'lucide-react';

export const EsgSustainabilityWorkspace: React.FC = () => {
  return (
    <div className="glass-panel p-5 rounded-2xl space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Leaf className="w-4 h-4 text-emerald-400" />
            ESG & Carbon Sustainability Dashboard
          </h3>
          <p className="text-xs text-slate-400 font-sans">Scope 1, 2 & 3 carbon accounting, green logistics scores, and supplier ESG ratings</p>
        </div>
        <span className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 font-mono text-xs font-bold border border-emerald-500/30">
          Total CO2: 550.0 Tons (-8.4% YoY)
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
        <div className="p-4 rounded-xl bg-navy-950 border border-slate-800 space-y-1">
          <span className="text-slate-500 text-[10px]">Scope 1 (Direct Fuel & Heating)</span>
          <div className="text-lg font-bold text-emerald-400">125.0 Tons CO2</div>
        </div>

        <div className="p-4 rounded-xl bg-navy-950 border border-slate-800 space-y-1">
          <span className="text-slate-500 text-[10px]">Scope 2 (Electricity Grid)</span>
          <div className="text-lg font-bold text-cyan-300">85.0 Tons CO2</div>
        </div>

        <div className="p-4 rounded-xl bg-navy-950 border border-slate-800 space-y-1">
          <span className="text-slate-500 text-[10px]">Scope 3 (Supply Chain & Logistics)</span>
          <div className="text-lg font-bold text-purple-300">340.0 Tons CO2</div>
        </div>
      </div>
    </div>
  );
};
