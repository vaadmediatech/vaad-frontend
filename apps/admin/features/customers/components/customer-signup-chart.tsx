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

import { useCustomerSignups } from "../hooks/queries/use-customers"
import type { CustomerPeriod } from "../types"

const config = {
  signups: { label: "Sign-ups", color: "var(--primary)" },
} satisfies ChartConfig
const periods = ["week", "month", "year"] as const

function chartDate(value: string, period: CustomerPeriod) {
  const date = parseISO(value)
  return isValid(date)
    ? format(date, period === "year" ? "MMM" : "MMM d")
    : value
}

export function CustomerSignupChart() {
  const [period, setPeriod] = useState<CustomerPeriod>("month")
  const query = useCustomerSignups(period)
  const points = (query.data?.points ?? []).map((point) => ({
    ...point,
    signups: point.count,
  }))
  return (
    <DashboardSection variant="outlined">
      <DashboardSectionHeader
        title="Sign up rate"
        action={
          <Select
            value={period}
            onValueChange={(value) => {
              if (periods.includes(value as CustomerPeriod))
                setPeriod(value as CustomerPeriod)
            }}
          >
            <SelectTrigger size="sm" aria-label="Sign-up chart period">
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
            series="signups"
            formatTick={(date) => chartDate(date, period)}
            className="aspect-auto h-80 w-full sm:h-96"
          />
        )}
      </DashboardSectionContent>
    </DashboardSection>
  )
}
