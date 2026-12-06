import { addQueryParams } from "@/utils/url"
import { ArrowUpRightIcon } from "lucide-react"

import { UTM_PARAMS } from "@/config/site"
import { cn } from "@/lib/utils"
import { Panel } from "@/features/portfolio/components/panel"
import { SOCIAL_ICONS } from "@/features/portfolio/components/social-link-icons"
import {
  SOCIAL_LINKS,
  type SocialName,
} from "@/features/portfolio/data/social-links"

// Brand tile per profile: tile background, glyph color and size, and an
// optional inner disc for marks that sit in a circle (Telegram).
const BRAND_TILES: Record<
  SocialName,
  { bg: string; fg: string; icon: string; disc?: string }
> = {
  github: { bg: "#0d1117", fg: "#ffffff", icon: "size-[26px]" },
  linkedin: { bg: "#ffffff", fg: "#0A66C2", icon: "size-8" },
  x: { bg: "#000000", fg: "#ffffff", icon: "size-4" },
  discord: { bg: "#5865F2", fg: "#ffffff", icon: "size-5" },
  cal: { bg: "#292929", fg: "#ffffff", icon: "size-7" },
  telegram: {
    bg: "#ffffff",
    fg: "#ffffff",
    icon: "size-3.5 -translate-x-px",
    disc: "#24A1DE",
  },
  email: { bg: "#EA4335", fg: "#ffffff", icon: "size-4" },
  resume: { bg: "#1f2937", fg: "#ffffff", icon: "size-4" },
}

export function SocialLinks() {
  return (
    <Panel className="before:content-none after:content-none">
      <h2 className="sr-only">Social links</h2>

      <div className="relative">
        {/* Column guides: the gaps between cards show these as double rules. */}
        <div className="pointer-events-none absolute inset-0 -z-1 grid grid-cols-2 gap-2 md:grid-cols-4">
          <div className="border-r border-line" />
          <div className="border-l border-line md:border-x" />
          <div className="border-x border-line max-md:hidden" />
          <div className="border-l border-line max-md:hidden" />
        </div>

        <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
          {SOCIAL_LINKS.map((item) => {
            const isExternal = item.href.startsWith("http")
            const isNewTab = isExternal || item.name === "resume"
            const href = isExternal
              ? addQueryParams(item.href, UTM_PARAMS)
              : item.href
            const tile = BRAND_TILES[item.name]

            return (
              <a
                key={item.name}
                href={href}
                target={isNewTab ? "_blank" : undefined}
                rel={isNewTab ? "noopener" : undefined}
                className="group flex cursor-pointer items-center gap-3 p-3 pr-2 transition-[background-color] ease-out hover:bg-accent-muted max-md:nth-[2n+1]:screen-line-top max-md:nth-[2n+1]:screen-line-bottom md:gap-4 md:p-4 md:pr-2 md:nth-[4n+1]:screen-line-top md:nth-[4n+1]:screen-line-bottom"
              >
                <div className="relative size-8 shrink-0">
                  <div
                    className="flex size-8 items-center justify-center overflow-hidden rounded-lg select-none"
                    style={{ backgroundColor: tile.bg, color: tile.fg }}
                  >
                    <span
                      className={cn(
                        "flex items-center justify-center",
                        tile.disc && "size-[26px] rounded-full"
                      )}
                      style={
                        tile.disc ? { backgroundColor: tile.disc } : undefined
                      }
                    >
                      <span
                        className={cn(
                          "flex items-center justify-center [&>svg]:size-full",
                          tile.icon
                        )}
                      >
                        {SOCIAL_ICONS[item.name]}
                      </span>
                    </span>
                  </div>
                  <div className="pointer-events-none absolute inset-0 rounded-lg ring-1 ring-black/10 ring-inset dark:ring-white/15" />
                </div>

                <h3 className="flex-1 truncate font-medium">{item.title}</h3>

                <ArrowUpRightIcon
                  className="size-4 shrink-0 text-muted-foreground transition-[rotate] duration-300 group-hover:rotate-45"
                  aria-hidden
                />
              </a>
            )
          })}
        </div>
      </div>
    </Panel>
  )
}
