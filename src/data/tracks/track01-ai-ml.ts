import { TrackCategory } from "./types";

export const track01AiMl: TrackCategory = {
  id: "01",
  name: "AI & Machine Learning",
  tagline: "Algorithmic Precision at Racing Speed",
  domain: "Neural Networks & Autonomous Systems",
  accent: "#E10600",
  path: "M55 95 C55 45 130 35 185 55 C240 75 305 40 335 75 C355 110 340 160 295 170 C240 180 165 170 115 160 C65 150 45 125 55 95 Z",
  turns: [0.06, 0.28, 0.52, 0.74, 0.90],
  problemStatements: [
    {
      id: "T1",
      turnNumber: 1,
      title: "Real-Time Telemetry Anomaly Detector",
      shortDescription:
        "Build an edge-compatible streaming ML model that detects micro-anomalies across 50+ real-time telemetry sensors with sub-10ms latency.",
      fullDescription:
        "Modern Formula 1 single-seaters broadcast gigabytes of telemetry every lap across tyre pressures, brake temperatures, gearbox oil viscosity, and aero flow sensors. Your goal is to construct a lightweight streaming inference pipeline that flags impending mechanical failures and aerodynamic stalls before catastrophic degradation occurs.",
      difficulty: "Advanced",
      tags: ["Streaming ML", "Time Series", "FastAPI", "Edge Computing"],
      deliverables: [
        "Streaming anomaly detection pipeline with latency benchmarks (<10ms).",
        "Interactive pit wall dashboard visualizing sensor health and failure probability.",
        "Model evaluation report on precision/recall under noisy synthetic telemetry streams."
      ],
      evaluationCriteria: [
        { title: "Inference Latency & Efficiency", weight: "30%" },
        { title: "Anomaly Detection Accuracy (F1-Score)", weight: "30%" },
        { title: "Telemetry Dashboard UX & Visual Design", weight: "25%" },
        { title: "Edge Deployment Feasibility", weight: "15%" }
      ],
      turnFraction: 0.06
    },
    {
      id: "T2",
      turnNumber: 2,
      title: "Dynamic Pit Stop Strategy Engine",
      shortDescription:
        "Develop a reinforcement learning agent that optimizes multi-stint pit stop strategy under shifting weather conditions and safety car probabilities.",
      fullDescription:
        "Race strategy is won or lost in tenths of seconds. Create an RL agent (or Monte Carlo Tree Search model) that ingests track temperature, lap degradation curves, competitor delta gaps, and safety car likelihood to prescribe undercut and overcut pit window recommendations in real time.",
      difficulty: "Advanced",
      tags: ["Reinforcement Learning", "Monte Carlo Simulation", "Python", "Data Modeling"],
      deliverables: [
        "Simulation environment modeling tyre wear and pit exit traffic deltas.",
        "Strategy decision API recommending tyre compound shifts and lap windows.",
        "Comparative evaluation proving win rate improvements over naive baseline strategies."
      ],
      evaluationCriteria: [
        { title: "Algorithmic Strategy Soundness", weight: "35%" },
        { title: "Stochastic Weather Handling", weight: "25%" },
        { title: "Simulation Realism & Performance", weight: "25%" },
        { title: "Strategic Decision Clarity", weight: "15%" }
      ],
      turnFraction: 0.28
    },
    {
      id: "T3",
      turnNumber: 3,
      title: "Computer Vision Apex Tracker",
      shortDescription:
        "Utilize high-frame-rate video feeds to track apex clipping accuracy, chassis yaw angle, and optimal racing line deviations.",
      fullDescription:
        "Extract millimeter-accurate geometric telemetry from on-board and trackside camera feeds. Detect kerb strikes, steering input angles, and vehicle slip angles in real-time, outputting visual coaching overlays for driver debrief sessions.",
      difficulty: "Intermediate",
      tags: ["Computer Vision", "YOLO / OpenCV", "Pose Estimation", "WebSockets"],
      deliverables: [
        "Trained CV model tracking vehicle bounding polygons and track boundary lines.",
        "Video overlay tool showing ideal racing line deviation in red/green heatmaps.",
        "Telemetry sync module pairing video timestamps with simulated steering angle data."
      ],
      evaluationCriteria: [
        { title: "Tracking Precision & Frame Rate Stability", weight: "35%" },
        { title: "Apex Detection Accuracy", weight: "30%" },
        { title: "Actionable Driver Feedback UI", weight: "20%" },
        { title: "Real-time Processing Capability", weight: "15%" }
      ],
      turnFraction: 0.52
    },
    {
      id: "T4",
      turnNumber: 4,
      title: "Synthetic Telemetry Generator",
      shortDescription:
        "Build a conditional GAN or diffusion model to synthesize realistic race telemetry for rare edge-case scenarios.",
      fullDescription:
        "Engineers frequently lack training data for catastrophic edge cases such as sudden tyre blowouts or aquaplaning in torrential downpours. Build a generative model capable of generating statistically valid synthetic multi-channel telemetry streams matching real telemetry distributions.",
      difficulty: "Intermediate",
      tags: ["Generative AI", "GANs / Diffusion", "Data Augmentation", "NumPy"],
      deliverables: [
        "Generative model producing realistic multi-channel CSV telemetry streams.",
        "Statistical validation report comparing real vs synthetic distributions.",
        "Scenario injector allowing engineers to trigger synthetic wet/crash states."
      ],
      evaluationCriteria: [
        { title: "Statistical Fidelity & Realism", weight: "35%" },
        { title: "Multi-Sensor Correlation Consistency", weight: "30%" },
        { title: "Scenario Customization Flexibility", weight: "20%" },
        { title: "Code Quality & Documentation", weight: "15%" }
      ],
      turnFraction: 0.74
    },
    {
      id: "T5",
      turnNumber: 5,
      title: "Voice-Activated Race Engineer AI",
      shortDescription:
        "Create an audio-driven LLM assistant that parses fast radio chatter and replies with concise tactical pit wall telemetry.",
      fullDescription:
        "Drivers cannot read dashboards while braking at 300 km/h. Create a low-latency voice AI that understands driver radio requests (e.g., 'Mode 6 status', 'Gap to car ahead') and generates instant, radio-calibrated spoken audio responses with zero fluff.",
      difficulty: "Beginner",
      tags: ["LLM Agents", "Speech-to-Text", "TTS", "Audio Processing"],
      deliverables: [
        "Working voice assistant processing audio questions and replying within 1.5 seconds.",
        "Contextual memory retaining race state, lap number, and competitor deltas.",
        "Radio audio synthesis module featuring authentic F1 comms filter and tone beeps."
      ],
      evaluationCriteria: [
        { title: "Response Latency & Voice Naturalness", weight: "35%" },
        { title: "Query Understanding under Acoustic Noise", weight: "30%" },
        { title: "Telemetry Extraction Accuracy", weight: "20%" },
        { title: "Authentic Audio Aesthetics", weight: "15%" }
      ],
      turnFraction: 0.90
    }
  ]
};
