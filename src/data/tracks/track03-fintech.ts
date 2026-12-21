import { TrackCategory } from "./types";

export const track03Fintech: TrackCategory = {
  id: "03",
  name: "FinTech & Algorithmic Trading",
  tagline: "Microsecond Execution in Volatile Markets",
  domain: "Order Matching, Risk Engines & High-Frequency Analytics",
  accent: "#F5A623",
  path: "M70 155 C35 110 55 55 110 55 S155 110 200 90 S275 35 300 90 S275 165 210 155 S120 175 70 155 Z",
  turns: [0.08, 0.32, 0.54, 0.76, 0.94],
  problemStatements: [
    {
      id: "T1",
      turnNumber: 1,
      title: "Sub-Millisecond Order Matching Engine",
      shortDescription:
        "Engineer an in-memory limit order book capable of processing 100,000+ orders per second with deterministic FIFO priority.",
      fullDescription:
        "High-frequency algorithmic trading requires extreme low-latency data structures. Build a lock-free, cache-aligned limit order book in Rust, C++, or optimized Go capable of handling market, limit, and cancel orders with sub-50-microsecond p99 latency.",
      difficulty: "Advanced",
      tags: ["Low Latency", "LOB Engine", "Rust / C++", "Lock-Free Systems"],
      deliverables: [
        "In-memory matching engine supporting Limit, Market, and IOC orders.",
        "Benchmarking suite generating synthetic order bursts and latency histograms.",
        "Real-time visual level-2 order book depth chart with websocket feed."
      ],
      evaluationCriteria: [
        { title: "p99 Execution Latency & Throughput", weight: "40%" },
        { title: "Deterministic Order Matching Accuracy", weight: "30%" },
        { title: "Memory Allocation & Cache Efficiency", weight: "20%" },
        { title: "WebSocket Depth Broadcast Performance", weight: "10%" }
      ],
      turnFraction: 0.08
    },
    {
      id: "T2",
      turnNumber: 2,
      title: "Real-Time Portfolio Risk & Circuit Breaker",
      shortDescription:
        "Build an algorithmic risk sentinel calculating Value-at-Risk (VaR) and auto-halting exposed positions during black-swan market volatility.",
      fullDescription:
        "When market volatility spikes, automated algorithms must monitor capital drawdown, leverage margins, and cross-asset correlation. Construct a real-time risk engine that simulates portfolio stress scenarios and executes automated hedging or kill-switches.",
      difficulty: "Intermediate",
      tags: ["Risk Management", "Monte Carlo VaR", "Python / Go", "Streaming Analytics"],
      deliverables: [
        "Risk engine evaluating portfolio Value-at-Risk and liquidity shortfall risks in real time.",
        "Automated circuit breaker halting risky sub-accounts during flash drops.",
        "Interactive dashboard displaying portfolio Greeks, margin utilization, and stress heatmaps."
      ],
      evaluationCriteria: [
        { title: "Mathematical Model of VaR & Drawdown", weight: "35%" },
        { title: "Real-Time Alert & Circuit Trigger Speed", weight: "30%" },
        { title: "Dashboard Usability & Metric Clarity", weight: "20%" },
        { title: "Test Case Coverage on Historical Crashes", weight: "15%" }
      ],
      turnFraction: 0.32
    },
    {
      id: "T3",
      turnNumber: 3,
      title: "Cross-Border Settlement Routing Protocol",
      shortDescription:
        "Design an intelligent multi-currency payment router minimizing FX slippage and transaction fees across global corridors.",
      fullDescription:
        "International business transactions incur hidden correspondent banking fees and foreign exchange spreads. Create an optimal pathfinding payment gateway that splits and routes transactions through fiat rails, stablecoins, and liquidity pools for lowest-cost settlement.",
      difficulty: "Intermediate",
      tags: ["Payment Rails", "Graph Optimization", "FX Arbitrage", "REST APIs"],
      deliverables: [
        "Graph-based pathfinding router discovering cheapest cross-currency settlement routes.",
        "Simulation sandbox demonstrating 30%+ savings over standard SWIFT transfers.",
        "Developer SDK with idempotent transaction dispatch and receipt verification."
      ],
      evaluationCriteria: [
        { title: "Routing Algorithm Optimality & Cost Reduction", weight: "35%" },
        { title: "Multi-Rail Integration Architecture", weight: "30%" },
        { title: "Idempotency & Settlement Resilience", weight: "20%" },
        { title: "API Documentation & Developer Experience", weight: "15%" }
      ],
      turnFraction: 0.54
    },
    {
      id: "T4",
      turnNumber: 4,
      title: "Fraud Detection on High-Speed Transaction Streams",
      shortDescription:
        "Develop an ensemble machine learning pipeline detecting money laundering, synthetic identity theft, and transaction wash-trading in real time.",
      fullDescription:
        "Financial criminals disguise illicit flows through nested transactions and distributed accounts. Construct a graph neural network (GNN) and anomaly detector analyzing transactional graph topology to detect coordinated fraud rings with low false-positive rates.",
      difficulty: "Advanced",
      tags: ["Graph Neural Networks", "Fraud Detection", "Kafka", "NetworkX / PyG"],
      deliverables: [
        "Streaming graph anomaly detector flagging cyclic wash trades and mule rings.",
        "Interactive investigation workbench highlighting suspicious transaction clusters.",
        "Benchmark report measuring precision/recall on synthetic money-laundering datasets."
      ],
      evaluationCriteria: [
        { title: "Detection Accuracy & False Positive Rate", weight: "35%" },
        { title: "Graph Modeling & Feature Engineering", weight: "30%" },
        { title: "Streaming Throughput & Ingestion Speed", weight: "20%" },
        { title: "Investigator Workbench Interface", weight: "15%" }
      ],
      turnFraction: 0.76
    },
    {
      id: "T5",
      turnNumber: 5,
      title: "Algorithmic Sponsor ROI & Contract Ledger",
      shortDescription:
        "Build a programmatic smart escrow platform that automatically unlocks sponsorship payments based on verified social reach and trackside exposure.",
      fullDescription:
        "Sports sponsorship contracts involve complex performance incentives (points finishes, screen-time minutes, social engagement). Build an automated performance escrow platform that pulls computer-vision trackside screen data and digital analytics to programmatically disburse milestone funds.",
      difficulty: "Beginner",
      tags: ["Smart Escrow", "Analytics API", "Fintech Automation", "React"],
      deliverables: [
        "Escrow contract holding sponsorship funds with programmatic milestone rules.",
        "Data ingestion pipeline tracking simulated logo screen-time and social impressions.",
        "Transparency portal for sponsors and racing teams displaying automated fund releases."
      ],
      evaluationCriteria: [
        { title: "Escrow Logic & Milestone Reliability", weight: "35%" },
        { title: "Verification Pipeline Integrity", weight: "30%" },
        { title: "Transparency Dashboard UI", weight: "20%" },
        { title: "Commercial Practicality", weight: "15%" }
      ],
      turnFraction: 0.94
    }
  ]
};
