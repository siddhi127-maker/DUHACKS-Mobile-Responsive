import { TrackCategory } from "./types";

export const track06Cybersecurity: TrackCategory = {
  id: "06",
  name: "Cyber Security & Zero Trust",
  tagline: "Hardening the Digital Fortress at 350 KM/H",
  domain: "CAN Bus Security, Zero-Trust Architecture & Threat Intelligence",
  accent: "#FF007F",
  path: "M50 100 C30 50 80 40 140 50 S220 30 270 70 S280 140 220 150 S130 180 90 160 S40 140 50 100 Z",
  turns: [0.06, 0.28, 0.52, 0.74, 0.92],
  problemStatements: [
    {
      id: "T1",
      turnNumber: 1,
      title: "Automotive CAN Bus Intrusion Prevention System",
      shortDescription:
        "Build a lightweight in-vehicle network IDS/IPS capable of identifying spoofed torque commands and malicious packet injection in under 2ms.",
      fullDescription:
        "Modern vehicle Controller Area Network (CAN) and Ethernet backbones lack intrinsic authentication. Build a deterministic intrusion detection system that analyzes message frequency intervals, arbitration IDs, and payload entropy to drop spoofed steering/brake packets before actuators react.",
      difficulty: "Advanced",
      tags: ["CAN Bus", "Automotive Security", "Packet Inspection", "C / Rust"],
      deliverables: [
        "Lightweight CAN bus packet parser and anomaly detector running in C/Rust.",
        "Attack simulator injecting DoS, fuzzing, and spoofed steering/throttle frames.",
        "Defensive telemetry console logging dropped attack vectors and bus load metrics."
      ],
      evaluationCriteria: [
        { title: "Detection Accuracy & Zero False Positive Rate", weight: "40%" },
        { title: "Inspection Latency (<2ms per frame)", weight: "30%" },
        { title: "Coverage Across Multiple Attack Types", weight: "20%" },
        { title: "Memory Footprint for Embedded ECUs", weight: "10%" }
      ],
      turnFraction: 0.06
    },
    {
      id: "T2",
      turnNumber: 2,
      title: "Encrypted Pit-to-Car Telemetry Radio Tunnel",
      shortDescription:
        "Architect a quantum-resistant end-to-end encrypted telemetry tunnel protecting secret setup maps against trackside RF eavesdroppers.",
      fullDescription:
        "Competitive espionage includes intercepting unencrypted garage radio signals or telemetry uplinks. Design a post-quantum cryptographically secured telemetry radio link with rolling key derivation that ensures confidentiality even over compromised wireless spectrums.",
      difficulty: "Advanced",
      tags: ["Cryptography", "Kyber / Dilithium", "RF Security", "WireGuard"],
      deliverables: [
        "Encrypted tunnel implementation demonstrating post-quantum key exchange.",
        "Packet loss resilience layer maintaining stream sync over choppy 802.11p links.",
        "Security audit demonstrating resistance against replay and man-in-the-middle attacks."
      ],
      evaluationCriteria: [
        { title: "Cryptographic Rigor & Algorithm Selection", weight: "40%" },
        { title: "Throughput & Packet Overhead Efficiency", weight: "30%" },
        { title: "Resilience over High-Loss Radio Channels", weight: "20%" },
        { title: "Implementation Clarity & Code Quality", weight: "10%" }
      ],
      turnFraction: 0.28
    },
    {
      id: "T3",
      turnNumber: 3,
      title: "Zero-Trust Paddock Credential Sentinel",
      shortDescription:
        "Implement a continuous behavioral authentication mesh verifying team engineer access across cloud CAD repositories and telemetry servers.",
      fullDescription:
        "Stolen passwords or lost badges should not grant access to multi-million-dollar aerodynamic wind tunnel CFD files. Construct a zero-trust architecture validating contextual signals (device posture, IP geolocation, keystroke dynamics, hardware security keys) on every single request.",
      difficulty: "Intermediate",
      tags: ["Zero Trust", "FIDO2 / WebAuthn", "IAM", "Behavioral Biometrics"],
      deliverables: [
        "Zero-trust reverse proxy inspecting device compliance and contextual risk score.",
        "Hardware key (WebAuthn) passwordless authentication gateway.",
        "Real-time access audit log tracking privilege escalation attempts."
      ],
      evaluationCriteria: [
        { title: "Zero-Trust Architecture Design", weight: "35%" },
        { title: "Contextual Risk Scoring Engine", weight: "30%" },
        { title: "User Experience & Friction Balance", weight: "20%" },
        { title: "Security Enforcement Reliability", weight: "15%" }
      ],
      turnFraction: 0.52
    },
    {
      id: "T4",
      turnNumber: 4,
      title: "Automated Software Bill of Materials (SBOM) Scanner",
      shortDescription:
        "Develop an automated supply chain scanner analyzing embedded ECU firmware binaries for open-source vulnerability backdoors.",
      fullDescription:
        "Automotive firmware depends on hundreds of third-party libraries and proprietary binary blobs. Build an automated SBOM extractor and vulnerability matcher that parses compiled binary images, generates CycloneDX manifests, and flags CVE vulnerabilities.",
      difficulty: "Intermediate",
      tags: ["Supply Chain Security", "SBOM", "Binary Analysis", "CVE Matching"],
      deliverables: [
        "Automated binary inspection tool generating CycloneDX SBOM JSON.",
        "Vulnerability matcher querying live NVD databases for known security flaws.",
        "Risk summary report prioritizing exploitable CVEs in automotive firmware."
      ],
      evaluationCriteria: [
        { title: "Binary Parsing Accuracy & Library Detection", weight: "35%" },
        { title: "Vulnerability Matching Precision", weight: "30%" },
        { title: "Report Clarity & Remediation Guidance", weight: "20%" },
        { title: "Integration with CI/CD Pipelines", weight: "15%" }
      ],
      turnFraction: 0.74
    },
    {
      id: "T5",
      turnNumber: 5,
      title: "Interactive Paddock Cyber Range & Honeypot",
      shortDescription:
        "Deploy deceptive decoy telemetry services to trap and profile industrial espionage attacks on race weekend networks.",
      fullDescription:
        "Lure attackers away from production strategy databases into simulated pit wall servers. Build high-interaction honeypots simulating race engine telemetry APIs that capture attack payloads, log attacker TTPs, and generate threat intelligence signatures.",
      difficulty: "Beginner",
      tags: ["Honeypot", "Deception Tech", "Threat Intelligence", "Docker"],
      deliverables: [
        "Containerized decoy telemetry server mimicking telemetry telemetry endpoints.",
        "Intrusion capture logging shell commands, malware payloads, and network scans.",
        "Threat intelligence dashboard visualizing attacker origins and techniques."
      ],
      evaluationCriteria: [
        { title: "Decoy Realism & Believability", weight: "35%" },
        { title: "Attacker Logging & Telemetry Extraction", weight: "30%" },
        { title: "Threat Intelligence Dashboard Visualization", weight: "20%" },
        { title: "Deployment Simplicity via Containers", weight: "15%" }
      ],
      turnFraction: 0.92
    }
  ]
};
