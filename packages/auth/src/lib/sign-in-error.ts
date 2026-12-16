export const signInMessages = {
  invalid_credentials: "Check your email and password and try again.",
  verification_required:
    "Verify your email before logging in. You can request a new link.",
  account_unavailable: "This account is unavailable. Contact VAAD support.",
  service_unavailable:
    "We couldn’t reach the sign-in service. Please try again.",
  signin_failed: "Unable to sign in. Please try again.",
  invalid_link:
    "This link is invalid, already used or expired. Request a new link.",
} as const

export type SignInErrorCode = keyof typeof signInMessages

export class SignInFailure extends Error {
  readonly code: SignInErrorCode
  constructor(code: string | undefined) {
    const safeCode =
      code && Object.hasOwn(signInMessages, code)
        ? (code as SignInErrorCode)
        : "signin_failed"
    super(signInMessages[safeCode])
    this.code = safeCode
  }
}
