/**
 * Ocean Beach Cafe Operations Module
 * 
 * Overview of cafe operations and events
 */

'use client';

import { OceanBeachEvent } from '@/lib/data/dashboard-data';

interface OceanBeachModuleProps {
  events: OceanBeachEvent[];
}

const eventTypeIcons = {
  tasting: '🍷',
  workshop: '🎓',
  popup: '🎪',
  private: '🤝',
};

const eventTypeLabels = {
  tasting: 'Tasting',
  workshop: 'Workshop',
  popup: 'Pop-up',
  private: 'Private Event',
};

const statusColors = {
  upcoming: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  ongoing: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  completed: 'bg-slate-500/20 text-slate-400 border-slate-500/30',
};

export function OceanBeachModule({ events }: OceanBeachModuleProps) {
  const upcomingEvents = events.filter(e => e.status === 'upcoming');
  const completedEvents = events.filter(e => e.status === 'completed');

  return (
    <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700/50 p-6 shadow-xl">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-xl">
            🌊
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Ocean Beach Cafe</h3>
            <p className="text-xs text-slate-400">Operations & Events</p>
          </div>
        </div>
        <div className="px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
          🏖️ San Francisco
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-slate-800/50 rounded-xl p-3 border border-slate-700/30 text-center">
          <p className="text-2xl font-bold text-cyan-400">{upcomingEvents.length}</p>
          <p className="text-xs text-slate-500 uppercase tracking-wider">Upcoming Events</p>
        </div>
        <div className="bg-slate-800/50 rounded-xl p-3 border border-slate-700/30 text-center">
          <p className="text-2xl font-bold text-emerald-400">
            {upcomingEvents.reduce((acc, e) => acc + (e.attendees || 0), 0)}
          </p>
          <p className="text-xs text-slate-500 uppercase tracking-wider">Expected Guests</p>
        </div>
      </div>

      {/* Events List */}
      <div>
        <h4 className="text-sm font-semibold text-slate-300 mb-3">Event Schedule</h4>
        <div className="space-y-3">
          {events.map((event) => (
            <div 
              key={event.id}
              className={`bg-slate-800/50 rounded-xl p-3 border border-slate-700/30 ${
                event.status === 'upcoming' ? 'border-l-4 border-l-cyan-400' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{eventTypeIcons[event.type]}</span>
                  <div>
                    <h5 className="font-semibold text-slate-200 text-sm">{event.title}</h5>
                    <p className="text-xs text-slate-500">
                      {new Date(event.date).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className={`px-2 py-0.5 rounded-md text-xs border ${statusColors[event.status]}`}>
                    {event.status}
                  </span>
                  {event.attendees && (
                    <span className="text-xs text-slate-500">
                      {event.attendees} guests
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Operational Highlights */}
      <div className="mt-6 pt-4 border-t border-slate-700/30">
        <h4 className="text-sm font-semibold text-slate-300 mb-3">Operational Highlights</h4>
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="text-cyan-400">✓</span> Premium NA supplier partnerships secured
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="text-cyan-400">✓</span> Weekend tasting experiences selling out
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="text-cyan-400">✓</span> Corporate event bookings increasing
          </div>
        </div>
      </div>
    </div>
  );
}
