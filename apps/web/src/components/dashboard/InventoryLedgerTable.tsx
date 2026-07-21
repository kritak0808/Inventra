'use client';

import React, { useState } from 'react';
import { Search, Filter, AlertTriangle, CheckCircle, ArrowUpRight, ArrowDownLeft, RefreshCw } from 'lucide-react';

interface StockUnitItem {
  stock_unit_id: string;
  sku: string;
  product_name: string;
  warehouse_name: string;
  quantity_on_hand: number;
  quantity_reserved: number;
  bin_code: string;
  unit_cost: number;
  total_valuation: number;
}

interface InventoryLedgerTableProps {
  stockUnits: StockUnitItem[];
}

export const InventoryLedgerTable: React.FC<InventoryLedgerTableProps> = ({ stockUnits }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUnits = stockUnits.filter(
    item =>
      item.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.product_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.warehouse_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="glass-panel p-5 rounded-2xl space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-bold text-white">Stock Balance & Double-Entry Ledger</h3>
          <p className="text-xs text-slate-400">Real-time ledger balances across facility network</p>
        </div>

        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search SKU or facility..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="pl-8 pr-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 w-56"
            />
          </div>
          <button className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 hover:text-white flex items-center gap-1.5 transition">
            <Filter className="w-3.5 h-3.5 text-cyan-400" />
            Filter
          </button>
        </div>
      </div>

      {/* Ledger Table */}
      <div className="overflow-x-auto rounded-xl border border-slate-800/80">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="bg-navy-950/90 text-slate-400 uppercase font-mono text-[10px] tracking-wider border-b border-slate-800">
            <tr>
              <th className="p-3">SKU / Product</th>
              <th className="p-3">Facility</th>
              <th className="p-3">Bin Code</th>
              <th className="p-3 text-right">On Hand</th>
              <th className="p-3 text-right">Reserved</th>
              <th className="p-3 text-right">Unit Cost</th>
              <th className="p-3 text-right">Total Valuation</th>
              <th className="p-3 text-center">Buffer Risk Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50 bg-slate-900/40">
            {filteredUnits.length > 0 ? (
              filteredUnits.map((item, idx) => {
                const isBelowSafety = item.quantity_on_hand < 50;
                return (
                  <tr key={idx} className="hover:bg-slate-800/40 transition-colors">
                    <td className="p-3">
                      <div className="font-bold text-white font-mono">{item.sku}</div>
                      <div className="text-[11px] text-slate-400">{item.product_name}</div>
                    </td>
                    <td className="p-3 text-slate-300 font-medium">{item.warehouse_name}</td>
                    <td className="p-3 font-mono text-[11px] text-cyan-400">{item.bin_code}</td>
                    <td className="p-3 text-right font-mono font-bold text-white">{item.quantity_on_hand}</td>
                    <td className="p-3 text-right font-mono text-slate-400">{item.quantity_reserved}</td>
                    <td className="p-3 text-right font-mono text-slate-300">${item.unit_cost.toFixed(2)}</td>
                    <td className="p-3 text-right font-mono font-bold text-cyan-300">${item.total_valuation.toLocaleString()}</td>
                    <td className="p-3 text-center">
                      {isBelowSafety ? (
                        <span className="px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[10px] font-semibold flex items-center justify-center gap-1">
                          <AlertTriangle className="w-3 h-3" />
                          Reorder Alert
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-semibold flex items-center justify-center gap-1">
                          <CheckCircle className="w-3 h-3" />
                          Optimal
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={8} className="p-6 text-center text-slate-500">
                  No matching inventory records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
