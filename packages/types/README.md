# Shared types

Shared backend request/response contracts and domain types belong here once the
real backend schema is available. Prefer generating contracts from OpenAPI if
provided. Export types only; runtime validation belongs in schemas, not here.
`AppId` currently derives from `@vaad/constants`, avoiding duplicate app names.
Do not invent backend fields to fill this package.
