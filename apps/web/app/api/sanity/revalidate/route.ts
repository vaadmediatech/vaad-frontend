import { revalidateTag } from "next/cache"
import type { NextRequest } from "next/server"
import { parseBody } from "next-sanity/webhook"
import { z } from "zod"

import { env } from "@/env"

const payloadSchema = z.object({ _type: z.string() })

const tagsByType: Record<string, string> = {
  post: "sanity:blog",
  author: "sanity:blog",
  category: "sanity:blog",
  blogSettings: "sanity:blog",
  faq: "sanity:faq",
  legalPage: "sanity:legal",
}

export async function POST(request: NextRequest) {
  if (!env.SANITY_REVALIDATE_SECRET) {
    return Response.json(
      { error: "Webhook is not configured" },
      { status: 503 }
    )
  }

  try {
    const { body, isValidSignature } = await parseBody<unknown>(
      request,
      env.SANITY_REVALIDATE_SECRET
    )
    if (!isValidSignature) {
      return Response.json({ error: "Invalid signature" }, { status: 401 })
    }
    const parsed = payloadSchema.safeParse(body)
    if (!parsed.success || !Object.hasOwn(tagsByType, parsed.data._type)) {
      return Response.json({ error: "Invalid document type" }, { status: 400 })
    }

    const tag = tagsByType[parsed.data._type]!
    revalidateTag(tag, { expire: 0 })
    return Response.json({ revalidated: tag })
  } catch {
    return Response.json({ error: "Invalid webhook payload" }, { status: 400 })
  }
}
