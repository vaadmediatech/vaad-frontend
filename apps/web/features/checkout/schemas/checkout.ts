import { z } from "zod"

export const orderIdSchema = z.string().regex(/^[a-f\d]{24}$/i)
export const artworkUrlSchema = z.url().refine((value) => {
  try {
    const url = new URL(value)
    return url.protocol === "https:" && !url.username && !url.password
  } catch {
    return false
  }
}, "Enter a valid HTTPS URL.")

export const orderItemSchema = z.object({
  billboardId: orderIdSchema,
  durationInMonths: z.number().int().min(1),
  startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
})

export const checkoutFormSchema = z.object({
  brandName: z.string().trim().min(1, "Enter your brand name."),
  location: z.string().trim().min(1, "Enter your location."),
  industry: z.string().trim().min(1, "Select an industry."),
  campaignObjective: z.string().trim().min(1, "Select a campaign objective."),
  additionalInfo: z.string(),
  documents: z.array(artworkUrlSchema),
  acceptTermsAndConditions: z
    .boolean()
    .refine(Boolean, "Accept the terms to continue."),
})

// Drafts can contain incomplete fields and partially typed URLs.
export const checkoutDraftSchema = z.object({
  brandName: z.string(),
  location: z.string(),
  industry: z.string(),
  campaignObjective: z.string(),
  additionalInfo: z.string(),
  documents: z.array(z.string()),
  acceptTermsAndConditions: z.boolean(),
})

export const checkoutRequestSchema = checkoutFormSchema
  .omit({ location: true })
  .extend({
    orderItems: z.array(orderItemSchema).min(1),
    paymentType: z.enum(["PAY_LATER", "CONFIRMED"]),
  })

export const summarySchema = z.object({
  count: z.number(),
  items: z.array(
    orderItemSchema.extend({
      startDate: z.string(),
      name: z.string(),
      mediaType: z.string(),
      location: z.string(),
      photo: z.string().optional(),
      endDate: z.string(),
      pricePerMonth: z.number(),
      amount: z.number(),
    })
  ),
  subtotal: z.number(),
  serviceFee: z.number(),
  vat: z.number(),
  total: z.number(),
})

export const paymentLinkSchema = z.object({
  paymentLink: z.url(),
  paymentReference: z.string().min(1),
})

export type PaymentLinkResponse = z.infer<typeof paymentLinkSchema>

export const orderSchema = z.object({
  _id: orderIdSchema,
  status: z.string(),
  brandName: z.string(),
  industry: z.string(),
  campaignObjective: z.string(),
  additionalInfo: z.string().optional(),
  documents: z.array(z.string()).default([]),
  subtotal: z.number(),
  serviceFee: z.number(),
  vat: z.number(),
  totalAmount: z.number(),
  bookings: z.array(
    z.object({
      billboard: z.union([
        z.string(),
        z.object({
          _id: z.string().optional(),
          productType: z.string().optional(),
          mediaType: z.string().optional(),
        }),
      ]),
      startDate: z.string(),
      endDate: z.string(),
      durationInMonths: z.number(),
      amount: z.number(),
    })
  ),
  paymentLink: z.string().optional(),
  paymentReference: z.string().optional(),
})

export const verificationSchema = z.object({
  status: z.enum(["PAID", "PENDING", "FAILED"]),
  orderId: orderIdSchema,
})

export type PaymentVerificationResponse = z.infer<typeof verificationSchema>

export type CheckoutForm = z.infer<typeof checkoutFormSchema>
export type CheckoutRequest = z.infer<typeof checkoutRequestSchema>
export type OrderItem = z.infer<typeof orderItemSchema>
export type BookingSummary = z.infer<typeof summarySchema>
export type Order = z.infer<typeof orderSchema>
