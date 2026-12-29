import * as Sentry from "@sentry/nextjs"
import {
  createSentryErrorAlert,
  sendSlackErrorAlert,
} from "@vaad/monitoring/server"

import { env } from "./env"

const environment =
  env.SENTRY_ENVIRONMENT ?? process.env.VERCEL_ENV ?? env.NODE_ENV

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

if (env.NEXT_PUBLIC_SENTRY_DSN) {
  Sentry.init({
    dsn: env.NEXT_PUBLIC_SENTRY_DSN,
    environment,
    dataCollection,
    tracesSampleRate: environment === "development" ? 1 : 0.1,
    integrations: [Sentry.serveTunnelIntegration()],
    _experiments: { agentSetupComplete: true },
    async beforeSend(event) {
      const alert = createSentryErrorAlert(event, "Web", environment)
      if (alert) {
        await sendSlackErrorAlert({
          alert,
          botToken: env.SLACK_BOT_TOKEN,
          channelId: env.SLACK_CHANNEL_ID,
          siteUrl: env.NEXT_PUBLIC_SITE_URL,
        })
      }
      return event
    },
  })
}
