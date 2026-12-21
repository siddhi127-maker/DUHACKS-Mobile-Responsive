import { TrackCategory } from "./types";

export const track04Healthtech: TrackCategory = {
  id: "04",
  name: "HealthTech & Biometrics",
  tagline: "Human Performance Under Extreme G-Force",
  domain: "Biometric Telemetry, Clinical Diagnostics & Wearables",
  accent: "#00B4D8",
  path: "M45 75 C45 35 120 35 145 65 S210 110 240 65 S295 45 295 95 S265 165 200 145 S110 165 70 145 S45 110 45 75 Z",
  turns: [0.06, 0.28, 0.50, 0.72, 0.90],
  problemStatements: [
    {
      id: "T1",
      turnNumber: 1,
      title: "Real-Time Driver Fatigue & Cognitive Load Monitor",
      shortDescription:
        "Analyze continuous ECG, pupil dilation, and steering micro-corrections to predict driver cognitive exhaustion before reaction times slip.",
      fullDescription:
        "F1 drivers endure 5G lateral forces and cockpit heat exceeding 50°C, sustaining heart rates over 170 BPM for two hours. Build an edge biometric analysis tool that combines heart rate variability (HRV), eye-tracking fixation dispersion, and steering input frequency to flag mental fatigue before critical driver error.",
      difficulty: "Advanced",
      tags: ["Biometric Signals", "Signal Processing", "HRV Analysis", "Edge AI"],
      deliverables: [
        "Biometric pipeline calculating real-time stress index and cognitive load scores.",
        "Simulator integration warning the driver/pit wall when cognitive threshold breaches safe limits.",
        "Clinical validation report showing correlation with simulated driver reaction delays."
      ],
      evaluationCriteria: [
        { title: "Biometric Feature Engineering (HRV/ECG)", weight: "35%" },
        { title: "Fatigue Prediction Precision", weight: "30%" },
        { title: "Pit Wall Medical Telemetry UI", weight: "20%" },
        { title: "Sensor Noise & Motion Artifact Handling", weight: "15%" }
      ],
      turnFraction: 0.06
    },
    {
      id: "T2",
      turnNumber: 2,
      title: "Emergency Crash G-Force Triage Sentinel",
      shortDescription:
        "Create an automated impact triage telemetry system calculating injury severity vectors from cockpit accelerometer telemetry in 100 milliseconds.",
      fullDescription:
        "When an impact occurs (such as Romain Grosjean's 67G crash in Bahrain), trackside medical response teams need instant anatomical impact telemetry. Develop an AI triage sentinel parsing chassis and in-ear accelerometer vectors to output probable injury types (e.g. basilar skull fracture, concussive trauma) to medical dispatch.",
      difficulty: "Intermediate",
      tags: ["Crash Biomechanics", "Accelerometer Data", "Triage Decision Tree", "Mobile Dispatch"],
      deliverables: [
        "Crash impact vector calculation engine outputting HIC (Head Injury Criterion).",
        "Automated medical incident ticket dispatched to FIA medical car tablet interface.",
        "Visual 3D human biomechanical wireframe showing impact strain distribution."
      ],
      evaluationCriteria: [
        { title: "Biomechanical Impact Calculation Accuracy", weight: "35%" },
        { title: "Telemetry Dispatch Speed (<200ms)", weight: "30%" },
        { title: "Medical Interface Clarity for Responders", weight: "20%" },
        { title: "Edge Case Fault Tolerance", weight: "15%" }
      ],
      turnFraction: 0.28
    },
    {
      id: "T3",
      turnNumber: 3,
      title: "Non-Invasive Core Body Temperature Estimator",
      shortDescription:
        "Estimate core body temperature and heatstroke vulnerability in real time using non-invasive biometric and ambient environmental feeds.",
      fullDescription:
        "Drivers cannot swallow invasive core temp pills during every session. Design an estimator fusing skin temperature, sweat micro-conductivity, ambient cockpit airflow, and heart rate to predict core body temperature within ±0.2°C, preventing dangerous heatstroke during desert races.",
      difficulty: "Intermediate",
      tags: ["Thermodynamic Modeling", "Physiological ML", "Sensor Fusion", "Python"],
      deliverables: [
        "Thermodynamic estimation model validated against simulated heat stress datasets.",
        "Hydration & cooling strategy recommender suggesting in-cockpit fluid drink reminders.",
        "Pit wall telemetry alert dashboard with heat index zone warnings."
      ],
      evaluationCriteria: [
        { title: "Physiological Model Fidelity & Accuracy", weight: "35%" },
        { title: "Multi-Sensor Fusion Robustness", weight: "30%" },
        { title: "Actionable Cooling Intervention System", weight: "20%" },
        { title: "Algorithm Simplicity for Low-Power Microcontrollers", weight: "15%" }
      ],
      turnFraction: 0.50
    },
    {
      id: "T4",
      turnNumber: 4,
      title: "Post-Race Neuro-Motor Recovery Tracker",
      shortDescription:
        "Develop an app tracking driver motor tremors, balance recovery, and vestibular restoration following high-vibration racing sessions.",
      fullDescription:
        "Cockpit porpoising and chassis vibrations inflict micro-trauma to the vestibular and spinal systems. Build a mobile assessment tool utilizing smartphone gyroscopes and camera gaze-tracking to assess neurological recovery and determine race clearance fitness.",
      difficulty: "Beginner",
      tags: ["Mobile Health", "Accelerometer / Gyroscope", "Vestibular Testing", "Flutter / React Native"],
      deliverables: [
        "Mobile app conducting standardized postural sway and saccadic eye tests.",
        "Objective recovery score charting readiness for back-to-back race weekends.",
        "Data export pipeline compliant with simulated HIPAA / medical privacy rules."
      ],
      evaluationCriteria: [
        { title: "Test Protocol Validity & Sensor Accuracy", weight: "35%" },
        { title: "Mobile UX & Accessibility for Athletes", weight: "30%" },
        { title: "Data Privacy & Security Protocols", weight: "20%" },
        { title: "Longitudinal Analytics & Trend Visualization", weight: "15%" }
      ],
      turnFraction: 0.72
    },
    {
      id: "T5",
      turnNumber: 5,
      title: "Decentralized Medical Records for Traveling Teams",
      shortDescription:
        "Architect a secure, portable digital health passport allowing international race crews to access verified medical clearances worldwide.",
      fullDescription:
        "Traveling across 24 countries per season requires rapid verification of blood types, vaccine clearances, emergency contacts, and allergies by local hospital staff without bureaucratic delays. Create an encrypted, offline-capable QR health pass with biometric unlock.",
      difficulty: "Intermediate",
      tags: ["Health Records", "Cryptography", "Offline-First", "Web Standards"],
      deliverables: [
        "Offline-verifiable encrypted health passport readable by authorized medical emergency staff.",
        "Zero-knowledge disclosure allowing proof of fitness without exposing private clinical notes.",
        "Biometric authorization module for crew profile updates."
      ],
      evaluationCriteria: [
        { title: "Security & Encryption Implementation", weight: "40%" },
        { title: "Offline Usability & Scan Reliability", weight: "30%" },
        { title: "User Privacy & Selective Disclosure", weight: "20%" },
        { title: "Interoperability Standards", weight: "10%" }
      ],
      turnFraction: 0.90
    }
  ]
};
