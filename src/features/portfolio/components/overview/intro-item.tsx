import { cn } from "@/lib/utils"
import { IconTile } from "@/components/ui/icon-tile"

// Overview rows use a larger tile than the site-wide default.
export function IntroItemIcon({
  className,
  ...props
}: React.ComponentProps<typeof IconTile>) {
  return (
    <IconTile
      className={cn(
        "size-8 rounded-lg border-zinc-200 bg-zinc-100 text-foreground/80 dark:border-white/15 dark:bg-white/[0.07] [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

export function IntroItem({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "flex items-center gap-4 font-[family-name:var(--font-open-sans)] text-sm",
        className
      )}
      {...props}
    />
  )
}

export function IntroItemContent({
  className,
  ...props
}: React.ComponentProps<"p">) {
  return <p className={cn("text-balance", className)} {...props} />
}

export function IntroItemLink({
  className,
  ...props
}: React.ComponentProps<"a">) {
  return (
    <a
      className={cn("link", className)}
      target="_blank"
      rel="noopener"
      {...props}
    />
  )
}
