import { TrackCategory } from "./types";

export const track07OpenInnovation: TrackCategory = {
  id: "07",
  name: "Open Innovation",
  tagline: "The Grand Prix Wildcard Category",
  domain: "Disruptive Hardware, Cross-Discipline AI & Novel Paradigms",
  accent: "#F4F2ED",
  path: "M60 90 C60 50 140 40 200 60 C260 80 340 40 370 80 C390 120 370 170 320 180 C260 190 180 180 120 170 C70 160 50 130 60 90 Z",
  turns: [0.06, 0.26, 0.48, 0.70, 0.90],
  problemStatements: [
    {
      id: "T1",
      turnNumber: 1,
      title: "Generative Fan Broadcast Director",
      shortDescription:
        "Build a multi-camera personalized livestream director that automatically edits thrilling driver-specific race feeds using audio cues and telemetry spikes.",
      fullDescription:
        "Traditional TV broadcasts only follow the race leader, missing intense midfield battles. Build an automated video switching director that analyzes live overtakes, audio decibel spikes, and team radio drama to dynamically cut and stream customized, immersive fan broadcast feeds.",
      difficulty: "Intermediate",
      tags: ["Video Streaming", "Generative Media", "HLS / WebRTC", "Audio Analysis"],
      deliverables: [
        "Automated video switching algorithm triggered by telemetry delta thresholds.",
        "Interactive fan viewer allowing users to pin their favorite driver's multi-angle feed.",
        "Live audio mixing module prioritizing dramatic radio moments and engine roars."
      ],
      evaluationCriteria: [
        { title: "Switching Algorithm Timing & Drama Detection", weight: "35%" },
        { title: "Multi-Stream Player UX & Performance", weight: "30%" },
        { title: "Audio Mixing & Synchronization", weight: "20%" },
        { title: "Creativity & Innovation", weight: "15%" }
      ],
      turnFraction: 0.06
    },
    {
      id: "T2",
      turnNumber: 2,
      title: "Mixed-Reality Paddock Pit Stop Trainer",
      shortDescription:
        "Create a WebXR / spatial computing simulator for pit crew mechanics to rehearse sub-2-second tyre changes with physics-driven haptics.",
      fullDescription:
        "Pit crews practice thousands of tyre changes to achieve world-record 1.8-second stops. Create a high-fidelity WebXR / 3D training environment tracking hand motions, wheel gun alignment accuracy, and team coordination benchmarks.",
      difficulty: "Advanced",
      tags: ["WebXR", "Three.js / React Three Fiber", "Physics Engine", "Gamification"],
      deliverables: [
        "Browser-based 3D simulation of F1 wheel hub disassembly and tyre swap.",
        "Precision measurement engine recording wheel nut torque timing and angle error.",
        "Multiplayer rehearsal mode synchronizing wheel-on and jack mechanics."
      ],
      evaluationCriteria: [
        { title: "3D Physics & Interaction Realism", weight: "40%" },
        { title: "Precision Measurement & Scoring System", weight: "30%" },
        { title: "Browser Rendering Performance (60fps+)", weight: "20%" },
        { title: "Educational & Training Value", weight: "10%" }
      ],
      turnFraction: 0.26
    },
    {
      id: "T3",
      turnNumber: 3,
      title: "Accessible Real-Time Telemetry for Visually Impaired",
      shortDescription:
        "Develop an auditory and haptic telemetry sonification system conveying car speed, sector gaps, and cornering grip for visually impaired fans.",
      fullDescription:
        "Motorsport excitement is heavily visual. Develop an innovative audio sonification and tactile feedback protocol that translates live race telemetry into rich spatial soundscapes (engine pitch, stereo positioning for track position, haptic pulses for tyre lockups).",
      difficulty: "Intermediate",
      tags: ["Accessibility (a11y)", "Web Audio API", "Data Sonification", "Haptics"],
      deliverables: [
        "Spatial audio sonification engine mapping race parameters to harmonic frequencies.",
        "Accessible web interface compatible with screen readers and gamepad rumble.",
        "User study evaluation demonstrating comprehension of race state through sound alone."
      ],
      evaluationCriteria: [
        { title: "Sonification Usability & Intuitive Design", weight: "40%" },
        { title: "A11y Compliance & Screen Reader Support", weight: "30%" },
        { title: "Audio Quality & Synthesis Architecture", weight: "20%" },
        { title: "Social Impact & Inclusivity", weight: "10%" }
      ],
      turnFraction: 0.48
    },
    {
      id: "T4",
      turnNumber: 4,
      title: "AI Aerodynamic Computational Wind Tunnel",
      shortDescription:
        "Build a neural surrogate model estimating surface pressure coefficient maps on 3D aerodynamic wings in milliseconds rather than hours of CFD.",
      fullDescription:
        "Traditional Navier-Stokes Computational Fluid Dynamics (CFD) requires massive supercomputing clusters. Train a physics-informed neural network (PINN) or 3D mesh graph network predicting aerodynamic downforce and drag coefficients on custom wing STL files in real time.",
      difficulty: "Advanced",
      tags: ["Physics-Informed AI", "3D Mesh Learning", "Aerodynamics", "Three.js"],
      deliverables: [
        "Inference pipeline accepting 3D wing geometry and predicting drag/downforce values.",
        "Interactive 3D aerodynamic viewer rendering pressure heatmaps on the wing surface.",
        "Comparative benchmark measuring error margin against reference CFD simulation data."
      ],
      evaluationCriteria: [
        { title: "Neural Surrogate Model Accuracy", weight: "40%" },
        { title: "Inference Speedup vs Traditional CFD", weight: "30%" },
        { title: "Interactive 3D Web Visualization", weight: "20%" },
        { title: "Engineering Depth & Novelty", weight: "10%" }
      ],
      turnFraction: 0.70
    },
    {
      id: "T5",
      turnNumber: 5,
      title: "Wildcard: Disruptive Motorsport Tech",
      shortDescription:
        "Pitch and prototype your own breakthrough technology revolutionizing collegiate hackathons or modern motorsport competition.",
      fullDescription:
        "Got an unconventional idea that defies standard categories? Build a functional prototype spanning novel hardware, generative agents, synthetic biology cooling systems, or edge computing. Your project will be evaluated on sheer technical ambition, execution, and disruptive innovation.",
      difficulty: "Intermediate",
      tags: ["Wildcard", "Cross-Discipline", "Rapid Prototyping", "Full Stack"],
      deliverables: [
        "Working software/hardware prototype demonstrating your novel concept.",
        "High-impact live demonstration illustrating practical problem solving.",
        "Clear architectural documentation detailing technical viability and scalability."
      ],
      evaluationCriteria: [
        { title: "Innovation & Originality", weight: "40%" },
        { title: "Working Prototype Execution", weight: "30%" },
        { title: "Technical Complexity & Depth", weight: "20%" },
        { title: "Impact & Presentation", weight: "10%" }
      ],
      turnFraction: 0.90
    }
  ]
};
