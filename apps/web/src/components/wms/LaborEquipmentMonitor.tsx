'use client';

import React, { useState } from 'react';
import { Cpu, Users, Zap, AlertTriangle, ShieldCheck, Battery, RefreshCw } from 'lucide-react';
import { api } from '@/lib/api';

export const LaborEquipmentMonitor: React.FC = () => {
  const [predicting, setPredicting] = useState(false);
  const [maintenanceResult, setMaintenanceResult] = useState<any>(null);

  const handlePredictMaintenance = async () => {
    setPredicting(true);
    try {
      const res: any = await api.get('/labor-equipment/predictive-maintenance/FORKLIFT-E-04');
      setMaintenanceResult(res?.maintenance_prediction);
    } catch (err) {
      setMaintenanceResult({
        equipment_code: 'FORKLIFT-E-04',
        health_score: 78.0,
        failure_probability_30d_pct: 22.0,
        status: 'SCHEDULE_ROUTINE_SERVICE',
        recommended_action: 'Schedule hydraulic seal and motor brush service in next 5 operating shifts.'
      });
    } finally {
      setPredicting(false);
    }
  };

  const employees = [
    { code: 'EMP-904', name: 'Elena Vance', zone: 'ZONE-A', pick_rate: '142.5 picks/hr', status: 'ON_SHIFT_ACTIVE' },
    { code: 'EMP-402', name: 'Marcus Kane', zone: 'ZONE-B', pick_rate: '118.0 picks/hr', status: 'ON_SHIFT_ACTIVE' },
    { code: 'EMP-110', name: 'Johann Mueller', zone: 'ZONE-COLD', pick_rate: '95.0 picks/hr', status: 'ON_SHIFT_ACTIVE' }
  ];

  const equipment = [
    { code: 'AGV-ROBOT-01', type: 'AGV Robot Autonav', battery: 94, health: 98.5, status: 'TRANSPORTING_PALLET' },
    { code: 'AGV-ROBOT-02', type: 'AGV Robot Autonav', battery: 82, health: 95.0, status: 'NAVIGATING_TO_DOCK' },
    { code: 'FORKLIFT-E-04', type: 'Electric Heavy Forklift', battery: 68, health: 78.0, status: 'OPERATIONAL' }
  ];

  return (
    <div className="glass-panel p-5 rounded-2xl space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Users className="w-4 h-4 text-cyan-400" />
            Warehouse Labor & AGV Robotics Monitor
          </h3>
          <p className="text-xs text-slate-400">Employee pick rates, AGV battery levels, and AI predictive maintenance</p>
        </div>
        <button
          onClick={handlePredictMaintenance}
          disabled={predicting}
          className="px-3.5 py-1.5 rounded-xl bg-purple-500/20 border border-purple-500/40 text-purple-300 text-xs font-semibold hover:bg-purple-500/30 flex items-center gap-1.5 transition glow-purple"
        >
          <Cpu className="w-3.5 h-3.5" />
          {predicting ? 'Predicting Failure...' : 'Predict Equipment Maintenance'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Employees */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider text-cyan-400 font-mono">Active On-Shift Labor</h4>
          {employees.map((emp, idx) => (
            <div key={idx} className="glass-panel p-3.5 rounded-xl border border-slate-800 flex justify-between items-center text-xs">
              <div>
                <span className="font-bold text-white block">{emp.name} ({emp.code})</span>
                <span className="text-[10px] text-slate-400 font-mono">Zone: {emp.zone}</span>
              </div>
              <span className="text-emerald-400 font-mono font-bold">{emp.pick_rate}</span>
            </div>
          ))}
        </div>

        {/* Equipment & Predictive Maintenance */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider text-purple-400 font-mono">AGV Robotics & Heavy Equipment</h4>
          {equipment.map((eq, idx) => (
            <div key={idx} className="glass-panel p-3.5 rounded-xl border border-slate-800 flex justify-between items-center text-xs">
              <div>
                <span className="font-bold text-white block">{eq.code} ({eq.type})</span>
                <span className="text-[10px] text-slate-400 font-mono">Health: {eq.health}% | Battery: {eq.battery}%</span>
              </div>
              <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 text-[10px] font-mono font-bold">
                {eq.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Predictive Maintenance AI Card */}
      {maintenanceResult && (
        <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/30 space-y-1.5 text-xs font-mono">
          <div className="flex items-center justify-between text-purple-300 font-bold">
            <span>Predictive Failure Analysis: {maintenanceResult.equipment_code}</span>
            <span className="text-amber-400 font-bold">30d Failure Risk: {maintenanceResult.failure_probability_30d_pct}%</span>
          </div>
          <p className="text-slate-200 font-sans">{maintenanceResult.recommended_action}</p>
        </div>
      )}
    </div>
  );
};
