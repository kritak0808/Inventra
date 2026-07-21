'use client';

import React from 'react';
import { DollarSign, TrendingUp, ShieldCheck, CheckCircle2, Users, Award } from 'lucide-react';

export const SaasBillingWorkspace: React.FC = () => {
  const plans = [
    { tier: 'PROFESSIONAL', price: '$2,500 / mo', seats: '25 Seats', features: ['Core Inventory & Procurement', 'WMS Light', 'Standard Analytics'], isCurrent: false },
    { tier: 'BUSINESS', price: '$6,500 / mo', seats: '75 Seats', features: ['Full WMS Digital Twin', 'TMS Logistics & Telematics', 'Standard Connectors'], isCurrent: false },
    { tier: 'ENTERPRISE', price: '$14,500 / mo', seats: '250 Seats', features: ['Global Control Tower', 'What-If Disruption Simulator', 'Datadog Observability', 'Dedicated SLA & SSO'], isCurrent: true }
  ];

  return (
    <div className="glass-panel p-6 rounded-2xl space-y-6 border border-cyan-500/40 glow-cyan">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-lg font-bold text-white font-mono flex items-center gap-2">
            COMMERCIAL SAAS SUBSCRIPTIONS & BILLING PLATFORM
            <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-mono border border-cyan-500/40">
              STRIPE PARITY
            </span>
          </h2>
          <p className="text-xs text-slate-400">Subscription plans, MRR revenue analytics, Stripe invoice history, and seat allocations</p>
        </div>
        <div className="flex items-center space-x-3 text-xs font-mono">
          <div className="px-4 py-2 rounded-xl bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/40 glow-emerald">
            MRR: $142,500 | ARR: $1.71M (NRR 124.5%)
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {plans.map((p, idx) => (
          <div key={idx} className={`glass-panel p-5 rounded-xl space-y-3 font-mono border ${
            p.isCurrent ? 'border-cyan-400 bg-cyan-500/10 glow-cyan' : 'border-slate-800'
          }`}>
            <div className="flex justify-between items-center">
              <span className="font-bold text-white text-sm">{p.tier}</span>
              {p.isCurrent && (
                <span className="px-2 py-0.5 rounded bg-cyan-500/30 text-cyan-200 text-[10px] font-bold">
                  ACTIVE PLAN
                </span>
              )}
            </div>
            <div className="text-xl font-bold text-cyan-300">{p.price}</div>
            <div className="text-slate-400 text-xs">{p.seats}</div>

            <div className="space-y-1.5 pt-2 border-t border-slate-800 text-[11px] font-sans text-slate-300">
              {p.features.map((f, fIdx) => (
                <div key={fIdx} className="flex items-center space-x-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{f}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
