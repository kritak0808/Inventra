'use client';

import React, { useState, useEffect } from 'react';
import { Radio, Cpu, UserCheck, Layers, AlertTriangle, Play, RefreshCw, Zap } from 'lucide-react';
import { api } from '@/lib/api';

export const WarehouseDigitalTwin: React.FC = () => {
  const [robotPos, setRobotPos] = useState({ x: 20, y: 35 });
  const [heatmapActive, setHeatmapActive] = useState(true);

  // Simulate animated AGV robot movement across warehouse grid
  useEffect(() => {
    const interval = setInterval(() => {
      setRobotPos(prev => ({
        x: (prev.x + 2) % 80,
        y: (prev.y + 1) % 70
      }));
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-panel p-5 rounded-2xl space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Radio className="w-4 h-4 text-cyan-400 animate-pulse" />
            Interactive 2D/3D Warehouse Digital Twin Canvas
          </h3>
          <p className="text-xs text-slate-400">Facility Central (Frankfurt Hub) | Real-Time AGV Telemetry & Bin Density</p>
        </div>
        <div className="flex items-center space-x-2 text-xs font-mono">
          <button
            onClick={() => setHeatmapActive(prev => !prev)}
            className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition ${
              heatmapActive ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 glow-amber' : 'bg-slate-900 border-slate-800 text-slate-400'
            }`}
          >
            {heatmapActive ? 'Density Heatmap: ON' : 'Density Heatmap: OFF'}
          </button>
          <span className="px-2.5 py-1 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            2 AGVs Live
          </span>
        </div>
      </div>

      {/* Interactive Digital Twin Visual Canvas */}
      <div className="relative w-full h-96 rounded-xl bg-navy-950/95 border border-slate-800 p-4 flex items-center justify-center overflow-hidden">
        {/* Grid Background */}
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:20px_20px] opacity-40" />

        {/* Heatmap Overlay Layer */}
        {heatmapActive && (
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute left-[10%] top-[10%] w-48 h-32 rounded-full bg-amber-500/15 blur-2xl animate-pulse" />
            <div className="absolute right-[15%] bottom-[15%] w-56 h-36 rounded-full bg-cyan-500/15 blur-2xl animate-pulse" />
          </div>
        )}

        {/* Zone Boundaries Layout */}
        <div className="absolute inset-0 p-6 flex flex-col justify-between pointer-events-none">
          {/* Top Row: Docks & Zone A */}
          <div className="flex justify-between items-start">
            <div className="p-3 rounded-xl bg-slate-900/80 border border-cyan-500/30 text-xs font-mono">
              <span className="text-cyan-400 font-bold block">RECEIVING DOCKS 1-4</span>
              <span className="text-slate-400 text-[10px]">Active Unloading: Truck HH-IV-9021</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/80 border border-amber-500/30 text-xs font-mono text-right">
              <span className="text-amber-400 font-bold block">ZONE-A (FAST PICK)</span>
              <span className="text-slate-400 text-[10px]">Density: 84.5% (High Congestion)</span>
            </div>
          </div>

          {/* Racks Layout Aisles */}
          <div className="flex justify-around items-center opacity-60">
            <div className="w-24 h-16 rounded bg-slate-800/80 border border-slate-700 flex items-center justify-center font-mono text-[10px] text-slate-300">
              RACK-10 (Aisle 01)
            </div>
            <div className="w-24 h-16 rounded bg-slate-800/80 border border-slate-700 flex items-center justify-center font-mono text-[10px] text-slate-300">
              RACK-11 (Aisle 02)
            </div>
            <div className="w-24 h-16 rounded bg-slate-800/80 border border-slate-700 flex items-center justify-center font-mono text-[10px] text-slate-300">
              RACK-12 (Aisle 03)
            </div>
          </div>

          {/* Bottom Row: Cold Storage Vault & Shipping Docks */}
          <div className="flex justify-between items-end">
            <div className="p-3 rounded-xl bg-slate-900/80 border border-purple-500/30 text-xs font-mono">
              <span className="text-purple-300 font-bold block">COLD VAULT (-18°C)</span>
              <span className="text-slate-400 text-[10px]">Occupancy: 45%</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/80 border border-emerald-500/30 text-xs font-mono text-right">
              <span className="text-emerald-400 font-bold block">SHIPPING DOCKS 1-4</span>
              <span className="text-slate-400 text-[10px]">Loading: Trailer NL-882</span>
            </div>
          </div>
        </div>

        {/* Animated AGV Robot Sprite */}
        <div
          className="absolute z-20 transition-all duration-1000 flex flex-col items-center gap-1"
          style={{ left: `${robotPos.x}%`, top: `${robotPos.y}%` }}
        >
          <div className="w-9 h-9 rounded-xl bg-cyan-500/30 border border-cyan-400 flex items-center justify-center glow-cyan">
            <Cpu className="w-5 h-5 text-cyan-300 animate-spin" />
          </div>
          <span className="text-[9px] font-mono font-bold text-cyan-300 bg-navy-950 px-1.5 py-0.5 rounded border border-cyan-500/40">
            AGV-01 (Transporting)
          </span>
        </div>

        {/* Moving Human Picker Sprite */}
        <div className="absolute right-[25%] top-[40%] z-20 flex flex-col items-center gap-1">
          <div className="w-8 h-8 rounded-xl bg-emerald-500/30 border border-emerald-400 flex items-center justify-center glow-emerald">
            <UserCheck className="w-4 h-4 text-emerald-300" />
          </div>
          <span className="text-[9px] font-mono font-bold text-emerald-300 bg-navy-950 px-1.5 py-0.5 rounded border border-emerald-500/40">
            Elena Vance (Wave 88)
          </span>
        </div>
      </div>
    </div>
  );
};
