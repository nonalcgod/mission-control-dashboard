# 🍷 NonAlcGod Mission Control Dashboard

> *"Ritual over routine. Excellence over excess. Clarity over cloudiness."*

The central command center for Joshua James — **The Pioneer** of the alcohol-free revolution. This dashboard supports the mission to make **100 million people** aware of high-performance non-alcoholic rituals.

![Dashboard Preview](https://via.placeholder.com/800x400/0f172a/f59e0b?text=NonAlcGod+Mission+Control)

## 🎯 Mission

NonAlcGod Mission Control is a lucid, sharp, and quick-witted interface designed to embody the spirit of clarity and high energy. Just like the benefits of a clear mind, this dashboard provides:

- **Real-time status tracking** of current activities and focus areas
- **Task management** with active, completed, and upcoming task views
- **Financial oversight** for Ocean Beach Brands (Shopify revenue, profitability)
- **Product expertise** hub for Zeronimo wines
- **Operations dashboard** for Ocean Beach Cafe
- **Social media growth** metrics and engagement tracking

## 🚀 Quick Start

### Prerequisites

- [Bun](https://bun.sh) installed (`curl -fsSL https://bun.sh/install | bash`)
- Node.js 20+ (for compatibility)

### Installation

```bash
# Install dependencies
bun install

# Start development server
bun dev
```

The dashboard will be available at `http://localhost:3000`

### Build for Production

```bash
# Create optimized production build
bun build

# The static export will be in the `dist/` directory
```

## 🏗️ Architecture

```
/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/dashboard/      # API endpoints
│   │   │   └── route.ts        # Dashboard data API
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Main dashboard
│   │   └── globals.css         # Global styles
│   ├── components/
│   │   └── dashboard/          # Dashboard components
│   │       ├── ActiveStatus.tsx    # Live status display
│   │       ├── TaskList.tsx        # Task management
│   │       ├── FinancialModule.tsx # CFO/CPA insights
│   │       ├── ZeronimoModule.tsx  # Product expertise
│   │       ├── OceanBeachModule.tsx # Cafe operations
│   │       └── SocialModule.tsx    # Social media metrics
│   └── lib/
│       └── data/
│           └── dashboard-data.ts   # Mock data & types
├── next.config.ts              # Next.js configuration
├── package.json                # Dependencies
└── README.md                   # This file
```

## 📊 Dashboard Features

### Active Status Display
- Real-time activity tracking
- Energy level indicators (Peak, High, Steady, Recovery)
- Location and focus area display

### Task Command Center
- **Active Tasks**: Currently in progress
- **Completed Tasks**: Recently finished with timestamps
- **Upcoming Tasks**: Prioritized roadmap

### Specialization Modules

#### 💰 CFO/CPA - Financial Oversight
- Shopify revenue tracking
- Profitability metrics (gross & net margins)
- Top revenue-driving products
- Monthly growth indicators

#### 🍷 Zeronimo - Product Expertise
- Product catalog with ratings and pricing
- Core truth points (Austrian origin, Heribert Bayer winery)
- Rarity indicators (Common, Limited, Rare)
- Leonis Blend (98-point) & Century Blend highlights

#### 🌊 Ocean Beach Cafe - Operations
- Event schedule and management
- Attendee tracking
- Operational highlights
- Venue status

#### 📱 Social Media - Growth Lead
- Multi-platform metrics (Instagram, TikTok, YouTube)
- Follower counts and engagement rates
- Top-performing content highlights
- Weekly posting activity

## 🔌 API Endpoints

### GET `/api/dashboard`

Returns complete dashboard data:

```json
{
  "activeStatus": { ... },
  "tasks": {
    "active": [ ... ],
    "completed": [ ... ],
    "upcoming": [ ... ]
  },
  "financials": { ... },
  "zeronimo": [ ... ],
  "oceanBeach": [ ... ],
  "social": [ ... ],
  "timestamp": "2026-01-31T..."
}
```

## 🎨 Design Philosophy

The dashboard embodies the NonAlcGod persona:

- **High Vibration**: Energetic colors, smooth animations, celebratory tone
- **Clarity**: Clean layouts, intuitive navigation, clear data visualization
- **Excellence**: Premium styling, attention to detail, professional polish
- **Ritual-Focused**: Language and imagery that celebrates non-alcoholic excellence

## 🛠️ Development

### Commands

| Command | Purpose |
|---------|---------|
| `bun install` | Install dependencies |
| `bun dev` | Start development server |
| `bun build` | Create production build |
| `bun lint` | Run ESLint |
| `bun typecheck` | Run TypeScript type checking |

### Code Quality

- **TypeScript**: Strict mode enabled for type safety
- **ESLint**: Configured with Next.js recommended rules
- **Tailwind CSS**: Utility-first styling with custom design tokens

## 📝 Data Layer

Currently using mock data in [`src/lib/data/dashboard-data.ts`](src/lib/data/dashboard-data.ts). To integrate real APIs:

1. Replace mock data functions with API calls
2. Update types to match real data structures
3. Add error handling and loading states
4. Implement data refresh mechanisms

## 🚢 Deployment

The project is configured for static export:

```bash
bun build
```

The `dist/` folder contains the static files ready for deployment to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting provider

## 🎉 The Mission Continues

This dashboard is more than a tool—it's a statement. A declaration that non-alcoholic rituals deserve the same attention, sophistication, and celebration as their alcoholic counterparts.

**To clarity. To excellence. To the ritual.**

---

*Built with ⚡ by the NonAlcGod team for The Pioneer.*
