'use client';

import React from 'react';
import { DollarSign, TrendingUp, PieChart, ArrowUpRight } from 'lucide-react';

export const SupplyChainFinanceWorkspace: React.FC = () => {
  const financeData = [
    { category: 'Microelectronics & ICs', procurement: '$12.45M', freight: '$2.10M', warehousing: '$0.85M', total: '$15.40M', margin: '24.5%' },
    { category: 'Automotive Powertrain', procurement: '$8.90M', freight: '$1.40M', warehousing: '$0.62M', total: '$10.92M', margin: '21.8%' }
  ];

  return (
    <div className="glass-panel p-5 rounded-2xl space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-emerald-400" />
            Supply Chain Finance & Cost-to-Serve Analytics
          </h3>
          <p className="text-xs text-slate-400">Total Landed Cost-to-Serve, working capital cycle, and category profit margin breakdown</p>
        </div>
        <span className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 font-mono text-xs font-bold border border-emerald-500/30">
          Cash Conversion Cycle: 17.5 Days
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
        <div className="p-4 rounded-xl bg-navy-950 border border-slate-800 space-y-1">
          <span className="text-slate-500 text-[10px]">Days Inventory Outstanding (DIO)</span>
          <div className="text-lg font-bold text-cyan-300">28.5 Days</div>
        </div>
        <div className="p-4 rounded-xl bg-navy-950 border border-slate-800 space-y-1">
          <span className="text-slate-500 text-[10px]">Days Sales Outstanding (DSO)</span>
          <div className="text-lg font-bold text-purple-300">34.0 Days</div>
        </div>
        <div className="p-4 rounded-xl bg-navy-950 border border-slate-800 space-y-1">
          <span className="text-slate-500 text-[10px]">Days Payable Outstanding (DPO)</span>
          <div className="text-lg font-bold text-emerald-400">45.0 Days</div>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-800">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="bg-navy-950 text-slate-400 uppercase font-mono text-[10px] border-b border-slate-800">
            <tr>
              <th className="p-3">Product Category</th>
              <th className="p-3 text-right">Procurement Spend</th>
              <th className="p-3 text-right">Freight Transport</th>
              <th className="p-3 text-right">Warehousing</th>
              <th className="p-3 text-right">Total Cost-to-Serve</th>
              <th className="p-3 text-center">Gross Margin</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 bg-slate-900/40">
            {financeData.map((f, idx) => (
              <tr key={idx} className="hover:bg-slate-800/40 transition">
                <td className="p-3 font-bold text-white">{f.category}</td>
                <td className="p-3 text-right font-mono text-slate-300">{f.procurement}</td>
                <td className="p-3 text-right font-mono text-slate-300">{f.freight}</td>
                <td className="p-3 text-right font-mono text-slate-300">{f.warehousing}</td>
                <td className="p-3 text-right font-mono font-bold text-cyan-300">{f.total}</td>
                <td className="p-3 text-center font-mono font-bold text-emerald-400">{f.margin}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
