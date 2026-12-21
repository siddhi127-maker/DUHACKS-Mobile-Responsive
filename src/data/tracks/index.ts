import type { TrackCategory } from "./types";
import { track01AiMl } from "./track01-ai-ml";
import { track02Web3 } from "./track02-web3";
import { track03Fintech } from "./track03-fintech";
import { track04Healthtech } from "./track04-healthtech";
import { track05SmartMobility } from "./track05-smart-mobility";
import { track06Cybersecurity } from "./track06-cybersecurity";
import { track07OpenInnovation } from "./track07-open-innovation";

export * from "./types";

export const TRACK_CATEGORIES: TrackCategory[] = [
  track01AiMl,
  track02Web3,
  track03Fintech,
  track04Healthtech,
  track05SmartMobility,
  track06Cybersecurity,
  track07OpenInnovation,
];

// Helper mapping for backward-compatibility with raceData.ts
export const LEGACY_TRACKS = TRACK_CATEGORIES.map((cat) => ({
  id: cat.id,
  name: cat.name,
  description: cat.tagline,
  domain: cat.domain,
  path: cat.path,
  accent: cat.accent,
  turns: cat.turns,
}));
