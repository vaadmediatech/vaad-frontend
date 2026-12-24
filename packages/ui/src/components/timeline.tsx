"use client"

import { cn } from "@vaad/ui/lib/utils"
import { Slot } from "radix-ui"
import * as React from "react"

// Types
type TimelineContextValue = {
  activeStep: number
  setActiveStep: (step: number) => void
}

// Context
const TimelineContext = React.createContext<TimelineContextValue | undefined>(
  undefined
)

const useTimeline = () => {
  const context = React.useContext(TimelineContext)
  if (!context) {
    throw new Error("useTimeline must be used within a Timeline")
  }
  return context
}

// Components
interface TimelineProps extends React.HTMLAttributes<HTMLDivElement> {
  defaultValue?: number
  value?: number
  onValueChange?: (value: number) => void
  orientation?: "horizontal" | "vertical"
}

function Timeline({
  defaultValue = 1,
  value,
  onValueChange,
  orientation = "vertical",
  className,
  ...props
}: TimelineProps) {
  const [activeStep, setInternalStep] = React.useState(defaultValue)

  const setActiveStep = React.useCallback(
    (step: number) => {
      if (value === undefined) {
        setInternalStep(step)
      }
      onValueChange?.(step)
    },
    [value, onValueChange]
  )

  const currentStep = value ?? activeStep

  return (
    <TimelineContext.Provider
      value={{ activeStep: currentStep, setActiveStep }}
    >
      <div
        className={cn(
          "group/timeline flex data-[orientation=horizontal]:w-full data-[orientation=horizontal]:flex-row data-[orientation=vertical]:flex-col",
          className
        )}
        data-orientation={orientation}
        data-slot="timeline"
        {...props}
      />
    </TimelineContext.Provider>
  )
}

// TimelineContent
function TimelineContent({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("text-sm text-muted-foreground", className)}
      data-slot="timeline-content"
      {...props}
    />
  )
}

// TimelineDate
interface TimelineDateProps extends React.TimeHTMLAttributes<HTMLTimeElement> {
  asChild?: boolean
}

function TimelineDate({
  asChild = false,
  className,
  ...props
}: TimelineDateProps) {
  const Comp = asChild ? Slot.Root : "time"

  return (
    <Comp
      className={cn(
        "block text-action font-normal text-muted-foreground",
        className
      )}
      data-slot="timeline-date"
      {...props}
    />
  )
}

// TimelineHeader
function TimelineHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn(className)} data-slot="timeline-header" {...props} />
  )
}

// TimelineIndicator
const timelineIndicatorTones = {
  primary: "bg-primary text-white",
  brown: "bg-warning-900 text-white",
  orange: "bg-orange-300 text-white",
  yellow: "bg-warning-400 text-white",
  green: "bg-success-500 text-white",
  blue: "bg-info-500 text-white",
  red: "bg-destructive text-white",
} as const

const TimelineItemState = React.createContext<
  "completed" | "current" | "upcoming"
>("upcoming")

export type TimelineIndicatorTone = keyof typeof timelineIndicatorTones

interface TimelineIndicatorProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: TimelineIndicatorTone
  variant?: "default" | "filled"
  animate?: boolean
  animation?: "spin" | "pulse"
  asChild?: boolean
}

function TimelineIndicator({
  asChild = false,
  variant = "default",
  tone = "primary",
  animate = true,
  animation = "spin",
  className,
  children,
  ...props
}: TimelineIndicatorProps) {
  const state = React.useContext(TimelineItemState)
  const Comp = asChild ? Slot.Root : "div"
  return (
    <Comp
      aria-hidden="true"
      className={cn(
        "absolute size-4 rounded-full border-2 border-primary/20 group-data-completed/timeline-item:border-primary group-data-[orientation=horizontal]/timeline:-top-6 group-data-[orientation=horizontal]/timeline:left-0 group-data-[orientation=horizontal]/timeline:-translate-y-1/2 group-data-[orientation=vertical]/timeline:top-0 group-data-[orientation=vertical]/timeline:-left-6 group-data-[orientation=vertical]/timeline:-translate-x-1/2",
        variant === "filled" &&
          "flex size-5 items-center justify-center border-none bg-primary/10",
        variant === "filled" &&
          state === "completed" &&
          timelineIndicatorTones[tone],
        variant === "filled" && state === "current" && "bg-background",
        className
      )}
      data-slot="timeline-indicator"
      {...props}
    >
      {state === "current" && animate && animation === "pulse" ? (
        <span className="relative flex size-full items-center justify-center">
          <span className="absolute size-3 animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite] rounded-full bg-primary/35 motion-reduce:animate-none" />
          <span className="relative size-2 rounded-full bg-primary" />
        </span>
      ) : state === "current" && animate ? (
        <span className="size-4.5 animate-[spin_1.6s_linear_infinite] rounded-full border-2 border-primary/30 border-t-primary" />
      ) : (
        children
      )}
    </Comp>
  )
}

// TimelineItem
interface TimelineItemProps extends React.HTMLAttributes<HTMLDivElement> {
  step: number
}

function TimelineItem({ step, className, ...props }: TimelineItemProps) {
  const { activeStep } = useTimeline()

  const state =
    step < activeStep
      ? "completed"
      : step === activeStep
        ? "current"
        : "upcoming"
  return (
    <TimelineItemState.Provider value={state}>
      <div
        className={cn(
          "group/timeline-item relative flex flex-1 flex-col gap-0.5 group-data-[orientation=horizontal]/timeline:mt-8 group-data-[orientation=horizontal]/timeline:not-last:pe-8 group-data-[orientation=vertical]/timeline:ms-8 group-data-[orientation=vertical]/timeline:min-h-[70px] group-data-[orientation=vertical]/timeline:flex-none",
          className
        )}
        data-completed={step < activeStep || undefined}
        data-current={step === activeStep || undefined}
        aria-current={step === activeStep ? "step" : undefined}
        data-slot="timeline-item"
        {...props}
      />
    </TimelineItemState.Provider>
  )
}

// TimelineSeparator
function TimelineSeparator({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "absolute self-start bg-border group-last/timeline-item:hidden group-data-[orientation=horizontal]/timeline:-top-6 group-data-[orientation=horizontal]/timeline:h-0.5 group-data-[orientation=horizontal]/timeline:w-[calc(100%-1rem-0.25rem)] group-data-[orientation=horizontal]/timeline:translate-x-4.5 group-data-[orientation=horizontal]/timeline:-translate-y-1/2 group-data-[orientation=vertical]/timeline:-left-6 group-data-[orientation=vertical]/timeline:h-10 group-data-[orientation=vertical]/timeline:w-0.5 group-data-[orientation=vertical]/timeline:-translate-x-1/2 group-data-[orientation=vertical]/timeline:translate-y-6",
        className
      )}
      data-slot="timeline-separator"
      {...props}
    />
  )
}

// TimelineTitle
function TimelineTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn("text-action font-medium", className)}
      data-slot="timeline-title"
      {...props}
    />
  )
}

export {
  Timeline,
  TimelineContent,
  TimelineDate,
  TimelineHeader,
  TimelineIndicator,
  TimelineItem,
  TimelineSeparator,
  TimelineTitle,
}
