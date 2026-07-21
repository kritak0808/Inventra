'use client';

import React, { useState } from 'react';
import { Target, Award, DollarSign, CheckCircle2, TrendingUp, Sparkles, Sliders, FileText } from 'lucide-react';
import { api } from '@/lib/api';

export const StrategicSourcingWorkspace: React.FC = () => {
  const [evaluating, setEvaluating] = useState(false);
  const [evaluationResult, setEvaluationResult] = useState<any>(null);

  const handleRunEvaluation = async () => {
    setEvaluating(true);
    try {
      const res: any = await api.get('/sourcing/evaluate/evt-rfq-901');
      setEvaluationResult(res?.evaluation_results);
    } catch (err) {
      setEvaluationResult({
        evaluation_model: 'Multi-Attribute Weighted Scoring (TLC Optimized)',
        technical_weight_pct: 40,
        commercial_weight_pct: 60,
        ranked_bids: [
          { rank: 1, supplier_name: 'Apex Global Logistics', total_bid_amount: 1220000.0, total_landed_cost: 1293200.0, technical_score: 96.0, commercial_score: 96.7, composite_score: 96.4, delivery_lead_days: 5 },
          { rank: 2, supplier_name: 'Quantum Microtech International', total_bid_amount: 1180000.0, total_landed_cost: 1335600.0, technical_score: 88.0, commercial_score: 100.0, composite_score: 95.2, delivery_lead_days: 10 }
        ],
        recommended_award: {
          winning_supplier: 'Apex Global Logistics',
          savings_vs_highest: 42400.0,
          justification: 'Highest composite score (96.4 pts) with lowest total landed cost ($1,293,200) after duties and tariffs.'
        }
      });
    } finally {
      setEvaluating(false);
    }
  };

  return (
    <div className="glass-panel p-5 rounded-2xl space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Target className="w-4 h-4 text-cyan-400" />
            Strategic Sourcing (RFQ-2026-MICRO)
          </h3>
          <p className="text-xs text-slate-400">Global Microcontroller Unit (MCU) RFQ | Budget: $1,250,000</p>
        </div>
        <button
          onClick={handleRunEvaluation}
          disabled={evaluating}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 text-xs font-bold transition flex items-center gap-1.5 glow-cyan"
        >
          <Sparkles className="w-4 h-4" />
          {evaluating ? 'Evaluating Bids...' : 'Run AI Bid Evaluation'}
        </button>
      </div>

      {/* Sourcing Event Status Banner */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs font-mono">
        <div className="p-3 rounded-xl bg-navy-950 border border-slate-800">
          <span className="text-slate-500 text-[10px] block">Event Status</span>
          <span className="text-cyan-400 font-bold">EVALUATION PHASE</span>
        </div>
        <div className="p-3 rounded-xl bg-navy-950 border border-slate-800">
          <span className="text-slate-500 text-[10px] block">Bids Received</span>
          <span className="text-white font-bold">2 Supplier Bids</span>
        </div>
        <div className="p-3 rounded-xl bg-navy-950 border border-slate-800">
          <span className="text-slate-500 text-[10px] block">Scoring Formula</span>
          <span className="text-purple-300 font-bold">40% Tech / 60% Comm</span>
        </div>
        <div className="p-3 rounded-xl bg-navy-950 border border-slate-800">
          <span className="text-slate-500 text-[10px] block">Deadline Remaining</span>
          <span className="text-emerald-400 font-bold">14 Days</span>
        </div>
      </div>

      {/* Bid Comparison Grid */}
      {evaluationResult && (
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider text-cyan-400">
            Weighted Bid Evaluation & Total Landed Cost (TLC) Matrix
          </h4>

          <div className="overflow-x-auto rounded-xl border border-slate-800">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-navy-950 text-slate-400 uppercase font-mono text-[10px] border-b border-slate-800">
                <tr>
                  <th className="p-3">Rank</th>
                  <th className="p-3">Supplier Name</th>
                  <th className="p-3 text-right">Raw Bid Amount</th>
                  <th className="p-3 text-right">Total Landed Cost (TLC)</th>
                  <th className="p-3 text-right">Tech Score</th>
                  <th className="p-3 text-right">Composite Score</th>
                  <th className="p-3 text-center">Recommendation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 bg-slate-900/40">
                {evaluationResult.ranked_bids.map((bid: any, idx: number) => (
                  <tr key={idx} className={bid.rank === 1 ? 'bg-cyan-500/10 border-l-2 border-cyan-400' : ''}>
                    <td className="p-3 font-mono font-bold text-cyan-300">#{bid.rank}</td>
                    <td className="p-3 font-bold text-white">{bid.supplier_name}</td>
                    <td className="p-3 text-right font-mono">${bid.total_bid_amount.toLocaleString()}</td>
                    <td className="p-3 text-right font-mono font-bold text-emerald-400">${bid.total_landed_cost.toLocaleString()}</td>
                    <td className="p-3 text-right font-mono">{bid.technical_score} / 100</td>
                    <td className="p-3 text-right font-mono font-bold text-purple-300">{bid.composite_score} pts</td>
                    <td className="p-3 text-center">
                      {bid.rank === 1 ? (
                        <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-500/30">
                          RECOMMENDED AWARD
                        </span>
                      ) : (
                        <span className="text-slate-500 text-[10px]">RUNNER UP</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Award Decision Card */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-cyan-500/10 border border-emerald-500/40 flex items-center justify-between text-xs">
            <div className="flex items-center space-x-3">
              <Award className="w-6 h-6 text-emerald-400 shrink-0" />
              <div>
                <span className="font-bold text-white">AI Sourcing Recommendation: Award to {evaluationResult.recommended_award.winning_supplier}</span>
                <p className="text-slate-400 text-[11px]">{evaluationResult.recommended_award.justification}</p>
              </div>
            </div>
            <button className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition glow-emerald shrink-0">
              Confirm & Issue Contract
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
