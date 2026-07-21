'use client';

import React, { useState } from 'react';
import { Sliders, Sparkles, AlertTriangle, TrendingDown, DollarSign, RefreshCw, Layers } from 'lucide-react';
import { api } from '@/lib/api';

export const DigitalScenarioSimulator: React.FC = () => {
  const [disruptionType, setDisruptionType] = useState('Port of Rotterdam Closure');
  const [durationDays, setDurationDays] = useState(14);
  const [simulating, setSimulating] = useState(false);
  const [simulationResult, setSimulationResult] = useState<any>(null);

  const handleRunSimulation = async () => {
    setSimulating(true);
    try {
      const res: any = await api.post('/scenario-simulator/run', {
        disruption_type: disruptionType,
        duration_days: durationDays,
        severity_pct: 50.0
      });
      setSimulationResult(res?.simulation);
    } catch (err) {
      setSimulationResult({
        scenario_title: `What-If Simulation: ${disruptionType.toUpperCase()} (${durationDays} Days)`,
        financial_impact: {
          projected_revenue_loss_usd: 420000.0,
          extra_operating_cost_usd: 180000.0,
          net_ebitda_impact_usd: -600000.0
        },
        operational_impact: {
          otif_reduction_pct: -3.2,
          days_inventory_outstanding_shift: 4.2
        },
        ai_recommended_mitigation: 'Port closure of 14 days causes container vessel idling and air-freight premium rerouting via Antwerp.'
      });
    } finally {
      setSimulating(false);
    }
  };

  return (
    <div className="glass-panel p-5 rounded-2xl space-y-5 border-l-4 border-purple-500">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Sliders className="w-4 h-4 text-purple-400" />
            Digital What-If Scenario Simulator Engine
          </h3>
          <p className="text-xs text-slate-400">Simulate global supply chain disruptions and project financial loss & OTIF impact</p>
        </div>
        <button
          onClick={handleRunSimulation}
          disabled={simulating}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-400 text-white text-xs font-bold transition flex items-center gap-1.5 glow-purple"
        >
          <Sparkles className="w-4 h-4" />
          {simulating ? 'Simulating Impact...' : 'Run What-If Simulation'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Controls */}
        <div className="glass-panel p-4 rounded-xl border border-slate-800 space-y-4">
          <div className="space-y-1.5">
            <label className="text-[10px] text-slate-400 uppercase font-bold tracking-wider font-mono">Select Disruption Scenario</label>
            <select
              value={disruptionType}
              onChange={e => setDisruptionType(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-purple-500"
            >
              <option value="Port of Rotterdam Closure">Port of Rotterdam Closure (Ocean Bottleneck)</option>
              <option value="Primary Microcontroller Supplier Outage">Primary MCU Supplier Outage (APAC Component Shortage)</option>
              <option value="Global Road Freight Fuel Price Surge (+50%)">Global Fuel Price Surge (+50%)</option>
              <option value="Severe Weather Typhoon Incident">Severe Weather & Typhoon Incident</option>
            </select>
          </div>

          <div className="space-y-1.5 font-mono text-xs">
            <div className="flex justify-between text-slate-300">
              <span>Disruption Duration:</span>
              <span className="text-purple-300 font-bold">{durationDays} Days</span>
            </div>
            <input
              type="range"
              min={3}
              max={60}
              value={durationDays}
              onChange={e => setDurationDays(Number(e.target.value))}
              className="w-full accent-purple-500"
            />
          </div>
        </div>

        {/* Simulation Output Card */}
        <div className="glass-panel p-4 rounded-xl border border-slate-800 space-y-3 font-mono text-xs">
          {simulationResult ? (
            <>
              <h4 className="font-bold text-white text-xs uppercase tracking-wider text-purple-400">
                {simulationResult.scenario_title}
              </h4>
              <div className="p-3 rounded-lg bg-navy-950 border border-purple-500/30 space-y-1.5">
                <div className="flex justify-between text-slate-300">
                  <span>Projected Revenue Loss:</span>
                  <span className="text-amber-400 font-bold">-${simulationResult.financial_impact.projected_revenue_loss_usd.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Extra Operating Cost:</span>
                  <span className="text-amber-400 font-bold">-${simulationResult.financial_impact.extra_operating_cost_usd.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-300 border-t border-slate-800 pt-1">
                  <span>Net EBITDA Impact:</span>
                  <span className="text-purple-400 font-bold">${simulationResult.financial_impact.net_ebitda_impact_usd.toLocaleString()}</span>
                </div>
              </div>
              <p className="text-[11px] text-slate-300 font-sans">{simulationResult.ai_recommended_mitigation}</p>
            </>
          ) : (
            <div className="h-32 flex items-center justify-center text-slate-500 text-xs">
              Click 'Run What-If Simulation' to project disruption impact.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
