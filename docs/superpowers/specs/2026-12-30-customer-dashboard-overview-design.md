# Customer Dashboard Overview Design

## Intent

Replace the customer `/dashboard` placeholder with the overview shown in Figma. Give customers a quick view of booking metrics, a payable outstanding invoice, active campaign progress, recent activity, and watched boards.

## Goals

- Use the dedicated customer dashboard API contracts from the current Swagger document.
- Reuse shared dashboard sections, metric cards, progress, loading, error, empty-state, and invoice dialog components where they fit.
- Keep dashboard activity navigation within the customer dashboard.
- Keep metrics simple, without admin comparison values.

## Non-goals

- Do not implement the upcoming campaign expiration card or its dialog yet.
- Do not add or change backend endpoints in this frontend repository.
- Do not expose a new booking or order detail route from dashboard activity.

## Constraints

- `GET /dashboard/me/stats` returns `totalBookings`, `activeCampaigns`, `pendingConfirmation`, and `completed`.
- `GET /dashboard/me/outstanding-payment` returns `{ outstandingPayment: null | { orderId, bookingRef, invoiceNumber, amount, bookingCount, dueAt, expiresInHours, otherOutstanding } }`. The API picks the newest payable order.
- `GET /dashboard/me/active-campaigns?page=1&limit=2` returns campaign entries with booking and order identifiers, progress, deployment label, and six stages.
- `GET /dashboard/me/activities?page=1&limit=4` returns the latest activity entries. The documented `VIEW_ORDER` entity ID is an order ID, while the booking detail route expects a booking ID; issue #93 tracks the backend contract follow-up. Do not route these entries to checkout.
- `GET /dashboard/me/invoices/{orderId}` and the existing `PaymentDetailsDialog` use the order ID. Reuse the dialog and its existing payment initialization behavior.
- The upcoming expiration endpoint exists but is intentionally unused in this phase.
- The watch board list is visible in the Figma dashboard and is backed by the existing customer watchlist integration.

## Approaches

1. **Use dedicated dashboard endpoints and existing shared UI (selected).** This matches Swagger and the design, avoids N+1 tracker requests, and uses established invoice/payment behavior.
2. **Assemble the overview from bookings, notifications, and watchlist queries.** Rejected because the API already provides purpose-built dashboard data and this would duplicate aggregation and activity mapping.
3. **Wait for a single new aggregate endpoint.** Rejected because the required dashboard endpoints already exist.

## Design

Add an `apps/web/features/overview` feature with focused API contracts, endpoint helpers, React Query hooks, and section components. Compose the page using the shared `DashboardPageHeader`, `DashboardSection` compound components, and shared state components. The outstanding-payment card opens `PaymentDetailsDialog` with the API-provided `orderId`. Active campaigns show the response progress and stage sequence. Recent activity uses the API-provided four newest items and dashboard-safe list destinations until the backend returns the booking identifier needed for detail navigation. Watched boards use the existing watchlist feature data and link to the watchlist page.

## Open question resolved by current scope

When an activity item has only an order ID, its action stays within the dashboard and falls back to the relevant booking or transaction list. A detail link can be added once the backend contract supplies an appropriate dashboard entity ID.
