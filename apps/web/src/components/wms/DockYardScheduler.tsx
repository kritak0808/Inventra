'use client';

import React from 'react';
import { Calendar, Truck, Clock, CheckCircle2, Play, AlertTriangle } from 'lucide-react';

export const DockYardScheduler: React.FC = () => {
  const dockDoors = [
    { code: 'DOCK-RECEIVING-01', type: 'RECEIVING', status: 'OCCUPIED_UNLOADING', carrier: 'Apex Logistics (Truck HH-IV-9021)', util: 88 },
    { code: 'DOCK-RECEIVING-02', type: 'RECEIVING', status: 'AVAILABLE', carrier: 'None (Scheduled 17:00)', util: 65 },
    { code: 'DOCK-SHIPPING-03', type: 'SHIPPING', status: 'OCCUPIED_LOADING', carrier: 'DHL Freight (Trailer NL-882)', util: 92 }
  ];

  return (
    <div className="glass-panel p-5 rounded-2xl space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Calendar className="w-4 h-4 text-cyan-400" />
            Dock & Yard Management Scheduler
          </h3>
          <p className="text-xs text-slate-400 font-sans">Dock door availability, truck appointment queue, and trailer gate tracking</p>
        </div>
        <span className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 font-mono text-xs font-bold border border-emerald-500/30">
          Dock Utilization: 81.6%
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {dockDoors.map((door, idx) => (
          <div key={idx} className="glass-panel p-4 rounded-xl space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-white font-mono">{door.code}</span>
              <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                door.status.includes('OCCUPIED') ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
              }`}>
                {door.status}
              </span>
            </div>
            <p className="text-xs text-slate-300">{door.carrier}</p>
            <div className="space-y-1">
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>Daily Utilization</span>
                <span className="text-cyan-400 font-bold">{door.util}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-1 overflow-hidden">
                <div className="bg-gradient-to-r from-cyan-500 to-emerald-400 h-full rounded-full" style={{ width: `${door.util}%` }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
