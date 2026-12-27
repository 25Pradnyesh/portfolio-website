import "server-only"

import { GITHUB_USERNAME } from "@/config/site"
import type { Activity } from "@/registry/components/contribution-graph"

export async function getGitHubContributions(): Promise<Activity[]> {
  const apiUrl =
    process.env.NEXT_PUBLIC_GITHUB_CONTRIBUTIONS_API_URL ||
    "https://github-contributions-api.jogruber.de/v4"

  try {
    const response = await fetch(`${apiUrl}/${GITHUB_USERNAME}?y=last`, {
      next: { revalidate: 0 },
      signal: AbortSignal.timeout(5000),
    })
    if (!response.ok) {
      return []
    }

    const data = (await response.json()) as { contributions?: Activity[] }
    return data.contributions ?? []
  } catch {
    return []
  }
}
