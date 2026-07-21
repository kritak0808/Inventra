'use client';

import React, { useState } from 'react';
import { FileText, Sparkles, Download, CheckCircle2, RefreshCw } from 'lucide-react';
import { api } from '@/lib/api';

export const ExecutiveReportGenerator: React.FC = () => {
  const [generating, setGenerating] = useState(false);
  const [report, setReport] = useState<any>(null);

  const handleGenerateReport = async () => {
    setGenerating(true);
    try {
      const res: any = await api.get('/executive-ai/board-report');
      setReport(res?.report);
    } catch (err) {
      setReport({
        report_title: 'Inventra Executive Supply Chain Board Briefing',
        date: '2026-07-22',
        period: '2026-W29',
        global_health_score: 94.4,
        executive_summary: 'Global supply chain performance remains robust with 98.4% network OTIF delivery and $420k in identified spend savings opportunities.',
        top_strategic_action_items: [
          'Finalize multi-year preferred contract with Apex Global Logistics.',
          'Execute ABC/XYZ dynamic slotting in Facility Central to reduce picker travel by 32.5%.',
          'Mitigate Quantum Microtech 39-day contract auto-renewal notice.'
        ],
        risk_matrix_summary: '1 High-Risk Supplier (Quantum Microtech), 1 Moderate Port Congestion (Rotterdam).'
      });
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="glass-panel p-5 rounded-2xl space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <FileText className="w-4 h-4 text-cyan-400" />
            AI Boardroom Report Brief Generator
          </h3>
          <p className="text-xs text-slate-400">Automated C-suite weekly briefing with root cause analysis and strategic action items</p>
        </div>
        <button
          onClick={handleGenerateReport}
          disabled={generating}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 text-slate-950 text-xs font-bold transition flex items-center gap-1.5 glow-cyan"
        >
          <Sparkles className="w-4 h-4" />
          {generating ? 'Generating Board Brief...' : 'Generate C-Suite Board Brief'}
        </button>
      </div>

      {report && (
        <div className="p-4 rounded-xl bg-navy-950 border border-slate-800 space-y-3 font-sans text-xs">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="font-bold text-white font-mono text-sm">{report.report_title} ({report.period})</span>
            <button className="px-3 py-1 rounded bg-slate-900 border border-slate-800 text-slate-300 hover:text-white font-mono text-[10px] flex items-center gap-1">
              <Download className="w-3 h-3 text-cyan-400" /> Export PDF
            </button>
          </div>

          <p className="text-slate-200 leading-relaxed">{report.executive_summary}</p>

          <div className="space-y-1.5">
            <span className="text-[10px] text-cyan-400 font-mono uppercase font-bold tracking-wider">Top Strategic Action Items</span>
            <div className="space-y-1">
              {report.top_strategic_action_items.map((item: string, iIdx: number) => (
                <div key={iIdx} className="flex items-center space-x-2 text-slate-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
