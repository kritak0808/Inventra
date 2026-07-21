'use client';

import React from 'react';
import { RefreshCw, CheckCircle2, RotateCcw, Package } from 'lucide-react';

export const ReverseLogisticsWorkspace: React.FC = () => {
  const returns = [
    { code: 'RET-2026-901', customer: 'BMW Manufacturing AG', sku: 'SKU-AUTO-402', reason: 'Warranty Core Exchange', disposition: 'REFURBISH', status: 'PICKUP_SCHEDULED' },
    { code: 'RET-2026-902', customer: 'Siemens Mobility', sku: 'SKU-ELEC-904', reason: 'Excess Stock Return', disposition: 'RESTOCK', status: 'IN_INSPECTION' }
  ];

  return (
    <div className="glass-panel p-5 rounded-2xl space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <RotateCcw className="w-4 h-4 text-cyan-400" />
            Reverse Logistics, Returns & Warranty Disposition
          </h3>
          <p className="text-xs text-slate-400 font-sans">Return pickups, core exchange refurbishments, and recycling disposition</p>
        </div>
        <span className="px-2.5 py-1 rounded bg-purple-500/20 text-purple-300 font-mono text-xs font-bold border border-purple-500/30">
          2 Active Return Orders
        </span>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-800">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="bg-navy-950 text-slate-400 uppercase font-mono text-[10px] border-b border-slate-800">
            <tr>
              <th className="p-3">Return Code</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Returned SKU</th>
              <th className="p-3">Return Reason</th>
              <th className="p-3 text-center">Disposition</th>
              <th className="p-3 text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 bg-slate-900/40">
            {returns.map((r, idx) => (
              <tr key={idx} className="hover:bg-slate-800/40 transition">
                <td className="p-3 font-mono font-bold text-cyan-300">{r.code}</td>
                <td className="p-3 font-bold text-white">{r.customer}</td>
                <td className="p-3 font-mono text-slate-300">{r.sku}</td>
                <td className="p-3 text-slate-400">{r.reason}</td>
                <td className="p-3 text-center">
                  <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 font-mono text-[10px] font-bold border border-purple-500/30">
                    {r.disposition}
                  </span>
                </td>
                <td className="p-3 text-center">
                  <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono text-[10px] font-bold border border-amber-500/30">
                    {r.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
