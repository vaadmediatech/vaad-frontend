"use client"

import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts"

import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "./chart"

export type LineChartProps = {
  data: Record<string, string | number>[]
  config: ChartConfig
  xKey: string
  series: string
  formatTick?: (value: string) => string
  className?: string
}

/** A responsive linear chart with a tooltip and hover markers. */
export function ResponsiveLineChart({
  data,
  config,
  xKey,
  series,
  formatTick,
  className,
}: LineChartProps) {
  return (
    <ChartContainer config={config} className={className}>
      <LineChart
        accessibilityLayer
        data={data}
        margin={{ left: 4, right: 24, top: 20, bottom: 12 }}
      >
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis
          dataKey={xKey}
          tickLine={false}
          axisLine={false}
          tickMargin={16}
          minTickGap={48}
          tickFormatter={formatTick}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          allowDecimals={false}
          width={48}
          tickMargin={8}
          tickFormatter={(value: number) =>
            Intl.NumberFormat("en", { notation: "compact" }).format(value)
          }
        />
        <ChartTooltip
          content={
            <ChartTooltipContent
              labelFormatter={(label) => formatTick?.(String(label)) ?? label}
            />
          }
        />
        <Line
          dataKey={series}
          type="linear"
          stroke={`var(--color-${series})`}
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 5 }}
        />
      </LineChart>
    </ChartContainer>
  )
}
