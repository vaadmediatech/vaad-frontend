"use server"

import { createServerPublicApiClient } from "@/lib/api-server"

import {
  type JoinNewsletter,
  joinNewsletterSchema,
} from "../schemas/join-newsletter"

export async function joinNewsletter(input: JoinNewsletter) {
  const payload = joinNewsletterSchema.parse(input)
  const client = createServerPublicApiClient()
  await client.post("/newsletters/join", payload)
}
