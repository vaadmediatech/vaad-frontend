const passwordRules = [
  {
    message: "Use at least 8 characters.",
    test: (value: string) => value.length >= 8,
  },
  {
    message: "Include an uppercase letter.",
    test: (value: string) => /[A-Z]/.test(value),
  },
  {
    message: "Include a lowercase letter.",
    test: (value: string) => /[a-z]/.test(value),
  },
  {
    message: "Include a number.",
    test: (value: string) => /[0-9]/.test(value),
  },
  {
    message: "Include a special character.",
    test: (value: string) => /[^A-Za-z0-9\s]/.test(value),
  },
] as const

/** Checks the shared password requirements for login, signup and password reset. */
export function checkPassword(value: string) {
  return passwordRules.map(({ message, test }) => ({
    message,
    valid: test(value),
  }))
}

/** Checks the shared international phone-number format used by auth forms. */
export function checkPhoneNumber(value: string): boolean {
  return /^(?:0[789][0-9]{9}|\+?[1-9][0-9]{6,14})$/.test(value.trim())
}
