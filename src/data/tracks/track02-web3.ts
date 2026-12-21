import { TrackCategory } from "./types";

export const track02Web3: TrackCategory = {
  id: "02",
  name: "Web3 & Decentralized Systems",
  tagline: "Trustless Consensus at Circuit Speeds",
  domain: "Smart Contracts, DeFi & Distributed Ledgers",
  accent: "#00D26A",
  path: "M45 80 L115 35 L200 45 L255 25 L315 65 L290 145 L215 135 L155 175 L70 160 Z",
  turns: [0.05, 0.24, 0.45, 0.68, 0.88],
  problemStatements: [
    {
      id: "T1",
      turnNumber: 1,
      title: "Decentralized Paddock Access Protocol",
      shortDescription:
        "Architect a soulbound / dynamic NFT ticketing protocol preventing black-market scalping while enabling programmable VIP hospitality perks.",
      fullDescription:
        "Traditional event ticketing suffers from counterfeits, bot sweeps, and opaque secondary markups. Design a non-transferable or strictly bounded dynamic NFT credential protocol with Zero-Knowledge verification at physical paddock turnstiles.",
      difficulty: "Intermediate",
      tags: ["Solidity", "ERC-721 / ERC-4337", "ZK Proofs", "Account Abstraction"],
      deliverables: [
        "Smart contracts implementing gated access and on-chain attendance verification.",
        "Mobile turnstile scan dApp verifying cryptographic ticket validity in <500ms.",
        "Gas optimization report showcasing sub-$0.01 verification costs on an L2."
      ],
      evaluationCriteria: [
        { title: "Smart Contract Architecture & Security", weight: "35%" },
        { title: "Anti-Scalping & Sybil Resistance", weight: "30%" },
        { title: "UX Simplicity (Account Abstraction)", weight: "20%" },
        { title: "Gas Optimization & Test Coverage", weight: "15%" }
      ],
      turnFraction: 0.05
    },
    {
      id: "T2",
      turnNumber: 2,
      title: "Verifiable On-Chain Timing Oracle",
      shortDescription:
        "Build a trustless oracle network aggregating multi-sensor transponder lap times onto an EVM ledger with cryptographic consensus.",
      fullDescription:
        "When millions of dollars in championship points and prize pools hinge on thousandths of a second, centralized timing databases present a single point of tampering. Create a threshold multi-party timing oracle that publishes tamper-evident lap records on-chain.",
      difficulty: "Advanced",
      tags: ["Oracles", "Chainlink Functions", "Multi-Sig / Threshold Crypto", "Rust / Go"],
      deliverables: [
        "Consensus-driven oracle node feeding simulated RFID/transponder lap times.",
        "Smart contract registry recording immutable sector times and fastest lap bonuses.",
        "Cryptographic proof generator verifying transponder hardware signature authenticity."
      ],
      evaluationCriteria: [
        { title: "Fault-Tolerant Consensus Protocol", weight: "35%" },
        { title: "Tamper Resistance & Signature Verification", weight: "30%" },
        { title: "Latency of On-Chain State Settlement", weight: "20%" },
        { title: "Smart Contract Safety", weight: "15%" }
      ],
      turnFraction: 0.24
    },
    {
      id: "T3",
      turnNumber: 3,
      title: "Fan-Owned Race Constructor DAO",
      shortDescription:
        "Construct a decentralized autonomous organization allowing fractional governance over team livery, aerodynamic voting, and prize splits.",
      fullDescription:
        "Enable motorsport enthusiasts to fund privateer racing syndicates. Design an on-chain governance DAO with quadratic voting, automated treasury dispersal based on race milestones, and dynamic on-chain team telemetry NFT memberships.",
      difficulty: "Intermediate",
      tags: ["DAO Governance", "Quadratic Voting", "Treasury Management", "Next.js"],
      deliverables: [
        "Governance smart contracts featuring proposal lifecycles and timelocks.",
        "Interactive DAO portal displaying active telemetry, voting proposals, and token balance.",
        "Automated milestone bounty dispenser releasing funds upon confirmed podium finishes."
      ],
      evaluationCriteria: [
        { title: "Governance Mechanism & Sybil Defense", weight: "35%" },
        { title: "Treasury Safety & Execution Logic", weight: "30%" },
        { title: "Frontend Dashboard Usability", weight: "20%" },
        { title: "Decentralization Integrity", weight: "15%" }
      ],
      turnFraction: 0.45
    },
    {
      id: "T4",
      turnNumber: 4,
      title: "High-Frequency Prediction Market",
      shortDescription:
        "Implement an automated market maker (AMM) prediction market for live intra-lap overtaking and safety car deployment odds.",
      fullDescription:
        "Design a micro-betting liquidity pool where participants wager on rapid in-race events (e.g., 'Will Car 6 overtake Car 16 in Sector 2?'). Implement instant settlement via lightning-fast L2 rollups and dynamic odds recalibration.",
      difficulty: "Advanced",
      tags: ["DeFi", "Constant Product AMM", "Arbitrum / Solana", "Ethers.js"],
      deliverables: [
        "Custom AMM contract calculating dynamic liquidity pool pricing during live events.",
        "Low-latency websocket client streaming updated odds directly to browser wallets.",
        "Automated resolution mechanism with oracle-verified race telemetry outcome feeds."
      ],
      evaluationCriteria: [
        { title: "Mathematical Soundness of Pricing Curves", weight: "35%" },
        { title: "Low-Latency Execution on L2", weight: "30%" },
        { title: "Liquidity Provider Incentive Design", weight: "20%" },
        { title: "Security & Exploit Resistance", weight: "15%" }
      ],
      turnFraction: 0.68
    },
    {
      id: "T5",
      turnNumber: 5,
      title: "Zero-Knowledge Telemetry Prover",
      shortDescription:
        "Develop a zk-SNARK prover allowing race teams to prove engine regulation compliance without disclosing proprietary IP.",
      fullDescription:
        "FIA regulators enforce strict limits on fuel flow rate (100 kg/hr) and battery harvesting without revealing proprietary manifold pressure or fuel mix ratios. Create a ZK circuit verifying compliance within regulatory bounds while maintaining total secrecy.",
      difficulty: "Advanced",
      tags: ["ZK-SNARKs", "Circom", "SnarkJS", "Regulatory Tech"],
      deliverables: [
        "Circom / Noir circuit proving fuel flow rate < threshold across all timestamps.",
        "Verifier contract on EVM checking submitted ZK proofs in under 200k gas.",
        "Benchmarking suite measuring prover generation time and proof size."
      ],
      evaluationCriteria: [
        { title: "Zero-Knowledge Circuit Correctness", weight: "40%" },
        { title: "Verifier Gas Optimization", weight: "30%" },
        { title: "Prover Generation Benchmark Speed", weight: "20%" },
        { title: "Real-World Feasibility for FIA Compliance", weight: "10%" }
      ],
      turnFraction: 0.88
    }
  ]
};
