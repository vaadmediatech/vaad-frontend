import { Badge } from "@vaad/ui/components/badge"
import { Button } from "@vaad/ui/components/button"
import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard-section"
import {
  Timeline,
  TimelineContent,
  TimelineDate,
  TimelineHeader,
  TimelineIndicator,
  type TimelineIndicatorTone,
  TimelineItem,
  TimelineSeparator,
  TimelineTitle,
} from "@vaad/ui/components/timeline"
import { CheckIcon } from "lucide-react"

const stages: { title: string; date: string; tone: TimelineIndicatorTone }[] = [
  { title: "Production ongoing", date: "28 May 2026", tone: "brown" },
  { title: "Dispatch to site", date: "28 May 2026", tone: "orange" },
  { title: "Installation ongoing", date: "28 May 2026", tone: "yellow" },
  { title: "Live", date: "18 June 2026", tone: "green" },
  { title: "Monitoring / Compliance", date: "18 June 2026", tone: "blue" },
]

const currentStep = stages.length

export function DeploymentPreview() {
  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader title="Campaign deployment tracker" />
      <DashboardSectionContent>
        <Timeline
          defaultValue={currentStep}
          aria-label="Campaign deployment stages"
        >
          {stages.map((stage, index) => (
            <TimelineItem key={stage.title} step={index + 1}>
              <TimelineHeader>
                <TimelineSeparator />
                <TimelineIndicator variant="filled" tone={stage.tone}>
                  {index + 1 < currentStep && (
                    <CheckIcon className="size-3.5" />
                  )}
                  {index + 1 === currentStep && (
                    <>
                      <span className="absolute inset-0 rounded-full border-2 border-primary border-t-transparent motion-safe:animate-timeline-spin" />
                      <span className="size-1.5 rounded-full bg-primary" />
                    </>
                  )}
                </TimelineIndicator>
                <TimelineTitle>{stage.title}</TimelineTitle>
              </TimelineHeader>
              <div className="flex items-center justify-between gap-4">
                <TimelineContent>
                  <TimelineDate>{stage.date}</TimelineDate>
                </TimelineContent>
                {index + 1 < currentStep ? (
                  <Badge variant="secondary">Completed</Badge>
                ) : (
                  <Button disabled size="sm">
                    In progress
                  </Button>
                )}
              </div>
            </TimelineItem>
          ))}
        </Timeline>
      </DashboardSectionContent>
    </DashboardSection>
  )
}
