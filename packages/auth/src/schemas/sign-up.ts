import { z } from "zod"

import { checkPhoneNumber } from "../lib/utils"
import { passwordConfirmationSchema } from "./password"

export const signUpSchema = passwordConfirmationSchema.safeExtend({
  fullName: z.string().trim().min(1, "Enter your full name."),
  email: z.email("Enter a valid email address."),
  phoneNumber: z
    .string()
    .trim()
    .refine(
      (value) => !value || checkPhoneNumber(value),
      "Enter a valid phone number including your country code."
    ),
  termsAndCondition: z
    .boolean()
    .refine(Boolean, "Accept the terms and conditions to continue."),
})

/** Applies phone requirements only to customer registration. */
export function getSignUpSchema(audience: "users" | "media-partners") {
  return signUpSchema.superRefine((values, context) => {
    if (audience === "users" && !values.phoneNumber) {
      context.addIssue({
        code: "custom",
        path: ["phoneNumber"],
        message: "Enter your phone number.",
      })
    }
  })
}

export type SignUpValues = z.infer<typeof signUpSchema>
export type SignUpInput = Omit<
  SignUpValues,
  "confirmPassword" | "phoneNumber"
> &
  Partial<Pick<SignUpValues, "phoneNumber">>
