# Admin subscriptions design

## Goal

Replace the admin Subscriptions placeholder with an API-backed subscriber management page that follows the existing admin feature structure and shared UI patterns.

## User experience

- Show Total, Active, and Expired subscriber metric cards; do not add charts.
- Show a searchable, status and subscribed-date filterable subscriber table with server pagination, loading, error, and empty states.
- Export a CSV through the shared export dialog, with subscriber scope, date range (all, last 7 days, last 30 days, custom), and account status options.
- Delete a subscriber through the shared confirmation dialog.
- Keep the existing public newsletter form and join endpoint unchanged; it is already connected.

## Architecture

Create `apps/admin/features/subscriptions` with feature-owned `components`, `columns`, `constants`, `hooks/queries`, `hooks/mutations`, `schemas`, `services`, and `utils` as needed. Keep the route page thin. Use shared `PaginatedResponse<T>`, DataTable, MetricCard, ExportDialog, DateRangeFilter, SelectField, ConfirmDialog, and existing API client. GET requests use TypeScript return types without runtime response parsing.

## API contract

- `GET /newsletters/admins/stats` returns total, active, and expired metric comparisons.
- `GET /newsletters/admins` accepts search, status, range or from/to, page, and limit; it returns the shared pagination envelope with subscriber rows.
- `GET /newsletters/admins/export` accepts search, status, range or from/to and returns CSV as a blob.
- `DELETE /newsletters/admins/{subscriberId}` removes a subscriber.

## Out of scope

No new public newsletter UI or API integration, charts, or changes to the backend contract.
