import {
  createSentryErrorAlert,
  type ErrorAlert,
  errorAlertSchema,
  sanitizeAlertPageUrl,
  sanitizeAlertStackExcerpt,
  sanitizeAlertSummary,
  type SentryEventForAlert,
} from "../shared"

const duplicateWindowMs = 5 * 60 * 1000
const rateWindowMs = 60 * 1000
const maxAlertsPerWindow = 30
const duplicateKeys = new Map<string, number>()
let rateWindowStartedAt = 0
let alertCountInWindow = 0

type SendSlackErrorAlertOptions = {
  botToken?: string
  channelId?: string
  siteUrl: string
  alert: ErrorAlert
}

export type SlackDeliveryResult =
  "sent" | "disabled" | "duplicate" | "rate-limited" | "failed"

function createDuplicateKey(alert: ErrorAlert) {
  const normalizedSummary = alert.summary.toLowerCase().replace(/\s+/g, " ")
  const value = `${alert.app}|${alert.environment}|${alert.severity}|${normalizedSummary}`
  let hash = 2166136261

  for (let index = 0; index < value.length; index += 1) {
    hash = Math.imul(hash ^ value.charCodeAt(index), 16777619)
  }

  return (hash >>> 0).toString(16)
}

function canSendAlert(alert: ErrorAlert, now: number) {
  if (now - rateWindowStartedAt >= rateWindowMs) {
    rateWindowStartedAt = now
    alertCountInWindow = 0
  }

  for (const [key, expiresAt] of duplicateKeys) {
    if (expiresAt <= now) duplicateKeys.delete(key)
  }

  const key = createDuplicateKey(alert)
  if ((duplicateKeys.get(key) ?? 0) > now)
    return { allowed: false as const, reason: "duplicate" as const, key }
  if (alertCountInWindow >= maxAlertsPerWindow) {
    return { allowed: false as const, reason: "rate-limited" as const, key }
  }

  duplicateKeys.set(key, now + duplicateWindowMs)
  alertCountInWindow += 1
  return { allowed: true as const, key }
}

function escapeSlackText(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
}

function createSlackMessage(alert: ErrorAlert) {
  const summary = escapeSlackText(sanitizeAlertSummary(alert.summary))
  const text = `${alert.app} ${alert.severity}: ${sanitizeAlertSummary(alert.summary)}`
  const blocks: Array<Record<string, unknown>> = [
    {
      type: "header",
      text: { type: "plain_text", text: `${alert.app} error`, emoji: false },
    },
    {
      type: "section",
      fields: [
        {
          type: "mrkdwn",
          text: `*Environment*\n${escapeSlackText(alert.environment)}`,
        },
        {
          type: "mrkdwn",
          text: `*Severity*\n${escapeSlackText(alert.severity)}`,
        },
      ],
    },
    {
      type: "section",
      text: { type: "mrkdwn", text: `*Summary*\n${summary}` },
    },
    ...(alert.stackExcerpt
      ? [
          {
            type: "section",
            text: {
              type: "mrkdwn",
              text: `*Stack excerpt*\n\`\`\`\n${escapeSlackText(alert.stackExcerpt)}\n\`\`\``,
            },
          },
        ]
      : []),
    {
      type: "context",
      elements: [
        {
          type: "mrkdwn",
          text: `Sentry reference: \`${alert.eventId}\``,
        },
      ],
    },
  ]

  if (alert.pageUrl) {
    blocks.push({
      type: "actions",
      elements: [
        {
          type: "button",
          text: {
            type: "plain_text",
            text: "Open affected page",
            emoji: false,
          },
          url: alert.pageUrl,
          action_id: "open_affected_page",
        },
      ],
    })
  }

  return { text, blocks }
}

export async function sendSlackErrorAlert({
  botToken,
  channelId,
  siteUrl,
  alert,
}: SendSlackErrorAlertOptions): Promise<SlackDeliveryResult> {
  if (
    !botToken ||
    !channelId ||
    alert.environment.toLowerCase() === "development"
  ) {
    return "disabled"
  }

  const parsed = errorAlertSchema.safeParse({
    ...alert,
    summary: sanitizeAlertSummary(alert.summary),
    stackExcerpt: alert.stackExcerpt
      ? sanitizeAlertStackExcerpt(alert.stackExcerpt)
      : undefined,
    pageUrl: sanitizeAlertPageUrl(alert.pageUrl, siteUrl),
  })
  if (!parsed.success) return "failed"

  const now = Date.now()
  const decision = canSendAlert(parsed.data, now)
  if (!decision.allowed) return decision.reason

  try {
    const response = await fetch("https://slack.com/api/chat.postMessage", {
      method: "POST",
      headers: {
        authorization: `Bearer ${botToken}`,
        "content-type": "application/json; charset=utf-8",
      },
      body: JSON.stringify({
        channel: channelId,
        ...createSlackMessage(parsed.data),
        unfurl_links: false,
        unfurl_media: false,
      }),
      signal: AbortSignal.timeout(3000),
      cache: "no-store",
    })

    if (!response.ok) {
      duplicateKeys.delete(decision.key)
      return "failed"
    }

    const result: unknown = await response.json()
    if (
      typeof result !== "object" ||
      result === null ||
      !("ok" in result) ||
      result.ok !== true
    ) {
      duplicateKeys.delete(decision.key)
      return "failed"
    }

    return "sent"
  } catch {
    duplicateKeys.delete(decision.key)
    return "failed"
  }
}

export { createSentryErrorAlert, errorAlertSchema, sanitizeAlertSummary }
export type { SentryEventForAlert }
