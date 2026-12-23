"use server"

import { getExploreBoards } from "@vaad/billboards"

import { createPublicBoardsClient } from "../../lib/public-boards-client"
import { homepageMediaTypeSchema } from "../../schemas/homepage-media"

export async function fetchHomepageMediaBoards(mediaType: string) {
  return getExploreBoards(
    createPublicBoardsClient(),
    homepageMediaTypeSchema.parse(mediaType)
  )
}
