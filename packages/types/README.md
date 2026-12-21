# @vaad/types

Type-only contracts shared across apps and features. Runtime validation belongs with the schema or integration that consumes the data.

## Exports

- `AppId` derives from [APP_IDS](../constants/README.md).
- `PaginationParams` contains optional `page` and `limit`.
- `PaginatedResponse<T>` contains `count`, `limit`, `totalPages`, `nextPage`, `currentPage` and `foundItems`. `nextPage` can be null.
- `MetricComparison` contains `value`, `lastWeekValue` and nullable `changePercent`.

- `BackendSessionResponse` describes the successful authentication response. Runtime validation remains in `@vaad/auth`.
- `BoardCore` and board status types describe shared board fields.
- `BookingSchedule`, `BookingStatus`, `BookingPaymentStatus` and `DeploymentStatus` describe shared booking fields and states.

Import with `import type` from `@vaad/types`. Use these contracts where the backend response matches them. Keep feature-specific shapes with their feature and prefer generated contracts when an authoritative schema is available.
