export type TechStack = {
  key: string
  title: string
  href: string
  /** Logo image path */
  logo: string
  /** Optional logo for dark mode */
  logoDark?: string
  categories: string[]
  accentColor?: string
}

export type TechItem = TechStack
