import { locationValueSchema } from "@vaad/location/schemas"
import { z } from "zod"

import { mediaSchema } from "../schemas/media"

export const createBoardSchema = z
  .object({
    partnerId: z.string().min(1, "Select a media partner."),
    availability: z.enum(["NOW", "LATER"]),
    availableDate: z.date().optional(),
    mediaType: z.string().min(1, "Select a media type."),
    productType: z.string().min(1, "Select a product."),
    price: z.number().min(1, "Enter a price of at least 1."),
    discountId: z.string().optional(),
    location: locationValueSchema.nullable(),
    locationAddress: z.string().trim().min(1, "Enter a location."),
    landmark: z.string().min(1, "Select a landmark."),
    illumination: z.string().min(1, "Select illumination."),
    format: z.string().min(1, "Select a format."),
    city: z.string().min(1, "Select a city."),
    state: z.string().min(1, "Select a state."),
    width: z.number().min(1, "Enter a width of at least 1."),
    height: z.number().min(1, "Enter a height of at least 1."),
    ...mediaSchema.shape,
    photos: mediaSchema.shape.photos.max(5, "Add no more than five assets."),
  })
  .superRefine((values, context) => {
    if (
      values.availability === "LATER" &&
      (!values.availableDate || values.availableDate <= new Date())
    ) {
      context.addIssue({
        code: "custom",
        path: ["availableDate"],
        message: "Select a future date.",
      })
    }
  })

export type CreateBoardValues = z.infer<typeof createBoardSchema>
export const boardDetailsFields = [
  "partnerId",
  "availability",
  "availableDate",
  "mediaType",
  "productType",
  "price",
  "discountId",
  "locationAddress",
  "landmark",
  "illumination",
  "format",
  "city",
  "state",
  "width",
  "height",
] as const satisfies readonly (keyof CreateBoardValues)[]

/** Select only fields accepted by the current create endpoint. */
export function toCreateBoardPayload(values: CreateBoardValues) {
  const {
    partnerId,
    availability,
    mediaType,
    productType,
    price,
    discountId,
    locationAddress,
    landmark,
    illumination,
    format,
    city,
    state,
    width,
    height,
    photos,
    description,
  } = values
  return {
    partnerId,
    availability,
    mediaType,
    productType,
    price,
    locationAddress,
    landmark,
    illumination,
    format,
    city,
    state,
    width,
    height,
    photos,
    ...(availability === "LATER" && values.availableDate
      ? { availableDate: values.availableDate.toISOString() }
      : {}),
    ...(discountId ? { discountId } : {}),
    ...(description ? { description } : {}),
  }
}

export function emptyBoardValues(): CreateBoardValues {
  return {
    partnerId: "",
    availability: "NOW",
    mediaType: "",
    productType: "",
    price: 0,
    location: null,
    locationAddress: "",
    landmark: "",
    illumination: "",
    format: "",
    city: "",
    state: "",
    width: 0,
    height: 0,
    mediaMode: "files",
    photos: [],
    description: "",
  }
}
