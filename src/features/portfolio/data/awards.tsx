import { RocketIcon } from "lucide-react"

import type { Award } from "../types/awards"

export const AWARDS: Award[] = [
  {
    id: "monad-blitz-pune",
    prize: "Winner",
    title: "Monad Blitz Pune — Penguin Protocol",
    date: "2026-07",
    grade: "Decentralized AI Investment Syndicate",
    description: `Decentralized AI Investment Syndicate. Built and shipped Penguin Protocol, winning 1st Place at Monad Blitz Pune.`,
    referenceLink: "https://github.com/25Pradnyesh",
  },
  {
    id: "ethglobal-agentic-markets",
    prize: "Participant",
    title: "ETHGlobal Agentic Markets — PACT",
    date: "2026-12",
    grade: "AI buyer agents with on-chain escrow on Hedera",
    icon: <RocketIcon />,
    referenceLink: "https://ethglobal.com/showcase/pact-d6xcd",
  },
  {
    id: "ethglobal-mumbai",
    prize: "Participant",
    title: "ETHGlobal Mumbai — NONY.money",
    date: "2026-11",
    grade: "TEE-based private transactions",
    icon: <RocketIcon />,
    referenceLink: "https://ethglobal.com/showcase/nony-money-rmbfi",
  },
  {
    id: "monad-blitz-pune-v3",
    prize: "Participant",
    title: "Monad Blitz Pune V3 — Penguin Trace",
    date: "2026-10",
    grade: "Signed file verification on Monad",
    icon: <RocketIcon />,
    referenceLink: "https://github.com/Shrysxs/monad-v3",
  },
  {
    id: "aiboomi-startup-weekend",
    prize: "Participant",
    title: "AIBoomi Startup Weekend Pune — VoiceAds",
    date: "2026-02",
    grade: "LLM ad intelligence, built in under 24 hours",
    icon: <RocketIcon />,
    referenceLink: "https://voiceads.vercel.app/",
  },
  {
    id: "wemakedevs-futurestack",
    prize: "Participant",
    title: "WeMakeDevs FutureStack GenAI Hackathon — Reclaim",
    date: "2025-10",
    grade: "AI digital wellbeing app, built in 6 days",
    icon: <RocketIcon />,
    referenceLink: "https://github.com/Shrysxs/wemakedevs",
  },
]
