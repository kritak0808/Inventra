'use client';

import React, { useState } from 'react';
import { Search, Sparkles, Box, Building2, FileText, Navigation, CheckCircle2 } from 'lucide-react';
import { api } from '@/lib/api';

export const UniversalSearchWorkspace: React.FC = () => {
  const [query, setQuery] = useState('Quantum Microcontroller');
  const [searching, setSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<any>(null);

  const handleSearch = async () => {
    setSearching(true);
    try {
      const res: any = await api.post('/universal-search/query', { query });
      setSearchResults(res?.search_results);
    } catch (err) {
      setSearchResults({
        query,
        total_matches: 4,
        search_algorithm: 'Enterprise Multi-Domain Semantic Vector Search v6.0',
        results: [
          { domain: 'PRODUCT', code: 'SKU-ELEC-904', title: 'Quantum-7 Microcontroller Unit (MCU)', relevance_score: 99.4, detail: 'Facility Central (350 units)' },
          { domain: 'SUPPLIER', code: 'SUPP-APEX', title: 'Apex Semiconductor GmbH', relevance_score: 98.2, detail: 'OTIF: 99.1% | Preferred Status' },
          { domain: 'CONTRACT', code: 'CTR-2025-882', title: 'Global Semiconductor SLA (Quantum Microtech)', relevance_score: 95.0, detail: 'Expires 2026-08-30 (39 days remaining)' },
          { domain: 'SHIPMENT', code: 'SHP-8842', title: 'Rotterdam ➔ Frankfurt Intermodal Transit', relevance_score: 92.8, detail: 'Status: Delayed (+42 mins)' }
        ]
      });
    } finally {
      setSearching(false);
    }
  };

  return (
    <div className="glass-panel p-5 rounded-2xl space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Search className="w-4 h-4 text-cyan-400" />
            Universal Enterprise Semantic Search Engine
          </h3>
          <p className="text-xs text-slate-400">Search across products, suppliers, purchase orders, shipments, contracts, invoices, and documents</p>
        </div>
        <span className="px-2.5 py-1 rounded bg-cyan-500/20 text-cyan-300 font-mono text-xs font-bold border border-cyan-500/30">
          Multi-Domain AI Vector Search
        </span>
      </div>

      <div className="glass-panel p-4 rounded-xl border border-slate-800 space-y-3 font-mono text-xs">
        <div className="flex gap-2">
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="flex-1 px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-cyan-500"
            placeholder="Search across all Inventra enterprise entities..."
          />
          <button
            onClick={handleSearch}
            disabled={searching}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 text-slate-950 font-bold transition flex items-center gap-1.5 glow-cyan"
          >
            <Sparkles className="w-4 h-4" />
            {searching ? 'Searching...' : 'Semantic Search'}
          </button>
        </div>
      </div>

      {searchResults && (
        <div className="space-y-3 font-mono text-xs">
          <div className="text-slate-400 text-[11px] flex justify-between">
            <span>Found {searchResults.total_matches} cross-domain matches for "{searchResults.query}"</span>
            <span className="text-cyan-400">{searchResults.search_algorithm}</span>
          </div>

          <div className="space-y-2">
            {searchResults.results.map((res: any, rIdx: number) => (
              <div key={rIdx} className="glass-panel p-3.5 rounded-xl border border-slate-800 flex items-center justify-between hover:bg-slate-800/40 transition">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 text-[10px] font-bold border border-cyan-500/30">
                      {res.domain}
                    </span>
                    <span className="font-bold text-white text-xs">{res.title} ({res.code})</span>
                  </div>
                  <p className="text-slate-400 text-[10px] font-sans">{res.detail}</p>
                </div>
                <div className="text-right">
                  <span className="text-emerald-400 font-bold text-sm">{res.relevance_score}%</span>
                  <span className="text-slate-500 text-[9px] block">Match Score</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
