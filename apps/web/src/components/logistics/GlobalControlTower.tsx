'use client';

import React, { useState } from 'react';
import { Globe, Radio, ShieldAlert, AlertTriangle, CheckCircle2, Navigation, Layers, Wind, Leaf, Truck, ArrowRight } from 'lucide-react';

export const GlobalControlTower: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<any>(null);
  const [riskLayerActive, setRiskLayerActive] = useState(true);

  const nodes = [
    { id: 'node-rotterdam', name: 'Port of Rotterdam Hub', type: 'OCEAN_PORT', lat: 51.9244, lng: 4.4777, country: 'Netherlands', status: 'HIGH_CONGESTION', throughput: '12,400 TEU/day' },
    { id: 'node-hamburg', name: 'Facility North (Hamburg)', type: 'DISTRIBUTION_CENTER', lat: 53.5511, lng: 9.9937, country: 'Germany', status: 'OPERATIONAL', throughput: '4,200 units/day' },
    { id: 'node-frankfurt', name: 'Facility Central (Frankfurt)', type: 'AIR_CARGO_HUB', lat: 50.1109, lng: 8.6821, country: 'Germany', status: 'OPERATIONAL', throughput: '8,100 units/day' },
    { id: 'node-munich', name: 'Facility South (Munich)', type: 'MANUFACTURING_PLANT', lat: 48.1351, lng: 11.5820, country: 'Germany', status: 'OPERATIONAL', throughput: '5,600 units/day' }
  ];

  const alerts = [
    { code: 'SHP-8842', title: 'Highway A3 Traffic & Storm Incident', level: 'CRITICAL_DELAY', detail: '+42 Mins Drift. Rerouted via Highway A5.' },
    { code: 'SHP-9041', title: 'Cold-Chain Vault Temp Spike (4.8°C)', level: 'TEMPERATURE_SPIKE', detail: 'Compressor auto-boosted to -18°C.' }
  ];

  return (
    <div className="glass-panel p-6 rounded-2xl space-y-6 border border-cyan-500/40 glow-cyan">
      {/* Control Tower Header & Executive KPI Wall */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div className="flex items-center space-x-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-purple-600 flex items-center justify-center text-slate-950 font-bold glow-cyan">
            <Globe className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white font-mono tracking-wide flex items-center gap-2">
              GLOBAL SUPPLY CHAIN CONTROL TOWER
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                LIVE GLOBAL FEED
              </span>
            </h2>
            <p className="text-xs text-slate-400">Flagship Multi-Modal Logistics Command Center & Real-Time Telemetry Stream</p>
          </div>
        </div>

        {/* Global Executive KPI Wall */}
        <div className="flex items-center space-x-3 text-xs font-mono">
          <div className="px-3.5 py-2 rounded-xl bg-navy-950 border border-slate-800">
            <span className="text-slate-500 text-[10px] block">Global OTIF Rate</span>
            <span className="text-emerald-400 font-bold text-sm">98.4%</span>
          </div>
          <div className="px-3.5 py-2 rounded-xl bg-navy-950 border border-slate-800">
            <span className="text-slate-500 text-[10px] block">Active Shipments</span>
            <span className="text-cyan-300 font-bold text-sm">24 In Transit</span>
          </div>
          <div className="px-3.5 py-2 rounded-xl bg-navy-950 border border-slate-800">
            <span className="text-slate-500 text-[10px] block">CO2 Emissions Saved</span>
            <span className="text-emerald-300 font-bold text-sm">42.5 Tons</span>
          </div>
        </div>
      </div>

      {/* World Interactive Map & Network Vector Grid */}
      <div className="relative w-full h-[420px] rounded-2xl bg-navy-950/95 border border-slate-800 p-6 flex flex-col justify-between overflow-hidden">
        {/* Geographic Radial Map Texture */}
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-40" />

        {/* Animated Transit SVG Route Vectors */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none stroke-cyan-400/40 stroke-[2] [stroke-dasharray:8_8]">
          <line x1="18%" y1="30%" x2="52%" y2="48%" />
          <line x1="52%" y1="48%" x2="82%" y2="72%" />
          <line x1="52%" y1="48%" x2="40%" y2="78%" />
        </svg>

        {/* Map Layer Controls */}
        <div className="z-10 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setRiskLayerActive(prev => !prev)}
              className={`px-3 py-1.5 rounded-xl border text-xs font-mono font-semibold transition ${
                riskLayerActive ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 glow-amber' : 'bg-slate-900 border-slate-800 text-slate-400'
              }`}
            >
              {riskLayerActive ? 'Weather & Traffic Layer: ON' : 'Weather Layer: OFF'}
            </button>
          </div>
          <span className="text-xs font-mono text-cyan-300 bg-navy-900/90 px-3 py-1 rounded-full border border-cyan-500/30">
            Rotterdam ➔ Frankfurt Transit Active
          </span>
        </div>

        {/* Node Sprites Layout */}
        <div className="absolute inset-0 p-10 flex justify-between items-center pointer-events-none">
          {/* Rotterdam Ocean Port Node */}
          <button
            onClick={() => setSelectedNode(nodes[0])}
            className="pointer-events-auto group flex flex-col items-center gap-1 z-20 transition-all hover:scale-110"
          >
            <div className="w-11 h-11 rounded-2xl bg-amber-500/20 border border-amber-500/50 flex items-center justify-center glow-amber">
              <Globe className="w-5 h-5 text-amber-400" />
            </div>
            <span className="text-[10px] font-bold text-amber-200 bg-navy-900/90 px-2 py-0.5 rounded border border-slate-700 font-mono">
              Port of Rotterdam (Ocean Hub)
            </span>
          </button>

          {/* Central Frankfurt Node */}
          <button
            onClick={() => setSelectedNode(nodes[2])}
            className="pointer-events-auto group flex flex-col items-center gap-1 z-20 transition-all hover:scale-110"
          >
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center glow-cyan border-2 border-white/20">
              <Navigation className="w-7 h-7 text-slate-950 font-bold" />
            </div>
            <span className="text-[11px] font-extrabold text-white bg-slate-900/95 px-3 py-0.5 rounded border border-cyan-500/40 font-mono">
              Facility Central (Frankfurt)
            </span>
          </button>
        </div>
      </div>

      {/* Critical Alert Stream */}
      <div className="space-y-3">
        <h4 className="text-xs font-bold text-white uppercase tracking-wider text-amber-400 font-mono flex items-center gap-1.5">
          <ShieldAlert className="w-4 h-4" />
          Active Network Critical Alerts & AI Mitigations
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {alerts.map((alt, idx) => (
            <div key={idx} className="glass-panel p-4 rounded-xl border border-amber-500/30 space-y-1.5 text-xs font-mono">
              <div className="flex items-center justify-between text-amber-300 font-bold">
                <span>{alt.code} — {alt.title}</span>
                <span className="text-[9px] px-2 py-0.5 rounded bg-amber-500/20 border border-amber-500/40">{alt.level}</span>
              </div>
              <p className="text-slate-300 font-sans text-[11px]">AI Action: {alt.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
