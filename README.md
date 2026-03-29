# ClubLens Public

ClubLens Public is a sanitized, public-safe snapshot of the ClubLens web application.  
It keeps the product shell, UI system, selected pages, project structure, and development narrative, while deliberately excluding proprietary matching logic, blindbox backend integration, automation scripts, and database migrations.

## Why This Repository Exists

The original internal workspace contains both showcase-friendly frontend code and implementation details that should not be exposed publicly, including:

- matching and ranking logic
- blindbox backend RPC integration
- database migration internals
- offline embedding backfill scripts
- sensitive environment-dependent automation

This public repository is meant for:

- portfolio / showcase use
- code structure review
- UI and frontend architecture reference
- product documentation sharing

## What Is Included

- Vite + React + TypeScript frontend scaffold
- Tailwind CSS based dark UI system
- layout shell, navigation, and card components
- About / Auth / Explore / Profile / Club Detail pages
- development log for the project evolution
- Vercel SPA fallback configuration

## What Is Intentionally Omitted

The following modules are not shipped in this public-safe snapshot:

- real Match pipeline
- real BlindBox pipeline
- vector generation / ranking internals
- Supabase SQL migrations
- embedding backfill scripts
- backend scoring adapters and private integration details

In this repository, `/match` and `/blindbox` are routed to placeholder pages that explain the omission instead of exposing the original implementation.

## Tech Stack

- React 19
- TypeScript
- Vite 7
- React Router 7
- Tailwind CSS 3
- Framer Motion
- Supabase JS client
- Lucide React

## Available Routes

| Route | Purpose |
| --- | --- |
| `/about` | public project introduction |
| `/explore` | club discovery UI |
| `/auth` | local mock auth screen |
| `/me` | profile page |
| `/club/:id` | club detail page |
| `/match` | redacted placeholder |
| `/blindbox` | redacted placeholder |

## Local Development

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

Build production bundle:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## Environment Variables

This public snapshot still keeps the lightweight Supabase client wrapper used by the safe pages.

Create a local `.env` if you want to run the included data-driven pages:

```bash
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Repository Structure

```text
ClubLens-public/
├─ src/
│  ├─ components/
│  ├─ context/
│  ├─ contexts/
│  ├─ lib/
│  ├─ pages/
│  ├─ router/
│  └─ views/
├─ README.md
├─ 开发行为记录.md
├─ vercel.json
└─ package.json
```

## Engineering Notes

- This repository favors public readability over feature completeness.
- Redacted modules are replaced with explicit placeholders instead of broken imports.
- The goal is to preserve architectural clarity while avoiding exposure of sensitive implementation details.

## Included Documentation

- [开发行为记录.md](./开发行为记录.md): chronological development notes from the original project process

## Deployment

The repository already contains a Vercel SPA fallback config:

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

## License

No explicit public license has been added yet.  
If this repository is intended for broader reuse, add a proper `LICENSE` file before distribution.
