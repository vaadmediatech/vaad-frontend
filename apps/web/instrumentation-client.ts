import * as Sentry from "@sentry/nextjs"
import { createClientErrorAlert } from "@vaad/monitoring/client"

const environment =
  process.env.NEXT_PUBLIC_SENTRY_ENVIRONMENT ?? process.env.NODE_ENV

const dataCollection = {
  userInfo: false,
  graphQL: { document: false, variables: false },
  genAI: { inputs: false, outputs: false },
  databaseQueryData: false,
  queues: false,
  httpBodies: [],
  httpHeaders: { deny: ["forwarded", "-ip", "remote-", "via", "-user"] },
  cookies: { deny: ["forwarded", "-ip", "remote-", "via", "-user"] },
  urlQueryParams: { deny: ["forwarded", "-ip", "remote-", "via", "-user"] },
}

if (process.env.NEXT_PUBLIC_SENTRY_DSN) {
  Sentry.init({
    dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
    environment,
    dataCollection,
    tracesSampleRate: environment === "development" ? 1 : 0.1,
    tunnel: true,
    beforeSend(event) {
      const alert = createClientErrorAlert(event, environment)
      if (alert && environment.toLowerCase() !== "development") {
        void fetch("/api/monitoring/alerts", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(alert),
          keepalive: true,
        }).catch(() => undefined)
      }
      return event
    },
  })
}

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart
