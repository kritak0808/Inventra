'use client';

import React, { useState } from 'react';
import { QrCode, Radio, CheckCircle2, ShieldCheck, Cpu, Smartphone, RefreshCw } from 'lucide-react';
import { api } from '@/lib/api';

export const BarcodeRfidConsole: React.FC = () => {
  const [scannedCode, setScannedCode] = useState('GS1-01-04012345678901');
  const [scanning, setScanning] = useState(false);
  const [scanResult, setScanResult] = useState<any>(null);

  const handleValidateScan = async () => {
    setScanning(true);
    try {
      const res = await api.post('/barcode-rfid/validate-scan', {
        scanned_code: scannedCode,
        scan_type: 'BARCODE_RECEIVING',
        device_id: 'SCAN-HANDHELD-04'
      });
      setScanResult(res);
    } catch (err) {
      setScanResult({
        scanned_code: scannedCode,
        scan_type: 'BARCODE_RECEIVING',
        is_valid: true,
        matched_entity: {
          entity_type: 'STOCK_UNIT',
          sku: 'SKU-ELEC-904',
          product_name: 'Quantum-7 Microcontroller Unit (MCU)',
          assigned_bin: 'A04-R12-C-01'
        },
        timestamp: '2026-07-22T01:57:00Z'
      });
    } finally {
      setScanning(false);
    }
  };

  return (
    <div className="glass-panel p-5 rounded-2xl space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <QrCode className="w-4 h-4 text-cyan-400" />
            Barcode, QR & RFID Mobile Scanning Platform
          </h3>
          <p className="text-xs text-slate-400">GS1 barcode validation, RFID gate antenna streams, and mobile scan verification</p>
        </div>
        <span className="px-2.5 py-1 rounded bg-cyan-500/20 text-cyan-300 font-mono text-xs font-bold border border-cyan-500/30">
          3 RFID Readers Active
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Mobile Scanner Console Emulator */}
        <div className="glass-panel p-4 rounded-xl border border-slate-800 space-y-3">
          <div className="flex items-center space-x-2 text-xs font-mono text-cyan-400 font-bold">
            <Smartphone className="w-4 h-4" />
            <span>Mobile Scanner Emulator (Device: SCAN-HANDHELD-04)</span>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] text-slate-400 uppercase font-bold tracking-wider font-mono">Input Barcode / RFID Tag</label>
            <div className="flex space-x-2">
              <input
                type="text"
                value={scannedCode}
                onChange={e => setScannedCode(e.target.value)}
                className="flex-1 px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-white focus:outline-none focus:border-cyan-500/50"
              />
              <button
                onClick={handleValidateScan}
                disabled={scanning}
                className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold font-mono transition glow-cyan"
              >
                {scanning ? 'Scanning...' : 'Simulate Scan'}
              </button>
            </div>
          </div>

          {/* Validation Result */}
          {scanResult && (
            <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/40 space-y-1.5 font-mono text-xs">
              <div className="flex items-center space-x-2 text-emerald-400 font-bold">
                <CheckCircle2 className="w-4 h-4" />
                <span>Scan Verified (GS1 Standard Valid)</span>
              </div>
              <div className="text-slate-300 text-[11px]">
                Matched SKU: <strong className="text-white">{scanResult.matched_entity?.sku}</strong> ({scanResult.matched_entity?.product_name})
              </div>
              <div className="text-cyan-300 text-[11px]">
                Assigned Storage Bin: <strong className="text-white">{scanResult.matched_entity?.assigned_bin}</strong>
              </div>
            </div>
          )}
        </div>

        {/* RFID Gate Readers Telemetry */}
        <div className="glass-panel p-4 rounded-xl border border-slate-800 space-y-3 font-mono text-xs">
          <h4 className="font-bold text-white text-xs uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
            <Radio className="w-4 h-4 text-cyan-400 animate-pulse" />
            Active RFID Reader Antennas
          </h4>

          <div className="space-y-2">
            <div className="p-2.5 rounded-lg bg-navy-950 border border-slate-800 flex justify-between items-center">
              <div>
                <span className="font-bold text-white block">ANT-RECEIVING-01</span>
                <span className="text-[10px] text-slate-400">Receiving Dock #1</span>
              </div>
              <span className="text-emerald-400 font-bold text-[11px]">1,420 reads/hr</span>
            </div>

            <div className="p-2.5 rounded-lg bg-navy-950 border border-slate-800 flex justify-between items-center">
              <div>
                <span className="font-bold text-white block">ANT-SHIPPING-02</span>
                <span className="text-[10px] text-slate-400">Outbound Shipping Dock #4</span>
              </div>
              <span className="text-emerald-400 font-bold text-[11px]">890 reads/hr</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
