export type SponsorCategory = "title" | "gold" | "silver" | "bronze";

export interface Sponsor {
  name: string;
  category: SponsorCategory;
  imgSrc: string;
  websiteUrl?: string;
}

export const PREVIOUS_YEAR_SPONSORS: Sponsor[] = [
  // Title
  {
    name: "Ignosis",
    category: "title",
    imgSrc: "/sponsors/ignosis.png",
  },

  // Gold
  {
    name: "Devfolio",
    category: "gold",
    imgSrc: "/sponsors/devfolio.png",
  },
  {
    name: "ETHIndia",
    category: "gold",
    imgSrc: "/sponsors/ethindia.png",
  },
  {
    name: "SSIP",
    category: "gold",
    imgSrc: "/sponsors/ssip.png",
  },
  {
    name: "Duality",
    category: "gold",
    imgSrc: "/sponsors/duality.png",
  },

  // Silver
  {
    name: "Beeceptor",
    category: "silver",
    imgSrc: "/sponsors/beeceptor.png",
  },
  {
    name: "CodeCrafters",
    category: "silver",
    imgSrc: "/sponsors/codecrafters.png",
  },
  {
    name: "Sublime",
    category: "silver",
    imgSrc: "/sponsors/sublime.png",
  },
  {
    name: ".xyz",
    category: "silver",
    imgSrc: "/sponsors/xyz.png",
  },
  {
    name: "StockEdge",
    category: "silver",
    imgSrc: "/sponsors/stockedge.png",
  },

  // Bronze
  {
    name: "Slido",
    category: "bronze",
    imgSrc: "/sponsors/slido.png",
  },
  {
    name: "Balsamiq",
    category: "bronze",
    imgSrc: "/sponsors/balsamiq.png",
  },
  {
    name: "InterviewBuddy",
    category: "bronze",
    imgSrc: "/sponsors/interviewbuddy.png",
  },
  {
    name: "NavanAI",
    category: "bronze",
    imgSrc: "/sponsors/navanai.png",
  },
  {
    name: "DevDock",
    category: "bronze",
    imgSrc: "/sponsors/devdock.png",
  },
];

export const SPONSOR_TIERS = [
  { category: "title" as SponsorCategory, label: "Title Partner", badge: "P1 // TITLE" },
  { category: "gold" as SponsorCategory, label: "Gold Partners", badge: "P2 // GOLD" },
  { category: "silver" as SponsorCategory, label: "Silver Partners", badge: "P3 // SILVER" },
  { category: "bronze" as SponsorCategory, label: "Bronze Partners", badge: "P4 // BRONZE" },
];
