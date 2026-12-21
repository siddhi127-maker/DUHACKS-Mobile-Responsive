import { TrackCategory } from "./types";

export const track05SmartMobility: TrackCategory = {
  id: "05",
  name: "Smart Mobility & IoT",
  tagline: "V2X Telemetry & Sustainable Powertrains",
  domain: "Connected Fleets, EV Charging & Smart City Infrastructure",
  accent: "#9B5DE5",
  path: "M40 120 C20 70 70 40 120 60 S200 20 250 60 S270 130 210 140 S120 170 80 150 S45 135 40 120 Z",
  turns: [0.06, 0.27, 0.50, 0.72, 0.90],
  problemStatements: [
    {
      id: "T1",
      turnNumber: 1,
      title: "V2X Ultra-Low Latency Collision Avoidance Grid",
      shortDescription:
        "Develop a peer-to-peer Vehicle-to-Vehicle (V2V) beaconing protocol that shares emergency braking and blind-corner telemetry in under 5ms.",
      fullDescription:
        "High-density traffic and blind chicanes require instantaneous inter-vehicle awareness. Build an ad-hoc mesh networking protocol and spatial telemetry broker enabling neighboring vehicles to broadcast dynamic trajectory envelopes without relying on central cellular towers.",
      difficulty: "Advanced",
      tags: ["V2X Communication", "MQTT / ZeroMQ", "Mesh Networking", "Spatial Indexing"],
      deliverables: [
        "Simulated V2V node network broadcasting BSM (Basic Safety Messages) at 20Hz.",
        "Spatial collision prediction algorithm issuing emergency evasive maneuver alerts.",
        "Interactive traffic map demonstrating zero-packet-drop performance under radio interference."
      ],
      evaluationCriteria: [
        { title: "Network Latency & Packet Delivery Reliability", weight: "35%" },
        { title: "Spatial Collision Avoidance Accuracy", weight: "30%" },
        { title: "Mesh Protocol Scalability", weight: "20%" },
        { title: "Simulation Realism & Visualization", weight: "15%" }
      ],
      turnFraction: 0.06
    },
    {
      id: "T2",
      turnNumber: 2,
      title: "Smart Grid EV Dynamic Load Balancing",
      shortDescription:
        "Optimize multi-megawatt paddock charging demand across 40+ EV single-seaters to prevent local substation grid overloads.",
      fullDescription:
        "Formula E and electrified racing require simultaneous fast-charging of high-voltage race packs. Build an intelligent charging orchestrator that dynamically throttles charging rates based on grid frequency response, solar/battery storage levels, and race turnaround deadlines.",
      difficulty: "Intermediate",
      tags: ["Smart Grid", "EV Charging", "Constrained Optimization", "Python / Go"],
      deliverables: [
        "Optimization engine scheduling 40+ concurrent charging sessions without peak demand penalties.",
        "Integration with simulated solar micro-grid and battery storage buffers.",
        "Operator UI displaying live power distribution, transformer temperatures, and cost curves."
      ],
      evaluationCriteria: [
        { title: "Optimization Algorithm Efficiency", weight: "35%" },
        { title: "Peak Demand Mitigation & Cost Savings", weight: "30%" },
        { title: "Grid Frequency Stability Simulation", weight: "20%" },
        { title: "Dashboard Clarity & Usability", weight: "15%" }
      ],
      turnFraction: 0.27
    },
    {
      id: "T3",
      turnNumber: 3,
      title: "Predictive Pavement & Asphalt Friction Mapper",
      shortDescription:
        "Create an IoT sensor array mapping micro-potholes, tyre rubber deposition, and asphalt water aquaplaning risks across race circuits.",
      fullDescription:
        "Track conditions evolve every lap as rubber lays down or rain pools in micro-depressions. Construct an automated road condition mapping platform that ingests vehicle wheel vibration, acoustic road noise, and optical reflections to generate a high-resolution friction coefficient heatmap.",
      difficulty: "Intermediate",
      tags: ["IoT Hardware", "Digital Twins", "GIS / Leaflet", "Edge Telemetry"],
      deliverables: [
        "Friction coefficient estimation algorithm processing simulated wheel slip and acoustic inputs.",
        "3D digital twin track map color-coding grip levels across every sector and kerb.",
        "Driver coaching advisory flagging low-grip wet patches in real time."
      ],
      evaluationCriteria: [
        { title: "Friction Estimation Accuracy", weight: "35%" },
        { title: "Digital Twin 3D Visualization", weight: "30%" },
        { title: "Sensor Data Processing Pipeline", weight: "20%" },
        { title: "Actionability for Race Strategy", weight: "15%" }
      ],
      turnFraction: 0.50
    },
    {
      id: "T4",
      turnNumber: 4,
      title: "Autonomous Pit Lane Marshalling Drone",
      shortDescription:
        "Design computer vision navigation for an automated drone fleet monitoring pit lane speed limits, debris, and tyre warming violations.",
      fullDescription:
        "Pit lanes are perilous environments where race crew members work alongside cars moving at 80 km/h. Develop an autonomous aerial surveillance system capable of tracking pit box infractions, fallen tools or debris, and pit exit merge conflicts with optical safety bounding boxes.",
      difficulty: "Advanced",
      tags: ["Drone Autonomy", "Object Detection", "Safety Compliance", "ROS / Gazebo"],
      deliverables: [
        "Simulation of aerial drone flight path patrolling pit lane boundaries.",
        "CV detection module alerting pit marshals to loose debris and personnel in hot lanes.",
        "Automated video evidence compilation tool generating FIA penalty review clips."
      ],
      evaluationCriteria: [
        { title: "Detection Accuracy for Small Debris & Personnel", weight: "35%" },
        { title: "Path Planning & Flight Safety Logic", weight: "30%" },
        { title: "Review Clip Generation & Marshalling UI", weight: "20%" },
        { title: "System Robustness & Fail-Safe Architecture", weight: "15%" }
      ],
      turnFraction: 0.72
    },
    {
      id: "T5",
      turnNumber: 5,
      title: "Zero-Emission Logistics Routing Optimizer",
      shortDescription:
        "Calculate optimal inter-city freight transport routes minimizing CO2 footprint across transatlantic air, sea, and rail race logistics.",
      fullDescription:
        "A 24-race global calendar requires moving 500 tons of freight across 5 continents while racing toward Net Zero 2030 targets. Create a carbon-accounting logistics optimizer that balances transport time constraints, fuel consumption, and multimodal routing tradeoffs.",
      difficulty: "Beginner",
      tags: ["Carbon Accounting", "Supply Chain", "Route Optimization", "TypeScript"],
      deliverables: [
        "Multimodal route optimizer computing carbon-optimized shipping schedules.",
        "Comparative emissions calculator benchmarking air freight vs sea/rail alternatives.",
        "Interactive supply chain command dashboard highlighting carbon reduction savings."
      ],
      evaluationCriteria: [
        { title: "Carbon Reduction vs Time Tradeoff Soundness", weight: "35%" },
        { title: "Data Model Accuracy for Freight Emissions", weight: "30%" },
        { title: "Command Dashboard Interface", weight: "20%" },
        { title: "Practicality & Ease of Adoption", weight: "15%" }
      ],
      turnFraction: 0.90
    }
  ]
};
