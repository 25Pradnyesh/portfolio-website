export type Award = {
  id: string
  prize: string
  title: string
  /** Built alone ("solo") or with collaborators ("team"). */
  team: "solo" | "team"
  /**
   * Award date used for sorting and display.
   * Format: "YYYY-MM" preferred (e.g., "2018-03"); "YYYY" is also accepted.
   */
  date: string
  /**
   * School level or context label (e.g., "Grade 10", "University", "Personal Project").
   */
  grade: string
  icon?: React.ReactElement
  /** Organizer logo image path; shown instead of `icon` when set. */
  logo?: string
  /** Optional rich text description; Markdown and line breaks supported. */
  description?: string
  /** Optional URL to certificate, announcement, or reference material. */
  referenceLink?: string
}
