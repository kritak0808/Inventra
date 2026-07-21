'use client';

import React from 'react';
import { Award, ShieldCheck, DollarSign, TrendingUp } from 'lucide-react';

export const CarrierManagementWorkspace: React.FC = () => {
  const carriers = [
    { name: 'Apex Global Logistics', rate: '$1.85 / km', otif: 99.1, rank: 1, status: 'PREFERRED' },
    { name: 'DHL Supply Chain Express', rate: '$1.95 / km', otif: 98.2, rank: 2, status: 'ACTIVE' },
    { name: 'Kuehne + Nagel Freight', rate: '$2.10 / km', otif: 96.5, rank: 3, status: 'ACTIVE' }
  ];

  return (
    <div className="glass-panel p-5 rounded-2xl space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Award className="w-4 h-4 text-cyan-400" />
            Carrier Performance & Rate Card Matrix
          </h3>
          <p className="text-xs text-slate-400 font-sans">Carrier contract rates, OTIF scores, and freight claims management</p>
        </div>
        <span className="px-2.5 py-1 rounded bg-cyan-500/20 text-cyan-300 font-mono text-xs font-bold border border-cyan-500/30">
          3 Contracted Carriers
        </span>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-800">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="bg-navy-950 text-slate-400 uppercase font-mono text-[10px] border-b border-slate-800">
            <tr>
              <th className="p-3">Rank</th>
              <th className="p-3">Carrier Name</th>
              <th className="p-3 text-right">Agreed Rate Card</th>
              <th className="p-3 text-right">OTIF Delivery Rate</th>
              <th className="p-3 text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 bg-slate-900/40">
            {carriers.map((c, idx) => (
              <tr key={idx} className={c.rank === 1 ? 'bg-cyan-500/10 border-l-2 border-cyan-400' : ''}>
                <td className="p-3 font-mono font-bold text-cyan-300">#{c.rank}</td>
                <td className="p-3 font-bold text-white">{c.name}</td>
                <td className="p-3 text-right font-mono text-emerald-400 font-bold">{c.rate}</td>
                <td className="p-3 text-right font-mono font-bold text-cyan-300">{c.otif}%</td>
                <td className="p-3 text-center">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                    c.status === 'PREFERRED' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {c.status}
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
