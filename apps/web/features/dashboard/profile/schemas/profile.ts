import { checkPhoneNumber } from "@vaad/auth/schemas"
import { z } from "zod"

export const profileFormSchema = z.object({
  firstName: z.string().trim().min(1, "Enter your first name.").max(120),
  lastName: z.string().trim().min(1, "Enter your last name.").max(120),
  phoneNumber: z
    .string()
    .trim()
    .refine((value) => !value || checkPhoneNumber(value), {
      message: "Enter a valid phone number including your country code.",
    }),
})

export type ProfileFormValues = z.infer<typeof profileFormSchema>
