import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { pillars, getUnitsByPillar } from "@/lib/data/units";

function getMonogram(shortName: string): string {
  return shortName
    .split(/[\s&]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

export function EcosystemGrid() {
  return (
    <section className="bg-paper py-24">
      <Container>
        <SectionHeading
          eyebrow="The ecosystem"
          title="Three pillars, six business units"
          description="Every business unit operates independently, but sits within one of three strategic pillars — each sharing the same standard of governance and operational discipline."
        />

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-ink/10 bg-ink/10 lg:grid-cols-3">
          {pillars.map((pillar, pillarIndex) => (
            <Reveal
              key={pillar.name}
              delay={pillarIndex * 100}
              className="flex flex-col bg-paper"
            >
              <div className="border-b border-ink/10 bg-ink p-7 text-paper">
                <p className="text-xs font-medium uppercase tracking-widest2 text-gold-light">
                  Pillar {pillarIndex + 1}
                </p>
                <h3 className="mt-2 font-display text-lg leading-snug">{pillar.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/60">
                  {pillar.description}
                </p>
              </div>

              <div className="flex flex-1 flex-col divide-y divide-ink/10">
                {getUnitsByPillar(pillar.name).map((unit) => (
                  <Link
                    key={unit.slug}
                    href={`/ecosystem/${unit.slug}`}
                    className="group flex flex-1 flex-col justify-between p-7 transition-colors hover:bg-paper-soft"
                  >
                    <div>
                      <div className="flex items-start justify-between">
                        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 font-display text-sm text-gold-deep">
                          {getMonogram(unit.shortName)}
                        </span>
                        <ArrowUpRight
                          className="h-5 w-5 text-mist transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold"
                          aria-hidden="true"
                        />
                      </div>
                      <h4 className="mt-4 font-display text-lg text-charcoal">{unit.name}</h4>
                      <p className="mt-2 text-sm leading-relaxed text-mist">
                        {unit.description}
                      </p>
                      {unit.subBrand && (
                        <p className="mt-3 text-xs font-medium uppercase tracking-wide text-gold-deep">
                          {unit.subBrand.name}
                        </p>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
