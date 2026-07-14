import { CoreValue, RoadmapItem } from "@/types";

export const vision =
  "To become a leading diversified group, driving innovation and creating value for all stakeholders.";

export const coreValues: CoreValue[] = [
  {
    title: "Partnership",
    description: "Building mutually beneficial strategic partnerships.",
  },
  {
    title: "Governance",
    description:
      "Implementing good, transparent, and accountable corporate governance.",
  },
  {
    title: "Quality",
    description:
      "Providing high-quality products and services that meet customer needs.",
  },
  {
    title: "Innovation",
    description: "Driving technology adoption across every business line.",
  },
  {
    title: "Economic Impact",
    description:
      "Contributing to economic growth, job creation, and sustainable development.",
  },
];

// Strategic Roadmap 2026–2030, as presented in the official company profile.
// Note: the source deck lists two separate initiatives under 2028 — merged
// here into a single entry rather than showing a duplicate year.
export const roadmap: RoadmapItem[] = [
  {
    year: "2026",
    description:
      "Expanding reach through targeted investment and strategic growth opportunities.",
  },
  {
    year: "2027",
    description:
      "Expanding our portfolio with ventures to drive aggressive growth.",
  },
  {
    year: "2028",
    description:
      "Expanding our portfolio with innovative ventures to drive aggressive growth, while strengthening the economic foundation and supporting ventures aligned with our core vision.",
  },
  {
    year: "2029",
    description:
      "Investing in the future of innovation by entering new sectors for growth opportunities.",
  },
  {
    year: "2030",
    description:
      "Diversifying and expanding our ultimate impact for sustainable, long-term success.",
  },
];
