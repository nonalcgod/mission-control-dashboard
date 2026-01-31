/**
 * CFO/CPA Financial Oversight Module
 * 
 * Displays key financial metrics for Ocean Beach Brands
 */

'use client';

import { FinancialMetrics } from '@/lib/data/dashboard-data';

interface FinancialModuleProps {
  metrics: FinancialMetrics;
}

export function FinancialModule({ metrics }: FinancialModuleProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700/50 p-6 shadow-xl">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-xl">
            💰
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Financial Oversight</h3>
            <p className="text-xs text-slate-400">CFO/CPA Dashboard</p>
          </div>
        </div>
        <div className={`px-3 py-1 rounded-full text-xs font-bold ${
          metrics.profitability.trend === 'up' 
            ? 'bg-emerald-500/20 text-emerald-400' 
            : metrics.profitability.trend === 'down'
            ? 'bg-red-500/20 text-red-400'
            : 'bg-slate-500/20 text-slate-400'
        }`}>
          {metrics.profitability.trend === 'up' ? '📈 Growing' : metrics.profitability.trend === 'down' ? '📉 Declining' : '➡️ Stable'}
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/30">
          <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Shopify Revenue</p>
          <p className="text-2xl font-bold text-white">{formatCurrency(metrics.shopifyRevenue)}</p>
          <p className="text-xs text-emerald-400 mt-1">+{metrics.monthlyGrowth}% this month</p>
        </div>
        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/30">
          <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Gross Margin</p>
          <p className="text-2xl font-bold text-white">{metrics.profitability.grossMargin}%</p>
          <p className="text-xs text-slate-400 mt-1">Net: {metrics.profitability.netMargin}%</p>
        </div>
      </div>

      {/* Top Products */}
      <div>
        <h4 className="text-sm font-semibold text-slate-300 mb-3">Top Revenue Drivers</h4>
        <div className="space-y-2">
          {metrics.topProducts.map((product, index) => (
            <div key={product.name} className="flex items-center gap-3">
              <span className="text-xs font-bold text-slate-500 w-4">{index + 1}</span>
              <div className="flex-1 bg-slate-800/50 rounded-lg p-2 border border-slate-700/30">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-300">{product.name}</span>
                  <span className="text-sm font-semibold text-emerald-400">{formatCurrency(product.revenue)}</span>
                </div>
                {/* Progress bar */}
                <div className="mt-2 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full"
                    style={{ width: `${(product.revenue / metrics.topProducts[0].revenue) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
