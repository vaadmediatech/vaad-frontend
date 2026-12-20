import { z } from "zod"

import { mediaSchema } from "@/schemas/media"

export const campaignImageSchema = mediaSchema.extend({
  photos: mediaSchema.shape.photos
    .min(1, "Upload an image or enter an image URL.")
    .max(10, "Add up to 10 images at a time."),
  description: z.string().max(500).optional(),
})
