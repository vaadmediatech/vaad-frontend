# Board Creation Implementation Plan

> **For agentic workers:** Use superpowers:executing-plans to implement task-by-task after plan approval. Track steps with checkboxes. Leave changes uncommitted for review.

**Goal:** Deliver the two-step admin board creation flow, reusable discount form and immediate media uploads.

**Architecture:** One board React Hook Form provider composes two steps. Keep API adapters in admin and reusable fields independent of navigation. Persist draft values with Zustand and the existing TanStack Pacer dependency.

**Tech Stack:** Next.js, React Hook Form, Zod, nuqs, Zustand, TanStack Query/Pacer, Motion, date-fns, existing @vaad/ui and @vaad/location.

**Spec:** [Board creation design](../specs/2026-12-18-board-creation-design.md)

## Global Constraints

- Follow AGENTS.md and installed Next.js docs. Reuse existing components and authenticated apiClient.
- Keep visibility, orientation and approval status in the form schema; exclude unsupported fields from the create request pending backend confirmation.
- Use backend options, 500 ms draft autosave, immediate uploads and a sticky action bar.
- No commits or pushes during execution. Temporary behavior checks may be used and removed before delivery.

## Review Focus

- Refresh mid-step restores partial values after autosave; navigation flushes pending changes.
- Changing media type clears a product that no longer belongs to it; changing state clears an incompatible city.
- Failed uploads preserve successful media and prevent submission of unresolved files.
- Switching media modes with existing entries requires confirmation; cancel preserves entries.
- Discount creation does not submit the board or erase its fields.

---

### Task 1: Contracts and API adapters

**Files:** Modify `apps/admin/features/boards/constants/index.ts`, `services/api.ts`, `constants/queries.ts`, `types.ts`; create `schemas/create-board.ts` and `hooks/queries/use-board-options.ts` under the feature.

- [ ] Read the installed Next.js pages and client/server guides. Inspect the current API client and Swagger snapshot before editing.
- [ ] Define named types for availability NOW/LATER, discount type PERCENTAGE/FIXED and status ACTIVE/INACTIVE. Model board assets from the documented response and partner/discount options separately.
- [ ] Add typed API functions for assets, partner options, discount options, create board and create discount. Use existing query keys and React Query hooks; keep mutation errors rejected.
- [ ] Define the board Zod schema for required fields, positive price/dimensions and future date for LATER. Include pending design fields in the form schema. Map only documented fields into the create payload.
- [ ] Check NOW omits availableDate, LATER requires a timezone-aware future timestamp, and unknown create fields never reach the API. Record unresolved partner ID mapping in the backlog.
- [ ] Run `pnpm lint` and `pnpm typecheck` for this checkpoint.

### Task 2: Reusable discount form

**Files:** Create `features/boards/schemas/create-discount.ts`, `components/discount/discount-form.tsx`, `discount-fields.tsx`, `discount-dialog.tsx` and `hooks/mutations/use-create-discount.ts`. Paths are relative to `apps/admin`.

- [ ] Define a schema for name, duration, type, positive value, status and board targets. Limit percentage to 100 and require end after start.
- [ ] Compose shared fields with existing Field, date picker and input group. Default status to ACTIVE. Standalone form exposes all boards or selected media/product pairs; use assets for the pairs.
- [ ] Render the same fields in an independent dialog form. Hide targeting there and send `appliesToAllBoards: false` without targets. Select the returned discount ID and invalidate options on success.
- [ ] Check dialog cancellation leaves board values unchanged and failed requests retain the discount form. Check standalone target selection and percentage limits.
- [ ] Run lint and typecheck. Keep the standalone route adapter thin when wiring the discount page.

### Task 3: Authenticated media uploads

**Files:** Modify `packages/ui/src/hooks/use-multiple-file-upload.tsx` and `multi-file-upload.tsx`; create `apps/admin/features/boards/components/board/board-media-step.tsx`.

- [ ] Replace the placeholder upload contract with an injected upload function so shared UI has no admin environment dependency. The admin adapter posts repeated `files` to `/files/uploads/many` using apiClient and reads `fileUrls`.
- [ ] Track batch progress, cancellation and per-selection errors. Associate returned URLs with file order and reject incomplete responses. Clean up object URLs.
- [ ] Upload immediately on selection. Persist successful URLs only; allow retry/removal after failure. Prevent Finish while uploads are pending.
- [ ] Add URL mode with validated HTTP(S) inputs, Add another URL and remove controls. Use ConfirmDialog before discarding existing media when switching modes.
- [ ] Include optional additional information. Check switching cancellation, multiple URLs and failed upload recovery. External URL submission depends on backend confirmation.
- [ ] Run lint and typecheck.

### Task 4: Board details and form composition

**Files:** Create `apps/admin/features/boards/components/board/create-board-form.tsx`, `board-details-step.tsx`, `board-availability-field.tsx`, `board-form-actions.tsx`, `discount/discount-picker.tsx` and `hooks/mutations/use-create-board.ts`. Modify `apps/admin/app/(dashboard)/board/create/page.tsx`.

- [ ] Compose one FormProvider and one HTML form. Use typed field names and shadcn Field components. Reuse the location provider and input group for naira.
- [ ] Load partner and asset options independently with loading, error and retry states. Filter product choices by media type and cities by state. Resolve partnerId mapping before live submission.
- [ ] Show a future date picker for LATER. Use tooltips for illumination and location. Include the pending design fields without sending unsupported keys.
- [ ] Connect discount picker and independent dialog. Check the returned selection survives closing the dialog.
- [ ] Validate details before Next and the complete payload on Finish. Keep the route file as an adapter.
- [ ] Run lint and typecheck.

### Task 5: Drafts, steps and transitions

**Files:** Create `apps/admin/features/boards/store/board-draft.ts` and `hooks/use-board-draft.ts`; modify `create-board-form.tsx` and form actions.

- [ ] Use nuqs for step 1/2 with invalid values returning to step 1. Prevent entering step 2 without valid details.
- [ ] Persist partial values and uploaded URLs in a versioned user-scoped Zustand store. Hydrate before resetting the form or enabling autosave.
- [ ] Subscribe to form changes and debounce saves by 500 ms with Pacer's useDebouncedCallback. Flush on Next/Back and pagehide; remove subscriptions on unmount.
- [ ] Add short directional Motion transitions respecting reduced motion. Keep actions sticky within the form and allow mobile content to scroll.
- [ ] Clear the draft only after successful creation or confirmed discard. Preserve it on request failure.
- [ ] Check refresh, browser back, interrupted uploads and switching accounts. Run lint and typecheck.

### Task 6: Review and delivery

- [ ] Verify the create page and discount page at phone and desktop widths, including keyboard navigation and reduced motion.
- [ ] Check real option loading and authenticated upload where available without creating real records merely for testing. Report any CORS or backend blockers.
- [ ] Run `pnpm lint`, `pnpm typecheck` and `git diff --check`. Remove temporary validation files and debugging logs.
- [ ] Review the full diff and leave it uncommitted for user review.
