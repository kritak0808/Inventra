'use client';

import React from 'react';
import { Activity, Cpu, Server, Zap, ShieldCheck, Clock } from 'lucide-react';

export const ObservabilityWorkspace: React.FC = () => {
  const metrics = [
    { label: 'System Availability', value: '99.99%', status: 'OPERATIONAL', detail: 'Datadog / Grafana Parity' },
    { label: 'API p95 Latency', value: '42.5 ms', status: 'OPTIMAL', detail: 'Sub-50ms Global SLA' },
    { label: 'Redis Cache Hit Rate', value: '98.4%', status: 'HIGH_PERFORMANCE', detail: 'Key Eviction Rate: 0.0%' },
    { label: 'DB Connection Pool', value: '12 / 50 Active', status: 'NORMAL', detail: 'SQLAlchemy Async Engine' }
  ];

  return (
    <div className="glass-panel p-6 rounded-2xl space-y-6 border border-cyan-500/40 glow-cyan">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-lg font-bold text-white font-mono flex items-center gap-2">
            ENTERPRISE OBSERVABILITY CENTER & DISTRIBUTED TRACING
            <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-mono border border-cyan-500/40">
              DATADOG / GRAFANA CLOUD PARITY
            </span>
          </h2>
          <p className="text-xs text-slate-400">Real-time infrastructure health, microservice trace spans, API p95 latency, and slow query monitor</p>
        </div>
        <div className="flex items-center space-x-3 text-xs font-mono">
          <div className="px-3.5 py-2 rounded-xl bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/40 flex items-center gap-1.5 glow-emerald">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            14 MICROSERVICES HEALTHY
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {metrics.map((m, idx) => (
          <div key={idx} className="glass-panel p-4 rounded-xl space-y-2 font-mono">
            <span className="text-slate-400 text-[10px] block uppercase tracking-wider">{m.label}</span>
            <div className="text-xl font-bold text-white">{m.value}</div>
            <p className="text-[10px] text-cyan-400 font-sans">{m.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
