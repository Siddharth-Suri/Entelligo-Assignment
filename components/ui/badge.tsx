import * as React from "react";

type BadgeVariant = "default" | "secondary" | "outline";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: BadgeVariant;
}

const baseClasses =
  "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em]";

const variantClasses: Record<BadgeVariant, string> = {
  default: "border-transparent bg-primary/10 text-primary",
  secondary: "border-secondary-foreground/10 bg-secondary text-secondary-foreground",
  outline: "border-border text-foreground"
};

export function Badge({ className = "", variant = "default", ...props }: BadgeProps) {
  return <div className={`${baseClasses} ${variantClasses[variant]} ${className}`.trim()} {...props} />;
}
