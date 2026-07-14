import { siteConfig } from "@/lib/site-config";
import { BusinessUnit } from "@/types";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: siteConfig.url,
    description: siteConfig.description,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteConfig.phoneHref,
      email: siteConfig.email,
      contactType: "customer service",
      areaServed: "ID",
    },
  };
}

export function businessUnitSchema(unit: BusinessUnit) {
  return {
    "@context": "https://schema.org",
    "@type": unit.schemaType,
    name: unit.subBrand?.name
      ? `${unit.subBrand.name} — ${siteConfig.name}`
      : `${siteConfig.name} — ${unit.name}`,
    description: unit.description,
    parentOrganization: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    url: `${siteConfig.url}/ecosystem/${unit.slug}`,
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path}`,
    })),
  };
}
