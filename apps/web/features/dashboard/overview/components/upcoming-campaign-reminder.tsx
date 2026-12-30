"use client"

import { formatDate } from "@vaad/lib"
import { Button } from "@vaad/ui/components/button"
import {
  Notice,
  NoticeActions,
  NoticeBadge,
  NoticeClose,
  NoticeContent,
  NoticeDescription,
  NoticeHeader,
  NoticeTitle,
  NoticeToggle,
} from "@vaad/ui/components/notice"
import { toast } from "@vaad/ui/components/notify"
import type { Route } from "next"
import Link from "next/link"
import { useEffect, useId, useState } from "react"

import { useUpcomingCampaignExpiration } from "../hooks/queries/use-customer-overview"
import {
  getUpcomingCampaignReminderKey,
  useUpcomingCampaignReminderStore,
} from "../store/upcoming-campaign-reminder"
import {
  getReminderSnoozeTimestamp,
  getUpcomingReminderTiming,
} from "../utils/upcoming-campaign-reminder"

export function UpcomingCampaignReminder({ userId }: { userId: string }) {
  const noticeContentId = useId()
  const query = useUpcomingCampaignExpiration(Boolean(userId))
  const [visibleKey, setVisibleKey] = useState("")
  const [isCollapsed, setIsCollapsed] = useState(false)
  const hasHydrated = useUpcomingCampaignReminderStore(
    (state) => state.hasHydrated
  )
  const reminderKey = query.data
    ? getUpcomingCampaignReminderKey(userId, query.data.bookingId)
    : ""
  const reminder = useUpcomingCampaignReminderStore((state) =>
    reminderKey ? state.reminders[reminderKey] : undefined
  )
  const dismiss = useUpcomingCampaignReminderStore((state) => state.dismiss)
  const snoozeUntil = useUpcomingCampaignReminderStore(
    (state) => state.snoozeUntil
  )
  const campaign = query.data
  const eligible = Boolean(hasHydrated && campaign && !reminder?.dismissed)

  useEffect(() => {
    if (!eligible) return

    const timing = getUpcomingReminderTiming(
      campaign?.endDate,
      reminder?.snoozedUntil
    )
    if (!timing) return

    const openTimeout = window.setTimeout(
      () => setVisibleKey(reminderKey),
      timing.showDelay
    )
    const expiresTimeout = window.setTimeout(
      () => setVisibleKey(""),
      timing.expiresIn
    )
    return () => {
      window.clearTimeout(openTimeout)
      window.clearTimeout(expiresTimeout)
    }
  }, [eligible, reminder?.snoozedUntil, campaign?.endDate, reminderKey])

  if (!campaign || !eligible) return null

  return (
    <div className="fixed top-24 right-4 z-40 w-[min(28rem,calc(100vw-2rem))]">
      <Notice open={visibleKey === reminderKey} variant="compact">
        <NoticeHeader layout="split">
          <NoticeTitle size="compact" className="min-w-0">
            Upcoming Campaign Expiration
          </NoticeTitle>
          <div className="flex shrink-0 items-center gap-2">
            <NoticeBadge>
              Expires in {campaign.expiresInDays}{" "}
              {campaign.expiresInDays === 1 ? "day" : "days"}
            </NoticeBadge>
            <NoticeClose
              onClick={() => {
                setVisibleKey("")
                dismiss(userId, campaign.bookingId)
              }}
            />
            <NoticeToggle
              expanded={!isCollapsed}
              controlsId={noticeContentId}
              onClick={() => setIsCollapsed((collapsed) => !collapsed)}
            />
          </div>
        </NoticeHeader>
        <NoticeContent id={noticeContentId} open={!isCollapsed}>
          <div className="pt-3">
            <div className="space-y-1">
              <p className="font-medium">{campaign.name}</p>
              <NoticeDescription>
                Booking {campaign.reference}
                {campaign.mediaType ? ` · ${campaign.mediaType}` : ""}
                {campaign.location ? ` · ${campaign.location}` : ""}
              </NoticeDescription>
            </div>
            <p className="mt-4 text-sm">
              Campaign ends on {formatDate(campaign.endDate)}
            </p>
            <NoticeActions className="mt-5" orientation="vertical">
              <Button
                nativeButton={false}
                render={
                  <Link
                    href={
                      `/dashboard/bookings/${campaign.bookingId}/renewal` as Route
                    }
                  />
                }
              >
                Renew Campaign
              </Button>
              <Button
                variant="muted"
                onClick={() => {
                  setVisibleKey("")
                  snoozeUntil(
                    userId,
                    campaign.bookingId,
                    getReminderSnoozeTimestamp()
                  )
                  toast.success("We’ll remind you in 24 hours.")
                }}
              >
                Remind Later
              </Button>
            </NoticeActions>
          </div>
        </NoticeContent>
      </Notice>
    </div>
  )
}
