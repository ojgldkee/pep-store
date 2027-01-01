import { cn } from "./cn";

export function btn(
  variant: "solid" | "paper" | "line" | "ghost" = "solid",
  className?: string,
) {
  const base =
    "inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium transition-opacity duration-200 disabled:cursor-not-allowed disabled:opacity-40";
  const styles = {
    solid: "bg-ink text-paper hover:opacity-90",
    paper: "bg-paper text-ink hover:opacity-90",
    line: "border border-line bg-card text-ink hover:border-ink",
    ghost: "bg-transparent text-ink hover:bg-ink/5",
  }[variant];
  return cn(base, styles, className);
}

export const fieldClass =
  "w-full rounded-xl border border-line bg-card px-3 text-base text-ink outline-none placeholder:text-ink/40 focus-visible:border-pine";
