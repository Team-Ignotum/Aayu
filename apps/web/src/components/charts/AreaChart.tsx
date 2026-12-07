"use client";

import {
  Area,
  AreaChart as RechartsAreaChart,
  CartesianGrid,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";

import { ChartContainer } from "./ChartContainer";
import { ChartTooltip } from "./ChartTooltip";
import { ChartLegend } from "./ChartLegend";
import type { BaseChartProps } from "./types";

export function AreaChart<TData extends Record<string, unknown>>({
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
        <RechartsAreaChart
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
            <Area
              key={item.dataKey}
              type="monotone"
              dataKey={item.dataKey}
              name={item.label}
              stroke={item.color ?? "var(--color-primary)"}
              fill={item.color ?? "var(--color-chart-3)"}
              fillOpacity={0.12}
              strokeWidth={2}
              activeDot={{ r: 5 }}
            />
          ))}
        </RechartsAreaChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
