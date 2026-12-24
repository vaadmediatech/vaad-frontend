"use server"

import { getLandingBoards } from "@vaad/billboards"

import { createPublicBoardsClient } from "../../lib/public-boards-client"

export async function fetchLandingBoards() {
  return getLandingBoards(createPublicBoardsClient())
}
