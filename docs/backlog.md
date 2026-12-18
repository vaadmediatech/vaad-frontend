# Integration backlog

## Admin overview: populated mobile review

Status: deferred until real dashboard data is available, as agreed on December 17, 2026.

### Prerequisite

- [ ] Backend CORS must allow the admin origin, including `http://localhost:3001`. Browser requests currently fail because the preflight response omits `Access-Control-Allow-Origin` for this origin.
- [ ] Confirm the five overview response shapes against live authenticated responses. Do not substitute preview records and call the integration verified.

### Review when populated

Check 320, 375, 390 and 430px phones, short landscape screens, tablet and desktop:

- [ ] Metric cards: large counts, positive/negative/null comparisons and formatted revenue must fit without clipping.
- [ ] Booking summary and donut: zero counts, uneven segments, large center totals, tooltip visibility and readable legends.
- [ ] Attention list: long descriptions, large counts, wrapping and comfortable touch targets.
- [ ] Deployment list: long campaign/location names, every status badge and progress values at 0 and 100.
- [ ] Activity table: long descriptions, status badges, multiple pages, page-size controls and horizontal scrolling contained within the table.
- [ ] Activity tabs, search and filters remain usable with rows present and during refetch.
- [ ] Report dialog and nested range picker: focus, closing, viewport-height limits and scroll reachability with full content.
- [ ] Range selection sends no filter request after the first click and applies both bounds together after the second.
- [ ] Retry, empty and loading states remain independent between sections after real requests succeed/fail.

### Work possible without data

- Error-screen layout was inspected at 375 × 667; populated sections remain unverified.
- Added width constraints, locally scrollable activity tabs, wrapping report controls and viewport-bounded dialog scrolling.
- Range picker shows one navigable month with larger day targets on phones and two months on wider screens. Its first selection remains local.
- These are basic layout guards, not completion of the populated mobile review above.

## Booking report API support

- [ ] Add the full status breakdown when the backend supplies it. The current booking overview returns total, confirmed, pending and other only.
- [ ] Connect the report's date-range control when that endpoint documents date filtering. The report picker currently stores its selection locally and does not filter the chart.

## Feature destinations

Sidebar routes now render page shells. Their feature integrations remain pending.

- [ ] Implement boards and board creation at `/board` and `/board/create`.
- [ ] Connect discounts, bookings, revenue, expenses, media partners, customers, watch billboard, subscriptions, referrals and settings as their features are built.

## Board creation: backend questions

- The partner options response supplies `_id`. The documented `GET /media-partners/admins/{id}` response includes `partnerId` (e.g. VAAD-MP-0049); board creation resolves it before submitting. Live authenticated submission remains unverified.
- [ ] Confirm that a discount created with `appliesToAllBoards: false` and no `targets` can be attached via the new board's `discountId`. Swagger describes targets as optional for a discount created from a board form.
- [ ] Confirm whether external image URLs are accepted in board `photos`. The upload endpoint returns bucket URLs; the create DTO only specifies an array of strings.
