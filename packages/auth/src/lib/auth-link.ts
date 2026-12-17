import { z } from "zod"

export const authTokenSchema = z.string().trim().min(1).max(200)
const legacyVerificationSchema = z.object({
  token: authTokenSchema,
  email: z.email(),
})

/** Legacy link support only; active flows read the plain token using nuqs. */
export function decodeVerificationData(
  value: string
): z.infer<typeof legacyVerificationSchema> | null {
  try {
    const bytes = Uint8Array.from(atob(value), (character) =>
      character.charCodeAt(0)
    )
    const result = legacyVerificationSchema.safeParse(
      JSON.parse(new TextDecoder().decode(bytes))
    )
    return result.success ? result.data : null
  } catch {
    return null
  }
}
