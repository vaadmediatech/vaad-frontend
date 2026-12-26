"use client"

import { Button } from "@vaad/ui/components/button"
import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import { LoadingButton } from "@vaad/ui/components/loading-button"
import {
  Timeline,
  TimelineContent,
  TimelineDate,
  TimelineHeader,
  TimelineIndicator,
  TimelineItem,
  TimelineSeparator,
  TimelineTitle,
} from "@vaad/ui/components/timeline"
import { format, isValid, parseISO } from "date-fns"
import { CheckIcon } from "lucide-react"
import { useRouter } from "next/navigation"

import { adminRoutes } from "@/constants/navigation"
import { useCompleteCampaignDeployment } from "@/features/bookings/hooks/mutations/use-complete-campaign-deployment"
import type { BookingDetails } from "@/features/bookings/types"

const stageTones = {
  AWAITING_DEPLOYMENT: "brown",
  DISPATCH_TO_SITE: "orange",
  INSTALLATION_ONGOING: "yellow",
  LIVE: "green",
  MONITORING: "blue",
  COMPLETED: "red",
} as const

function dateLabel(value: string | null) {
  if (!value) return "Date not recorded"
  const date = parseISO(value)
  return isValid(date) ? format(date, "EEEE, dd MMM yyyy") : "Date not recorded"
}

export function CampaignDeploymentTracker({
  booking,
  id,
}: {
  booking: BookingDetails
  id: string
}) {
  const router = useRouter()
  const complete = useCompleteCampaignDeployment(id)
  const tracker = booking.deploymentTracker
  const stages = tracker?.stages ?? []
  const currentIndex = stages.findIndex((stage) => stage.state === "CURRENT")
  const currentStep = currentIndex < 0 ? stages.length + 1 : currentIndex + 1

  return (
    <DashboardSection
      id="campaign-deployment-tracker"
      variant="outlined"
      className="scroll-mt-24"
    >
      <DashboardSectionHeader title="Campaign deployment tracker" />
      <DashboardSectionContent>
        {!tracker?.available ? (
          <div className="py-10 text-center">
            <p className="text-sm font-medium">
              Deployment tracking not available yet
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Your campaign deployment progress will appear here once your
              booking is confirmed.
            </p>
          </div>
        ) : stages.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            No deployment stages have been recorded yet.
          </p>
        ) : (
          <div className="mt-2">
            <Timeline value={currentStep}>
              {stages.map((stage, index) => {
                const isCurrent = stage.state === "CURRENT"
                const tone = stageTones[stage.status]

                return (
                  <TimelineItem
                    key={`${stage.status}-${index}`}
                    step={index + 1}
                  >
                    <TimelineSeparator />
                    <TimelineIndicator
                      variant="filled"
                      tone={tone}
                      animate={isCurrent && stage.action !== null}
                      animation={
                        stage.status === "AWAITING_DEPLOYMENT"
                          ? "pulse"
                          : "spin"
                      }
                    >
                      {stage.state === "COMPLETED" ? (
                        <CheckIcon className="size-3" />
                      ) : null}
                    </TimelineIndicator>
                    <TimelineContent>
                      <div className="flex min-w-0 flex-1 -translate-y-1 items-start justify-between gap-3">
                        <TimelineHeader className="min-w-0">
                          <TimelineTitle>{stage.label}</TimelineTitle>
                          <TimelineDate dateTime={stage.date ?? undefined}>
                            {dateLabel(stage.date)}
                          </TimelineDate>
                          {stage.blockedReason ? (
                            <p className="mt-1 text-xs text-muted-foreground">
                              {stage.blockedReason}
                            </p>
                          ) : null}
                        </TimelineHeader>
                        {stage.state === "COMPLETED" ? (
                          <span className="shrink-0 rounded-md bg-muted px-3 py-1.5 text-xs text-muted-foreground">
                            Completed
                          </span>
                        ) : stage.action === "COMPLETE" &&
                          stage.blockedReason ? (
                          <Button
                            size="sm"
                            onClick={() =>
                              router.push(adminRoutes.bookingCampaignReport(id))
                            }
                          >
                            Add image
                          </Button>
                        ) : stage.action === "COMPLETE" ? (
                          <LoadingButton
                            size="sm"
                            pending={complete.isPending}
                            onClick={() => complete.mutate()}
                          >
                            Complete
                          </LoadingButton>
                        ) : stage.action === "GIVE_REPORT" ? (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() =>
                              router.push(adminRoutes.bookingCampaignReport(id))
                            }
                          >
                            Give report
                          </Button>
                        ) : null}
                      </div>
                    </TimelineContent>
                  </TimelineItem>
                )
              })}
            </Timeline>
          </div>
        )}
      </DashboardSectionContent>
    </DashboardSection>
  )
}
