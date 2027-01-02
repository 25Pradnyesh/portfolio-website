/* eslint-disable react/no-children-prop -- render functions are typed as required props */
import { createElement } from "react"
import { addDays, formatISO, parseISO } from "date-fns"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"

import {
  ContributionGraph,
  ContributionGraphBlock,
  ContributionGraphCalendar,
} from "./contribution-graph"

function renderLabels(start: string, days: number) {
  const data = Array.from({ length: days }, (_, index) => ({
    date: formatISO(addDays(parseISO(start), index), {
      representation: "date",
    }),
    count: 0,
    level: 0,
  }))
  const calendar = createElement(ContributionGraphCalendar, {
    children: (props) => createElement(ContributionGraphBlock, props),
  })
  const html = renderToStaticMarkup(
    createElement(ContributionGraph, { data, children: calendar })
  )

  return [...html.matchAll(/<text[^>]*>([^<]+)<\/text>/g)].map(
    ([, label]) => label
  )
}

describe("month labels", () => {
  it("does not label a month that has not started", () => {
    expect(renderLabels("2025-12-28", 369).slice(-2)).toEqual(["Nov", "Dec"])
  })

  it("labels a new month from its first day", () => {
    const labels = renderLabels("2025-12-28", 370)

    expect(labels).toHaveLength(13)
    expect(labels[0]).toBe("Jan")
    expect(labels.slice(-2)).toEqual(["Dec", "Jan"])
  })
})
