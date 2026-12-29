import {
  Panel,
  PanelContent,
  PanelHeader,
  PanelTitle,
} from "@/features/portfolio/components/panel"
import { PanelTitleCopy } from "@/features/portfolio/components/panel-title-copy"

const ID = "about"

export function Hello() {
  return (
    <Panel id={ID}>
      <PanelHeader>
        <PanelTitle>
          <a href={`#${ID}`}>About</a>
          <PanelTitleCopy id={ID} />
        </PanelTitle>
      </PanelHeader>

      <PanelContent className="space-y-4 px-5 py-5 sm:px-6 sm:py-6">
        <p className="text-sm/relaxed font-normal text-foreground/90 sm:text-[15px]/relaxed">
          <strong className="font-semibold text-foreground">
            AI Product Engineer · Full-Stack Developer
          </strong>{" "}
          building intelligent, user-centric products across{" "}
          <strong className="font-semibold text-foreground">
            Machine Learning, AI, and modern web technologies
          </strong>
          , with hands-on experience in{" "}
          <strong className="font-semibold text-foreground">
            Python, Next.js, React, TypeScript, FastAPI, Node.js, and Supabase
          </strong>
          .
        </p>

        <ul className="space-y-3 pt-1 text-sm/relaxed text-muted-foreground sm:text-[14px]/relaxed">
          <Bullet>
            <Strong>Built Cassandra solo</Strong>, an open-source smart contract
            auditor where six LangGraph agents must quote the code they checked.
            It reported 28 of 35 auditor-confirmed high-severity bugs on real
            EVMbench contracts.
          </Bullet>
          <Bullet>
            <Strong>Built VAMO solo</Strong>, an AI travel discovery app that
            turns social media reels and captions into mapped places, using
            computer vision, NLP and LLMs with a Google Maps route planner.
          </Bullet>
          <Bullet>
            <Strong>Built PACT solo</Strong> (AI buyer agents with on-chain
            escrow on Hedera) at ETHGlobal Agentic Markets. With teams, I{" "}
            <Strong>made the Top 7 at Monad Blitz Pune</Strong> and built the{" "}
            <Strong>NONY.money</Strong> frontend at ETHGlobal Mumbai.
          </Bullet>
          <Bullet>
            Comfortable across the stack: product UI in{" "}
            <Strong>React and Next.js</Strong>, APIs in{" "}
            <Strong>FastAPI and Node.js</Strong>, data in{" "}
            <Strong>PostgreSQL and Supabase</Strong>, and smart contracts in{" "}
            <Strong>Solidity</Strong>.
          </Bullet>
          <Bullet>
            <Strong>Looking for</Strong> software engineering, AI engineering
            and full-stack internships or full-time roles, remote or on-site.
            B.E. graduating in 2027.
          </Bullet>
        </ul>
      </PanelContent>
    </Panel>
  )
}

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-2.5">
      <span
        className="mt-2 size-1.5 shrink-0 rounded-full bg-muted-foreground/50"
        aria-hidden
      />
      <span>{children}</span>
    </li>
  )
}

function Strong({ children }: { children: React.ReactNode }) {
  return <strong className="font-medium text-foreground">{children}</strong>
}
