"use client";

import {
  Cell,
  Pie,
  PieChart as RechartsPieChart,
  ResponsiveContainer,
} from "recharts";

import { ChartContainer } from "./ChartContainer";
import { ChartTooltip } from "./ChartTooltip";
import { ChartLegend } from "./ChartLegend";

export interface PieChartProps<TData extends Record<string, unknown>> {
  data: TData[];
  nameKey: keyof TData & string;
  valueKey: keyof TData & string;
  height?: number;
  title?: string;
  description?: string;
  loading?: boolean;
  emptyMessage?: string;
  className?: string;
  colors?: string[];
}

const DEFAULT_COLORS = [
  "var(--color-primary)",
  "var(--color-graph-purple)",
  "var(--color-ai-teal)",
  "var(--color-warning)",
  "var(--color-error)",
];

export function PieChart<TData extends Record<string, unknown>>({
  data,
  nameKey,
  valueKey,
  height = 300,
  title,
  description,
  loading = false,
  emptyMessage,
  className,
  colors = DEFAULT_COLORS,
}: PieChartProps<TData>) {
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
        <RechartsPieChart>
          <Pie
            data={data}
            dataKey={valueKey}
            nameKey={nameKey}
            cx="50%"
            cy="45%"
            innerRadius="45%"
            outerRadius="72%"
            paddingAngle={3}
            stroke="var(--color-surface)"
            strokeWidth={2}
          >
            {data.map((_, index) => (
              <Cell
                key={`slice-${index}`}
                fill={colors[index % colors.length]}
              />
            ))}
          </Pie>
          <ChartTooltip />
          <ChartLegend />
        </RechartsPieChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
