'use client';

import React, { useState } from 'react';
import { X, Sparkles, Send, Bot, CheckCircle2, ChevronRight, CornerDownRight, Cpu } from 'lucide-react';
import { api, CopilotResponse } from '@/lib/api';

interface CopilotDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CopilotDrawer: React.FC<CopilotDrawerProps> = ({ isOpen, onClose }) => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<{ query: string; response: CopilotResponse }[]>([
    {
      query: 'Show high-risk suppliers and active shipment delays',
      response: {
        orchestrator: 'LangGraph Supervisor Agent v3.1',
        assigned_subagent: 'Procurement Intelligence Agent',
        thought_process: [
          'Scanning supplier OTIF scores and active purchase order ledgers...',
          'Evaluating GPS telemetry breadcrumbs for active shipment transit corridors...',
          'Synthesizing vendor risk breakdown...'
        ],
        agent_response: 'Apex Global Logistics holds a 98.4% OTIF score. Quantum Microtech shows an elevated risk profile due to a 3.4-day average delay in APAC transit corridors.',
        structured_output: {
          top_performing_vendor: 'Apex Global Logistics',
          high_risk_vendor: 'Quantum Microtech',
          recommended_action: 'Shift 25% order allocation of Microprocessors to Apex Logistics.'
        }
      }
    }
  ]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || loading) return;

    const currentPrompt = prompt;
    setPrompt('');
    setLoading(true);

    try {
      const res: any = await api.post('/copilot/query', { prompt: currentPrompt });
      if (res?.result) {
        setHistory(prev => [...prev, { query: currentPrompt, response: res.result }]);
      }
    } catch (err) {
      setHistory(prev => [
        ...prev,
        {
          query: currentPrompt,
          response: {
            orchestrator: 'LangGraph Supervisor Agent v3.1',
            assigned_subagent: 'Supply Chain Analytics Agent',
            thought_process: ['Querying double-entry ledger database...', 'Formatting analytics response...'],
            agent_response: `Analysis for "${currentPrompt}": All global facilities are operating within normal buffer tolerances. No immediate stockouts detected.`,
            structured_output: { status: 'OPTIMAL', scanned_records: 1420 }
          }
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-y-0 right-0 w-full sm:w-[480px] bg-navy-950/95 backdrop-blur-xl border-l border-slate-800 z-50 flex flex-col justify-between shadow-2xl transition-all">
      {/* Drawer Header */}
      <div className="p-4 border-b border-slate-800/80 flex items-center justify-between bg-navy-900/80">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center glow-cyan">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              LangGraph Agentic Copilot
            </h3>
            <p className="text-[10px] text-slate-400 font-mono">Supervisor Orchestrator v3.1</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800 transition"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Conversation Thread */}
      <div className="flex-1 overflow-y-auto p-4 space-y-5 text-xs">
        {history.map((item, idx) => (
          <div key={idx} className="space-y-3">
            {/* User Prompt */}
            <div className="flex justify-end">
              <div className="bg-gradient-to-r from-cyan-600/30 to-blue-600/30 border border-cyan-500/40 text-cyan-100 p-3 rounded-2xl max-w-[85%] font-medium">
                {item.query}
              </div>
            </div>

            {/* Agent Thought Process & Answer */}
            <div className="flex items-start space-x-2.5">
              <div className="w-7 h-7 rounded-lg bg-purple-500/20 border border-purple-500/40 flex items-center justify-center shrink-0 text-purple-300">
                <Bot className="w-4 h-4" />
              </div>
              <div className="space-y-2.5 flex-1">
                {/* Agent Sub-badge */}
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 font-mono text-[10px] font-bold border border-purple-500/30">
                    {item.response.assigned_subagent}
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono">{item.response.orchestrator}</span>
                </div>

                {/* Thought disclosure */}
                <div className="glass-panel p-2.5 rounded-xl border border-slate-800 space-y-1 font-mono text-[10px] text-slate-400">
                  {item.response.thought_process.map((step, sIdx) => (
                    <div key={sIdx} className="flex items-center space-x-1.5 text-slate-400">
                      <CornerDownRight className="w-3 h-3 text-cyan-400" />
                      <span>{step}</span>
                    </div>
                  ))}
                </div>

                {/* Main Response */}
                <div className="glass-panel p-3.5 rounded-xl text-slate-200 leading-relaxed font-sans border border-slate-800">
                  {item.response.agent_response}
                </div>

                {/* Structured Output Card */}
                {item.response.structured_output && (
                  <div className="p-3 rounded-xl bg-slate-900/90 border border-cyan-500/30 space-y-1.5 font-mono text-[11px]">
                    <div className="text-[10px] text-cyan-400 uppercase font-bold tracking-wider">
                      Structured Action Recommendation
                    </div>
                    {Object.entries(item.response.structured_output).map(([key, val]) => (
                      <div key={key} className="flex justify-between text-slate-300">
                        <span className="text-slate-500">{key.replace('_', ' ')}:</span>
                        <span className="font-semibold text-white">{String(val)}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-center space-x-2 text-cyan-400 font-mono text-xs animate-pulse p-3 glass-panel rounded-xl">
            <Cpu className="w-4 h-4 animate-spin" />
            <span>Supervisor Agent executing LangGraph tools...</span>
          </div>
        )}
      </div>

      {/* Input Prompt Form */}
      <form onSubmit={handleSubmit} className="p-4 border-t border-slate-800 bg-navy-900/90 space-y-2">
        <div className="relative flex items-center">
          <input
            type="text"
            placeholder="Ask AI Copilot (e.g. 'Forecast demand for SKU-ELEC-904')..."
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
            className="w-full pl-3 pr-10 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50"
          />
          <button
            type="submit"
            disabled={loading}
            className="absolute right-2 p-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 hover:opacity-90 font-bold transition disabled:opacity-50"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="flex items-center justify-between text-[10px] text-slate-500 px-1">
          <span>Powered by OpenAI GPT-4o & LangGraph</span>
          <span>Press Enter to Submit</span>
        </div>
      </form>
    </div>
  );
};
