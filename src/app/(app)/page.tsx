import type { Metadata } from "next"
import type { ProfilePage, WithContext } from "schema-dts"

import { JSON_LD_ID } from "@/config/json-ld"
import { JsonLdScript } from "@/lib/json-ld"
import { absoluteUrl } from "@/lib/utils"
import { SectionDivider } from "@/components/section-divider"
import { VerticalGridRails } from "@/components/vertical-grid-rails"
import { getBlogPosts } from "@/features/doc/data/documents"
import { Awards } from "@/features/portfolio/components/awards"
import { Blog } from "@/features/portfolio/components/blog"
import { Contact } from "@/features/portfolio/components/contact"
import { Education } from "@/features/portfolio/components/education"
import { Experiences } from "@/features/portfolio/components/experiences"
import { GitHubContributions } from "@/features/portfolio/components/github-contributions"
import { Hello } from "@/features/portfolio/components/hello"
import { Overview } from "@/features/portfolio/components/overview"
import { ProfileHeader } from "@/features/portfolio/components/profile-header"
import { Projects } from "@/features/portfolio/components/projects"
import { SocialLinks } from "@/features/portfolio/components/social-links"
import { TechStack } from "@/features/portfolio/components/tech-stack"
import { USER } from "@/features/portfolio/data/user"

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
}

export default function HomePage() {
  return (
    <>
      <JsonLdScript data={getProfilePageJsonLd()} />

      <div className="[--separator-height:--spacing(6)] **:data-[slot=panel]:scroll-mt-[calc(var(--header-height)+var(--separator-height))]">
        <div className="relative isolate mx-auto md:max-w-3xl">
          <VerticalGridRails />
          <ProfileHeader />
          <SectionDivider />

          <Overview />
          <SectionDivider />

          <SocialLinks />
          <SectionDivider />

          <Hello />
          <div className="h-2 border-x border-line" aria-hidden />

          <GitHubContributions />
          <SectionDivider />

          <TechStack />
          <SectionDivider />

          <Experiences />
          <SectionDivider />

          <Projects />
          <SectionDivider />

          <Education />
          <SectionDivider />

          <Awards />
          <SectionDivider />

          <Contact />

          {/* Hidden until there are posts, so visitors don't see an empty section. */}
          {getBlogPosts().length > 0 && (
            <>
              <SectionDivider />
              <Blog />
            </>
          )}
        </div>
      </div>
    </>
  )
}

function getProfilePageJsonLd(): WithContext<ProfilePage> {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": absoluteUrl("/"),
    dateCreated: new Date(USER.dateCreated).toISOString(),
    dateModified: new Date().toISOString(),
    // Reference the Person defined in the WebSite node (rendered globally in
    // the root layout) so both blocks resolve to the same entity.
    mainEntity: { "@id": JSON_LD_ID.person },
  }
}
