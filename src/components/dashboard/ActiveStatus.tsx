/**
 * Active Status Display Component
 * 
 * Shows NonAlcGod's current activity, location, and energy level
 * with a dynamic, high-vibration design.
 */

'use client';

import { ActiveStatus as ActiveStatusType } from '@/lib/data/dashboard-data';

interface ActiveStatusProps {
  status: ActiveStatusType;
}

const energyColors = {
  peak: 'from-amber-400 to-orange-500',
  high: 'from-emerald-400 to-teal-500',
  steady: 'from-blue-400 to-indigo-500',
  recovery: 'from-purple-400 to-violet-500',
};

const energyLabels = {
  peak: '⚡ PEAK PERFORMANCE',
  high: '🔥 HIGH ENERGY',
  steady: '🎯 STEADY FLOW',
  recovery: '🌙 RECOVERY MODE',
};

export function ActiveStatus({ status }: ActiveStatusProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 p-6 border border-slate-700/50 shadow-2xl">
      {/* Animated background glow */}
      <div className={`absolute -top-20 -right-20 w-40 h-40 rounded-full bg-gradient-to-br ${energyColors[status.energyLevel]} opacity-20 blur-3xl animate-pulse`} />
      
      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${energyColors[status.energyLevel]} animate-pulse`} />
            <span className="text-xs font-bold tracking-wider text-slate-400 uppercase">
              Live Status
            </span>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${energyColors[status.energyLevel]} text-white`}>
            {energyLabels[status.energyLevel]}
          </span>
        </div>

        {/* Current Activity */}
        <div className="mb-6">
          <h3 className="text-sm text-slate-400 mb-2 uppercase tracking-wider">Current Focus</h3>
          <p className="text-2xl font-bold text-white leading-tight">
            {status.currentActivity}
          </p>
        </div>

        {/* Meta Info */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-800/50 rounded-xl p-3 border border-slate-700/30">
            <span className="text-xs text-slate-500 uppercase tracking-wider">Location</span>
            <p className="text-lg font-semibold text-slate-200">{status.location}</p>
          </div>
          <div className="bg-slate-800/50 rounded-xl p-3 border border-slate-700/30">
            <span className="text-xs text-slate-500 uppercase tracking-wider">Focus Area</span>
            <p className="text-lg font-semibold text-slate-200">{status.focusArea}</p>
          </div>
        </div>

        {/* Last Updated */}
        <p className="mt-4 text-xs text-slate-500">
          Last updated: {new Date(status.lastUpdated).toLocaleTimeString()}
        </p>
      </div>
    </div>
  );
}
