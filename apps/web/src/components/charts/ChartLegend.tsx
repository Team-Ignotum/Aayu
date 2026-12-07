import { Legend as RechartsLegend } from "recharts";

export function ChartLegend() {
  return (
    <RechartsLegend
      verticalAlign="bottom"
      align="center"
      iconType="circle"
      iconSize={8}
      wrapperStyle={{
        fontSize: "12px",
        color: "var(--color-ink-secondary)",
        paddingTop: "12px",
      }}
    />
  );
}
