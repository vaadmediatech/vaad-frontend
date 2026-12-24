"use server"

import { type ExploreBoardParams, getExploreBoards } from "@vaad/billboards"

import { createPublicBoardsClient } from "../../lib/public-boards-client"

export async function searchPublicBoards(params: ExploreBoardParams) {
  return getExploreBoards(createPublicBoardsClient(), params)
}
