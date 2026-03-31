# Chat Assist — Replit Project Guide

## Overview

Chat Assist is a **static, clickable React prototype** for a healthcare enterprise SaaS product. It is portfolio work with no backend, no authentication, and no real API calls. All data is hardcoded as mock JSON. The app simulates a multi-screen healthcare communication platform where administrators can manage patient conversations, deploy chat workflows, and build conversation flows.

**Key screens:**
- `PracticeView` — practice-level conversation management
- `EnterpriseAdmin` — enterprise-wide admin dashboard
- `DeployOverview` / `DeployConfirm` — workflow deployment flow
- `BuilderStep1` / `BuilderStep2` / `BuilderCanvas` — conversation flow builder

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend — React + Vite + TypeScript

- **Framework:** React 18 with TypeScript
- **Bundler:** Vite (port 5000, host 0.0.0.0 for Replit compatibility)
- **Routing:** React Router v6 (route-based navigation, each screen = one route)
- **Styling:** Tailwind CSS v3 with a custom color palette and Inter font from Google Fonts
- **Entry point:** `src/index.tsx` → `src/App.tsx`

### Directory Structure

```
src/
  App.tsx          — Route definitions
  index.tsx        — React root mount
  index.css        — Tailwind directives + global body styles
  screens/         — One component per full-page view
  components/      — Shared/reusable UI components
  data/            — Hardcoded mock JSON (e.g., conversations.js)
```

### Routing Pattern

All routes are defined in `App.tsx`. The root `/` redirects to `/practice`. Each screen is a self-contained component imported from `src/screens/`.

### Styling Decisions

Tailwind is extended with a custom design system matching exact enterprise SaaS specs:

| Token | Value | Purpose |
|---|---|---|
| `ca-bg` | `#3a3a3a` | Main background |
| `ca-sidebar` | `#545454` | Sidebar/secondary areas |
| `ca-hover` | `#656565` | Active/hover states |
| `ca-blue` | `#6699ff` | Primary action color |
| `ca-panel` | `#eff4ff` | Card/panel backgrounds |
| `ca-text` | `#ffffff` | Primary text |
| `ca-text-secondary` | `#e0e3e8` | Secondary text |

- Font: Inter (loaded via Google Fonts in `index.html`)
- Base font size: 13px (compact enterprise density)
- Border radius: 4px (sharp, not consumer-rounded)
- Tables: compact with hover highlights

### Data Layer

All data lives in `src/data/` as plain JavaScript files exporting mock arrays/objects. No database, no API calls, no state management library. Data is imported directly into screen components.

## External Dependencies

| Dependency | Purpose |
|---|---|
| React 18 | UI library |
| React Router v6 | Client-side routing |
| Tailwind CSS v3 | Utility-first styling |
| Vite | Dev server and build tool |
| TypeScript | Type safety |
| PostCSS + Autoprefixer | CSS processing for Tailwind |
| Google Fonts (Inter) | Typography — loaded via CDN link in `index.html` |

**No backend dependencies. No database. No auth. No external API calls.**