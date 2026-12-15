import type { Route } from "next"

import type { NavItem } from "@/types/nav"
import { SOCIAL } from "@/features/portfolio/data/social-links"
import { USER } from "@/features/portfolio/data/user"

export const SITE_INFO = {
  // Full name so searches for "Pradnyesh Shejwal" match the title and site name.
  name: `${USER.firstName} ${USER.lastName}`,
  url: process.env.NEXT_PUBLIC_APP_URL || "https://pradnyesh.vercel.app",
  ogImage: USER.ogImage,
  description: USER.bio,
  keywords: USER.keywords,
}

export const LICENSE = {
  name: "MIT License",
  url: "https://github.com/25Pradnyesh/portfolio-website/blob/main/LICENSE",
}

export const META_THEME_COLORS = {
  light: "#ffffff",
  dark: "#09090b",
}

export const MAIN_NAV: NavItem<Route>[] = [
  {
    title: "Work",
    href: "/#work" as Route,
  },
  {
    title: "Experience",
    href: "/#experience" as Route,
  },
  {
    title: "About",
    href: "/#about" as Route,
  },
  {
    title: "Contact",
    href: "/#contact" as Route,
  },
]

export const MOBILE_NAV: NavItem<Route>[] = [
  {
    title: "Home",
    href: "/" as Route,
  },
  ...MAIN_NAV,
]

export const X_HANDLE = SOCIAL.x.handle
export const GITHUB_USERNAME = SOCIAL.github.handle
export const SOURCE_CODE_GITHUB_REPO = "25Pradnyesh/portfolio-website"
export const SOURCE_CODE_GITHUB_URL = "https://github.com/25Pradnyesh"

export const SPONSORSHIP_URL = ""

export const UTM_PARAMS = {
  utm_source: "portfolio",
}
