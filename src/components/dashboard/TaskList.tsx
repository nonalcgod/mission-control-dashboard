/**
 * Task List Component
 * 
 * Displays tasks with priority indicators and category badges
 */

'use client';

import { Task } from '@/lib/data/dashboard-data';

interface TaskListProps {
  tasks: Task[];
  title: string;
  icon: string;
  emptyMessage?: string;
}

const priorityColors = {
  high: 'bg-red-500/20 text-red-400 border-red-500/30',
  medium: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  low: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
};

const categoryColors = {
  cfo: 'bg-blue-500/20 text-blue-400',
  zeronimo: 'bg-purple-500/20 text-purple-400',
  'ocean-beach': 'bg-cyan-500/20 text-cyan-400',
  social: 'bg-pink-500/20 text-pink-400',
  general: 'bg-slate-500/20 text-slate-400',
};

const categoryLabels = {
  cfo: '💰 CFO',
  zeronimo: '🍷 Zeronimo',
  'ocean-beach': '🌊 Ocean Beach',
  social: '📱 Social',
  general: '📋 General',
};

export function TaskList({ tasks, title, icon, emptyMessage = 'No tasks found' }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="rounded-2xl bg-slate-900/50 border border-slate-700/30 p-6">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-2xl">{icon}</span>
          <h3 className="text-lg font-bold text-white">{title}</h3>
        </div>
        <p className="text-slate-500 text-center py-8">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-slate-900/50 border border-slate-700/30 p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{icon}</span>
          <h3 className="text-lg font-bold text-white">{title}</h3>
        </div>
        <span className="text-sm text-slate-500">{tasks.length} tasks</span>
      </div>

      <div className="space-y-3">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="group bg-slate-800/50 hover:bg-slate-800 rounded-xl p-4 border border-slate-700/30 hover:border-slate-600/50 transition-all duration-200"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-slate-200 group-hover:text-white transition-colors truncate">
                  {task.title}
                </h4>
                <p className="text-sm text-slate-400 mt-1 line-clamp-2">
                  {task.description}
                </p>
              </div>
              <span className={`px-2 py-1 rounded-lg text-xs font-medium border ${priorityColors[task.priority]} shrink-0`}>
                {task.priority}
              </span>
            </div>
            
            <div className="flex items-center gap-2 mt-3">
              <span className={`px-2 py-0.5 rounded-md text-xs ${categoryColors[task.category]}`}>
                {categoryLabels[task.category]}
              </span>
              {task.completedAt && (
                <span className="text-xs text-slate-500">
                  Completed {new Date(task.completedAt).toLocaleDateString()}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
