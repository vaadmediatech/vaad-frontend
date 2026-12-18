# Board creation design

## Scope

Build the admin New Board flow at `/board/create` with two steps, a reusable discount form, immediate media uploads and a resumable draft. Keep the board fields and media step composable for later Media Partners use. App-specific API calls and navigation stay in admin.

## Experience

- Step 1 collects partner, availability, media type, product, price in naira, optional discount, location, landmark, illumination, format, city, state, width and height. Available Later reveals a single future date. Use existing location search, tooltips, input group and form fields.
- Include visibility, orientation and approval status in the form schema and UI where shown in the design. Keep them out of the create payload until the backend confirms support. Record the questions in `docs/backlog.md`.
- Step 2 offers mutually exclusive file upload and URL entry. Upload files immediately. URL mode starts with one input and adds removable inputs on demand. Switching modes with existing media uses the shared confirmation dialog before clearing the old selection.
- A sticky action bar inside the form layout provides Cancel/Next or Back/Finish. Keep content reachable above it on small screens. Use short Motion transitions with reduced-motion support.
- nuqs stores the current step. A user-scoped, versioned Zustand persisted draft saves incomplete values and uploaded URLs after 500 ms of inactivity. Restore before autosaving; flush on navigation and pagehide where possible. Clear after successful creation or explicit discard.

## Architecture

One React Hook Form provider owns board values and validation. Step components compose fields and use the same form context. Validate the current step before advancing and the full payload before submitting. The board API adapter selects supported fields explicitly.

The discount form owns its own React Hook Form instance and schema. Reuse its fields in the standalone page and board dialog with separate layout/actions. Status defaults to ACTIVE. Standalone targeting supports all boards or selected media/product pairs. In the board dialog hide targeting, submit `appliesToAllBoards: false` without `targets`, and select the returned discount ID in the board form. Confirm the attachment behavior with the backend.

Fetch board options from `GET /billboards/assets`. Partner options come from `GET /media-partners/admins/options`, and discount options from `GET /discounts/admins/options`. Use the existing authenticated API client for all requests.

Upload selected files as repeated `files` fields to `POST /files/uploads/many`. The documented response is `{ fileUrls: string[] }` in upload order. Preserve progress, cancellation and error reporting. Store returned URLs in the draft. Confirm external URL acceptance in `photos` and the partner identifier expected by `partnerId` before relying on them in production.

## Constraints

Use existing UI, React Hook Form, Zod, nuqs, Zustand persist and TanStack Pacer. Avoid duplicate option lists and nested HTML forms. No new auth system, per-task commits or permanent test files. Preserve existing staged work. Run `pnpm lint` and `pnpm typecheck` after implementation.
