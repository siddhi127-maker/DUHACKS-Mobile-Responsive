export interface EvaluationCriterion {
  title: string;
  weight: string;
}

export interface ProblemStatement {
  id: string;              // e.g. "T1", "T2", "T3"
  turnNumber: number;      // 1, 2, 3...
  title: string;           // Main Problem Statement title
  shortDescription: string;// 1-2 sentence overview for the card
  fullDescription: string; // Detailed challenge narrative for the modal popup
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  tags: string[];          // e.g. ["Computer Vision", "FastAPI", "Edge Computing"]
  deliverables: string[];  // Required outputs / demo requirements
  evaluationCriteria: EvaluationCriterion[];
  turnFraction: number;    // 0.0 to 1.0 along the SVG circuit path
}

export interface TrackCategory {
  id: string;              // "01", "02", ... "07"
  name: string;            // e.g. "AI & Machine Learning"
  tagline: string;         // e.g. "Algorithmic Precision at Racing Speed"
  domain: string;          // e.g. "Autonomous Systems & Neural Networks"
  accent: string;          // Primary accent color (e.g. #E10600, #00D26A, #F5A623)
  path: string;            // SVG circuit vector path
  turns: number[];         // Turn fractions for SVG geometry
  problemStatements: ProblemStatement[];
}
