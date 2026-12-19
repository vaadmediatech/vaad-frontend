import { z } from "zod"

import type { Board } from "../types"
import { type CreateBoardValues, emptyBoardValues } from "./create-board"

export const boardAssetEditSchema = z.object({
  photos: z
    .array(z.url({ protocol: /^https?$/ }))
    .min(1, "Add at least one asset.")
    .max(5, "Add no more than five assets."),
  description: z.string().max(500, "Use at most 500 characters.").optional(),
})

export function boardEditValues(board: Board): CreateBoardValues {
  const date = board.availableDate ? new Date(board.availableDate) : undefined
  const scheduled =
    date &&
    !Number.isNaN(date.getTime()) &&
    date > new Date() &&
    ["available", "unavailable"].includes(board.status.toLowerCase())
  return {
    ...emptyBoardValues(),
    partnerId: board.partnerId,
    availability: scheduled ? "LATER" : "NOW",
    availableDate: scheduled ? date : undefined,
    mediaType: board.mediaType,
    productType: board.productType,
    price: board.price,
    discountId: board.discountId ?? "",
    locationAddress: board.locationAddress,
    landmark: board.landmark,
    illumination: board.illumination ?? "",
    format: board.format ?? "",
    city: board.city,
    state: board.state,
    width: board.width,
    height: board.height,
    photos: board.photos ?? [],
    description: board.description ?? "",
  }
}

export const boardInformationEditFields = [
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

export type BoardEditPayload = Partial<
  Pick<
    CreateBoardValues,
    | "partnerId"
    | "mediaType"
    | "productType"
    | "price"
    | "locationAddress"
    | "landmark"
    | "illumination"
    | "format"
    | "city"
    | "state"
    | "width"
    | "height"
    | "photos"
  >
> & {
  availability?: "NOW" | "LATER"
  availableDate?: string
  discountId?: string | null
  description?: string
}

export function boardInformationChanges(
  values: CreateBoardValues,
  original: CreateBoardValues
): BoardEditPayload {
  const changes: BoardEditPayload = {}
  for (const key of [
    "partnerId",
    "mediaType",
    "productType",
    "price",
    "locationAddress",
    "landmark",
    "illumination",
    "format",
    "city",
    "state",
    "width",
    "height",
  ] as const) {
    if (values[key] !== original[key])
      Object.assign(changes, { [key]: values[key] })
  }
  if (values.discountId !== original.discountId)
    changes.discountId = values.discountId || null
  if (
    values.availability !== original.availability ||
    (values.availability === "LATER" &&
      values.availableDate?.getTime() !== original.availableDate?.getTime())
  ) {
    changes.availability = values.availability
    if (values.availability === "LATER" && values.availableDate)
      changes.availableDate = values.availableDate.toISOString()
  }
  return changes
}
