export interface SubBrand {
  name: string;
  tagline?: string;
  logo?: string;
}

export interface BusinessUnit {
  slug: string;
  name: string;
  shortName: string;
  pillar: string;
  tagline: string;
  description: string;
  longDescription: string;
  services: string[];
  subBrand?: SubBrand;
  schemaType: "GeneralContractor" | "FinancialService" | "Organization" | "FoodEstablishment";
}

export interface Pillar {
  name: string;
  description: string;
  unitSlugs: string[];
}

export interface CoreValue {
  title: string;
  description: string;
}

export interface RoadmapItem {
  year: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  organization: string;
}

export interface Partner {
  slug: string;
  name?: string;
  image: string;
  width: number;
  height: number;
}

export interface NavLink {
  label: string;
  href: string;
  children?: { label: string; href: string; description: string }[];
}
