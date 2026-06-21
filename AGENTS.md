# Habit Garden agent guide

These instructions apply to every future Codex task in this repository.

## Structure and tooling

- Use npm and commit `package-lock.json`. Do not introduce another package manager.
- Application routes live in `src/app`; reusable UI lives in `src/components`; shared typed data and helpers live in `src/lib`; domain types live in `src/types`; public assets live in `public`; product and technical decisions live in `docs`.
- Prefer Server Components. Add `"use client"` only at the smallest boundary that needs state, effects, browser APIs, or client navigation hooks.
- Use `@/*` imports for code under `src`.

## Required commands

- Development: `npm run dev`
- Lint: `npm run lint`
- TypeScript: `npm run typecheck`
- Tests: `npm test`
- Production build: `npm run build`

Run lint, typecheck, tests, and build before declaring implementation work complete.

## Product and UI rules

- Design mobile-first and verify layouts from approximately 320px through desktop widths.
- Maintain a comfortable desktop experience without stretching narrow app content across the viewport.
- Use semantic CSS variables from `globals.css`; do not scatter raw brand colours through components.
- Preserve the original cosy garden identity. Do not copy another product’s mascot, wording, palette, layouts, sounds, or proprietary assets.
- Keep interactions encouraging and forgiving. Never shame users for incomplete or missed habits.
- Use Lucide for ordinary interface icons and original CSS/SVG for branded artwork.

## Accessibility

- Use semantic HTML and native interactive elements.
- All controls must be keyboard operable, visibly focused, and at least 44×44 CSS pixels where touched on mobile.
- Label form fields. Give icon-only controls accessible names. Hide decorative icons from assistive technology.
- Progress visuals need programmatic values and meaningful text equivalents.
- Maintain WCAG AA contrast and respect `prefers-reduced-motion`.

## Testing expectations

- Add or update tests for user-visible behaviour and accessibility contracts, not implementation details.
- Use React Testing Library queries that reflect how a user or assistive technology finds content.
- Every bug fix should include a regression test when practical.
- Do not reduce coverage by deleting meaningful assertions to make CI pass.

## Naming and code conventions

- Use kebab-case filenames (`habit-card.tsx`) and PascalCase exported React components (`HabitCard`).
- Use camelCase for functions and variables, and descriptive domain names over abbreviations.
- Keep component props explicitly typed and responsibilities narrow. Avoid speculative abstractions.
- Keep route-specific interactive components beside their route; promote them only when reused.

## Environment and security

- Document public configuration in `.env.example`; keep it safe and non-secret.
- Store local secrets only in ignored `.env.local`. Never commit credentials, tokens, private keys, passwords, or production connection strings.
- Never expose server credentials through `NEXT_PUBLIC_*`, client bundles, logs, screenshots, tests, or error messages.
- Validate untrusted input at system boundaries. Apply least privilege to future database and authentication integrations.
- Do not present mock authentication, payments, notifications, or persistence as functional production features.

## Architecture stability

Do not replace working architecture, framework choices, styling strategy, state model, or test stack without a clear technical reason documented in the pull request and, when significant, in `docs/ARCHITECTURE.md`. Prefer incremental, reversible changes.

## Definition of done

A task is done when the requested behaviour is implemented; mobile and desktop states are polished; accessibility requirements are met; relevant tests are added; lint, typecheck, tests, and production build pass; documentation and `.env.example` are updated when contracts change; no secrets or copied assets are introduced; and limitations are stated honestly.
