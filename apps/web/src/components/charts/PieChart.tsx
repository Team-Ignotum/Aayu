"use client";

import {
  Cell,
  Pie,
  PieChart as RechartsPieChart,
  ResponsiveContainer,
} from "recharts";

import { ChartContainer } from "./ChartContainer";
import { ChartTooltip } from "./ChartTooltip";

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
  "var(--color-chart-1)",
  "var(--color-chart-2)",
  "var(--color-chart-3)",
  "var(--color-chart-4)",
  "var(--color-chart-5)",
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
  const palette = colors.length > 0 ? colors : DEFAULT_COLORS;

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
      <div className="flex h-full flex-col">
        <div className="min-h-0 flex-1">
          <ResponsiveContainer width="100%" height="100%">
            <RechartsPieChart>
              <Pie
                data={data}
                dataKey={valueKey}
                nameKey={nameKey}
                cx="50%"
                cy="50%"
                innerRadius="45%"
                outerRadius="72%"
                paddingAngle={3}
                stroke="var(--color-surface)"
                strokeWidth={2}
              >
                {data.map((_, index) => (
                  <Cell
                    key={`slice-${index}`}
                    fill={palette[index % palette.length]}
                  />
                ))}
              </Pie>

              <ChartTooltip />
            </RechartsPieChart>
          </ResponsiveContainer>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 pt-2">
          {data.map((item, index) => (
            <div key={`legend-${index}`} className="flex items-center gap-1.5">
              <span
                className="size-2 rounded-full"
                style={{
                  backgroundColor: palette[index % palette.length],
                }}
              />

              <span className="text-xs text-ink-secondary">
                {String(item[nameKey])}
              </span>
            </div>
          ))}
        </div>
      </div>
    </ChartContainer>
  );
}
