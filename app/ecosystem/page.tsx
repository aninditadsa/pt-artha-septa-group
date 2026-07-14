import { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { EcosystemGrid } from "@/components/sections/EcosystemGrid";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = buildMetadata({
  title: "Business ecosystem",
  description: `An overview of ${siteConfig.name}'s six business units — construction, investment, agriculture, livestock, hospitality, and events — and how they connect.`,
  path: "/ecosystem",
});

export default function EcosystemPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Ecosystem", path: "/ecosystem" }])} />
      <PageHeader
        eyebrow="Business ecosystem"
        title="Six industries, built to work together"
        description="Rather than operating as a single-service company, we've built an integrated ecosystem where each business unit complements the others — sharing governance, capital access, and operational standards while serving its own market independently."
      />

      <section className="py-20">
        <Container>
          <Reveal className="max-w-2xl">
            <p className="text-base leading-relaxed text-mist">
              Explore each business unit below to understand what it does,
              who it serves, and how it connects to the rest of the group.
            </p>
          </Reveal>
        </Container>
      </section>

      <div className="pb-24">
        <EcosystemGrid />
      </div>
    </>
  );
}
