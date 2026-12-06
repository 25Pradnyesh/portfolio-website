import Image from "next/image"
import { addQueryParams } from "@/utils/url"
import { ArrowUpRightIcon } from "lucide-react"

import { UTM_PARAMS } from "@/config/site"
import { Panel } from "@/features/portfolio/components/panel"
import {
  SOCIAL_LINKS,
  type SocialName,
} from "@/features/portfolio/data/social-links"

// App-style icons: X, GitHub, LinkedIn and Discord come from the upstream
// template's icon set; the rest are drawn to match it.
const LINK_ICONS: Record<SocialName, string> = {
  github: "/images/link-icons/github.webp",
  linkedin: "/images/link-icons/linkedin.webp",
  x: "/images/link-icons/x.webp",
  discord: "/images/link-icons/discord.webp",
  cal: "/images/link-icons/cal.svg",
  telegram: "/images/link-icons/telegram.svg",
  email: "/images/link-icons/email.svg",
  resume: "/images/link-icons/resume.svg",
}

export function SocialLinks() {
  return (
    <Panel className="before:content-none after:content-none">
      <h2 className="sr-only">Social links</h2>

      <div className="relative">
        {/* Column guides: the gaps between cards show these as double rules. */}
        <div className="pointer-events-none absolute inset-0 -z-1 grid grid-cols-2 gap-2 md:grid-cols-3">
          <div className="border-r border-line" />
          <div className="border-l border-line md:border-x" />
          <div className="border-l border-line max-md:hidden" />
        </div>

        <div className="grid grid-cols-2 gap-2 md:grid-cols-3">
          {SOCIAL_LINKS.map((item) => {
            const isExternal = item.href.startsWith("http")
            const isNewTab = isExternal || item.name === "resume"
            const href = isExternal
              ? addQueryParams(item.href, UTM_PARAMS)
              : item.href

            return (
              <a
                key={item.name}
                href={href}
                target={isNewTab ? "_blank" : undefined}
                rel={isNewTab ? "noopener" : undefined}
                className="group flex cursor-pointer items-center gap-3 p-3 pr-2 transition-[background-color] ease-out hover:bg-accent-muted max-md:nth-[2n+1]:screen-line-top max-md:nth-[2n+1]:screen-line-bottom md:gap-4 md:p-4 md:pr-2 md:nth-[3n+1]:screen-line-top md:nth-[3n+1]:screen-line-bottom"
              >
                <div className="relative size-8 shrink-0">
                  <Image
                    src={LINK_ICONS[item.name]}
                    alt={item.title}
                    width={32}
                    height={32}
                    className="size-8 rounded-lg select-none"
                  />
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
