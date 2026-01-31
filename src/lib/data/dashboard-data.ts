/**
 * NonAlcGod Mission Control Dashboard - Data Layer
 * 
 * This module provides mock data for the dashboard.
 * In production, this would connect to real APIs (Shopify, social media, etc.)
 */

// Types
export interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  status: 'active' | 'completed' | 'upcoming';
  category: 'cfo' | 'zeronimo' | 'ocean-beach' | 'social' | 'general';
  createdAt: string;
  completedAt?: string;
}

export interface FinancialMetrics {
  shopifyRevenue: number;
  monthlyGrowth: number;
  topProducts: { name: string; revenue: number }[];
  profitability: {
    grossMargin: number;
    netMargin: number;
    trend: 'up' | 'down' | 'stable';
  };
}

export interface ZeronimoProduct {
  id: string;
  name: string;
  origin: string;
  winery: string;
  rating: number;
  price: number;
  rarity: 'common' | 'limited' | 'rare';
  description: string;
}

export interface OceanBeachEvent {
  id: string;
  title: string;
  date: string;
  type: 'tasting' | 'workshop' | 'popup' | 'private';
  status: 'upcoming' | 'ongoing' | 'completed';
  attendees?: number;
}

export interface SocialMetrics {
  platform: string;
  followers: number;
  engagement: number;
  postsThisWeek: number;
  topPerformingPost?: {
    content: string;
    likes: number;
    shares: number;
  };
}

export interface ActiveStatus {
  currentActivity: string;
  location: string;
  focusArea: string;
  energyLevel: 'peak' | 'high' | 'steady' | 'recovery';
  lastUpdated: string;
}

// Mock Data
export const activeStatus: ActiveStatus = {
  currentActivity: "Deep work: Crafting the Q1 financial forecast for Ocean Beach Brands",
  location: "Mission Control HQ",
  focusArea: "CFO/CPA - Strategic Financial Planning",
  energyLevel: "peak",
  lastUpdated: new Date().toISOString(),
};

export const tasks: Task[] = [
  // Active Tasks
  {
    id: '1',
    title: 'Q1 Financial Forecast Review',
    description: 'Analyze revenue projections and cost structures for Ocean Beach Brands',
    priority: 'high',
    status: 'active',
    category: 'cfo',
    createdAt: '2026-01-30T08:00:00Z',
  },
  {
    id: '2',
    title: 'Zeronimo Century Blend Inventory Check',
    description: 'Verify stock levels for rare Century Blend allocation',
    priority: 'high',
    status: 'active',
    category: 'zeronimo',
    createdAt: '2026-01-30T09:00:00Z',
  },
  // Completed Tasks
  {
    id: '3',
    title: 'Social Media Content Calendar',
    description: 'Scheduled posts for the week highlighting ritual excellence',
    priority: 'medium',
    status: 'completed',
    category: 'social',
    createdAt: '2026-01-29T10:00:00Z',
    completedAt: '2026-01-30T14:00:00Z',
  },
  {
    id: '4',
    title: 'Ocean Beach Cafe Vendor Negotiations',
    description: 'Secured better terms with premium NA suppliers',
    priority: 'high',
    status: 'completed',
    category: 'ocean-beach',
    createdAt: '2026-01-28T11:00:00Z',
    completedAt: '2026-01-29T16:00:00Z',
  },
  {
    id: '5',
    title: 'Zeronimo Tasting Notes Update',
    description: 'Updated product descriptions with new flavor profiles',
    priority: 'medium',
    status: 'completed',
    category: 'zeronimo',
    createdAt: '2026-01-27T13:00:00Z',
    completedAt: '2026-01-28T10:00:00Z',
  },
  // Upcoming Tasks
  {
    id: '6',
    title: 'Investor Pitch Deck - Series A',
    description: 'Prepare presentation for potential investors in NA space',
    priority: 'high',
    status: 'upcoming',
    category: 'cfo',
    createdAt: '2026-01-31T08:00:00Z',
  },
  {
    id: '7',
    title: 'Instagram Live: Ritual Mastery',
    description: 'Host live session on creating high-performance evening rituals',
    priority: 'medium',
    status: 'upcoming',
    category: 'social',
    createdAt: '2026-02-01T19:00:00Z',
  },
  {
    id: '8',
    title: 'Ocean Beach Cafe Weekend Event Planning',
    description: 'Coordinate with team for upcoming tasting event',
    priority: 'medium',
    status: 'upcoming',
    category: 'ocean-beach',
    createdAt: '2026-02-02T10:00:00Z',
  },
  {
    id: '9',
    title: 'Zeronimo New Release Research',
    description: 'Evaluate potential new additions to the portfolio',
    priority: 'low',
    status: 'upcoming',
    category: 'zeronimo',
    createdAt: '2026-02-03T14:00:00Z',
  },
];

