import { cn } from "@/lib/utils"

export function TeamBadge({
  team,
  className,
}: {
  team: "solo" | "team"
  className?: string
}) {
  const isSolo = team === "solo"

  return (
    <span
      className={cn(
        "ml-2 inline-flex translate-y-[-1px] items-center rounded-md border px-1.5 py-px align-middle font-mono text-[10px] font-medium tracking-wide whitespace-nowrap uppercase",
        isSolo
          ? "border-emerald-600/30 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400/30 dark:text-emerald-400"
          : "border-line bg-accent-muted text-muted-foreground",
        className
      )}
      title={isSolo ? "Built solo" : "Built with a team"}
    >
      {isSolo ? "Solo" : "Team"}
    </span>
  )
}
