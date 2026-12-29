import cassandraLogo from "../../../../assets/cassandra Logo.svg"
import drvLogo from "../../../../assets/design-resource-vault Logo.svg"
import nonyLogo from "../../../../assets/nonymoney Logo.png"
import pactLogo from "../../../../assets/pact Logo.svg"
import penguinProtocolLogo from "../../../../assets/penguin-protocol Logo.svg"
import penguinTraceLogo from "../../../../assets/penguin-trace Logo.svg"
import reclaimLogo from "../../../../assets/reclaim Logo.svg"
import vamoLogo from "../../../../assets/vamo Logo.png"
import voiceadsLogo from "../../../../assets/voiceads Logo.svg"
import type { Project } from "../types/projects"

export const PROJECTS: Project[] = [
  {
    id: "vamo",
    title: "VAMO — AI-Powered Travel Discovery & Location Intelligence",
    team: "solo",
    period: {
      start: "06.2026",
      end: "12.2026",
    },
    link: "https://vamo-xi.vercel.app/",
    linkLabel: "Join waitlist",
    repository: "https://github.com/25Pradnyesh/Travel-AI-",
    skills: [
      "Python",
      "FastAPI",
      "Next.js",
      "TypeScript",
      "Computer Vision",
      "NLP",
      "LLMs",
      "Information Extraction",
      "Semantic Parsing",
      "Geospatial Processing",
      "Google Maps API",
      "REST APIs",
    ],
    description: `**Solo Project · 06.2026—12.2026**

VAMO is an AI-powered travel discovery and location intelligence system that extracts, resolves, and maps geographic information from social media content.

- Built a **multimodal extraction pipeline** combining computer vision, NLP, and LLMs to identify destinations, landmarks, and geographic context from social media reels and captions.
- Developed **location resolution, verification, and structured transformation** workflows to convert unstructured social media signals into verified place records.
- Integrated **Google Maps APIs** for location clustering, spatial organization, and interactive route generation.`,
    logo: vamoLogo,
    logoClassName: "object-contain scale-[1.4]",
    isExpanded: true,
  },
  {
    id: "cassandra",
    title: "Cassandra — Multi-Agent Smart Contract Auditor",
    team: "solo",
    period: {
      start: "12.2026",
      end: "12.2026",
    },
    link: "https://cassandra-audit.vercel.app",
    repository: "https://github.com/25Pradnyesh/Cassandra",
    skills: [
      "Python",
      "LangGraph",
      "AI Agents",
      "RAG",
      "MCP",
      "Qdrant",
      "Slither",
      "Solidity",
      "Static Analysis",
      "LLM Evals",
      "GitHub Actions",
      "React",
      "TypeScript",
    ],
    description: `**Solo Project · Open Source (MIT) · v1.0.0 · 12.2026**

**AI audits you can check line by line.**

An open-source multi-agent auditor for Solidity. Agents must quote the code they checked, and the report shows what was not checked instead of hiding it.

- Orchestrated a **LangGraph state machine**: Slither static analysis, a planner, **six specialist agents fanned out in parallel over 11 bug classes**, then a judge that tries to refute every finding. Per-node retries and error routes turn a failed agent into a reported coverage gap, never a clean result.
- Designed a **proof-of-check protocol**: to claim it checked a function, an agent must quote a real line from it, and deterministic code matches that quote against the source. In an ablation where function code was cut without telling the agents, false "checked" claims fell from **27 to 6 of 44**.
- Evaluated on real audited contracts from **EVMbench**: reported **28 of 35 high-severity bugs** that human auditors had confirmed, in 28 files from 16 public audits (95% CI 64–90%, one run each).
- Built **hybrid retrieval** over Trail of Bits audits and the SWC registry: BGE embeddings in Qdrant plus BM25, merged with reciprocal rank fusion. Fusion lifted **MRR from 0.52 to 0.59** over either method alone on 47 queries, at 57 ms each on CPU.
- Wrote an **MCP server** that exposes Slither and Foundry on a staged copy of the code, and shipped a **GitHub Action on the Marketplace** with SARIF output for code scanning.
- Added **model failover** across Codex, Gemini and Claude command-line models, plus an adapter for OpenAI-compatible APIs, backed by 190+ automated tests.
- Fine-tuned **Qwen2.5-Coder-1.5B with QLoRA** as a bug classifier. It rose from 7 to 30 of 52 but lost to a 37 of 52 majority baseline, so I left it out.`,
    logo: cassandraLogo,
    logoClassName: "object-cover",
    isExpanded: true,
  },
  {
    id: "pact-ethglobal-agentic-markets",
    title: "PACT ETHGlobal Agentic Markets",
    team: "solo",
    period: {
      start: "12.2026",
      end: "12.2026",
    },
    link: "https://pact-aiagents.vercel.app",
    repository: "https://github.com/25Pradnyesh/PACT",
    showcase: "https://ethglobal.com/showcase/pact-d6xcd",
    skills: [
      "AI Agents",
      "Hedera",
      "Solidity",
      "ENS",
      "Next.js",
      "TypeScript",
      "LLMs",
      "Smart Contracts",
      "DeFi",
    ],
    description: `**Solo Project · ETHGlobal Agentic Markets Hackathon · 12.2026**

**Buy together. Spend less. Guarantee execution.**

Autonomous AI buyer agents form purchasing coalitions to buy market-data API credits at a volume price, backed by underwriter collateral, verified savings, and on-chain evidence.

- Built **PactEscrow**, a Solidity escrow on the Hedera EVM that holds buyer deposits and underwriter collateral and enforces the coalition lifecycle with success, breach, and expiry outcomes.
- Built buyer, underwriter, treasury, and supplier **agents that sign their own transactions**, with an AI advisor (Gemini or Claude) whose proposals deterministic rules can veto, so an LLM can never move money past the limits.
- Implemented a treasury with **five spending guardrails** that swaps HBAR to USDC on SaucerSwap V2 and pays the supplier through Hedera Token Service; buyers verify delivery by hash.
- Used **ENS subnames on Sepolia** for agent discovery and logged every decision to a public **Hedera Consensus Service** evidence topic.
- Shipped a Next.js site that replays settled runs from the Mirror Node and lets anyone **join a real group buy** with their own wallet on Hedera testnet.`,
    logo: pactLogo,
    logoClassName: "object-cover",
    isExpanded: true,
  },
  {
    id: "Nony.Money ethglobal-mumbai",
    title: "Nony.Money ETHGlobal Mumbai",
    team: "team",
    period: {
      start: "05.11.2026",
      end: "07.11.2026",
    },
    link: "https://nony.money",
    showcase: "https://ethglobal.com/showcase/nony-money-rmbfi",
    skills: [
      "Next.js",
      "React",
      "TypeScript",
      "Ethereum",
      "AWS Nitro Enclaves",
      "TEE",
      "Wallet Integration",
      "Cryptography",
    ],

    description: `**Collaborative Project · ETHGlobal Mumbai · 11.2026**

**Privacy-preserving transaction infrastructure powered by Trusted Execution Environments.**

 NONY enables private asset swaps and withdrawals without directly exposing the relationship between deposit and destination wallets on-chain. It uses a shared transaction pool and TEE-based confidential execution.

 - **Private transaction flows:** Deposit, private execution, swaps, and withdrawals.
 - **TEE integration:** Attestation interfaces and confidential balance handling.
 - **Wallet connectivity:** Wallet interactions and asset selection across transaction workflows.
 - **Protocol architecture:** Separation of publicly observable blockchain activity from confidential execution data.

 **My contribution**
 
 - Built **16 Next.js application routes** covering deposits, private execution, pools, transfers, wallet management, and withdrawals.
 - Developed reusable components including \`AssetSelector\`, \`WalletModal\`, \`ExecutionModeCard\`, and \`AttestationBadge\`.
 - Designed the landing page, application UI/UX, navigation, and transaction journeys.
 - Integrated \`useAttestation\`, \`useConfidentialBalance\`, wallet functionality, and frontend API and cryptographic utilities.
 - Contributed to system architecture, transaction-flow design, and technical documentation.
 - Validated the frontend through TypeScript, lint, and production builds, generating **19 static pages**.`,
    logo: nonyLogo,
    logoClassName: "object-cover scale-[1.25]",
    isExpanded: true,
  },
  {
    id: "monad-blitz-pune-v3",
    title: "Monad Blitz Pune V3",
    team: "team",
    period: {
      start: "10.2026",
      end: "10.2026",
    },
    link: "https://monad-v3-six.vercel.app",
    repository: "https://github.com/Shrysxs/monad-v3",
    skills: ["Monad Testnet", "Solidity", "Foundry", "SHA-256", "Ed25519"],
    description: `**Collaborative Project · Monad Blitz Pune V3 · 10.2026**

With my team, built Penguin Trace, a tool for verifying that a downloaded file matches its publisher's release. Files are hashed in the browser, manifests are Ed25519-signed, and publisher keys and releases are committed to a registry contract on Monad Testnet.`,
    logo: penguinTraceLogo,
    logoClassName: "object-cover",
    isExpanded: false,
  },
  {
    id: "penguin-protocol",
    title: "Penguin Protocol",
    team: "team",
    period: {
      start: "07.2026",
      end: "07.2026",
    },
    link: "https://github.com/Shrysxs/monad-blitz-pune",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "Web3",
      "Blockchain",
      "Smart Contracts",
      "AI/LLMs",
      "Wallet Integration",
      "On-Chain Interactions",
      "API Integration",
      "Product Engineering",
    ],
    description: `**Collaborative Project · Monad Blitz Pune Hackathon · 07.2026**

**Top 7 Finalist — Monad Blitz Pune**

Decentralized AI investment syndicate integrating AI-assisted decision workflows with blockchain infrastructure.

- Engineered the **frontend architecture and core product logic**, translating the investment-syndicate concept into a functional decentralized application.
- Implemented product workflows around **AI-assisted investment intelligence, decentralized coordination, and on-chain interactions**.
- Collaborated on the rapid architecture and implementation of the MVP, taking the product from concept to a functional prototype in **under 8 hours**.`,
    logo: penguinProtocolLogo,
    logoClassName: "object-cover",
    isExpanded: false,
  },
  {
    id: "voiceads",
    title: "VoiceAds",
    team: "team",
    period: {
      start: "02.2026",
      end: "02.2026",
    },
    link: "https://voiceads.vercel.app/",
    skills: [
      "Next.js",
      "React",
      "TypeScript",
      "LLMs",
      "NLP",
      "Semantic Analysis",
      "Sentiment Analysis",
      "Prompt Engineering",
      "Generative AI",
      "Content Intelligence",
      "MarTech",
      "REST APIs",
      "Vercel",
    ],
    description: `**Collaborative Project · AIBoomi Startup Weekend, Pune · 02.2026**

LLM-powered MarTech platform that transforms authentic customer feedback into structured advertising intelligence and high-trust marketing content.

- Contributed to the development of an **LLM-driven semantic analysis pipeline** for extracting customer sentiment, recurring language, product signals, pain points, and thematic patterns from unstructured reviews.
- Developed a **feedback-to-content generation workflow** that converts qualitative customer insights into structured marketing narratives and advertising-ready creative.
- Collaborated on the product architecture and implementation to design, build, and deploy a **functional prototype in under 24 hours**.`,
    logo: voiceadsLogo,
    logoClassName: "object-cover",
    isExpanded: false,
  },
  {
    id: "design-resource-vault",
    title: "Design Resource Vault",
    team: "team",
    period: {
      start: "08.2026",
      end: "08.2026",
    },
    link: "https://design-resource-vault.vercel.app/",
    skills: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Design Systems",
      "Design Tokens",
      "Component Architecture",
      "Interaction Design",
      "Responsive UI",
      "UX Engineering",
    ],
    description: `**Collaborative Project · 08.2026**

Design intelligence platform for developers and designers, focused on structured discovery of production-ready design resources.

- Architected a centralized resource platform covering **design systems, component patterns, design tokens, typography systems, UI tooling, and interaction references**.
- Implemented a structured **content taxonomy and discovery architecture** with category indexing, client-side filtering, and efficient resource retrieval.
- Engineered a responsive, production-grade interface with emphasis on **component architecture, visual systems, interaction design, and frontend performance**.

**Live:** https://design-resource-vault.vercel.app/`,
    logo: drvLogo,
    logoClassName: "object-cover",
    isExpanded: false,
  },
  {
    id: "reclaim",
    title: "Reclaim",
    team: "team",
    period: {
      start: "10.2025",
      end: "10.2025",
    },
    link: "https://github.com/Shrysxs/wemakedevs",
    skills: [
      "Next.js 14",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "Cerebras API",
      "Llama",
      "Generative AI",
      "LLM Integration",
      "AI Orchestration",
      "Behavioral Analytics",
      "REST APIs",
    ],
    description: `**Collaborative Project · WeMakeDevs FutureStack GenAI Hackathon · 10.2025**

AI-powered digital wellbeing platform that transforms smartphone usage data into contextual behavioral insights and personalized interventions.

- Contributed to the architecture and development of a **full-stack AI application** integrating Llama-based models through the Cerebras API with a Supabase-backed application and data layer.
- Developed AI workflows for **behavioral pattern analysis, contextual insight generation, usage interpretation, and personalized focus interventions**.
- Collaborated across product development, frontend engineering, backend infrastructure, database integration, and AI orchestration to deliver a **functional end-to-end prototype within 6 days**.

**GitHub:** https://github.com/Shrysxs/wemakedevs`,
    logo: reclaimLogo,
    logoClassName: "object-cover",
    isExpanded: false,
  },
]
