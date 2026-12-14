import { decodeEmail } from "@/utils/string"
import {
  ArrowUpRightIcon,
  CalendarIcon,
  FileTextIcon,
  MailIcon,
} from "lucide-react"

import { Button } from "@/components/base/ui/button"
import {
  GitHubIcon,
  LinkedInIcon,
  TelegramIcon,
  XIcon,
} from "@/components/icons"
import {
  Panel,
  PanelContent,
  PanelHeader,
  PanelTitle,
} from "@/features/portfolio/components/panel"
import { PanelTitleCopy } from "@/features/portfolio/components/panel-title-copy"
import { SOCIAL } from "@/features/portfolio/data/social-links"
import { USER } from "@/features/portfolio/data/user"

const ID = "contact"

export function Contact() {
  const emailDecoded = decodeEmail(USER.emailB64)

  return (
    <Panel id={ID}>
      <PanelHeader>
        <PanelTitle>
          <a href={`#${ID}`}>Contact</a>
          <PanelTitleCopy id={ID} />
        </PanelTitle>
      </PanelHeader>

      <PanelContent className="space-y-6">
        <p className="max-w-xl text-sm/relaxed text-pretty text-muted-foreground">
          I&apos;m looking for software engineering, AI engineering and
          full-stack internships or full-time roles, remote or on-site. If your
          team is hiring, email me or book a short call. My resume has the
          details.
        </p>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            variant="default"
            size="sm"
            className="h-9 cursor-pointer gap-2 px-3.5 font-medium"
            nativeButton={false}
            render={
              <a
                href={`mailto:${emailDecoded}`}
                rel="noopener noreferrer"
                aria-label="Send email"
              >
                <MailIcon className="size-4" />
                <span>Send Email</span>
              </a>
            }
          />

          <Button
            variant="outline"
            size="sm"
            className="h-9 cursor-pointer gap-2 px-3.5 font-medium"
            nativeButton={false}
            render={
              <a
                href={SOCIAL.resume.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open resume (PDF)"
              >
                <FileTextIcon className="size-3.5" />
                <span>Resume</span>
                <ArrowUpRightIcon className="size-3 text-muted-foreground" />
              </a>
            }
          />

          <Button
            variant="outline"
            size="sm"
            className="h-9 cursor-pointer gap-2 px-3.5 font-medium"
            nativeButton={false}
            render={
              <a
                href={SOCIAL.cal.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Book a call on Cal.com"
              >
                <CalendarIcon className="size-3.5" />
                <span>Book a call</span>
                <ArrowUpRightIcon className="size-3 text-muted-foreground" />
              </a>
            }
          />

          <Button
            variant="outline"
            size="sm"
            className="h-9 cursor-pointer gap-2 px-3.5 font-medium"
            nativeButton={false}
            render={
              <a
                href={SOCIAL.github.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
              >
                <GitHubIcon className="size-3.5" />
                <span>GitHub</span>
                <ArrowUpRightIcon className="size-3 text-muted-foreground" />
              </a>
            }
          />

          <Button
            variant="outline"
            size="sm"
            className="h-9 cursor-pointer gap-2 px-3.5 font-medium"
            nativeButton={false}
            render={
              <a
                href={SOCIAL.linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
              >
                <LinkedInIcon className="size-3.5" />
                <span>LinkedIn</span>
                <ArrowUpRightIcon className="size-3 text-muted-foreground" />
              </a>
            }
          />

          <Button
            variant="outline"
            size="sm"
            className="h-9 cursor-pointer gap-2 px-3.5 font-medium"
            nativeButton={false}
            render={
              <a
                href={SOCIAL.telegram.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram profile"
              >
                <TelegramIcon className="size-3.5" />
                <span>Telegram</span>
                <ArrowUpRightIcon className="size-3 text-muted-foreground" />
              </a>
            }
          />

          <Button
            variant="outline"
            size="sm"
            className="h-9 cursor-pointer gap-2 px-3.5 font-medium"
            nativeButton={false}
            render={
              <a
                href={SOCIAL.x.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X profile"
              >
                <XIcon className="size-3.5" />
                <span>X</span>
                <ArrowUpRightIcon className="size-3 text-muted-foreground" />
              </a>
            }
          />
        </div>
      </PanelContent>
    </Panel>
  )
}
