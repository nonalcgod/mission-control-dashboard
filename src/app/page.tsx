/**
 * NonAlcGod Mission Control Dashboard
 * 
 * The central command center for Joshua James - The Pioneer
 * Making 100 million people aware of high-performance non-alcoholic rituals
 */

import {
  ActiveStatus,
  TaskList,
  FinancialModule,
  ZeronimoModule,
  OceanBeachModule,
  SocialModule,
} from '@/components/dashboard';

import {
  activeStatus,
  getActiveTasks,
  getCompletedTasks,
  getUpcomingTasks,
  financialMetrics,
  zeronimoProducts,
  oceanBeachEvents,
  socialMetrics,
} from '@/lib/data/dashboard-data';

export default function MissionControl() {
  const activeTasks = getActiveTasks();
  const completedTasks = getCompletedTasks();
  const upcomingTasks = getUpcomingTasks();

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800/50 bg-slate-900/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 via-orange-500 to-red-500 flex items-center justify-center text-2xl shadow-lg shadow-orange-500/20">
                👑
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-amber-200 via-orange-200 to-amber-400 bg-clip-text text-transparent">
                  NonAlcGod
                </h1>
                <p className="text-xs text-slate-400 uppercase tracking-wider">Mission Control Dashboard</p>
              </div>
            </div>
            <div className="hidden sm:flex items-center gap-6">
              <div className="text-right">
                <p className="text-xs text-slate-500 uppercase tracking-wider">Mission</p>
                <p className="text-sm font-semibold text-slate-300">100M Aware</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500 uppercase tracking-wider">Status</p>
                <p className="text-sm font-semibold text-emerald-400">⚡ Peak Performance</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Mission Statement */}
        <div className="mb-8 text-center">
          <p className="text-lg text-slate-400 italic">
            &ldquo;Ritual over routine. Excellence over excess. Clarity over cloudiness.&rdquo;
          </p>
        </div>

        {/* Active Status - Full Width */}
        <section className="mb-8">
          <ActiveStatus status={activeStatus} />
        </section>

        {/* Task Management Grid */}
        <section className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl">🎯</span>
            <h2 className="text-xl font-bold text-white">Task Command Center</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <TaskList 
              tasks={activeTasks} 
              title="Active Now" 
              icon="⚡"
              emptyMessage="No active tasks - time to create!"
            />
            <TaskList 
              tasks={completedTasks} 
              title="Recently Completed" 
              icon="✅"
              emptyMessage="No completed tasks yet"
            />
            <TaskList 
              tasks={upcomingTasks} 
              title="Up Next" 
              icon="📋"
              emptyMessage="No upcoming tasks planned"
            />
          </div>
        </section>

        {/* Specialization Modules Grid */}
        <section>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl">🚀</span>
            <h2 className="text-xl font-bold text-white">Specialization Insights</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FinancialModule metrics={financialMetrics} />
            <ZeronimoModule products={zeronimoProducts} />
            <OceanBeachModule events={oceanBeachEvents} />
            <SocialModule metrics={socialMetrics} />
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-800/50 mt-12 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-500">
              NonAlcGod Mission Control • Built for The Pioneer
            </p>
            <p className="text-xs text-slate-600">
              Making 100 million people aware of high-performance non-alcoholic rituals
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
