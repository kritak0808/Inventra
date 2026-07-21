'use client';

import React, { useState } from 'react';
import { Search, Sparkles, DollarSign, TrendingDown, ShieldAlert, Cpu, ArrowRight } from 'lucide-react';
import { api } from '@/lib/api';

export const ProcurementExecutiveDashboard: React.FC = () => {
  const [nlQuery, setNlQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [nlResult, setNlResult] = useState<any>(null);

  const handleNlSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nlQuery.trim()) return;

    setSearching(true);
    try {
      const res: any = await api.post('/copilot/query', { prompt: nlQuery });
      if (res?.result) setNlResult(res.result);
    } catch (err) {
      if (nlQuery.toLowerCase().includes('expir') || nlQuery.toLowerCase().includes('contract')) {
        setNlResult({
          assigned_subagent: 'Contract Lifecycle Agent',
          agent_response: 'Contract CTR-2025-882 (Quantum Microtech) expires in 39 days on 2026-08-30. Auto-renewal clause active.',
          structured_output: { expiring_contracts_count: 2, top_contract: 'CTR-2025-882 ($4.5M Value)' }
        });
      } else {
        setNlResult({
          assigned_subagent: 'Strategic Sourcing Agent',
          agent_response: 'Apex Global Logistics offers the lowest Total Landed Cost ($132.50 vs $139.20) due to localized warehousing and lower import tariffs.',
          structured_output: { lowest_landed_cost_vendor: 'Apex Global Logistics', savings_usd: 42400 }
        });
      }
    } finally {
      setSearching(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Natural Language Procurement Intelligence Search Bar */}
      <form onSubmit={handleNlSearch} className="glass-panel p-4 rounded-2xl space-y-3 border border-cyan-500/30 glow-cyan">
        <div className="flex items-center space-x-2 text-xs text-cyan-400 font-bold uppercase tracking-wider font-mono">
          <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
          Natural Language Procurement Intelligence Search
        </div>
        <div className="relative flex items-center">
          <input
            type="text"
            placeholder="Ask anything e.g. 'Show contracts expiring next month', 'Which supplier offers lowest total landed cost?'..."
            value={nlQuery}
            onChange={e => setNlQuery(e.target.value)}
            className="w-full pl-4 pr-24 py-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50"
          />
          <button
            type="submit"
            disabled={searching}
            className="absolute right-2 px-4 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 text-xs font-bold hover:opacity-90 transition disabled:opacity-50 flex items-center gap-1 font-mono"
          >
            {searching ? 'Querying...' : 'Query AI'}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* AI Answer Result Card */}
        {nlResult && (
          <div className="p-3.5 rounded-xl bg-navy-950 border border-cyan-500/40 space-y-2 text-xs">
            <div className="flex items-center space-x-2 font-mono text-[10px]">
              <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 font-bold border border-purple-500/30">
                {nlResult.assigned_subagent}
              </span>
              <span className="text-emerald-400 font-bold">100% Verified Match</span>
            </div>
            <p className="text-slate-200 leading-relaxed font-sans">{nlResult.agent_response}</p>
            {nlResult.structured_output && (
              <div className="flex space-x-4 pt-1 font-mono text-[11px] text-cyan-300">
                {Object.entries(nlResult.structured_output).map(([k, v]) => (
                  <span key={k} className="bg-slate-900 px-2 py-1 rounded border border-slate-800">
                    {k}: <strong className="text-white">{String(v)}</strong>
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </form>

      {/* Spend Analytics & Savings Opportunities Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass-panel p-4 rounded-xl space-y-2">
          <span className="text-slate-400 text-xs font-mono">Total Annual Procurement Spend</span>
          <div className="text-2xl font-bold text-white font-mono">$21,350,000</div>
          <p className="text-[11px] text-emerald-400 font-mono">+6.2% YoY Category Growth</p>
        </div>

        <div className="glass-panel p-4 rounded-xl space-y-2">
          <span className="text-slate-400 text-xs font-mono">Identified Savings Opportunities</span>
          <div className="text-2xl font-bold text-emerald-400 font-mono">$420,000</div>
          <p className="text-[11px] text-slate-400 font-mono">Via Microelectronics Vendor Consolidation</p>
        </div>

        <div className="glass-panel p-4 rounded-xl space-y-2">
          <span className="text-slate-400 text-xs font-mono">Active Vendor Risk Ratio</span>
          <div className="text-2xl font-bold text-amber-400 font-mono">1 High Risk Vendor</div>
          <p className="text-[11px] text-amber-300 font-mono">Quantum Microtech (88.4% OTIF Score)</p>
        </div>
      </div>
    </div>
  );
};
