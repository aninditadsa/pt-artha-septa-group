import { Metadata } from "next";
import { Handshake, ShieldCheck, Award, Lightbulb, TrendingUp } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/site-config";
import { vision, coreValues, roadmap } from "@/lib/data/about";

export const metadata: Metadata = buildMetadata({
  title: "About us",
  description: `Learn about ${siteConfig.name}'s vision, core values, and strategic roadmap across our diversified business ecosystem.`,
  path: "/about",
});

const valueIcons = [Handshake, ShieldCheck, Award, Lightbulb, TrendingUp];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "About", path: "/about" }])} />
      <PageHeader
        eyebrow="About us"
        title={siteConfig.positioningLine}
        description={siteConfig.description}
      />

      <section className="py-24">
        <Container className="max-w-2xl">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-widest2 text-gold">
              Our vision
            </p>
            <h2 className="mt-3 font-display text-2xl leading-snug text-charcoal sm:text-3xl">
              {vision}
            </h2>
          </Reveal>
        </Container>
      </section>

      <section className="border-t border-ink/10 bg-paper-soft py-24">
        <Container>
          <SectionHeading
            eyebrow="What we stand for"
            title="Our core values"
            description="Five commitments that hold every business unit to the same standard, regardless of industry."
          />
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {coreValues.map((value, index) => {
              const Icon = valueIcons[index] ?? Handshake;
              return (
                <Reveal key={value.title} delay={index * 80}>
                  <Icon className="h-7 w-7 text-gold-deep" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-lg text-charcoal">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{value.description}</p>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="border-t border-ink/10 py-24">
        <Container>
          <SectionHeading
            eyebrow="Looking ahead"
            title="Strategic roadmap, 2026–2030"
            description="Our planned trajectory for expanding the ecosystem and deepening our impact over the next five years."
          />
          <div className="mt-12 space-y-0">
            {roadmap.map((item, index) => (
              <Reveal
                key={item.year}
                delay={index * 60}
                className="flex gap-6 border-t border-ink/10 py-6 first:border-t-0 sm:gap-10"
              >
                <span className="w-16 shrink-0 font-display text-xl text-gold-deep sm:w-24 sm:text-2xl">
                  {item.year}
                </span>
                <p className="text-base leading-relaxed text-mist">{item.description}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
