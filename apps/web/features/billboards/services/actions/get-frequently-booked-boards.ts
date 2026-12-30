"use server"

import { getFrequentlyBookedBoards } from "@vaad/billboards"

import { createPublicBoardsClient } from "../../lib/public-boards-client"

export async function fetchFrequentlyBookedBoards(limit = 3) {
  return getFrequentlyBookedBoards(createPublicBoardsClient(), limit)
}
