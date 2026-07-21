'use client';

import React, { useState } from 'react';
import { Radio, Thermometer, ShieldAlert, Cpu, CheckCircle2, Zap } from 'lucide-react';
import { api } from '@/lib/api';

export const IoTTelemetryMonitor: React.FC = () => {
  const [analyzing, setAnalyzing] = useState(false);
  const [telemetryAnalysis, setTelemetryAnalysis] = useState<any>(null);

  const handleTestTelemetry = async () => {
    setAnalyzing(true);
    try {
      const res: any = await api.post('/iot-stream/process-telemetry', {
        device_id: 'IOT-SENSOR-884',
        temperature_c: 4.8,
        shock_g: 0.2
      });
      setTelemetryAnalysis(res?.telemetry_analysis);
    } catch (err) {
      setTelemetryAnalysis({
        device_id: 'IOT-SENSOR-884',
        status: 'ALERT_RAISED',
        active_alerts: [
          { type: 'TEMPERATURE_SPIKE', severity: 'HIGH', detail: 'Cold-chain temp elevated at 4.8°C (Threshold: 4.0°C)' }
        ]
      });
    } finally {
      setAnalyzing(false);
    }
  };

  const devices = [
    { id: 'IOT-SENSOR-884', type: 'COLD_CHAIN_MULTI_SENSOR', temp: '2.5°C', humidity: '45%', door: 'CLOSED', shock: '0.2G', speed: '78.5 km/h', battery: 98 },
    { id: 'IOT-SENSOR-901', type: 'GPS_TELEMATICS_TRACKER', temp: '18.0°C', humidity: '52%', door: 'CLOSED', shock: '0.1G', speed: '82.0 km/h', battery: 94 }
  ];

  return (
    <div className="glass-panel p-5 rounded-2xl space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Radio className="w-4 h-4 text-cyan-400 animate-pulse" />
            IoT Telemetry Stream & Environmental Sensor Monitor
          </h3>
          <p className="text-xs text-slate-400">Cold-chain temperature (°C), door sensors, shock (G-force), and GPS telemetry</p>
        </div>
        <button
          onClick={handleTestTelemetry}
          disabled={analyzing}
          className="px-3.5 py-1.5 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 text-xs font-semibold hover:bg-cyan-500/30 flex items-center gap-1.5 transition glow-cyan"
        >
          <Cpu className="w-3.5 h-3.5" />
          {analyzing ? 'Processing Stream...' : 'Simulate IoT Sensor Spike'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
        {devices.map((dev, idx) => (
          <div key={idx} className="glass-panel p-4 rounded-xl space-y-2 border border-slate-800">
            <div className="flex justify-between items-center">
              <span className="font-bold text-white text-sm">{dev.id}</span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px]">
                BATTERY {dev.battery}%
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-800 text-[11px]">
              <div>
                <span className="text-slate-500 block text-[9px]">Temperature</span>
                <span className="text-cyan-300 font-bold">{dev.temp}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[9px]">Shock G-Force</span>
                <span className="text-emerald-400 font-bold">{dev.shock}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[9px]">Vehicle Speed</span>
                <span className="text-purple-300 font-bold">{dev.speed}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {telemetryAnalysis && (
        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/40 space-y-2 text-xs font-mono">
          <div className="flex items-center justify-between text-amber-300 font-bold">
            <span>IoT Sensor Alert Triggered ({telemetryAnalysis.device_id})</span>
            <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-400">{telemetryAnalysis.status}</span>
          </div>
          {telemetryAnalysis.active_alerts.map((alt: any, aIdx: number) => (
            <p key={aIdx} className="text-slate-200 font-sans text-[11px]">{alt.detail}</p>
          ))}
        </div>
      )}
    </div>
  );
};
