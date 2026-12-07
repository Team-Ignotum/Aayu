import * as React from "react";
import { cn } from "@/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex min-h-24 w-full resize-y rounded-md border border-border-subtle bg-surface px-3 py-2 text-[14px] leading-5 text-ink shadow-none outline-none transition-colors",
        "placeholder:text-ink-muted",
        "focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20",
        "disabled:cursor-not-allowed disabled:bg-surface-secondary disabled:opacity-60",
        "aria-invalid:border-error aria-invalid:ring-2 aria-invalid:ring-error/15",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
