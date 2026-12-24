"use server"

import { getBoardDetails } from "./board-details"

/** Refresh public board information for a cart item. */
export async function getCartBoard(id: string) {
  return getBoardDetails(id)
}
