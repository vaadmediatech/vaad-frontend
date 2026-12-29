"use server"

import { errorAlertSchema, sendSlackErrorAlert } from "@vaad/monitoring/server"

import { env } from "@/env"

export async function sendErrorAlert(input: unknown) {
  const parsed = errorAlertSchema.safeParse(input)
  if (!parsed.success) return "failed" as const

  try {
    return await sendSlackErrorAlert({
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
    // Alert delivery must never affect the browser application or Sentry capture.
    return "failed" as const
  }
}
