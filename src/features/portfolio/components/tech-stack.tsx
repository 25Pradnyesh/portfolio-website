import Image from "next/image"

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/base/ui/tooltip"

import { TECH_STACK } from "../data/tech-stack"
import { Panel, PanelContent, PanelHeader, PanelTitle } from "./panel"
import { PanelTitleCopy } from "./panel-title-copy"

const ID = "stack"

export function TechStack() {
  return (
    <Panel id={ID}>
      <div
        id="tech-stack"
        className="scroll-mt-[calc(var(--header-height)+var(--separator-height))]"
      />
      <PanelHeader>
        <PanelTitle>
          <a href={`#${ID}`}>Stack</a>
          <PanelTitleCopy id={ID} />
        </PanelTitle>
      </PanelHeader>

      <PanelContent>
        <ul className="flex flex-wrap gap-4 select-none">
          {TECH_STACK.map((item) => (
            <li key={item.key} className="flex">
              <Tooltip>
                <TooltipTrigger
                  render={
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.title}
                      className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
                    >
                      <Image
                        src={item.logo}
                        alt=""
                        width={32}
                        height={32}
                        className={`size-8 object-contain ${item.logoDark ? "dark:hidden" : ""}`}
                      />
                      {item.logoDark && (
                        <Image
                          src={item.logoDark}
                          alt=""
                          width={32}
                          height={32}
                          className="hidden size-8 object-contain dark:block"
                        />
                      )}
                    </a>
                  }
                />
                <TooltipContent>{item.title}</TooltipContent>
              </Tooltip>
            </li>
          ))}
        </ul>
      </PanelContent>
    </Panel>
  )
}
