'use client';

import React from 'react';
import { DollarSign, CheckCircle2, AlertTriangle, Clock, TrendingUp, TrendingDown } from 'lucide-react';
import { ExecutiveKPIs } from '@/lib/api';

interface ExecutiveKpiCardsProps {
  kpis: ExecutiveKPIs | null;
}

export const ExecutiveKpiCards: React.FC<ExecutiveKpiCardsProps> = ({ kpis }) => {
  const cards = [
    {
      title: 'Global Inventory Valuation',
      value: kpis?.inventory_valuation.formatted || '$18,450,920',
      trend: kpis?.inventory_valuation.trend_pct || +4.2,
      icon: DollarSign,
      color: 'cyan',
      subtext: 'Across 4 global distribution hubs'
    },
    {
      title: 'OTIF Carrier Rate',
      value: kpis?.otif_performance.formatted || '98.4%',
      trend: kpis?.otif_performance.trend_pct || +1.8,
      icon: CheckCircle2,
      color: 'emerald',
      subtext: 'On-Time In-Full logistics target >98%'
    },
    {
      title: 'Stockout Risk SKUs',
      value: kpis?.stockout_risk_count.formatted || '3 SKUs',
      trend: kpis?.stockout_risk_count.trend_pct || -40.0,
      icon: AlertTriangle,
      color: 'amber',
      subtext: 'Action required within 5 lead days'
    },
    {
      title: 'PO Cycle Time',
      value: kpis?.po_cycle_time.formatted || '1.1 Hours',
      trend: kpis?.po_cycle_time.trend_pct || -65.0,
      icon: Clock,
      color: 'purple',
      subtext: 'Automated AI approval average'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        const isPositive = card.trend > 0;
        return (
          <div key={idx} className="glass-panel-interactive p-4 rounded-2xl relative overflow-hidden group">
            {/* Background glow accent */}
            <div className={`absolute -right-6 -top-6 w-24 h-24 rounded-full bg-${card.color}-500/10 blur-xl group-hover:bg-${card.color}-500/20 transition-all`} />

            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-slate-400">{card.title}</span>
              <div className={`p-2 rounded-xl bg-slate-900/80 border border-slate-800 text-${card.color}-400`}>
                <Icon className="w-4 h-4" />
              </div>
            </div>

            <div className="flex items-baseline justify-between mb-1">
              <h2 className="text-2xl font-bold text-white font-mono tracking-tight">{card.value}</h2>
              <span
                className={`text-xs font-semibold flex items-center gap-0.5 px-2 py-0.5 rounded-full ${
                  isPositive
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                    : 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                }`}
              >
                {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {card.trend > 0 ? `+${card.trend}%` : `${card.trend}%`}
              </span>
            </div>

            <p className="text-[11px] text-slate-400 font-medium">{card.subtext}</p>
          </div>
        );
      })}
    </div>
  );
};
