'use client';

import React, { useState } from 'react';
import { Compass, ArrowRight, ArrowLeft, CheckCircle2, X } from 'lucide-react';

interface ProductTourModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProductTourModal: React.FC<ProductTourModalProps> = ({ isOpen, onClose }) => {
  const [currentStep, setCurrentStep] = useState(0);

  if (!isOpen) return null;

  const tourSteps = [
    { domain: 'Phase 1: Foundation', title: 'Command Center & Global Health', desc: 'Real-time telemetry, stock unit ledger, and Prophet demand forecasts.' },
    { domain: 'Phase 2: Procurement', title: 'Supplier 360 & Bid Scoring', desc: 'RFI/RFQ bid scoring, total landed cost, contract CLM, and 3-way OCR invoice matcher.' },
    { domain: 'Phase 3: WMS Intelligence', title: 'Warehouse Digital Twin', desc: 'Interactive 2D/3D warehouse canvas, AGV robotics, wave picking, and GS1 RFID console.' },
    { domain: 'Phase 4: Logistics', title: 'Global Control Tower', desc: 'Animated transit vectors, cold-chain IoT sensors, and ETA delay drift prediction.' },
    { domain: 'Phase 5: Executive Platform', title: 'What-If Disruption Simulator', desc: 'Digital scenario simulator evaluating revenue loss ($420k) for port closures and fuel price surges.' },
    { domain: 'Phase 6: Integration Hub', title: 'Native Connectors & Event Bus', desc: 'Pre-built connectors for SAP S/4HANA, Oracle, Salesforce, and Pub/Sub Event Bus with DLQ.' },
    { domain: 'Phase 7: Operations', title: 'Datadog Observability & SOC', desc: '99.99% system availability, sub-50ms API p95 latency, and SOC2 / ISO 27001 audit readiness.' },
    { domain: 'Phase 8: Commercial SaaS', title: 'Release Candidate v1.0.0-RC1', desc: 'Stripe billing, white-label branding, Docker/Kubernetes deployment, and 100% Release Readiness Score.' }
  ];

  const step = tourSteps[currentStep];

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="glass-panel p-6 rounded-2xl max-w-lg w-full space-y-5 border border-cyan-500/50 glow-cyan font-mono text-xs">
        <div className="flex justify-between items-center border-b border-slate-800 pb-3">
          <div className="flex items-center space-x-2">
            <Compass className="w-5 h-5 text-cyan-400 animate-spin" />
            <span className="font-bold text-white text-sm">Inventra Product Tour (Step #{currentStep + 1} of 8)</span>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
        </div>

        <div className="space-y-2">
          <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/30">
            {step.domain}
          </span>
          <h3 className="text-base font-bold text-white font-sans">{step.title}</h3>
          <p className="text-slate-300 font-sans text-xs leading-relaxed">{step.desc}</p>
        </div>

        <div className="flex justify-between items-center pt-3 border-t border-slate-800">
          <button
            onClick={() => setCurrentStep(prev => Math.max(0, prev - 1))}
            disabled={currentStep === 0}
            className="px-3 py-1.5 rounded bg-slate-900 border border-slate-800 text-slate-300 hover:text-white disabled:opacity-40"
          >
            Previous
          </button>

          {currentStep < tourSteps.length - 1 ? (
            <button
              onClick={() => setCurrentStep(prev => prev + 1)}
              className="px-4 py-1.5 rounded bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold flex items-center gap-1 glow-cyan"
            >
              Next Step <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={onClose}
              className="px-4 py-1.5 rounded bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950 font-bold flex items-center gap-1 glow-emerald"
            >
              Complete Tour <CheckCircle2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
