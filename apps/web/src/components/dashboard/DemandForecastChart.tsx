'use client';

import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { TrendingUp, Cpu, Sparkles } from 'lucide-react';

export const DemandForecastChart: React.FC = () => {
  const data = [
    { date: 'Jul 01', actual: 140, prophet_baseline: 138, xgboost_refined: 142, lower: 120, upper: 160 },
    { date: 'Jul 05', actual: 155, prophet_baseline: 150, xgboost_refined: 158, lower: 135, upper: 178 },
    { date: 'Jul 10', actual: 160, prophet_baseline: 158, xgboost_refined: 164, lower: 140, upper: 185 },
    { date: 'Jul 15', actual: 148, prophet_baseline: 152, xgboost_refined: 150, lower: 130, upper: 170 },
    { date: 'Jul 20', actual: 175, prophet_baseline: 170, xgboost_refined: 179, lower: 155, upper: 200 },
    { date: 'Jul 25', actual: null, prophet_baseline: 182, xgboost_refined: 191, lower: 168, upper: 215 },
    { date: 'Jul 30', actual: null, prophet_baseline: 195, xgboost_refined: 208, lower: 180, upper: 235 },
    { date: 'Aug 04', actual: null, prophet_baseline: 210, xgboost_refined: 224, lower: 195, upper: 250 },
  ];

  return (
    <div className="glass-panel p-5 rounded-2xl space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            Prophet + XGBoost Demand Forecast
          </h3>
          <p className="text-xs text-slate-400">SKU-ELEC-904 | 30-Day Multi-Seasonality Inference Horizon</p>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-semibold">
          Confidence: 94.2%
        </span>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorXGB" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00f2fe" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#00f2fe" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="date" stroke="#64748b" tick={{ fontSize: 10 }} />
            <YAxis stroke="#64748b" tick={{ fontSize: 10 }} />
            <Tooltip
              contentStyle={{ backgroundColor: '#090d16', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }}
              itemStyle={{ color: '#00f2fe' }}
            />
            <Area type="monotone" dataKey="upper" stroke="none" fill="#00f2fe" fillOpacity={0.08} />
            <Area type="monotone" dataKey="xgboost_refined" stroke="#00f2fe" strokeWidth={2.5} fill="url(#colorXGB)" />
            <Area type="monotone" dataKey="prophet_baseline" stroke="#94a3b8" strokeDasharray="4 4" fill="none" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-center justify-between text-xs border-t border-slate-800 pt-3">
        <div className="flex items-center space-x-4">
          <span className="flex items-center gap-1.5 text-cyan-400 font-medium">
            <span className="w-2.5 h-0.5 bg-cyan-400 rounded" />
            XGBoost Refined Prediction
          </span>
          <span className="flex items-center gap-1.5 text-slate-400 font-medium">
            <span className="w-2.5 h-0.5 bg-slate-400 rounded border-dashed" />
            Prophet Baseline
          </span>
        </div>
        <span className="text-emerald-400 font-mono text-[11px] font-semibold">
          AI Action: Safety Buffer tuned to +18 units
        </span>
      </div>
    </div>
  );
};
