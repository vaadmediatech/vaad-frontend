# Admin overview integration

## Intent and scope

Replace the admin overview previews with the five API-backed sections in the supplied dashboard design. Keep the existing dashboard shell and feature organization. Leave all changes uncommitted for review.

## Approach

Extend the current overview feature and shared UI components. Each section owns its React Query request and loading/error/empty states. Reuse createAuthenticatedApiClient from packages/auth with the app session callbacks. Feature API functions call that client; React Query hooks consume them. Existing auth handles tokens, renewal and normalized errors. Do not add overview Server Actions, auth guards, providers or a separate cancellation layer. The client refresh callback uses the existing renewSession through a thin auth action, so a rejected token is actually renewed. Do not extract an overview package or introduce a combined dashboard data hook.

## Contracts

The live Swagger describes direct JSON responses (no invented envelope):

- GET /dashboard/admins/summary: totalBillboards, activeCampaigns, pendingBookings, revenue, each { value, lastWeekValue, changePercent }; changePercent is null when lastWeekValue is zero.
- GET /dashboard/admins/booking-overview: { total, confirmed, pending, other }.
- GET /dashboard/admins/attention: { totalItems, items: [{ type, count }] }; totalItems counts rows, not the sum of counts. Types are PENDING_BOOKINGS, PAYMENTS_AWAITING_VERIFICATION, BOARD_APPROVALS.
- GET /dashboard/admins/deployments: pagination with bookingId, reference, campaignName, location, state, deploymentStatus, progress, updatedAt per row. Request page=1 and limit=6. Stages AWAITING_DEPLOYMENT, DISPATCH_TO_SITE, INSTALLATION_ONGOING, LIVE, COMPLETED. Use backend progress; do not infer percentages from stages.
- GET /dashboard/admins/activities: pagination with id, type, category, title, description, subDescription, status, entityType, entityId, createdAt. Supports category, type, status, search, from, to (exclusive), page and limit. Categories BOOKINGS_ORDERS, PAYMENT, BOARDS, OTHER; omit category for All.

Swagger lists six Admin Dashboard endpoints. The sixth, GET /dashboard/admins/bookings/stats, serves the Bookings & Orders page and is outside this overview.

Shared MetricComparison, PaginationParams and PaginatedResponse<T> belong in packages/types. Feature-specific responses and filters stay in overview. Swagger response schemas are examples, not generated DTO contracts; reflect only documented fields.

## Presentation and behavior

- Keep DashboardPageHeader, DashboardSection, Stat, DataTable, EmptyState, StatusBadge, Progress and Item primitives.
- Remove gallery, location, payment, confirmation, timeline preview sections and the unrelated extra boards empty panel from this page. Remove preview files only if unused elsewhere.
- Extract StatusIndicator from notification dots with round/square shapes, semantic color variants and sizes, following cva/data-slot conventions. Notifications and booking legends consume it. Avoid animation for ordinary chart legends.
- Compose attention rows using ItemGroup and a focused attention item component, with type-specific icon, copy and destination. Do not invent unsupported URL filters.
- Booking counts and proportionate confirmed/pending/other segments; handle total=0 without division errors. Reuse Progress and StatusIndicator. Do not invent unavailable status breakdowns for a report modal.
- Deployments show campaign, location, status and backend progress styled with semantic colors. View all points to the existing boards page and is hidden without records.
- Reuse Button composition for a small icon-plus-label action component, including links. Add board links to /board as requested in review; the existing catch-all adapter redirects this alias to /boards. Do not implement a new create-board form or migrate existing routes.
- Add skeletons matching each section and table geometry. Keep controls visible during table refetch; show section-level errors with retry; reuse the client’s existing toast handling without duplicate notifications.
- Activity uses server pagination/filtering, nuqs URL state and existing debounced search. Reset page on category/search/filter/page-size changes. Preserve records during same-key refetch; show a table skeleton for changed page/filter keys to prevent displaying the wrong result set.
- Eye actions show a read-only activity dialog. Domain detail routes remain pending; do not fabricate them.

## Constraints and validation

No auth redesign, new provider, business feature implementation, commits or PR. Preserve pre-existing AGENTS.md and route edits and the user's overview setup. Run lint/typecheck, exercise zero/null/empty/error/paginated cases and inspect the page responsively. Live authenticated integration requires an existing local session; never change accounts to test.

## Visual reference limitation

Figma get_design_context failed for the supplied node, then hit its Starter-plan tool limit. Use the user-provided screenshot and existing design tokens/components if approved; do not claim a Figma inspection or pixel-exact verification.

## Review refinements

- Use one shared shadcn date-range picker with two months. Store selected YYYY-MM-DD dates in nuqs activityFrom/activityTo. Translate the selected start to backend from (inclusive start of day) and the selected end to to (exclusive next day) with date-fns; backend parameter names stay unchanged.
- Move SectionError to packages/ui. Extract CampaignDeploymentItem within overview and use shared formatCurrency/formatNumber from packages/lib.
- Remove the dashboard catch-all route, including its /board alias. Planned navigation destinations are explicit in adminRoutes; their pages remain unimplemented and return 404 until built. No replacement placeholder routes.
