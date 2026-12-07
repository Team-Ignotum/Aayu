import { Tooltip as RechartsTooltip } from "recharts";

export function ChartTooltip() {
  return (
    <RechartsTooltip
      cursor={{ fill: "var(--color-surface-secondary)", opacity: 0.6 }}
      contentStyle={{
        backgroundColor: "var(--color-surface)",
        border: "1px solid var(--color-border-subtle)",
        borderRadius: "8px",
        boxShadow: "var(--shadow-overlay)",
        fontSize: "12px",
      }}
      labelStyle={{
        color: "var(--color-ink)",
        fontWeight: 600,
        marginBottom: "4px",
      }}
      itemStyle={{
        color: "var(--color-ink-secondary)",
        paddingTop: "2px",
        paddingBottom: "2px",
      }}
    />
  );
}
