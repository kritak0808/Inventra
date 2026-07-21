import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'X-Tenant-ID': 'tenant_global_enterprise',
  },
});

// Response interceptor for error handling fallback
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    console.warn('Backend API request error:', error?.response?.data || error.message);
    return Promise.reject(error);
  }
);

export interface ExecutiveKPIs {
  inventory_valuation: { formatted: string; trend_pct: number; status: string };
  otif_performance: { formatted: string; trend_pct: number; status: string };
  stockout_risk_count: { formatted: string; trend_pct: number; status: string };
  po_cycle_time: { formatted: string; trend_pct: number; status: string };
  active_shipments: { formatted: string; trend_pct: number; status: string };
}

export interface LogisticsNode {
  id: string;
  name: string;
  type: string;
  lat: number;
  lng: number;
  status: string;
  throughput?: string;
  fuel_pct?: number;
}

export interface LogisticsRoute {
  id: string;
  from: string;
  to: string;
  status: string;
  delay_min: number;
  driver: string;
}

export interface CopilotResponse {
  orchestrator: string;
  assigned_subagent: string;
  thought_process: string[];
  agent_response: string;
  structured_output: any;
}
