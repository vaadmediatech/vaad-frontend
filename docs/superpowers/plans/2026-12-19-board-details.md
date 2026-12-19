# Board Details Implementation Plan

**Goal:** Display board details in the approved two-column layout.

**Architecture:** Reuse the board query, dashboard panels, gallery and location provider. Keep date calculations in the shared library and resolve stored addresses through the existing location query.

- [x] Add a shared calendar-day utility and export it from the library.
- [x] Compose board information, assets, and a read-only map beside the Manage panel.
- [x] Handle loading, lookup failure, and missing assets.
- [x] Run lint and typecheck.
