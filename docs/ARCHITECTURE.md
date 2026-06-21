# Architecture

## Current shape

Habit Garden uses the Next.js App Router with TypeScript and Tailwind CSS. Route files and static presentation remain Server Components by default. Client boundaries are limited to the active navigation and Today’s local completion state.

```text
src/
  app/                 Route layouts, pages, metadata, manifest
  components/
    brand/             Original identity marks
    companion/         Pip reaction presentation
    garden/            Plant progression UI
    habits/            Habit-specific UI
    layout/            App chrome
    navigation/        Responsive navigation
    stats/             Progress summaries
    ui/                Small reusable primitives
  lib/                 Typed prototype data
  types/               Domain types
```

## State and data

Prototype data is exported from `src/lib/mock-data.ts`. `TodayScreen` owns ephemeral habit state; refreshing intentionally restores the mock data. No component implies that data is saved.

When persistence is introduced, keep the UI’s typed domain model independent from the storage vendor. Server Actions or route handlers should validate requests, authorise access on the server, and return narrow view models. Optimistic completion can remain local while reconciliation happens at the boundary.

## Styling

Tailwind v4 is available, while the branded system is expressed through semantic CSS custom properties and purposeful component classes in `globals.css`. This keeps the prototype fast to iterate without adopting a large component dependency. If the stylesheet grows substantially, split it by stable feature boundary without changing token ownership.

## Progressive web app

The app exports Next.js metadata, viewport configuration, and a manifest with original SVG icons. It remains an ordinary website. A service worker, background sync, and offline mutation queue are intentionally deferred until data semantics exist.

## Security boundary

There are no credentials or production integrations. Future authentication and data access must execute on the server, enforce ownership for every habit, avoid secrets in `NEXT_PUBLIC_*`, validate untrusted values, and use secure cookie defaults.
