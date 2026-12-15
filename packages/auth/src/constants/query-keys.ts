export const authKeys = {
  all: ["auth"],
  signUp: (audience: "users" | "media-partners") =>
    ["auth", audience, "sign-up"] as const,
  login: ["auth", "login"],
  forgotPassword: ["auth", "forgot-password"],
  resetPassword: ["auth", "reset-password"],
} as const
