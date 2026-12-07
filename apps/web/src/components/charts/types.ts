import type { ReactNode } from "react";

export interface ChartSeries {
  dataKey: string;
  label: string;
  color?: string;
}

export interface ChartContainerProps {
  title?: string;
  description?: string;
  height?: number;
  action?: ReactNode;
  loading?: boolean;
  empty?: boolean;
  emptyMessage?: string;
  children: ReactNode;
  className?: string;
}

export interface BaseChartProps<TData extends Record<string, unknown>> {
  data: TData[];
  xKey: string;
  series: ChartSeries[];
  height?: number;
  title?: string;
  description?: string;
  loading?: boolean;
  emptyMessage?: string;
  className?: string;
}
