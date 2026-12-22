import { z } from "zod"

export const homepageMediaTypeSchema = z.enum([
  "Transit Advertising",
  "Bus Shelter",
  "Retail Store Advertising",
])

export type HomepageMediaType = z.infer<typeof homepageMediaTypeSchema>
