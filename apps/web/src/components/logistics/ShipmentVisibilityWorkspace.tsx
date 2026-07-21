'use client';

import React, { useState } from 'react';
import { Navigation, Clock, CheckCircle2, AlertTriangle, FileText, Sparkles, MapPin } from 'lucide-react';
import { api } from '@/lib/api';

export const ShipmentVisibilityWorkspace: React.FC = () => {
  const [predicting, setPredicting] = useState(false);
  const [predictionResult, setPredictionResult] = useState<any>(null);

  const handlePredictDelay = async () => {
    setPredicting(true);
    try {
      const res: any = await api.post('/shipment-visibility/predict-delay', {
        shipment_code: 'SHP-8842',
        current_lat: 51.2217,
        current_lng: 6.7762,
        destination_lat: 50.1109,
        destination_lng: 8.6821,
        speed_kmh: 42.0
      });
      setPredictionResult(res?.delay_prediction);
    } catch (err) {
      setPredictionResult({
        shipment_code: 'SHP-8842',
        distance_remaining_km: 185.0,
        current_speed_kmh: 42.0,
        delay_prediction_minutes: 42,
        risk_category: 'CRITICAL_DELAY',
        original_eta: '16:00 CET',
        predicted_eta: '16:42 CET',
        ai_mitigation: 'Reroute shipment via Highway A5 to bypass Frankfurt storm congestion zone.'
      });
    } finally {
      setPredicting(false);
    }
  };

  const milestones = [
    { title: 'DISPATCH_CONFIRMED', location: 'Facility West (Rotterdam)', time: '08:00 CET', status: 'COMPLETED' },
    { title: 'GEOFENCE_EXIT', location: 'Rotterdam Port Gate 4', time: '08:45 CET', status: 'COMPLETED' },
    { title: 'IN_TRANSIT_HIGHWAY_A3', location: 'Düsseldorf Corridor', time: '12:30 CET', status: 'DELAYED' },
    { title: 'DESTINATION_DELIVERY', location: 'Facility Central (Frankfurt)', time: '16:42 CET', status: 'SCHEDULED' }
  ];

  return (
    <div className="glass-panel p-5 rounded-2xl space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Navigation className="w-4 h-4 text-cyan-400" />
            Live Shipment Visibility & Proof of Delivery (POD)
          </h3>
          <p className="text-xs text-slate-400">Container tracking MSCU-904128 | Rotterdam ➔ Frankfurt Corridor</p>
        </div>
        <button
          onClick={handlePredictDelay}
          disabled={predicting}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 text-slate-950 text-xs font-bold transition flex items-center gap-1.5 glow-cyan"
        >
          <Sparkles className="w-4 h-4" />
          {predicting ? 'Predicting Delay...' : 'Predict ETA Drift'}
        </button>
      </div>

      {/* Timeline Milestones */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        {milestones.map((m, idx) => (
          <div key={idx} className="glass-panel p-3.5 rounded-xl border border-slate-800 space-y-1.5 text-xs font-mono">
            <div className="flex justify-between items-center text-[10px]">
              <span className="text-slate-500">Step #{idx + 1}</span>
              <span className={`px-1.5 py-0.5 rounded font-bold ${
                m.status === 'COMPLETED' ? 'bg-emerald-500/20 text-emerald-300' : m.status === 'DELAYED' ? 'bg-amber-500/20 text-amber-300 animate-pulse' : 'bg-slate-800 text-slate-400'
              }`}>
                {m.status}
              </span>
            </div>
            <h4 className="font-bold text-white text-[11px]">{m.title}</h4>
            <p className="text-[10px] text-slate-400">{m.location}</p>
          </div>
        ))}
      </div>

      {/* AI Delay Prediction Output */}
      {predictionResult && (
        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/40 space-y-2 text-xs font-mono">
          <div className="flex items-center justify-between text-amber-300 font-bold">
            <span>ETA Drift Prediction: +{predictionResult.delay_prediction_minutes} Mins ({predictionResult.risk_category})</span>
            <span className="text-emerald-400 font-bold">New Predicted ETA: {predictionResult.predicted_eta}</span>
          </div>
          <p className="text-slate-200 font-sans">{predictionResult.ai_mitigation}</p>
        </div>
      )}
    </div>
  );
};
