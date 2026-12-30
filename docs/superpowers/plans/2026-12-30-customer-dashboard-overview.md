# Customer Dashboard Overview Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the customer dashboard placeholder with a data-backed overview that matches the approved Figma sections and Swagger contracts.

**Architecture:** Add a focused customer overview feature under `apps/web/features/overview`. Its API helpers and React Query hooks own the customer dashboard endpoints; section components compose those hooks with shared UI, existing payment dialog, and watchlist integration. Keep the route page thin.

**Tech Stack:** Next.js 16, React, TanStack Query, `@vaad/ui`, existing customer payment and watchlist features.

**Spec:** `docs/superpowers/specs/2026-12-30-customer-dashboard-overview-design.md`

## Global Constraints

- Use the customer dashboard endpoint contracts documented in Swagger.
- Do not add metric comparison values.
- Do not implement the upcoming campaign expiration card or dialog.
- Do not route recent activity outside the dashboard.
- Pass the outstanding payment `orderId` to `PaymentDetailsDialog`.
- Reuse shared dashboard section and state components.
- Preserve the existing watchlist implementation.

## Review Focus

- A missing outstanding payment hides that section; loading and errors stay local to their section.
- Activity items with an order ID never treat it as a booking ID and do not leave the dashboard.
- Active campaign stage count and labels come from the API response rather than duplicated assumptions.
- Dashboard empty states do not suppress unrelated sections.
- The invoice dialog opens with the correct order ID and keeps its existing payment flow.

---

### Task 1: Add customer dashboard API contracts and queries

**Files:**

- Create: `apps/web/features/overview/types.ts`
- Create: `apps/web/features/overview/services/endpoints.ts`
- Create: `apps/web/features/overview/services/api.ts`
- Create: `apps/web/features/overview/constants/queries.ts`
- Create: `apps/web/features/overview/hooks/queries/use-customer-overview.ts`

**Interfaces:**

- Consumes: `apiClient`, `PaginatedResponse<T>`, Swagger’s customer dashboard responses.
- Produces: typed queries for stats, outstanding payment, active campaigns (`page=1, limit=2`), and recent activity (`page=1, limit=4`).

- [ ] Define response types once in `types.ts`, including all active campaign stage fields and activity action/entity fields.
- [ ] Add exact endpoint paths and API functions for `/dashboard/me/stats`, `/outstanding-payment`, `/active-campaigns`, and `/activities`.
- [ ] Add separate query keys and hooks so each overview section can load and fail independently.
- [ ] Run `pnpm --filter web typecheck`.

### Task 2: Build the overview stats and outstanding payment sections

**Files:**

- Create: `apps/web/features/overview/components/overview-metrics.tsx`
- Create: `apps/web/features/overview/components/outstanding-payment.tsx`
- Create: `apps/web/features/overview/components/overview-skeletons.tsx`
- Modify: `apps/web/app/(site)/(dashboard)/dashboard/page.tsx`

**Interfaces:**

- Consumes: Task 1 query hooks, shared dashboard and metric components, `PaymentDetailsDialog`, authenticated user ID.
- Produces: overview header, four metric cards, and an outstanding-payment card with invoice dialog.

- [ ] Render the four stats without comparison props and use the shared metric skeleton and section error patterns.
- [ ] Render the outstanding card only when `outstandingPayment` is non-null; show the returned booking reference, amount, and expiry.
- [ ] Open `PaymentDetailsDialog` with the returned `orderId`; retain its invoice download and Paystack behavior.
- [ ] Replace the route’s `DashboardHome` placeholder with the overview composition.
- [ ] Run `pnpm --filter web typecheck`.

### Task 3: Build active campaigns and recent activity sections

**Files:**

- Create: `apps/web/features/overview/components/active-campaigns.tsx`
- Create: `apps/web/features/overview/components/active-campaign-item.tsx`
- Create: `apps/web/features/overview/components/recent-activity.tsx`
- Create: `apps/web/features/overview/components/recent-activity-item.tsx`

**Interfaces:**

- Consumes: Task 1 campaign and activity hooks, shared `Progress`, `StatusBadge`, `ItemGroup`/`Item`, existing dashboard routes.
- Produces: Figma-matched campaign progress cards and four latest activity rows with dashboard-safe list actions.

- [ ] Render the campaign response’s progress and all returned stages with their states and labels; link “View all” to customer bookings.
- [ ] Render the four recent activities using their API title, message, and timestamp.
- [ ] Route order-based booking and payment activities to the customer bookings or transaction list according to category; never pass an order ID to a booking detail route.
- [ ] Add independent loading, error, and empty states to both sections.
- [ ] Run `pnpm --filter web typecheck`.

### Task 4: Compose the customer overview with watched boards

**Files:**

- Create: `apps/web/features/overview/components/overview.tsx`
- Create: `apps/web/features/overview/components/watch-board-list.tsx`
- Modify: `apps/web/app/(site)/(dashboard)/dashboard/page.tsx` if not completed in Task 2.

**Interfaces:**

- Consumes: Tasks 1–3, existing `useWatchlist`, and shared `DashboardSection` components.
- Produces: responsive overview composition matching Figma, including watched board list and section links.

- [ ] Compose metrics, outstanding payment, active campaigns, recent activity, and watch board list using the Figma’s responsive column layout.
- [ ] Show a compact first-page watch board list and a link to the full watchlist; reuse the existing watchlist query rather than creating another API contract.
- [ ] Confirm upcoming campaign expiration UI remains absent.
- [ ] Run root `pnpm format:check`, `pnpm lint`, `pnpm typecheck`, and `git diff --check`.
- [ ] Inspect the rendered `/dashboard` page at desktop and narrow viewport sizes when the local app is available.
