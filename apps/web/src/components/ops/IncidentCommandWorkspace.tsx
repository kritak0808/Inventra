'use client';

import React from 'react';
import { AlertTriangle, Clock, CheckCircle2, User, RefreshCw } from 'lucide-react';

export const IncidentCommandWorkspace: React.FC = () => {
  return (
    <div className="glass-panel p-5 rounded-2xl space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            Incident Command Center & Backup Recovery (PagerDuty Parity)
          </h3>
          <p className="text-xs text-slate-400 font-sans">P1/P2/P3 severity incident response, on-call schedules, and automated database backups</p>
        </div>
        <span className="px-2.5 py-1 rounded bg-cyan-500/20 text-cyan-300 font-mono text-xs font-bold border border-cyan-500/30">
          RPO: 5 Mins | RTO: 15 Mins
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
        <div className="glass-panel p-4 rounded-xl space-y-2 border border-slate-800">
          <div className="flex justify-between items-center">
            <span className="font-bold text-white text-xs">INC-2026-042 — Redis Latency Spike</span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">
              RESOLVED (4 Mins)
            </span>
          </div>
          <p className="text-slate-400 text-[10px] font-sans">On-Call Lead: Johann M. | Automated failover to secondary replica succeeded.</p>
        </div>

        <div className="glass-panel p-4 rounded-xl space-y-2 border border-slate-800">
          <div className="flex justify-between items-center">
            <span className="font-bold text-white text-xs">Backup Snapshot SNAP-20260722-0200</span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">
              42.5 GB (VERIFIED)
            </span>
          </div>
          <p className="text-slate-400 text-[10px] font-sans">Checksum SHA-256 match. Disaster Recovery Plan drill passed.</p>
        </div>
      </div>
    </div>
  );
};
