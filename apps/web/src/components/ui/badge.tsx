import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Slot } from "radix-ui";

const badgeVariants = cva(
  "inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 rounded-full border border-transparent px-2 text-xs leading-4 font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 [&>svg]:pointer-events-none [&>svg]:size-3",
  {
    variants: {
      variant: {
        default: "bg-primary text-white",
        secondary: "bg-surface-secondary text-ink-secondary",
        destructive: "bg-error-soft text-on-error-soft",
        outline: "border-border-subtle bg-surface text-ink",
        ghost: "text-ink-secondary hover:bg-surface-secondary",
        link: "text-primary underline-offset-4 hover:underline",

        success: "bg-success-soft text-on-success-soft",
        warning: "bg-warning-soft text-on-warning-soft",
        error: "bg-error-soft text-on-error-soft",
        info: "bg-info-soft text-on-info-soft",

        ml: "bg-primary-soft text-on-primary-soft",
        graph: "bg-module-graph-soft text-on-module-graph-soft",
        ai: "bg-module-ai-soft text-on-module-ai-soft",
        experiment: "bg-module-experiment-soft text-on-module-experiment-soft",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Badge({
  className,
  variant = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span";

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
