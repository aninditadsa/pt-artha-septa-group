import { Metadata } from "next";
import { Newspaper } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = buildMetadata({
  title: "News & insights",
  description: `Updates and announcements from ${siteConfig.name} — coming soon.`,
  path: "/news",
});

export default function NewsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "News & Insights", path: "/news" }])} />
      <PageHeader
        eyebrow="News & insights"
        title="Updates from across the group"
        description="Milestones, project updates, and thinking from every business unit in our ecosystem."
      />

      <section className="py-24">
        <Container className="flex flex-col items-center text-center">
          <Newspaper className="h-10 w-10 text-gold-deep" aria-hidden="true" />
          <h2 className="mt-6 font-display text-2xl text-charcoal">Coming soon</h2>
          <p className="mt-3 max-w-md text-base leading-relaxed text-mist">
            We&apos;re preparing our first updates. In the meantime, get in touch directly —
            our team is happy to answer questions about any part of the ecosystem.
          </p>
          <Button href="/contact" variant="primary" className="mt-8">
            Contact us
          </Button>
        </Container>
      </section>
    </>
  );
}
