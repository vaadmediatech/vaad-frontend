import {
  createSentryErrorAlert,
  type ErrorAlert,
  type SentryEventForAlert,
} from "../shared"

export function createClientErrorAlert(
  event: SentryEventForAlert,
  environment: string
): ErrorAlert | undefined {
  const alert = createSentryErrorAlert(event, "Web", environment)
  if (!alert || alert.pageUrl || typeof window === "undefined") return alert

  return { ...alert, pageUrl: window.location.href }
}
