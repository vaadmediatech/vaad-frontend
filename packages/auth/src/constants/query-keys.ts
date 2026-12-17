export const authKeys = {
  all: ["auth"],
  signUp: (audience: "users" | "media-partners") =>
    ["auth", audience, "sign-up"] as const,
  verification: (token: string | null) =>
    ["auth", "verification", token] as const,
  resendVerification: (audience: "users" | "media-partners") =>
    ["auth", audience, "resend-verification"] as const,
  recoverSession: ["auth", "recover-session"] as const,
  login: ["auth", "login"],
  forgotPassword: ["auth", "forgot-password"],
  resetPassword: ["auth", "reset-password"],
} as const
