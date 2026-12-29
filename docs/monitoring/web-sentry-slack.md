# Web Sentry and Slack monitoring

The Web app reports actionable Sentry exceptions to Sentry and sends formatted
alerts to `#frontend-errors` through the shared `@vaad/monitoring` package.
Slack delivery is best effort and does not block Sentry capture.

## Configuration

The app reads these variables:

| Variable                                                | Purpose                                                     |
| ------------------------------------------------------- | ----------------------------------------------------------- |
| `NEXT_PUBLIC_SENTRY_DSN`                                | Sentry project DSN used by the browser and server SDKs      |
| `SENTRY_ORG`                                            | Sentry organization slug for build-time source-map uploads  |
| `SENTRY_PROJECT`                                        | Sentry project slug for build-time source-map uploads       |
| `SENTRY_ENVIRONMENT` / `NEXT_PUBLIC_SENTRY_ENVIRONMENT` | Server and browser environment labels                       |
| `SLACK_BOT_TOKEN`                                       | Server-only bot token with `chat:write`                     |
| `SLACK_CHANNEL_ID`                                      | Destination channel ID for `#frontend-errors`               |
| `SENTRY_AUTH_TOKEN`                                     | Build-only Sentry organization token for source-map uploads |

The Sentry org and project default to `fas-0u` and `vaad-web` locally. CI reads
optional GitHub Actions variables named `SENTRY_ORG` and `SENTRY_PROJECT`, with
those same values as fallbacks. Change the GitHub variables to point CI at a
different Sentry project without editing application code. Keep the Sentry auth
token and Slack bot token in secret storage; never use `NEXT_PUBLIC_` for them.

## Slack alert contents

Alerts include the app, environment, severity, sanitized summary, up to three
application stack frames (capped at 700 characters), Sentry event ID, and an
affected-page button when the event URL belongs to the configured site. Page
links omit query strings and fragments. Known framework and dependency frames,
request bodies, breadcrumbs, user objects, and full stacks are excluded.

Browser alerts post to a same-origin Route Handler, which validates the origin
and payload before calling the shared package. The shared package owns
formatting, sanitization, dedupe, and rate limits. Matching alerts are
suppressed for five minutes and each warm process is capped at 30 sends per
minute; these in-memory limits are best effort across serverless instances.
Alerts labeled `development` are suppressed in the browser and again in the
shared sender. Sentry still captures those errors. Preview and Production
environments continue to send Slack alerts.

## Production source maps

The GitHub Actions build checks the app but does not deploy it. Its source maps
cannot resolve stack traces from a separately built Vercel deployment. Configure
`SENTRY_AUTH_TOKEN`, `SENTRY_ORG`, and `SENTRY_PROJECT` in the Web project’s
Vercel environment for the production build, or connect the Vercel project using
Sentry’s Vercel integration. The build plugin uploads source maps during the
deployment build so Sentry can resolve production events to source files.

The Slack alert is sent directly from the application’s Sentry `beforeSend`
hook and does not use the build token. It includes the short stack excerpt
available on the event at capture time; Sentry source-map resolution happens
after ingestion and does not rewrite the stack already sent to Slack.
