/**
 * NonAlcGod Mission Control Dashboard - API Routes
 * 
 * RESTful endpoints for dashboard data
 */

import { NextResponse } from 'next/server';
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

export const dynamic = 'force-static';

export async function GET() {
  try {
    const dashboardData = {
      activeStatus,
      tasks: {
        active: getActiveTasks(),
        completed: getCompletedTasks(),
        upcoming: getUpcomingTasks(),
      },
      financials: financialMetrics,
      zeronimo: zeronimoProducts,
      oceanBeach: oceanBeachEvents,
      social: socialMetrics,
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(dashboardData);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch dashboard data' },
      { status: 500 }
    );
  }
}
