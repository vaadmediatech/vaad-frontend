import { errorAlertSchema, sendSlackErrorAlert } from "@vaad/monitoring/server"

import { env } from "@/env"

const maxRequestBytes = 12 * 1024

export async function POST(request: Request) {
  const origin = request.headers.get("origin")
  if (origin !== new URL(env.NEXT_PUBLIC_SITE_URL).origin) {
    return new Response(null, { status: 403 })
  }

  const contentLength = Number(request.headers.get("content-length"))
  if (contentLength > maxRequestBytes) {
    return new Response(null, { status: 413 })
  }

  let body: unknown
  try {
    const text = await request.text()
    if (new TextEncoder().encode(text).byteLength > maxRequestBytes) {
      return new Response(null, { status: 413 })
    }
    body = JSON.parse(text)
  } catch {
    return new Response(null, { status: 400 })
  }

  const parsed = errorAlertSchema.safeParse(body)
  if (!parsed.success) return new Response(null, { status: 400 })

  try {
    await sendSlackErrorAlert({
      alert: {
        ...parsed.data,
        app: "Web",
        environment:
          env.SENTRY_ENVIRONMENT ?? process.env.VERCEL_ENV ?? env.NODE_ENV,
      },
      botToken: env.SLACK_BOT_TOKEN,
      channelId: env.SLACK_CHANNEL_ID,
      siteUrl: env.NEXT_PUBLIC_SITE_URL,
    })
  } catch {
    return new Response(null, { status: 202 })
  }

  return new Response(null, { status: 202 })
}
