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
  avatarUrl: z.string(),
})

export type ProfileFormValues = z.infer<typeof profileFormSchema>

export const customerProfileResponseSchema = z.object({
  userId: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  fullName: z.string(),
  email: z.email(),
  phoneNumber: z.string().nullable(),
  avatarUrl: z.string().nullable(),
  avatar: z.string().nullable(),
  status: z.string(),
  referralCode: z.string().nullable(),
  createdAt: z.string(),
})
