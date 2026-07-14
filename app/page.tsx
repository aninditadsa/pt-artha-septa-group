import { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { StatStrip } from "@/components/sections/StatStrip";
import { EcosystemGrid } from "@/components/sections/EcosystemGrid";
import { PartnersStrip } from "@/components/sections/PartnersStrip";
import { Testimonials } from "@/components/sections/Testimonials";
import { PartnershipCTA } from "@/components/sections/PartnershipCTA";
import { buildMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = buildMetadata({
  title: `${siteConfig.name} — ${siteConfig.tagline}`,
  description: siteConfig.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatStrip />
      <EcosystemGrid />
      <PartnersStrip />
      <Testimonials />
      <PartnershipCTA />
    </>
  );
}
