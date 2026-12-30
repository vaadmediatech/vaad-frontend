const DAY_IN_MS = 24 * 60 * 60 * 1000
const ENTRANCE_DELAY_MS = 2000

export function getUpcomingReminderTiming(
  endDate: string | undefined,
  snoozedUntil: number | null | undefined,
  now = Date.now()
) {
  if (!endDate) return null
  const expiresIn = Date.parse(endDate) - now
  const showDelay = Math.max(0, (snoozedUntil ?? 0) - now) + ENTRANCE_DELAY_MS

  if (!Number.isFinite(expiresIn) || expiresIn <= showDelay) return null

  return { showDelay, expiresIn }
}

export function getReminderSnoozeTimestamp(now = Date.now()) {
  return now + DAY_IN_MS
}
