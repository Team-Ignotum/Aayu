"use client";

import {
  CartesianGrid,
  Line,
  LineChart as RechartsLineChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";

import { ChartContainer } from "./ChartContainer";
import { ChartTooltip } from "./ChartTooltip";
import { ChartLegend } from "./ChartLegend";
import type { BaseChartProps } from "./types";

export function LineChart<TData extends Record<string, unknown>>({
  data,
  xKey,
  series,
  height = 300,
  title,
  description,
  loading = false,
  emptyMessage,
  className,
}: BaseChartProps<TData>) {
  return (
    <ChartContainer
      title={title}
      description={description}
      height={height}
      loading={loading}
      empty={data.length === 0}
      emptyMessage={emptyMessage}
      className={className}
    >
      <ResponsiveContainer width="100%" height="100%">
        <RechartsLineChart
          data={data}
          margin={{ top: 8, right: 12, left: -16, bottom: 4 }}
        >
          <CartesianGrid
            stroke="var(--color-border-subtle)"
            strokeDasharray="3 3"
            vertical={false}
          />
          <XAxis
            dataKey={xKey}
            tick={{ fill: "var(--color-ink-muted)", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "var(--color-ink-muted)", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <ChartTooltip />
          {series.length > 1 && <ChartLegend />}
          {series.map((item) => (
            <Line
              key={item.dataKey}
              type="monotone"
              dataKey={item.dataKey}
              name={item.label}
              stroke={item.color ?? "var(--color-primary)"}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 5 }}
            />
          ))}
        </RechartsLineChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
