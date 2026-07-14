import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { partners } from "@/lib/data/partners";

export function PartnersStrip() {
  return (
    <section className="bg-ink py-24">
      <Container>
        <SectionHeading
          eyebrow="Strategic partners"
          title="A constellation of trust"
          description="Relationships that drive mutual growth and industry excellence across our ecosystem."
          align="center"
          dark
        />

        <Reveal
          className="mx-auto mt-14 grid max-w-4xl grid-cols-2 items-center gap-6 sm:grid-cols-3 lg:grid-cols-4"
          delay={100}
        >
          {partners.map((partner) => (
            <div
              key={partner.slug}
              className="relative flex h-20 items-center justify-center rounded-sm border border-paper/10 bg-paper/[0.03] px-4"
            >
              <div className="relative h-12 w-full">
                <Image
                  src={partner.image}
                  alt={partner.name ?? "Strategic partner"}
                  fill
                  className="object-contain"
                  sizes="200px"
                />
              </div>
            </div>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
