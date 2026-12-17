# VAAD API Integration Guide

**Version:** 1.0
**Specification:** OpenAPI 3.0
**Project:** VAAD
**Description:** API documentation and frontend integration reference.

---

# Table of Contents

1. [Introduction](#1-introduction)
2. [Authentication and Authorization](#2-authentication-and-authorization)
3. [General API Conventions](#3-general-api-conventions)
4. [Authentication and Account Management](#4-authentication-and-account-management)
   - Customer Registration
   - Email Verification
   - Admin Account Creation
   - Media Partner Registration
   - Login and Token Refresh
   - Forgot Password and Password Reset
   - Resend Verification Email
5. [Media Partner Registration and Approval](#5-media-partner-registration-and-approval)
6. [Admin Dashboard: Media Partners](#6-admin-dashboard-media-partners)
7. [Admin Dashboard: Customers](#7-admin-dashboard-customers)
8. [Watch Board](#8-watch-board)
9. [Pricing and Payment Calculations](#9-pricing-and-payment-calculations)
10. [Payment Integration (Paystack)](#10-payment-integration-paystack)
11. [Frontend Integration Checklist](#11-frontend-integration-checklist)
12. [Backend Clarifications](#12-backend-clarifications)

---

# 1. Introduction

The VAAD API provides endpoints for managing customer accounts, media partner registrations, billboard listings, bookings, payments, and administrative operations.

This document explains how the frontend should interact with the API, including authentication requirements, endpoint usage, expected workflows, and important business rules.

The API supports three primary account types:

- **Customers:** Users who browse billboards, make bookings, watch unavailable boards, and manage their accounts.
- **Media Partners:** Business owners who register, submit business information, upload documents, and manage their billboard inventory.
- **Administrators:** Users responsible for managing customers, media partners, applications, transactions, and other platform operations.

---

# 2. Authentication and Authorization

## 2.1 Authentication methods

Protected API endpoints require authentication.

The API supports two authentication methods:

**Option A: Authorization Header**

Pass the access token in the request header:

```http
Authorization: Bearer <accessToken>
```

**Option B: Access Token Cookie**

Login also sets an `accessToken` cookie. When this cookie is available, it can be used instead of the Authorization header.

### Important cookie behaviour

If a request contains any cookie, the server reads only the `accessToken` cookie and ignores the Authorization header.

This means:

- If the request has an `accessToken` cookie, the server uses it.
- If the request has cookies but no `accessToken` cookie, the request returns `401 Unauthorized`.
- The Authorization header will not be used as a fallback when another cookie is present.

**Frontend implication:** Be careful when using `credentials: "include"` or Axios `withCredentials: true`. Ensure the authentication cookie is available when cookies are sent.

## 2.2 Login endpoints

Each account type has its own login endpoint.

| Account type  | Endpoint                          |
| ------------- | --------------------------------- |
| Customer      | `POST /auth/users/login`          |
| Media Partner | `POST /auth/media-partners/login` |
| Admin         | `POST /auth/admins/login`         |

After successful login, use the returned access token to authenticate subsequent requests.

## 2.3 Admin authorization

Admin endpoints require an authenticated administrator account.

Using a customer or media partner token to access an admin endpoint will return:

```http
403 Forbidden
```

A valid admin token is therefore required for administrative operations.

## 2.4 Token refresh

Admin tokens can be renewed using:

```http
POST /auth/admins/refresh-tokens
```

Customer and media partner refresh-token endpoints are not specified in the supplied documentation.

---

# 3. General API Conventions

## 3.1 HTTP status codes and errors

The API returns errors in the following structure:

```json
{
  "statusCode": 400,
  "message": "Something went wrong",
  "error": "Bad Request"
}
```

Common status codes:

| Status | Meaning                                                           |
| ------ | ----------------------------------------------------------------- |
| `400`  | Bad Request – Invalid input or business rule violation            |
| `401`  | Unauthorized – Missing or invalid authentication                  |
| `403`  | Forbidden – Authenticated but not permitted to perform the action |
| `404`  | Not Found – Requested resource does not exist                     |

When request body or query validation fails, the `message` field may contain an array of validation errors rather than a single string.

**Frontend recommendation:** Handle both string and array responses when displaying API errors.

## 3.2 Pagination

List endpoints return paginated responses in the following structure:

```json
{
  "count": 10,
  "limit": 10,
  "totalPages": 5,
  "nextPage": 2,
  "currentPage": 1,
  "foundItems": []
}
```

| Property      | Description                                      |
| ------------- | ------------------------------------------------ |
| `count`       | Number of items returned in the current response |
| `limit`       | Maximum number of items per page                 |
| `totalPages`  | Total number of available pages                  |
| `nextPage`    | Next page number, if available                   |
| `currentPage` | Current page number                              |
| `foundItems`  | Actual list of returned records                  |

**Frontend implication:** Use `foundItems` to populate tables and lists. Use the pagination properties to control navigation.

## 3.3 Date and time

- Dates are returned in ISO 8601 format.
- Day-based features use the Lagos timezone: `Africa/Lagos`.

## 3.4 Currency

All monetary values are expressed in Nigerian Naira (NGN/₦).

---

# 4. Authentication and Account Management

This section covers customer registration, admin account creation, media partner registration, email verification, login, and password recovery.

## 4.1 Customer Registration

**Endpoint:**

```http
POST /auth/users/sign-up
```

### Registration workflow

1. The customer submits the registration form.
2. The frontend sends the registration details to the sign-up endpoint.
3. The backend creates the account and sends a verification email.
4. The email contains a verification link.
5. The customer opens the link and is redirected to the frontend verification page.
6. The frontend extracts the verification data and calls the generate-tokens endpoint.
7. The backend verifies the email address and logs the customer in.
8. A welcome email is sent after successful verification.

### Verification link structure

The backend sends a link to:

```text
{FRONTEND_USER_BASEURL}/auth/verify-email?data=<base64>
```

The Base64-encoded data contains:

```json
{
  "token": "verification-token",
  "email": "customer@example.com"
}
```

The verification link expires after **24 hours**.

### Email verification endpoint

```http
POST /auth/users/generate-tokens
```

The frontend extracts the token and email from the link and sends them to this endpoint.

Expected payload:

```json
{
  "token": "verification-token",
  "email": "customer@example.com"
}
```

### Important behaviour

- Customers cannot log in before verifying their email.
- An unverified customer attempting to log in receives `403 Forbidden`.
- The frontend should provide an option to resend the verification email.
- The welcome email is sent after successful verification.

### Resend verification email

```http
POST /auth/users/resend-verification
```

This endpoint allows customers to request another verification email.

**Development and testing:** Outside production, the sign-up and resend-verification responses also include the verification token and link to make testing easier.

---

## 4.2 Admin Account Creation

Admin accounts are created by an existing administrator.

**Endpoint:**

```http
POST /auth/admins/create
```

**Authentication:** Requires an admin access token.

### Workflow

1. An existing administrator creates a new admin account.
2. The backend creates the account and returns a verification link.
3. No verification email is sent automatically.
4. The existing administrator must pass the generated link to the new admin.
5. The new admin opens the link.
6. The frontend extracts the verification token and email.
7. The frontend calls the admin generate-tokens endpoint.
8. The backend verifies the email and generates authentication tokens.
9. The new admin can access the platform.

### Verification link

The link uses the frontend verification page:

```text
{FRONTEND_ADMIN_BASEURL}/auth/verify-email?data=<base64>
```

The encoded data contains:

```json
{
  "token": "verification-token",
  "email": "admin@example.com"
}
```

### Admin verification endpoint

```http
POST /auth/admins/generate-tokens
```

Expected payload:

```json
{
  "token": "verification-token",
  "email": "admin@example.com"
}
```

### Admin login

```http
POST /auth/admins/login
```

### Admin token refresh

```http
POST /auth/admins/refresh-tokens
```

**Note:** The documentation describes the generate-tokens endpoint as verifying the account and logging the admin in, but also lists a subsequent login request. Confirm whether the login request is actually necessary after verification.

---

## 4.3 Media Partner Registration

Media partner registration has two stages:

1. Account creation and email verification.
2. Business registration and document submission.

### Stage 1: Account creation

**Endpoint:**

```http
POST /auth/media-partners/sign-up
```

The backend creates the media partner account and sends a verification email.

### Stage 2: Email verification

The verification link follows the same structure as customer verification:

```text
{FRONTEND_MEDIA_PARTNER_BASEURL}/auth/verify-email?data=<base64>
```

The encoded data contains:

```json
{
  "token": "verification-token",
  "email": "partner@example.com"
}
```

The frontend sends the extracted values to:

```http
POST /auth/media-partners/generate-tokens
```

Expected payload:

```json
{
  "token": "verification-token",
  "email": "partner@example.com"
}
```

After successful verification, the media partner is logged in.

### Stage 3: Complete business registration

Once authenticated, the media partner completes the registration process.

The registration has three steps:

| Step | Endpoint                                          | Purpose                              |
| ---- | ------------------------------------------------- | ------------------------------------ |
| 1    | `POST /media-partners/me/files`                   | Upload registration documents/files  |
| 2    | `PATCH /media-partners/me/registration/business`  | Submit business information          |
| 3    | `PATCH /media-partners/me/registration/contacts`  | Submit contact information           |
| 4    | `PATCH /media-partners/me/registration/locations` | Submit business location information |

Each PATCH endpoint saves its data independently.

**Important:** Since each step saves independently, the user can skip a step and return to it later without losing previously saved information.

### Stage 4: Submit registration

```http
POST /media-partners/me/registration/submit
```

This submits the completed registration for administrative review.

### Stage 5: Wait for admin approval

The submitted registration is reviewed by an administrator.

See Section 5 for the complete review and approval process.

---

## 4.4 Forgot Password and Password Reset

Password recovery is supported for:

- Customers
- Media Partners
- Administrators

Each account type has its own endpoints.

### Step 1: Request password reset

The frontend submits the account's email address.

| Account type  | Endpoint                                    |
| ------------- | ------------------------------------------- |
| Customer      | `POST /auth/users/forget-password`          |
| Media Partner | `POST /auth/media-partners/forget-password` |
| Admin         | `POST /auth/admins/forget-password`         |

The backend sends a password reset email containing a reset link.

### Step 2: Reset link structure

The reset link follows this structure:

```text
{FRONTEND_BASEURL}/auth/reset-password?data=<base64>
```

The Base64-encoded data contains:

```json
{
  "token": "password-reset-token"
}
```

The reset token expires after **30 minutes**.

Unlike email verification, the password reset link does not include the user's email address.

### Step 3: Extract the reset token

When the user opens the link, the frontend:

1. Reads the `data` query parameter.
2. Decodes the Base64 value.
3. Extracts the reset token.
4. Displays the new password and confirm password fields.

### Step 4: Submit the new password

The frontend sends the token and new password to the appropriate reset endpoint.

| Account type  | Endpoint                                   |
| ------------- | ------------------------------------------ |
| Customer      | `POST /auth/users/reset-password`          |
| Media Partner | `POST /auth/media-partners/reset-password` |
| Admin         | `POST /auth/admins/reset-password`         |

Expected payload:

```json
{
  "token": "password-reset-token",
  "password": "NewPassword123"
}
```

**Authentication:** No existing login or access token is required.

### Password reset business rules

- The reset token alone identifies the account.
- Tokens are long, randomly generated, and account-type-specific.
- A customer reset token cannot be used to reset an admin or media partner account.
- The reset link can only be successfully used once.
- If the user attempts to reuse their current password, the API returns `400 Bad Request`.
- When this happens, the reset token remains valid, allowing the user to try another password.
- After a successful password reset, the account is logged out of all active sessions.

### Confirm password

The confirm password field is validated on the frontend.

It is not included in the API request.

The backend receives only:

- `token`
- `password`

---

# 5. Media Partner Registration and Approval

This section describes how administrators review media partner applications and approve or decline them.

## 5.1 Review submitted documents

After a media partner submits their registration, an administrator reviews each uploaded document individually.

**Endpoint:**

```http
PATCH /media-partners/admins/{id}/documents/{kind}/review
```

Where:

- `{id}` is the media partner's ID.
- `{kind}` identifies the document being reviewed.

Each document must be reviewed and approved individually.

## 5.2 Approve and Activate

**Endpoint:**

```http
PATCH /media-partners/admins/{id}/verification
```

The administrator can approve and activate the media partner.

### Approval requirements

- Every required document must have been reviewed.
- Every document must be approved.
- The media partner can only be activated after all documents are approved.

### After successful approval

The backend generates a unique Media Partner ID.

Example:

```text
MP-VAAD-001
MP-VAAD-002
MP-VAAD-003
```

Only approved and activated media partners can have their billboard listings approved.

## 5.3 Decline an application

The same endpoint is used:

```http
PATCH /media-partners/admins/{id}/verification
```

An administrator can decline an application.

### After rejection

1. The media partner is informed that their application was declined.
2. They identify the rejected documents.
3. They correct the rejected documents.
4. They resubmit the application.
5. The administrator reviews the updated documents.

---

# 6. Admin Dashboard: Media Partners

This section covers media partner management from the admin dashboard.

All endpoints require an admin access token.

## 6.1 Dashboard statistics

| Feature                    | Method | Endpoint                       |
| -------------------------- | ------ | ------------------------------ |
| Dashboard cards/statistics | GET    | `/media-partners/admins/stats` |

## 6.2 Media partner listing

| Feature             | Method | Endpoint                        |
| ------------------- | ------ | ------------------------------- |
| Media partner table | GET    | `/media-partners/admins`        |
| Export CSV          | GET    | `/media-partners/admins/export` |

## 6.3 Application review and details

| Feature              | Method | Endpoint                                   |
| -------------------- | ------ | ------------------------------------------ |
| Registration details | GET    | `/media-partners/admins/{id}/registration` |
| Associated boards    | GET    | `/media-partners/admins/{id}/boards`       |

The registration endpoint provides the information needed to review a media partner's application.

## 6.4 Manage media partners

| Action             | Method | Endpoint                                 |
| ------------------ | ------ | ---------------------------------------- |
| Edit details       | PATCH  | `/media-partners/admins/{id}`            |
| Suspend account    | PATCH  | `/media-partners/admins/{id}/suspend`    |
| Reactivate account | PATCH  | `/media-partners/admins/{id}/reactivate` |
| Delete account     | DELETE | `/media-partners/admins/{id}`            |

## 6.5 Suspension and reactivation

When a media partner is suspended:

- They are logged out of the platform.
- They cannot log in again until their account is reactivated.

To reactivate:

```http
PATCH /media-partners/admins/{id}/reactivate
```

## 6.6 Suspension/deactivation reasons

```http
GET /media-partners/admins/reasons
```

Use this endpoint to populate reason dropdowns where required.

---

# 7. Admin Dashboard: Customers

All endpoints in this section require an admin access token.

## 7.1 Dashboard statistics

| Feature                    | Method | Endpoint                                |
| -------------------------- | ------ | --------------------------------------- |
| Dashboard cards/statistics | GET    | `/customers/admins/stats`               |
| Sign-up rate               | GET    | `/customers/admins/signups?period=week` |

Supported sign-up periods:

- `week`
- `month`
- `year`

Example:

```http
GET /customers/admins/signups?period=month
```

## 7.2 Customer listing

| Feature        | Method | Endpoint                   |
| -------------- | ------ | -------------------------- |
| Customer table | GET    | `/customers/admins`        |
| Export CSV     | GET    | `/customers/admins/export` |

The listing supports:

- Search
- Status filtering
- Date joined filtering

The CSV export supports the same filters as the customer listing.

## 7.3 Customer details

| Feature          | Method | Endpoint                          |
| ---------------- | ------ | --------------------------------- |
| Customer details | GET    | `/customers/admins/{id}`          |
| Booking history  | GET    | `/customers/admins/{id}/bookings` |
| Payment history  | GET    | `/customers/admins/{id}/payments` |

## 7.4 Manage customers

| Action                | Method | Endpoint                            |
| --------------------- | ------ | ----------------------------------- |
| Edit customer details | PATCH  | `/customers/admins/{id}`            |
| Deactivate account    | PATCH  | `/customers/admins/{id}/deactivate` |
| Reactivate account    | PATCH  | `/customers/admins/{id}/reactivate` |
| Delete customer       | DELETE | `/customers/admins/{id}`            |

## 7.5 Deactivation and reactivation

When a customer is deactivated:

- They are logged out of the platform.
- They cannot log in until their account is reactivated.

To reactivate:

```http
PATCH /customers/admins/{id}/reactivate
```

## 7.6 Deactivation reasons

```http
GET /customers/admins/reasons
```

Use this endpoint to populate the deactivation reason dropdown.

## 7.7 Nudge Customer

The Nudge Customer feature allows administrators to send a notification or reminder to a customer.

It has two API calls.

**Step 1: Fetch nudge information**

```http
GET /customers/admins/{id}/nudge
```

This endpoint provides information needed to populate the nudge modal, including:

- Available reasons.
- Suggested reason.
- Whether the 24-hour nudge limit allows another nudge.

**Step 2: Send the nudge**

```http
POST /customers/admins/{id}/nudge
```

The request includes:

- A selected reason.
- An optional message.

The frontend should use the GET response to determine whether the nudge action is currently available.

## 7.8 Customer deletion

When a customer is deleted:

- The customer is removed from the customer management pages.
- Their existing bookings remain.
- Their existing payments remain.

Deleting a customer therefore does not delete their historical booking and payment records.

---

# 8. Watch Board

The Watch Board feature allows customers to follow billboards that are currently unavailable.

Customers are notified when a watched billboard becomes available for booking.

## 8.1 Customer Watch Board actions

| Action                           | Method | Endpoint                         |
| -------------------------------- | ------ | -------------------------------- |
| Watch a billboard                | POST   | `/watch-boards/{billboardId}`    |
| Stop watching                    | DELETE | `/watch-boards/{billboardId}`    |
| Get watched boards               | GET    | `/watch-boards/me`               |
| Check whether a board is watched | GET    | `/watch-boards/me/{billboardId}` |

### Watch Board workflow

1. A customer opens a billboard that is currently unavailable.
2. The customer clicks the Watch Board button.
3. The frontend sends a POST request to register the watch.
4. The billboard is added to the customer's watch list.
5. The customer can view their watched billboards.
6. When the billboard becomes bookable, the customer receives an email notification.

### Notification behaviour

- The backend checks watched billboards every 10 minutes.
- A customer receives one notification when the watched billboard becomes available.

### View tracking

Opening a watched billboard through:

```http
GET /billboards/{id}
```

also records a view.

## 8.2 Admin Watch Board management

All endpoints require an admin access token.

### Dashboard statistics

```http
GET /watch-boards/admins/stats
```

### Watch Board listing

```http
GET /watch-boards/admins
```

The listing supports filters obtained from:

```http
GET /watch-boards/admins/filters
```

### Watch Board details

| Feature                   | Method | Endpoint                                   |
| ------------------------- | ------ | ------------------------------------------ |
| Customer watch details    | GET    | `/watch-boards/admins/{customerId}`        |
| Customer's watched boards | GET    | `/watch-boards/admins/{customerId}/boards` |

### Nudge Customer

```http
POST /watch-boards/admins/{customerId}/nudge
```

This endpoint allows administrators to send a nudge to a customer from the Watch Board management section.

### Remove customer from Watch List

```http
DELETE /watch-boards/admins/{customerId}
```

This removes the customer's watch-list entry or entries according to the backend implementation.

---

# 9. Pricing and Payment Calculations

The platform calculates booking prices using three components:

1. Subtotal
2. Service fee
3. VAT

## 9.1 Subtotal calculation

The subtotal is calculated by multiplying each billboard's monthly price by the booking duration.

For multiple billboards:

```text
Subtotal =
(Board 1 pricePerMonth × durationInMonths)
+
(Board 2 pricePerMonth × durationInMonths)
+
...
```

## 9.2 Service fee

The service fee is 10% of the subtotal.

```text
Service Fee = Subtotal × 10%
```

## 9.3 VAT

VAT is 7.5% of the subtotal.

```text
VAT = Subtotal × 7.5%
```

## 9.4 Total amount

```text
Total Amount = Subtotal + Service Fee + VAT
```

### Calculation example

Assume the subtotal is ₦150,000.

| Component   | Calculation                      |       Amount |
| ----------- | -------------------------------- | -----------: |
| Subtotal    | —                                |     ₦150,000 |
| Service Fee | ₦150,000 × 10%                   |      ₦15,000 |
| VAT         | ₦150,000 × 7.5%                  |      ₦11,250 |
| **Total**   | **₦150,000 + ₦15,000 + ₦11,250** | **₦176,250** |

**Important:** VAT is calculated on the subtotal, not on the subtotal plus service fee.

---

# 10. Payment Integration (Paystack)

VAAD uses Paystack to process customer payments.

The payment flow supports:

- Immediate payment during booking.
- Pay Later orders.
- Payment verification.
- Webhook confirmation.
- Administrative refunds.

## 10.1 Initiate payment for a confirmed order

**Endpoint:**

```http
POST /orders/initiate-payments
```

Use this endpoint when the customer is making an immediate payment for a confirmed order.

The backend:

1. Initiates a Paystack payment.
2. Creates a transaction with `PENDING` status.
3. Returns a payment link and payment reference.

Expected response fields:

```json
{
  "paymentLink": "https://checkout.paystack.com/...",
  "paymentReference": "payment-reference"
}
```

The frontend should redirect the customer to `paymentLink`.

## 10.2 Pay Later order

For an order that was previously created using Pay Later, use:

```http
POST /orders/{id}/pay
```

The endpoint initiates payment for the existing order.

The backend returns the payment link and reference needed to continue the payment process.

## 10.3 Redirect to Paystack

After payment initiation:

1. Redirect the customer to the returned `paymentLink`.
2. The customer completes payment on Paystack.
3. Paystack redirects the customer back to the configured frontend callback page.

The callback URL receives a reference query parameter:

```text
?reference=<payment-reference>
```

Example:

```text
https://frontend.example.com/payment/callback?reference=abc123
```

## 10.4 Verify payment

When the customer returns to the frontend, extract the payment reference and call:

```http
GET /payments/verify?reference=<payment-reference>
```

The frontend uses the response to determine the payment outcome.

### Payment statuses

| Status    | Meaning                        | Frontend behaviour                  |
| --------- | ------------------------------ | ----------------------------------- |
| `PAID`    | Payment successfully confirmed | Display successful payment state    |
| `PENDING` | Payment is not yet confirmed   | Wait a few seconds and verify again |

A `PENDING` response does not necessarily mean payment failed.

The frontend should allow a short delay and retry verification.

## 10.5 Webhook confirmation

Payment verification is not dependent solely on the customer returning to the frontend.

Paystack also sends webhook notifications to the backend.

This ensures that payments can still be recorded even when:

- The customer closes the browser.
- The customer closes the payment tab.
- The customer loses internet connectivity after payment.
- The customer does not return to the frontend callback page.

The backend processes the webhook and updates the transaction accordingly.

**Frontend implication:** Do not assume payment failed simply because the customer did not return from Paystack. Always rely on the backend's verified transaction status.

## 10.6 Admin Transactions

Administrators can view payments under the Admin Transactions section.

### Refund a transaction

```http
POST /transactions/admins/{id}/refund
```

This initiates a refund for the selected transaction.

### Check refund status

Refund settlement is confirmed through either:

- A Paystack webhook.
- The refund status check endpoint.

```http
POST /transactions/admins/{id}/refund/check
```

The frontend should use the backend's refund status to display the final refund outcome.

---

# 11. Frontend Integration Checklist

Use this checklist when implementing the API features.

## Authentication

- [ ] Implement customer sign-up.
- [ ] Implement customer email verification.
- [ ] Implement resend verification email.
- [ ] Implement customer login.
- [ ] Implement media partner sign-up.
- [ ] Implement media partner email verification.
- [ ] Implement admin account creation.
- [ ] Implement admin email verification.
- [ ] Implement admin login.
- [ ] Implement admin token refresh.
- [ ] Implement forgot password for all three account types.
- [ ] Implement password reset for all three account types.
- [ ] Handle expired verification and reset tokens.
- [ ] Handle `401` and `403` responses correctly.

## Media Partner Registration

- [ ] Implement document uploads.
- [ ] Implement business information.
- [ ] Implement contact information.
- [ ] Implement location information.
- [ ] Support saving individual registration steps.
- [ ] Allow users to skip and resume incomplete steps.
- [ ] Implement registration submission.
- [ ] Implement application status tracking.
- [ ] Display document review feedback.
- [ ] Support resubmission after rejection.

## Admin: Media Partners

- [ ] Dashboard statistics.
- [ ] Media partner listing.
- [ ] CSV export.
- [ ] Application details.
- [ ] Associated billboard listings.
- [ ] Document review.
- [ ] Approve and activate.
- [ ] Decline application.
- [ ] Edit partner details.
- [ ] Suspend and reactivate accounts.
- [ ] Delete accounts.

## Admin: Customers

- [ ] Dashboard statistics.
- [ ] Sign-up rate chart.
- [ ] Customer listing.
- [ ] Search and filters.
- [ ] CSV export.
- [ ] Customer details.
- [ ] Booking history.
- [ ] Payment history.
- [ ] Edit customer details.
- [ ] Deactivate and reactivate accounts.
- [ ] Delete customer accounts.
- [ ] Nudge Customer modal and submission.

## Watch Board

- [ ] Watch an unavailable billboard.
- [ ] Remove a billboard from the watch list.
- [ ] Display the customer's watched billboards.
- [ ] Check whether a billboard is already watched.
- [ ] Admin Watch Board statistics.
- [ ] Admin Watch Board listing and filters.
- [ ] Customer watch details.
- [ ] Associated watched billboards.
- [ ] Nudge Customer.
- [ ] Remove customer from Watch List.

## Payments

- [ ] Calculate booking subtotal.
- [ ] Calculate service fee.
- [ ] Calculate VAT.
- [ ] Calculate total booking amount.
- [ ] Initiate immediate payment.
- [ ] Support Pay Later payments.
- [ ] Redirect to Paystack.
- [ ] Handle Paystack callback.
- [ ] Verify payment reference.
- [ ] Handle `PAID` and `PENDING` statuses.
- [ ] Support delayed payment confirmation.
- [ ] Display transaction history.
- [ ] Implement administrative refunds.
- [ ] Check refund status.

---

# 12. Backend Clarifications and Outstanding Questions

The following items should be confirmed with the backend developer before or during implementation.

## 12.1 Email verification: Is the email required alongside the token?

The verification link contains both:

```json
{
  "token": "verification-token",
  "email": "customer@example.com"
}
```

The frontend then sends both values to the generate-tokens endpoint.

However, password reset only requires the token because the token identifies the account.

**Question:** Is the email address required for verification, or can the backend identify the user from the verification token alone?

This applies to customers, admins, and media partners.

## 12.2 Admin verification and login sequence

The documentation says the admin generate-tokens endpoint verifies the email and logs in the admin. However, it also mentions calling the admin login endpoint afterward.

**Question:** Does the generate-tokens endpoint already return valid authentication tokens and establish the session, or must the frontend call the login endpoint separately?

## 12.3 Customer and media partner token refresh

The documentation specifies an admin refresh-token endpoint but does not mention equivalent endpoints for customers and media partners.

**Question:** Are customer and media partner sessions managed through automatic token refresh, or are their refresh endpoints documented elsewhere?

## 12.4 Cookie and Authorization header behaviour

The server ignores the Authorization header whenever a request contains cookies but no `accessToken` cookie.

**Question:** Is this intentional? Can the backend support Authorization header authentication even when unrelated cookies are present?

This could cause unexpected `401` responses, especially when using credentialed browser requests.

## 12.5 Password reset token reuse

The documentation says an invalid attempt caused by reusing the current password returns `400`, but the reset token remains valid.

**Question:** Can we confirm that the token is only invalidated after a successful password change?

## 12.6 Media partner approval

The documentation states that every document must be approved before a partner can be activated.

**Question:** What status should the frontend display when an application has been submitted but some documents are still pending review?

## 12.7 Payment verification

The documentation says the frontend should retry payment verification when the status is `PENDING`.

**Question:** Is there a recommended retry interval and maximum number of attempts? Is there a separate status for failed or abandoned payments?

## 12.8 Refund confirmation

The documentation mentions both webhook confirmation and a refund check endpoint.

**Question:** Should the frontend periodically call the refund check endpoint, or is refund status retrieved through the Admin Transactions listing?

## 12.9 Watch Board deletion

The customer endpoint deletes a watch using a billboard ID:

```http
DELETE /watch-boards/{billboardId}
```

The admin endpoint deletes using a customer ID:

```http
DELETE /watch-boards/admins/{customerId}
```

**Question:** Does the admin endpoint remove all watched boards belonging to that customer, or a specific watch-list entry?

---

**End of API Integration Guide**

## Frontend auth implementation notes (2026-12-16)

The frontend/backend agreement in this work uses plain `token` query parameters
for reset and public email verification, rather than the Base64 `data` links above.
Public verification sends `{ token }`; if the final backend contract requires
email again, update that boundary. Published examples should be reconciled with
this agreement before end-to-end testing against real accounts.

The current live specification also documents refresh-token endpoints for users
and media partners. Shared auth calls audience-specific refresh endpoints for all
three account types. Verification returns a session-shaped response for public
accounts; the shared provider validates it before creating the Auth.js session.

Customer signup uses `termsAndCondition` and `phoneNumber`; media-partner signup
uses `termsAndConditions` without `phoneNumber`. API errors support string arrays.

Admin invitation email delivery, recipient password creation and the subsequent
login sequence remain unresolved. Existing invitation UI is not evidence of an
implemented backend contract. See packages/auth/README.md for implemented routing,
verification, recovery and logout boundaries. The checklist above is the original
integration checklist, not a claim that every item is still unimplemented.
