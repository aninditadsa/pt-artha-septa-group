import { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import { pillars, getUnitsByPillar } from "@/lib/data/units";

export const metadata: Metadata = buildMetadata({
  title: "Track record",
  description:
    "45+ projects completed across construction, investment, agriculture, livestock, hospitality, and events.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Track Record", path: "/portfolio" }])} />
      <PageHeader
        eyebrow="Track record"
        title="45+ projects completed across the ecosystem"
        description="Highlighting our unwavering commitment to excellence, we have successfully completed more than 45 projects — demonstrating our capability across every sector and ensuring total client satisfaction."
      />

      <section className="py-20">
        <Container>
          <SectionHeading
            eyebrow="By pillar"
            title="Capability across every business line"
            description="Detailed project case studies are being prepared — in the meantime, here's what each pillar delivers."
          />

          <div className="mt-12 space-y-12">
            {pillars.map((pillar, index) => (
              <Reveal
                key={pillar.name}
                delay={index * 80}
                className="border-t border-ink/10 pt-10 first:border-t-0 first:pt-0"
              >
                <p className="text-xs font-medium uppercase tracking-widest2 text-gold">
                  Pillar {index + 1}
                </p>
                <h3 className="mt-2 font-display text-2xl text-charcoal">{pillar.name}</h3>
                <p className="mt-2 max-w-2xl text-base leading-relaxed text-mist">
                  {pillar.description}
                </p>
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {getUnitsByPillar(pillar.name).map((unit) => (
                    <Link
                      key={unit.slug}
                      href={`/ecosystem/${unit.slug}`}
                      className="group flex items-center justify-between rounded-sm border border-ink/10 p-5 transition-colors hover:border-gold"
                    >
                      <div>
                        <span className="font-display text-base text-charcoal group-hover:text-gold-deep">
                          {unit.name}
                        </span>
                        <p className="mt-1 text-sm text-mist">{unit.tagline}</p>
                      </div>
                      <ArrowUpRight
                        className="h-5 w-5 shrink-0 text-mist group-hover:text-gold"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
