import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Inventra — Enterprise AI Supply Chain Operating System',
  description: 'AI-Native Supply Chain Intelligence Platform supporting Procurement, Inventory, Logistics, Demand Forecasting, and LangGraph Copilot.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-navy-950 text-slate-100 min-h-screen">
        {children}
      </body>
    </html>
  );
}
