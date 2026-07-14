import { NavLink } from "@/types";
import { businessUnits } from "@/lib/data/units";

export const mainNav: NavLink[] = [
  { label: "About", href: "/about" },
  {
    label: "Ecosystem",
    href: "/ecosystem",
    children: businessUnits.map((unit) => ({
      label: unit.shortName,
      href: `/ecosystem/${unit.slug}`,
      description: unit.tagline,
    })),
  },
  { label: "Portfolio", href: "/portfolio" },
  { label: "News & Insights", href: "/news" },
  { label: "Partnership", href: "/partnership" },
  { label: "Contact", href: "/contact" },
];
