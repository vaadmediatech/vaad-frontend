"use client"

import { type ChartConfig } from "@vaad/ui/components/chart"
import {
  DashboardSection,
  DashboardSectionContent,
  DashboardSectionHeader,
} from "@vaad/ui/components/dashboard"
import { ResponsiveLineChart } from "@vaad/ui/components/line-chart"
import { SectionError } from "@vaad/ui/components/section-error"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@vaad/ui/components/select"
import { Skeleton } from "@vaad/ui/components/skeleton"
import { format, isValid, parseISO } from "date-fns"
import { useState } from "react"

import { useBookingChart } from "../hooks/queries/use-bookings"
import type { BookingPeriod } from "../types"

const config = {
  bookings: { label: "Bookings", color: "var(--primary)" },
} satisfies ChartConfig
const periods = ["week", "month", "year"] as const
function chartDate(value: string, period: BookingPeriod) {
  const date = parseISO(value)
  return isValid(date)
    ? format(date, period === "year" ? "MMM" : "MMM d")
    : value
}

export function BookingChart() {
  const [period, setPeriod] = useState<BookingPeriod>("month")
  const query = useBookingChart(period)
  const points = (query.data?.points ?? []).map((point) => ({
    ...point,
    bookings: point.count,
  }))
  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader
        title="Bookings"
        action={
          <div className="flex items-center">
            <Select
              value={period}
              disabled={query.isFetching}
              onValueChange={(value) => {
                if (periods.includes(value as BookingPeriod))
                  setPeriod(value as BookingPeriod)
              }}
            >
              <SelectTrigger size="sm" aria-label="Chart period">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {periods.map((item) => (
                  <SelectItem key={item} value={item}>
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        }
      />
      <DashboardSectionContent>
        {query.isPending ? (
          <Skeleton className="h-80 w-full sm:h-96" />
        ) : query.isError ? (
          <SectionError onRetry={() => void query.refetch()} />
        ) : (
          <ResponsiveLineChart
            config={config}
            data={points}
            xKey="date"
            series="bookings"
            formatTick={(date) => chartDate(date, period)}
            className="aspect-auto h-80 w-full sm:h-96"
          />
        )}
      </DashboardSectionContent>
    </DashboardSection>
  )
}
