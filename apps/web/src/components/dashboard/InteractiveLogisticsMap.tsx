'use client';

import React, { useState } from 'react';
import { MapPin, Truck, AlertTriangle, Radio, Navigation, Info } from 'lucide-react';
import { LogisticsNode, LogisticsRoute } from '@/lib/api';

interface LogisticsMapProps {
  nodes: LogisticsNode[];
  routes: LogisticsRoute[];
}

export const InteractiveLogisticsMap: React.FC<LogisticsMapProps> = ({ nodes, routes }) => {
  const [selectedNode, setSelectedNode] = useState<LogisticsNode | null>(nodes[0] || null);

  return (
    <div className="glass-panel p-5 rounded-2xl relative overflow-hidden space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Radio className="w-4 h-4 text-cyan-400 animate-pulse" />
            Global Logistics Telemetry Map
          </h3>
          <p className="text-xs text-slate-400">Live GPS breadcrumbs & node throughput network</p>
        </div>
        <div className="flex items-center space-x-2 text-xs font-mono">
          <span className="px-2 py-1 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            3 Active Transits
          </span>
          <span className="px-2 py-1 rounded bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center gap-1">
            <AlertTriangle className="w-3 h-3" />
            1 Transit Delayed
          </span>
        </div>
      </div>

      {/* Visual Canvas Node Network */}
      <div className="relative w-full h-80 rounded-xl bg-navy-950/90 border border-slate-800 p-4 flex items-center justify-center overflow-hidden">
        {/* Grid lines background */}
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />

        {/* SVG Route Lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none stroke-cyan-500/30 stroke-[2] [stroke-dasharray:6_6]">
          <line x1="20%" y1="35%" x2="50%" y2="50%" />
          <line x1="50%" y1="50%" x2="80%" y2="65%" />
          <line x1="50%" y1="50%" x2="35%" y2="75%" />
        </svg>

        {/* Nodes Grid Layout */}
        <div className="absolute inset-0 p-8 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            {/* Rotterdam Port */}
            <button
              onClick={() => setSelectedNode(nodes[2] || null)}
              className="group flex flex-col items-center gap-1 z-10 transition-all hover:scale-110"
            >
              <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/50 flex items-center justify-center glow-amber">
                <MapPin className="w-5 h-5 text-amber-400" />
              </div>
              <span className="text-[10px] font-bold text-amber-200 bg-navy-900/90 px-2 py-0.5 rounded border border-slate-700">
                Facility West (Rotterdam)
              </span>
            </button>

            {/* Hamburg Facility */}
            <button
              onClick={() => setSelectedNode(nodes[0] || null)}
              className="group flex flex-col items-center gap-1 z-10 transition-all hover:scale-110"
            >
              <div className="w-10 h-10 rounded-2xl bg-cyan-500/20 border border-cyan-500/50 flex items-center justify-center glow-cyan">
                <MapPin className="w-5 h-5 text-cyan-400" />
              </div>
              <span className="text-[10px] font-bold text-cyan-200 bg-navy-900/90 px-2 py-0.5 rounded border border-slate-700">
                Facility North (Hamburg)
              </span>
            </button>
          </div>

          {/* Center Hub Frankfurt */}
          <div className="flex justify-center items-center">
            <button
              onClick={() => setSelectedNode(nodes[1] || null)}
              className="group flex flex-col items-center gap-1 z-10 transition-all hover:scale-110"
            >
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center glow-cyan border-2 border-white/20">
                <Navigation className="w-6 h-6 text-slate-950 font-bold" />
              </div>
              <span className="text-[11px] font-extrabold text-white bg-slate-900/95 px-2.5 py-0.5 rounded border border-cyan-500/40">
                Facility Central (Frankfurt Hub)
              </span>
            </button>
          </div>

          <div className="flex justify-between items-end">
            {/* Munich Facility */}
            <button
              onClick={() => setSelectedNode(nodes[3] || null)}
              className="group flex flex-col items-center gap-1 z-10 transition-all hover:scale-110"
            >
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center glow-emerald">
                <MapPin className="w-5 h-5 text-emerald-400" />
              </div>
              <span className="text-[10px] font-bold text-emerald-200 bg-navy-900/90 px-2 py-0.5 rounded border border-slate-700">
                Facility South (Munich)
              </span>
            </button>

            {/* Active Fleet Vehicle Truck */}
            <div className="group flex flex-col items-center gap-1 z-10 animate-bounce">
              <div className="w-9 h-9 rounded-xl bg-amber-500/30 border border-amber-400 flex items-center justify-center glow-amber">
                <Truck className="w-5 h-5 text-amber-300" />
              </div>
              <span className="text-[9px] font-mono font-bold text-amber-300 bg-navy-950 px-1.5 py-0.5 rounded border border-amber-500/40">
                HH-IV-9021 (+42m)
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Selected Node Telemetry Detail Drawer */}
      {selectedNode && (
        <div className="glass-panel p-3.5 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
              <Info className="w-4 h-4" />
            </div>
            <div>
              <h4 className="font-bold text-white">{selectedNode.name}</h4>
              <p className="text-slate-400 font-mono text-[11px]">
                Status: <span className="text-emerald-400 font-semibold">{selectedNode.status}</span> | Throughput: {selectedNode.throughput || 'Normal'}
              </p>
            </div>
          </div>
          <button className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium text-[11px] transition">
            View Facility Telemetry
          </button>
        </div>
      )}
    </div>
  );
};
