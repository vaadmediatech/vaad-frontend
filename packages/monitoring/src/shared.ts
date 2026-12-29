import { z } from "zod"

export const alertSeveritySchema = z.enum(["fatal", "error", "warning"])

export const errorAlertSchema = z.object({
  app: z.string().trim().min(1).max(40),
  environment: z.string().trim().min(1).max(40),
  severity: alertSeveritySchema,
  summary: z.string().trim().min(1).max(500),
  stackExcerpt: z.string().trim().min(1).max(900).optional(),
  eventId: z.string().regex(/^[a-f\d]{32}$/i),
  pageUrl: z.string().trim().url().max(2048).optional(),
})

export type ErrorAlert = z.infer<typeof errorAlertSchema>
export type AlertSeverity = z.infer<typeof alertSeveritySchema>

type SentryStackFrame = {
  filename?: string
  abs_path?: string
  function?: string
  lineno?: number
  lineNo?: number
  colno?: number
  in_app?: boolean
}

export type SentryEventForAlert = {
  event_id?: string
  level?: string
  message?: string
  request?: { url?: string }
  exception?: {
    values?: Array<{
      type?: string
      value?: string
      stacktrace?: { frames?: SentryStackFrame[] }
    }>
  }
}

const sensitivePatterns = [
  /\bBearer\s+[\w.~-]+/gi,
  /\b(?:xox[baprs]-[\w-]+|sk_(?:live|test)_[\w]+)\b/gi,
  /\b(?:password|passwd|secret|token|authorization)\s*[:=]\s*[^\s,;]+/gi,
  /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi,
  /https?:\/\/[^\s?#]+\?[^\s#]*/gi,
]

function redactSensitiveText(value: string, limit: number): string {
  let summary = value.replace(/[\r\n\t]+/g, " ").trim()

  for (const pattern of sensitivePatterns) {
    summary = summary.replace(pattern, "[redacted]")
  }

  return summary.slice(0, limit)
}

export function sanitizeAlertSummary(value: string): string {
  return redactSensitiveText(value, 280) || "Unspecified application error"
}

export function sanitizeAlertStackExcerpt(value: string): string | undefined {
  let excerpt = value.replace(/\r/g, "").replace(/[\t`]/g, " ")

  for (const pattern of sensitivePatterns) {
    excerpt = excerpt.replace(pattern, "[redacted]")
  }

  return (
    excerpt
      .split("\n")
      .map((line) => line.replace(/\s+/g, " ").trim())
      .filter(Boolean)
      .join("\n")
      .slice(0, 700) || undefined
  )
}

function isApplicationFrame(frame: SentryStackFrame) {
  if (frame.in_app === true) return true

  const filename = frame.filename ?? frame.abs_path ?? ""
  return (
    /(?:^|\/)(?:app|src|features|packages)\//.test(filename) &&
    !/(?:node_modules|\/_next\/|\/next\/|react-dom)/i.test(filename)
  )
}

function createStackExcerpt(event: SentryEventForAlert) {
  const frames = event.exception?.values?.at(-1)?.stacktrace?.frames
  if (!frames?.length) return undefined

  const lines = frames
    .filter(isApplicationFrame)
    .slice(-3)
    .reverse()
    .map((frame) => {
      const rawFilename = frame.filename ?? frame.abs_path ?? "application"
      const filename = rawFilename
        .split(/[?#]/, 1)[0]!
        .replace(/^app:\/\/+/, "")
        .replace(/^webpack-internal:\/\/+/, "")
        .replace(
          /^.*?\/(?:apps\/web\/)?(?=(?:app|src|features|packages)\/)/,
          ""
        )
        .slice(-160)
      const functionName = frame.function?.replace(/[\r\n\t`]+/g, " ").trim()
      const lineNumber = frame.lineno ?? frame.lineNo

      return [
        functionName ? `${functionName} — ` : "",
        filename,
        typeof lineNumber === "number" ? `:${lineNumber}` : "",
      ].join("")
    })

  if (!lines.length) return undefined
  return sanitizeAlertStackExcerpt(lines.join("\n"))
}

export function createSentryErrorAlert(
  event: SentryEventForAlert,
  app: string,
  environment: string
): ErrorAlert | undefined {
  const exception = event.exception?.values?.at(-1)
  const severity = alertSeveritySchema.safeParse(event.level)

  if (!event.event_id || (!exception && !severity.success)) return

  const summary = [exception?.type, exception?.value ?? event.message]
    .filter(Boolean)
    .join(": ")

  return {
    app,
    environment,
    severity: severity.success ? severity.data : "error",
    summary: sanitizeAlertSummary(summary),
    stackExcerpt: createStackExcerpt(event),
    eventId: event.event_id,
    pageUrl: event.request?.url,
  }
}

export function sanitizeAlertPageUrl(
  value: string | undefined,
  siteUrl: string
) {
  if (!value) return undefined

  try {
    const page = new URL(value)
    const site = new URL(siteUrl)
    if (page.origin !== site.origin) return undefined
    page.search = ""
    page.hash = ""
    return page.toString()
  } catch {
    return undefined
  }
}
