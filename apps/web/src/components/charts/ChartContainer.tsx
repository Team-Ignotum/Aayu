import type { ChartContainerProps } from "./types";
import { cn } from "@/lib/utils";

export function ChartContainer({
  title,
  description,
  height = 300,
  action,
  loading = false,
  empty = false,
  emptyMessage = "No chart data available.",
  children,
  className,
}: ChartContainerProps) {
  return (
    <section
      className={cn(
        "rounded-[10px] border border-border-subtle bg-surface p-5 shadow-card",
        className,
      )}
    >
      {(title || description || action) && (
        <div className="mb-5 flex items-start justify-between gap-4">
          <div className="min-w-0 space-y-1">
            {title && (
              <h3 className="text-sm font-semibold text-ink">{title}</h3>
            )}
            {description && (
              <p className="text-xs text-ink-muted">{description}</p>
            )}
          </div>
          {action}
        </div>
      )}

      <div
        className="relative w-full"
        style={{ height }}
        role="img"
        aria-label={title || "Data visualization"}
      >
        {loading ? (
          <div className="flex h-full items-center justify-center">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-border-subtle border-t-primary" />
            <span className="sr-only">Loading chart...</span>
          </div>
        ) : empty ? (
          <div className="flex h-full items-center justify-center text-sm text-ink-muted">
            {emptyMessage}
          </div>
        ) : (
          children
        )}
      </div>
    </section>
  );
}
