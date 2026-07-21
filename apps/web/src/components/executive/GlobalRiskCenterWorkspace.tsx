'use client';

import React from 'react';
import { ShieldAlert, AlertTriangle, Globe, Activity } from 'lucide-react';

export const GlobalRiskCenterWorkspace: React.FC = () => {
  const risks = [
    { region: 'APAC - Singapore Strait', category: 'PORT_CONGESTION', score: 38.5, level: 'MEDIUM_RISK', detail: 'Shift 20% freight allocation to Malacca overland corridor.' },
    { region: 'EU - Rotterdam Hub', category: 'WEATHER_STORM', score: 42.0, level: 'MEDIUM_RISK', detail: 'Reroute trucks via Highway A5 bypass.' },
    { region: 'US - Long Beach Terminal', category: 'LABOR_STRIKE', score: 68.0, level: 'HIGH_RISK', detail: 'Pre-stage inventory in Oakland distribution hub.' }
  ];

  return (
    <div className="glass-panel p-5 rounded-2xl space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-amber-400" />
            Global Enterprise Risk Center & Heatmap Matrix
          </h3>
          <p className="text-xs text-slate-400 font-sans">Geopolitical risk, port congestion, weather threats, and supplier financial failure monitoring</p>
        </div>
        <span className="px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 font-mono text-xs font-bold border border-amber-500/30">
          3 Active Risk Threats
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {risks.map((r, idx) => (
          <div key={idx} className="glass-panel p-4 rounded-xl space-y-2 border border-slate-800 font-mono text-xs">
            <div className="flex justify-between items-center">
              <span className="font-bold text-white text-xs">{r.region}</span>
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                r.level === 'HIGH_RISK' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'bg-slate-800 text-slate-300'
              }`}>
                {r.score}% Risk
              </span>
            </div>
            <p className="text-cyan-400 text-[11px]">{r.category}</p>
            <p className="text-slate-400 text-[10px] font-sans pt-1 border-t border-slate-800">{r.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
