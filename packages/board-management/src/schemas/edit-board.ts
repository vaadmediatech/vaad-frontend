import { z } from "zod"

import type { Board } from "../types"
import {
  createBoardSchema,
  type CreateBoardValues,
  emptyBoardValues,
} from "./create-board"

export const boardAssetEditSchema = z.object({
  photos: createBoardSchema.shape.photos.min(1, "Add at least one asset."),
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

const scalarFields = [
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
] as const satisfies readonly (keyof CreateBoardValues)[]

export type BoardEditPayload = Partial<
  Pick<
    CreateBoardValues,
    (typeof scalarFields)[number] | "photos" | "availability" | "description"
  >
> & {
  availableDate?: string
  discountId?: string | null
}

export function boardInformationChanges(
  values: CreateBoardValues,
  original: CreateBoardValues
): BoardEditPayload {
  const changes: BoardEditPayload = {}
  for (const key of scalarFields) {
    if (values[key] !== original[key])
      Object.assign(changes, { [key]: values[key] })
  }
  if (changes.state) changes.city = values.city
  if (changes.mediaType) changes.productType = values.productType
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
