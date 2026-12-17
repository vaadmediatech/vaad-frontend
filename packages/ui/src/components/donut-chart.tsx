"use client"

import { Label, Pie, PieChart } from "recharts"

import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "./chart"

export type DonutChartDatum = {
  key: string
  label: string
  value: number
  color: string
}

export type DonutChartProps = {
  data: DonutChartDatum[]
  label: string
  total?: number
  formatValue?: (value: number) => string
}

/** A donut with a center total; callers supply labels, colors and value formatting. */
export function DonutChart({
  data,
  label,
  total = data.reduce((sum, item) => sum + item.value, 0),
  formatValue = String,
}: DonutChartProps) {
  const config = Object.fromEntries(
    data.map((item) => [item.key, { label: item.label, color: item.color }])
  ) satisfies ChartConfig
  const slices = data.map((item) => ({
    ...item,
    fill: `var(--color-${item.key})`,
  }))

  return (
    <ChartContainer
      config={config}
      className="mx-auto aspect-square w-full max-w-72"
      role="img"
      aria-label={`${label}: ${formatValue(total)}`}
    >
      <PieChart accessibilityLayer>
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent hideLabel />}
        />
        <Pie
          data={slices}
          dataKey="value"
          nameKey="key"
          innerRadius="68%"
          outerRadius="95%"
          strokeWidth={0}
          isAnimationActive={false}
        >
          <Label
            content={({ viewBox }) =>
              viewBox && "cx" in viewBox && "cy" in viewBox ? (
                <text
                  x={viewBox.cx}
                  y={viewBox.cy}
                  textAnchor="middle"
                  dominantBaseline="middle"
                >
                  <tspan
                    x={viewBox.cx}
                    y={viewBox.cy}
                    className="fill-foreground text-3xl font-semibold"
                  >
                    {formatValue(total)}
                  </tspan>
                  <tspan
                    x={viewBox.cx}
                    y={(viewBox.cy ?? 0) + 26}
                    className="fill-muted-foreground text-sm"
                  >
                    {label}
                  </tspan>
                </text>
              ) : null
            }
          />
        </Pie>
      </PieChart>
    </ChartContainer>
  )
}
