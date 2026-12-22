"use server"

import { createApiClient } from "@vaad/api-client"

import { env } from "@/env"

import {
  type JoinNewsletter,
  joinNewsletterSchema,
} from "../schemas/join-newsletter"

export async function joinNewsletter(input: JoinNewsletter) {
  const payload = joinNewsletterSchema.parse(input)
  const client = createApiClient({
    baseURL: env.NEXT_PUBLIC_API_URL,
    timeout: 12000,
  })
  await client.post("/newsletters/join", payload)
}
