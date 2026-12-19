# Backend follow-ups

Remove entries once the backend contract and frontend integration are verified.

## Board review submission

- [ ] Discuss and confirm a dedicated admin review endpoint with the backend developer.
- [ ] Connect the Review Details dialog once the endpoint and response are documented.

The frontend currently collects one action and an optional note. Its local values are:

```json
{ "action": "approve", "note": "" }
```

Actions are `approve`, `request_changes`, and `cancel`. The note contains the text entered by the admin. Confirm the HTTP method, path, accepted action names, note requirements, resulting approval states, permissions and notification behavior. These local values describe the UI and await backend agreement.

The existing admin PATCH documents `approvalStatus` only. It does not document review feedback or a request-changes workflow. The review dialog currently keeps submission unavailable until the contract is agreed.
