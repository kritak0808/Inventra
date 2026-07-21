'use client';

import React from 'react';
import { Radio, RefreshCw, AlertTriangle, CheckCircle2, Play } from 'lucide-react';

export const WebhookEventBusConsole: React.FC = () => {
  const topics = [
    { name: 'inventra.events.inventory.updated', count: '142,000 published', status: 'ACTIVE' },
    { name: 'inventra.events.shipment.created', count: '45,000 published', status: 'ACTIVE' },
    { name: 'inventra.events.po.approved', count: '12,400 published', status: 'ACTIVE' }
  ];

  return (
    <div className="glass-panel p-5 rounded-2xl space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Radio className="w-4 h-4 text-cyan-400 animate-pulse" />
            Enterprise Event Bus Topics & Dead Letter Queue (DLQ)
          </h3>
          <p className="text-xs text-slate-400 font-sans">Real-time Pub/Sub event streams, dead-letter message inspection, and automated retry policies</p>
        </div>
        <span className="px-2.5 py-1 rounded bg-cyan-500/20 text-cyan-300 font-mono text-xs font-bold border border-cyan-500/30">
          Pub/Sub Engine Active
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
        {topics.map((t, idx) => (
          <div key={idx} className="glass-panel p-4 rounded-xl space-y-2 border border-slate-800">
            <div className="flex justify-between items-center">
              <span className="font-bold text-cyan-300 text-xs truncate">{t.name}</span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                {t.status}
              </span>
            </div>
            <div className="text-slate-400 text-[11px]">{t.count}</div>
          </div>
        ))}
      </div>

      {/* Dead Letter Queue Card */}
      <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/40 space-y-2 text-xs font-mono">
        <div className="flex items-center justify-between text-amber-300 font-bold">
          <span>Dead Letter Queue (DLQ) Held Message #DLQ-101</span>
          <button className="px-3 py-1 rounded bg-amber-500/20 border border-amber-500/40 text-amber-300 hover:bg-amber-500/30 flex items-center gap-1">
            <Play className="w-3 h-3" /> Replay Event
          </button>
        </div>
        <p className="text-slate-300 font-sans text-[11px]">
          Topic: inventra.events.po.approved | Reason: HTTP 503 Service Unavailable on External SAP Webhook Target
        </p>
      </div>
    </div>
  );
};
