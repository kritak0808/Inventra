'use client';

import React from 'react';
import { Truck, UserCheck, ShieldCheck, Zap, Battery, Gauge, ArrowRight } from 'lucide-react';

export const FleetDispatchWorkspace: React.FC = () => {
  const vehicles = [
    { code: 'TRUCK-EV-01', plate: 'HH-IV-9021', model: 'Volvo FH Electric 500', odometer: '142,500 km', fuel: 92, health: 96, driver: 'Johann Mueller', status: 'IN_TRANSIT' },
    { code: 'TRUCK-EV-02', plate: 'FRA-LOG-402', model: 'Mercedes eActros 600', odometer: '89,000 km', fuel: 85, health: 98, driver: 'Elena Vance', status: 'AVAILABLE' }
  ];

  return (
    <div className="glass-panel p-5 rounded-2xl space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Truck className="w-4 h-4 text-cyan-400" />
            Live Fleet Dispatch & Telematics Board
          </h3>
          <p className="text-xs text-slate-400">Driver assignments, Hours of Service (HOS) compliance, and battery/fuel telemetry</p>
        </div>
        <span className="px-2.5 py-1 rounded bg-cyan-500/20 text-cyan-300 font-mono text-xs font-bold border border-cyan-500/30">
          2 Electric Trucks Active
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {vehicles.map((v, idx) => (
          <div key={idx} className="glass-panel p-4 rounded-xl space-y-3 font-mono text-xs">
            <div className="flex justify-between items-center">
              <span className="font-bold text-white text-sm">{v.code} ({v.plate})</span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-500/30">
                {v.status}
              </span>
            </div>

            <div className="text-slate-300">{v.model} | Odometer: {v.odometer}</div>

            <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-800">
              <div>
                <span className="text-slate-500 text-[10px] block">Assigned Driver</span>
                <span className="text-cyan-300 font-bold">{v.driver}</span>
              </div>
              <div>
                <span className="text-slate-500 text-[10px] block">Health Score</span>
                <span className="text-emerald-400 font-bold">{v.health}% Operational</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
