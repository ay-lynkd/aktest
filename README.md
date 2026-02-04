# BookAnySpace

A modern, universal physical-rental marketplace for booking any type of physical space — hotels, homes, coworking desks, shops, event venues, warehouses, parking, billboards, filming studios, and vacant land.

## Overview

BookAnySpace is built with a **marketplace + light SaaS control panel** approach — fast, data-driven, utility-first, and map-first. Unlike traditional travel-focused rental platforms, BookAnySpace treats all physical assets as first-class citizens with unified search, booking, and management experiences.

## Tech Stack

- **React 18** + **TypeScript**
- **Vite** - Fast build tooling
- **Tailwind CSS** - Utility-first styling
- **React Router DOM** - Client-side routing
- **TanStack Query (React Query)** - Data fetching & caching
- **Lucide React** - Icon library
- **date-fns** - Date utilities

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app will be available at `http://localhost:5173`

## Project Structure

```
src/
├── components/
│   ├── ui/           # Primitive UI components (Button, Input, Modal, etc.)
│   ├── domain/       # Asset-specific components (UniversalAssetCard, FilterPanel, etc.)
│   └── layout/       # Layout components (Header, Sidebar)
├── pages/            # Page components
├── data/             # Mock data and category configuration
├── types/            # TypeScript type definitions
├── utils/            # Utility functions
└── hooks/            # Custom React hooks
```

## Architecture

### Universal Asset Model

All listing UI is driven by a single normalized `Asset` model and a category config map. The UI renders different specs/fields based on `asset.type` without rewriting components.

```typescript
interface Asset {
  id: string;
  type: AssetType;  // HOTEL, HOME, COWORKING, SHOP, etc.
  title: string;
  location: Location;
  price: Price;
  specs: Record<string, string | number | boolean>;
  // ... other fields
}
```

### Category Configuration

Each asset type has a `CategoryConfig` that controls:
- Label, icon, and description
- Which fields appear on cards and detail pages
- Filter schema for search
- Unit options (hour/day/month)
- Whether enquiry or instant book is required

Example - Adding a new category:
```typescript
// In data/categoryConfig.ts
[AssetType.NEW_TYPE]: {
  type: AssetType.NEW_TYPE,
  label: 'New Type',
  icon: 'IconName',
  cardSpecFields: ['field1', 'field2'],
  detailSpecSections: [...],
  filterSchema: [...],
  // ... other config
}
```

### Component Architecture

**Principles:**
1. **Build components first, then pages** - No page-specific UI logic
2. **Config-driven rendering** - Different asset types render via config, not conditionals
3. **Loading + Empty + Error states** - Every page has all three states
4. **Responsive by default** - Mobile-first, all breakpoints considered

**Component Layers:**
1. **Primitives** (`components/ui/`) - Buttons, inputs, modals, etc.
2. **Domain** (`components/domain/`) - Asset-specific reusable components
3. **Layout** (`components/layout/`) - Header, sidebar, shell components
4. **Pages** (`pages/`) - Compose components, minimal logic

## Pages

| Page | Path | Description |
|------|------|-------------|
| Home | `/` | Discovery with hero search, categories, featured assets |
| Search | `/search` | Universal search with filters, grid/list/map views |
| Listing Detail | `/listing/:id` | Asset detail page with specs, booking card |
| Auth | `/auth` | Login/signup with social options |
| Dashboard | `/dashboard` | User overview with stats, bookings, enquiries |
| Bookings | `/bookings` | Booking history with status tabs |
| Saved | `/saved` | Saved spaces with category filter |
| Messages | `/messages` | Conversations with asset reference |
| Profile | `/profile` | User profile, verification, preferences |
| Help | `/help` | FAQ and support contact |

## Design System

### Colors

- **Neutral Base**: Charcoal/slate palette (`base-50` to `base-950`)
- **Accent**: Electric blue (`accent-500` to `accent-600`)
- **Semantic**: Success (green), Warning (amber), Error (red)

### Dark Mode

Dark mode is supported via CSS class strategy. Toggle adds/removes `.dark` class on `document.documentElement`.

CSS variables automatically adapt:
```css
:root {
  --bg-primary: #ffffff;
  --text-primary: #171717;
  /* ... */
}

.dark {
  --bg-primary: #0a0a0a;
  --text-primary: #fafafa;
  /* ... */
}
```

### Typography

- **Font**: Inter (Google Fonts)
- **Scale**: xs (12px), sm (14px), base (16px), lg (18px), xl (20px), 2xl (24px), etc.
- **Weights**: Regular (400), Medium (500), Semibold (600), Bold (700)

## Data & Mocking

All data is mocked in `data/mockAssets.ts` with 60+ assets across all 10 types:

- 6 Hotels
- 8 Homes
- 6 Coworking spaces
- 5 Shops
- 6 Event venues
- 5 Warehouses
- 5 Parking spaces
- 5 Billboards
- 5 Land plots
- 5 Studios

React Query simulates API calls with realistic delays (300-600ms).

## Responsive Behavior

| Breakpoint | Layout |
|------------|--------|
| Mobile (<640px) | Single column, bottom nav, drawers for filters |
| Tablet (640-1024px) | 2 columns, collapsible filters |
| Desktop (>1024px) | Full layout, sidebar filters, optional map split |

## Accessibility

- Keyboard navigation for all interactive elements
- Focus visible states
- ARIA labels on icon buttons
- Modal focus trapping
- Color contrast WCAG 2.1 AA compliant

## Performance

- Lazy loading for images (`loading="lazy"`)
- Skeleton loaders for all async content
- React Query caching
- Code splitting at route level
- Memoized heavy components

## License

MIT
