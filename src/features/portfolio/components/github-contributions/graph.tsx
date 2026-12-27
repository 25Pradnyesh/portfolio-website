"use client"

import { use } from "react"
import { formatNumber } from "@/utils/format"
import { format, parseISO } from "date-fns"
import { LoaderIcon } from "lucide-react"

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/base/ui/tooltip"
import type { Activity } from "@/registry/components/contribution-graph"
import {
  ContributionGraph,
  ContributionGraphBlock,
  ContributionGraphCalendar,
  ContributionGraphFooter,
  ContributionGraphLegend,
  ContributionGraphTotalCount,
} from "@/registry/components/contribution-graph"
import { SOCIAL } from "@/features/portfolio/data/social-links"

export function GitHubContributionGraph({
  contributions,
}: {
  contributions: Promise<Activity[]>
}) {
  const data = use(contributions)

  if (data.length === 0) {
    return null
  }

  return (
    <figure>
      <ContributionGraph
        className="mx-auto py-2 [&_[data-level='1']]:fill-[#9be9a8] dark:[&_[data-level='1']]:fill-[#0e4429] [&_[data-level='2']]:fill-[#40c463] dark:[&_[data-level='2']]:fill-[#006d32] [&_[data-level='3']]:fill-[#30a14e] dark:[&_[data-level='3']]:fill-[#26a641] [&_[data-level='4']]:fill-[#216e39] dark:[&_[data-level='4']]:fill-[#39d353]"
        data={data}
        blockSize={11}
        blockMargin={3}
        blockRadius={0}
        aria-label="GitHub Contributions Graph"
      >
        <ContributionGraphCalendar
          className="px-2 [--scroll-fade-mask:none]! [direction:rtl] [&>svg]:[direction:ltr]"
          title="GitHub Contributions"
          aria-hidden
        >
          {({ activity, dayIndex, weekIndex }) => (
            <Tooltip>
              <TooltipTrigger
                render={
                  <g>
                    <ContributionGraphBlock
                      activity={activity}
                      dayIndex={dayIndex}
                      weekIndex={weekIndex}
                    />
                  </g>
                }
              />
              <TooltipContent className="font-sans">
                <p>
                  {activity.count} contribution
                  {activity.count !== 1 ? "s" : null} on{" "}
                  {format(parseISO(activity.date), "d MMM yyyy")}
                </p>
              </TooltipContent>
            </Tooltip>
          )}
        </ContributionGraphCalendar>

        <ContributionGraphFooter className="px-2 text-sm text-muted-foreground">
          <ContributionGraphTotalCount>
            {({ totalCount }) => (
              <figcaption className="tabular-nums max-[440px]:basis-full">
                {formatNumber(totalCount)} contributions in the last year ·{" "}
                <a
                  href={SOCIAL.github.href}
                  className="text-foreground link-underline"
                  target="_blank"
                  rel="noopener"
                >
                  GitHub
                </a>
              </figcaption>
            )}
          </ContributionGraphTotalCount>

          <ContributionGraphLegend aria-hidden />
        </ContributionGraphFooter>
      </ContributionGraph>
    </figure>
  )
}

export function GitHubContributionFallback() {
  return (
    <div className="flex h-[161px] w-full items-center justify-center max-[440px]:h-[185px]">
      <LoaderIcon className="animate-spin text-muted-foreground" />
    </div>
  )
}
