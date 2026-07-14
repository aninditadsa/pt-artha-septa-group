import { Metadata } from "next";
import Image from "next/image";
import { ShieldCheck, TrendingUp, Handshake } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/forms/ContactForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import { pillars } from "@/lib/data/units";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = buildMetadata({
  title: "Partnership & investment",
  description: `Explore investment and partnership opportunities across ${siteConfig.name}'s three business pillars.`,
  path: "/partnership",
});

const reasons = [
  {
    icon: TrendingUp,
    title: "Synergistic growth",
    description:
      "We identify and support strategic opportunities that drive growth across a genuinely diversified ecosystem, not a single sector.",
  },
  {
    icon: ShieldCheck,
    title: "Transparency & accountability",
    description:
      "Every opportunity we offer is grounded in transparency and accountability, ensuring long-term sustainability for all parties.",
  },
  {
    icon: Handshake,
    title: "Long-term partnership",
    description:
      "We build mutually beneficial strategic partnerships aimed at consistent, added-value creation — not one-off transactions.",
  },
];

export default function PartnershipPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Partnership", path: "/partnership" }])} />
      <PageHeader
        eyebrow="Partnership & investment"
        title="Invest in, or partner with, the ecosystem"
        description="We work with partners across every pillar of our ecosystem — from infrastructure and capital to food, resources, lifestyle, and experience."
      />

      <section className="py-20">
        <Container>
          <SectionHeading eyebrow="Why partner with us" title="What working with us looks like" />
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {reasons.map((reason, index) => (
              <Reveal key={reason.title} delay={index * 100}>
                <reason.icon className="h-7 w-7 text-gold-deep" aria-hidden="true" />
                <h3 className="mt-4 font-display text-lg text-charcoal">{reason.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">{reason.description}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-ink/10 bg-paper-soft py-20">
        <Container>
          <SectionHeading
            eyebrow="Investment opportunities"
            title="Where capital is currently focused"
            description="Our three strategic pillars, each open to partnership and investment discussions."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {pillars.map((pillar, index) => (
              <Reveal
                key={pillar.name}
                delay={index * 80}
                className="rounded-sm border border-ink/10 bg-paper p-6"
              >
                <p className="text-xs font-medium uppercase tracking-widest2 text-gold">
                  Pillar {index + 1}
                </p>
                <h3 className="mt-2 font-display text-lg text-charcoal">{pillar.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">{pillar.description}</p>
              </Reveal>
            ))}
          </div>

          <Reveal
            delay={300}
            className="mt-8 flex flex-col items-center gap-6 rounded-sm border border-gold/30 bg-ink p-8 text-paper sm:flex-row sm:justify-between"
          >
            <div className="flex items-center gap-5">
              <div className="relative hidden h-16 w-28 shrink-0 sm:block">
                <Image
                  src="/images/brands/artha-global-investment.jpg"
                  alt="Artha Global Investment"
                  fill
                  className="rounded-sm object-contain bg-paper p-1"
                  sizes="112px"
                />
              </div>
              <div>
                <p className="font-display text-lg">Artha Global Investment</p>
                <p className="text-sm text-paper/60">Growth · Trust · Future</p>
              </div>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-paper/70">
              Our dedicated investment sub-brand — the primary entry point for institutional
              and strategic capital partnerships.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="border-t border-ink/10 py-20">
        <Container className="max-w-2xl">
          <SectionHeading
            eyebrow="Become a partner"
            title="Start a conversation"
            description="Tell us about your interest and our team will follow up directly."
          />
          <div className="mt-10">
            <ContactForm defaultUnit="Partnership / Investment" />
          </div>
        </Container>
      </section>
    </>
  );
}
