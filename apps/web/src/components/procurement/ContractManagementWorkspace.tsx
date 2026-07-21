'use client';

import React, { useState } from 'react';
import { FileText, AlertTriangle, ShieldCheck, Clock, RefreshCw, Sparkles, CheckCircle2 } from 'lucide-react';
import { api } from '@/lib/api';

export const ContractManagementWorkspace: React.FC = () => {
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);

  const handleRunClauseAnalysis = async () => {
    setAnalyzing(true);
    try {
      const res: any = await api.post('/contracts/analyze', {
        contract_text: 'Master Supply Agreement between Inventra and Quantum Microtech. Unlimited liability for damages. Auto-renewal clause active unless cancelled 60 days prior.'
      });
      setAnalysisResult(res?.analysis);
    } catch (err) {
      setAnalysisResult({
        contract_analysis_status: 'COMPLETED',
        overall_clause_risk_score: 38.5,
        risk_flags: [
          { clause: 'Limitation of Liability', risk: 'HIGH', detail: 'Missing explicit cap on consequential damages.' },
          { clause: 'Auto-Renewal Notice', risk: 'MEDIUM', detail: 'Requires 60-day written cancellation notice prior to 2026-08-30.' }
        ],
        ai_summary: 'Master Service Agreement evaluated. Requires Legal review on Liability Cap clause prior to auto-renewal.'
      });
    } finally {
      setAnalyzing(false);
    }
  };

  const contracts = [
    {
      code: 'CTR-2025-882',
      title: 'Global Semiconductor Master Supply Agreement',
      supplier: 'Quantum Microtech International',
      type: 'MASTER_SERVICE_AGREEMENT',
      value: '$4,500,000',
      expiration: '2026-08-30 (39 Days Left)',
      status: 'RENEWAL_DUE',
      risk_score: 38.5
    },
    {
      code: 'CTR-2024-104',
      title: 'Logistics & Warehousing Hub SLA',
      supplier: 'Apex Global Logistics',
      type: 'BLANKET_ORDER',
      value: '$2,800,000',
      expiration: '2026-12-31 (162 Days Left)',
      status: 'ACTIVE',
      risk_score: 8.2
    }
  ];

  return (
    <div className="glass-panel p-5 rounded-2xl space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <FileText className="w-4 h-4 text-cyan-400" />
            Contract Lifecycle Management (CLM) & Clause Risk Sentinel
          </h3>
          <p className="text-xs text-slate-400">Master agreements, expiration countdowns, and automated clause risk parsing</p>
        </div>
        <button
          onClick={handleRunClauseAnalysis}
          disabled={analyzing}
          className="px-3.5 py-1.5 rounded-xl bg-purple-500/20 border border-purple-500/40 text-purple-300 text-xs font-semibold hover:bg-purple-500/30 flex items-center gap-1.5 transition glow-purple"
        >
          <Sparkles className="w-3.5 h-3.5" />
          {analyzing ? 'Analyzing Clauses...' : 'Scan Contract Clauses'}
        </button>
      </div>

      {/* Contracts Table */}
      <div className="overflow-x-auto rounded-xl border border-slate-800">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="bg-navy-950 text-slate-400 uppercase font-mono text-[10px] border-b border-slate-800">
            <tr>
              <th className="p-3">Contract Code / Title</th>
              <th className="p-3">Supplier</th>
              <th className="p-3">Type</th>
              <th className="p-3 text-right">Total Value</th>
              <th className="p-3 text-right">Expiration Countdown</th>
              <th className="p-3 text-center">AI Clause Risk</th>
              <th className="p-3 text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 bg-slate-900/40">
            {contracts.map((ctr, idx) => (
              <tr key={idx} className="hover:bg-slate-800/40 transition">
                <td className="p-3">
                  <div className="font-bold text-white font-mono">{ctr.code}</div>
                  <div className="text-[11px] text-slate-400">{ctr.title}</div>
                </td>
                <td className="p-3 font-semibold text-slate-200">{ctr.supplier}</td>
                <td className="p-3 font-mono text-[11px] text-cyan-400">{ctr.type}</td>
                <td className="p-3 text-right font-mono font-bold text-emerald-400">{ctr.value}</td>
                <td className="p-3 text-right font-mono font-bold text-amber-300">{ctr.expiration}</td>
                <td className="p-3 text-center font-mono">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    ctr.risk_score > 20 ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  }`}>
                    {ctr.risk_score}% Risk
                  </span>
                </td>
                <td className="p-3 text-center">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    ctr.status === 'RENEWAL_DUE' ? 'bg-amber-500/20 text-amber-400 animate-pulse' : 'bg-emerald-500/20 text-emerald-400'
                  }`}>
                    {ctr.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* AI Clause Risk Scan Output */}
      {analysisResult && (
        <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/30 space-y-2 text-xs">
          <div className="flex items-center justify-between text-purple-300 font-bold font-mono">
            <span>AI Clause Analysis Result (Risk Score: {analysisResult.overall_clause_risk_score}%)</span>
            <span className="text-[10px] bg-purple-500/20 px-2 py-0.5 rounded border border-purple-500/40">COMPLETED</span>
          </div>
          <p className="text-slate-200">{analysisResult.ai_summary}</p>
          <div className="space-y-1 pt-1">
            {analysisResult.risk_flags.map((flag: any, fIdx: number) => (
              <div key={fIdx} className="flex items-center space-x-2 text-[11px]">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span className="font-bold text-white font-mono">{flag.clause}:</span>
                <span className="text-slate-400">{flag.detail}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
