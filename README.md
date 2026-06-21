# Habit Garden

Habit Garden is a mobile-first, forgiving habit tracker where everyday effort grows a cosy digital garden. This repository currently contains the polished visual foundation: a public landing page, a non-functional login preview, and four prototype app screens backed by typed local mock data.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). No environment variables are required for the prototype.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start local development |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Check TypeScript without emitting files |
| `npm test` | Run the Vitest suite once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |

## Routes

- `/` — marketing landing page
- `/login` — authentication visual placeholder
- `/app/today` — interactive daily habit prototype
- `/app/journey` — plant and garden progression
- `/app/progress` — weekly, monthly, and all-time progress
- `/app/profile` — profile and settings preview

## Stack

Next.js App Router, React, TypeScript, Tailwind CSS, Lucide icons, Vitest, React Testing Library, and jsdom. Server Components are the default; only navigation state and habit interactions are client-side.

## Project status

Authentication, storage, notifications, and account settings are intentionally not connected. See [the implementation plan](docs/IMPLEMENTATION_PLAN.md) for the recommended sequence and [AGENTS.md](AGENTS.md) for contribution rules.