export const financialMetrics: FinancialMetrics = {
  shopifyRevenue: 127500,
  monthlyGrowth: 23.5,
  topProducts: [
    { name: 'Zeronimo Leonis Blend', revenue: 45000 },
    { name: 'Zeronimo Century Blend', revenue: 32000 },
    { name: 'OB Cafe Merchandise', revenue: 18500 },
  ],
  profitability: {
    grossMargin: 68.5,
    netMargin: 24.3,
    trend: 'up',
  },
};

export const zeronimoProducts: ZeronimoProduct[] = [
  {
    id: '1',
    name: 'Leonis Blend',
    origin: 'Austria',
    winery: 'Heribert Bayer',
    rating: 98,
    price: 89,
    rarity: 'limited',
    description: 'The flagship expression. 98-point rated non-alcoholic wine from the legendary Heribert Bayer winery.',
  },
  {
    id: '2',
    name: 'Century Blend',
    origin: 'Austria',
    winery: 'Heribert Bayer',
    rating: 96,
    price: 150,
    rarity: 'rare',
    description: 'Ultra-limited release. Only 100 bottles per vintage. The pinnacle of NA craftsmanship.',
  },
  {
    id: '3',
    name: 'Ritual Rosé',
    origin: 'Austria',
    winery: 'Heribert Bayer',
    rating: 94,
    price: 65,
    rarity: 'common',
    description: 'Perfect for sunset rituals. Crisp, elegant, and endlessly drinkable.',
  },
];

export const oceanBeachEvents: OceanBeachEvent[] = [
  {
    id: '1',
    title: 'Weekend Tasting Experience',
    date: '2026-02-07T18:00:00Z',
    type: 'tasting',
    status: 'upcoming',
    attendees: 45,
  },
  {
    id: '2',
    title: 'Ritual Workshop: Morning Mastery',
    date: '2026-02-14T09:00:00Z',
    type: 'workshop',
    status: 'upcoming',
    attendees: 20,
  },
  {
    id: '3',
    title: 'Private Corporate Event',
    date: '2026-01-25T19:00:00Z',
    type: 'private',
    status: 'completed',
    attendees: 35,
  },
];

export const socialMetrics: SocialMetrics[] = [
  {
    platform: 'Instagram',
    followers: 45200,
    engagement: 4.8,
    postsThisWeek: 12,
    topPerformingPost: {
      content: 'The ritual is the reward. 🍷✨ #NonAlcGod #RitualOverRoutine',
      likes: 2340,
      shares: 156,
    },
  },
  {
    platform: 'TikTok',
    followers: 28900,
    engagement: 8.2,
    postsThisWeek: 8,
    topPerformingPost: {
      content: 'POV: You discovered the best NA wine in the world',
      likes: 15600,
      shares: 890,
    },
  },
  {
    platform: 'YouTube',
    followers: 12500,
    engagement: 6.5,
    postsThisWeek: 2,
  },
];

// Helper functions
export const getActiveTasks = () => tasks.filter(t => t.status === 'active');
export const getCompletedTasks = () => tasks.filter(t => t.status === 'completed').sort((a, b) => 
  new Date(b.completedAt || 0).getTime() - new Date(a.completedAt || 0).getTime()
);
export const getUpcomingTasks = () => tasks.filter(t => t.status === 'upcoming').sort((a, b) => 
  new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
);
export const getTasksByCategory = (category: Task['category']) => tasks.filter(t => t.category === category);
