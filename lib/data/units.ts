import { BusinessUnit, Pillar } from "@/types";

export const pillars: Pillar[] = [
  {
    name: "Infrastructure & Capital",
    description: "Comprehensive civil engineering and infrastructure development, paired with strategic capital allocation and risk management.",
    unitSlugs: ["construction", "investment"],
  },
  {
    name: "Food & Resources",
    description: "Modern agricultural technology and food security, alongside professional, high-quality agribusiness production.",
    unitSlugs: ["agriculture", "livestock"],
  },
  {
    name: "Lifestyle & Experience",
    description: "Premium culinary concepts and professional event management, delivered with the same standard across every venue and occasion.",
    unitSlugs: ["cafe-restaurant", "event-organizer"],
  },
];

export const businessUnits: BusinessUnit[] = [
  {
    slug: "construction",
    name: "Construction",
    shortName: "Construction",
    pillar: "Infrastructure & Capital",
    tagline: "Comprehensive civil engineering and infrastructure development",
    description:
      "Comprehensive construction services — including building construction, infrastructure development, and renovation.",
    longDescription:
      "Our construction unit provides comprehensive construction services, including building construction, infrastructure development, and renovation. We guarantee high-quality results, timeliness, and strict compliance with occupational health and safety (K3) standards on every project.",
    services: [
      "Building construction",
      "Infrastructure development",
      "Renovation",
      "Occupational health & safety (K3) compliance",
    ],
    schemaType: "GeneralContractor",
  },
  {
    slug: "investment",
    name: "Investment",
    shortName: "Investment",
    pillar: "Infrastructure & Capital",
    tagline: "Strategic capital allocation and risk management",
    description:
      "Identifying and supporting strategic opportunities to drive synergistic growth, grounded in transparency and accountability.",
    longDescription:
      "Our investment unit identifies and supports strategic opportunities to drive synergistic growth across the group. We offer opportunities grounded in transparency and accountability, ensuring long-term sustainability and added-value creation for stakeholders. This unit operates under our sub-brand, Artha Global Investment.",
    services: [
      "Strategic opportunity identification",
      "Transparent, accountable investment structuring",
      "Long-term sustainability planning",
      "Stakeholder value creation",
    ],
    subBrand: {
      name: "Artha Global Investment",
      tagline: "Growth · Trust · Future",
      logo: "/images/brands/artha-global-investment.jpg",
    },
    schemaType: "FinancialService",
  },
  {
    slug: "agriculture",
    name: "Agriculture",
    shortName: "Agriculture",
    pillar: "Food & Resources",
    tagline: "Modern agricultural technology and food security",
    description:
      "Advancing modern agriculture through the adoption of innovative technology to support long-term food security.",
    longDescription:
      "Our agriculture unit advances modern agriculture through the adoption of innovative technology. We focus on increasing productivity and sustainable management to support long-term food security and national agricultural development.",
    services: [
      "Modern agricultural technology adoption",
      "Productivity improvement",
      "Sustainable land management",
      "Food security initiatives",
    ],
    schemaType: "Organization",
  },
  {
    slug: "livestock",
    name: "Livestock",
    shortName: "Livestock",
    pillar: "Food & Resources",
    tagline: "Professional, high-quality agribusiness production",
    description:
      "Operating a professional livestock business, producing high-quality livestock products to meet growing market demand.",
    longDescription:
      "Our livestock unit operates a professional livestock business. We produce high-quality livestock products — including poultry and egg production — to meet surging market demand, while professionalizing and supporting the growth of the broader agribusiness sector.",
    services: [
      "Professional livestock operations",
      "Poultry & egg production",
      "High-quality livestock products",
      "Agribusiness sector development",
    ],
    schemaType: "Organization",
  },
  {
    slug: "cafe-restaurant",
    name: "Café & Restaurant",
    shortName: "Café & Restaurant",
    pillar: "Lifestyle & Experience",
    tagline: "Premium culinary concepts, under Galeri Rasa & Route 13",
    description:
      "Modern culinary concepts with premium menus, innovative flavors, and exceptional customer service.",
    longDescription:
      "Our café and restaurant unit presents modern culinary concepts with premium menus, innovative flavors, and exceptional customer service — designed as a preferred destination for families, communities, and business professionals. This unit operates under two brands: Galeri Rasa and Route 13.",
    services: [
      "Premium menu development",
      "Modern culinary concepts",
      "Family & community dining destinations",
      "Business professional hospitality",
    ],
    subBrand: {
      name: "Galeri Rasa & Route 13",
    },
    schemaType: "FoodEstablishment",
  },
  {
    slug: "event-organizer",
    name: "Event Organizer",
    shortName: "Event Organizer",
    pillar: "Lifestyle & Experience",
    tagline: "Flawless execution, from concept to completion",
    description:
      "Comprehensive event management solutions — seminars, corporate meetings, concerts, and government events.",
    longDescription:
      "Our event organizer unit provides comprehensive event management solutions from concept to completion. We specialize in seminars, corporate meetings, concerts, and government events, ensuring every moment is executed creatively and flawlessly.",
    services: [
      "Seminars & conferences",
      "Corporate meetings",
      "Concerts",
      "Government events",
    ],
    subBrand: {
      name: "Eksekusi Tanpa Cela",
      tagline: "Flawless Execution",
    },
    schemaType: "Organization",
  },
];

export function getUnitBySlug(slug: string): BusinessUnit | undefined {
  return businessUnits.find((unit) => unit.slug === slug);
}

export function getPillarByUnit(unitSlug: string): Pillar | undefined {
  return pillars.find((pillar) => pillar.unitSlugs.includes(unitSlug));
}

export function getUnitsByPillar(pillarName: string): BusinessUnit[] {
  return businessUnits.filter((unit) => unit.pillar === pillarName);
}
