# Admin Overview Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Leave changes uncommitted for user review.

**Goal:** Replace overview demo content with the five authenticated dashboard API sections.

**Architecture:** Feature-owned endpoints and API functions using the existing authenticated API client, consumed by independent React Query hooks. Shared type-only contracts and focused UI parts; nuqs owns activity controls.

**Tech Stack:** Next.js, TypeScript, React Query, nuqs, Base UI/shadcn, Axios.

**Spec:** docs/superpowers/specs/2026-12-17-admin-overview-design.md

## Global Constraints

- Follow AGENTS.md and installed Next.js documentation.
- Preserve user changes; no commits, PR or auth redesign.
- No speculative feature packages, providers, routes or API contracts.

## Review Focus

- Null changePercent must not become a misleading zero-percent comparison.
- Empty booking totals must not produce invalid bar widths.
- Failed sections must not conceal successful sections.
- URL search/filter/category/page changes must request the correct server page.
- Add board links to /board as requested; do not build a new board flow.

## Task 1: Types and data fetching

- [x] Add MetricComparison, PaginationParams and PaginatedResponse<T> to packages/types and export them.
- [x] Define documented overview responses in feature types.ts; export the five overview endpoints from the feature endpoint index. Swagger has six Admin Dashboard endpoints; bookings/stats belongs to Bookings & Orders and is outside this page.
- [x] Connect the app to the existing createAuthenticatedApiClient with its session callbacks; reuse this client in feature services/api.ts. No new auth logic, guards, Server Actions or providers.
- [x] Add reusable constants/queries.ts keys and individual hooks/queries for all five endpoints. Reuse the client’s existing token, renewal and error handling.
- [x] Confirm the UI receives the documented response fields and sends its pagination/filter values correctly.

## Task 2: Shared UI and page cleanup

- [x] Extract StatusIndicator with cva variants, round/square shapes, sizes and colocated exported props; reuse in notification dots.
- [x] Add a focused icon-and-label button using existing Button render composition for link/action use.
- [x] Point Add board to /board.
- [x] Remove unrelated overview preview rendering and delete only unused preview modules.
- [x] Check notification appearance and accessibility, indicator shapes/sizes and responsive action layout.

## Task 3: Summary, booking, attention and deployment sections

- [x] Implement each section independently with existing Stat/DashboardSection/EmptyState primitives and query hooks.
- [x] Compose attention list using ItemGroup and focused item rows.
- [x] Render progress and booking legend from documented values with semantic colors; handle zero totals and null comparisons.
- [x] Add section-shaped skeletons and local retry states; hide deployment View all without records.
- [x] Verify fixture states for populated, zero, empty and failed responses, including independent section failures.

## Task 4: Activity table and verification

- [x] Replace mock Activity columns/records with backend row contracts and server-side DataTable integration.
- [x] Use nuqs controls, existing debounce and server pagination; map supported category/status filters without inventing values.
- [x] Add table-shaped skeletons and keep filter controls mounted on refetch.
- [x] Verify pagination/search/category/filter transitions and supported action destinations; avoid fabricated entity URLs.
- [x] Run pnpm lint and pnpm typecheck; fix errors and inspect responsive UI with an existing session when available.
- [x] Review the final diff and report remaining route/backend limitations. Leave changes uncommitted.

## Implementation notes

- Retries are disabled in the shared QueryClient defaults, as requested.
- Temporary validation tests were removed after passing.
- The existing auth renewal function is exposed through a thin auth action for the authenticated client refresh callback; no new guard or renewal implementation.
- `/board` redirects to the existing `/boards` page. No create form is implemented.
- Activity eye actions show read-only activity details while domain detail pages are pending.
- Changed filter/page requests use table skeletons to avoid showing records from the wrong result set.
- Local browser was unavailable; live authenticated and visual verification remain pending.

## Deferred validation

Populated mobile and live response validation are deferred until backend CORS and real data are available. Track remaining acceptance checks in [the integration backlog](../../backlog.md). Basic error-state layout guards are included; this is not a completed responsive audit.
