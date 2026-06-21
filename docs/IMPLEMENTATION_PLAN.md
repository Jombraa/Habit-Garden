# Implementation plan

## Phase 1 — foundation (complete)

- Responsive marketing, login placeholder, and app shell
- Interactive local Today prototype
- Garden journey, progress, and profile previews
- Shared design primitives, metadata, manifest, icons, tests, and CI

## Phase 2 — real domain model

Define recurrence, completion, streak, XP, level, plant stage, and unlock rules as tested domain functions. Add habit creation and editing with validation. Keep calculations deterministic and timezone-aware before adding storage.

## Phase 3 — authentication and persistence

Choose an authentication provider and relational datastore after documenting operational requirements. Add server-side authorisation, schema migrations, durable habits and completions, account deletion, and explicit loading/error states. Replace the login placeholder only when the full flow works.

## Phase 4 — resilient daily experience

Add optimistic completion, server reconciliation, date-boundary handling, empty states for real accounts, and transparent streak repair rules. Test Auckland and other timezone boundaries thoroughly.

## Phase 5 — progression and personalisation

Connect XP and plant growth to the domain model, add unlock inventory and appearance settings, then introduce opt-in browser notifications. Evaluate service-worker caching only after offline write conflicts have a defined product policy.

## Recommended next task

Implement and test the framework-independent habit recurrence and daily completion domain model, including timezone rules and forgiving streak behaviour, before selecting a database.
