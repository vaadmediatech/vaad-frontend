import { z } from "zod"

export const homepageMediaTypeSchema = z.enum([
  "Static Billboard",
  "LED Billboard",
  "Transit Advertising",
  "Lamppost Advertising",
  "Airport Advertising",
  "Bus Shelter",
  "Retail Store Advertising",
])

export type HomepageMediaType = z.infer<typeof homepageMediaTypeSchema>
