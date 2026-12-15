/** Checks the shared international phone-number format used by auth forms. */
export function checkPhoneNumber(value: string): boolean {
  return /^\+?[1-9][0-9]{6,14}$/.test(value.trim())
}
