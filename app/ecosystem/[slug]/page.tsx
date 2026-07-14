import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Check, ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { businessUnits, getUnitBySlug, getPillarByUnit } from "@/lib/data/units";
import { buildMetadata } from "@/lib/metadata";
import { businessUnitSchema, breadcrumbSchema } from "@/lib/schema";

export function generateStaticParams() {
  return businessUnits.map((unit) => ({ slug: unit.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const unit = getUnitBySlug(slug);
  if (!unit) return {};

  return buildMetadata({
    title: unit.subBrand ? `${unit.name} — ${unit.subBrand.name}` : unit.name,
    description: unit.longDescription,
    path: `/ecosystem/${unit.slug}`,
  });
}

export default async function BusinessUnitPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const unit = getUnitBySlug(slug);
  if (!unit) notFound();

  const pillar = getPillarByUnit(unit.slug);
  const otherUnits = businessUnits.filter((u) => u.slug !== unit.slug).slice(0, 3);

  return (
    <>
      <JsonLd data={businessUnitSchema(unit)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Ecosystem", path: "/ecosystem" },
          { name: unit.name, path: `/ecosystem/${unit.slug}` },
        ])}
      />

      <PageHeader
        eyebrow={pillar ? `Business ecosystem · ${pillar.name}` : "Business ecosystem"}
        title={unit.name}
        description={unit.tagline}
      />

      <section className="py-20">
        <Container className="grid grid-cols-1 gap-14 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <p className="text-base leading-relaxed text-mist">{unit.longDescription}</p>

            <div className="mt-10">
              <p className="text-xs font-medium uppercase tracking-widest2 text-gold">
                What we do
              </p>
              <ul className="mt-4 space-y-3">
                {unit.services.map((service) => (
                  <li key={service} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
                    <span className="text-base text-charcoal">{service}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="flex flex-col gap-6">
            {unit.subBrand?.logo && (
              <div className="rounded-sm border border-ink/10 bg-paper-soft p-6">
                <p className="text-xs font-medium uppercase tracking-widest2 text-gold">
                  Our brand
                </p>
                <div className="relative mt-4 h-28 w-full">
                  <Image
                    src={unit.subBrand.logo}
                    alt={unit.subBrand.name}
                    fill
                    className="object-contain"
                    sizes="320px"
                  />
                </div>
                {unit.subBrand.tagline && (
                  <p className="mt-3 text-center text-xs uppercase tracking-wide text-mist">
                    {unit.subBrand.tagline}
                  </p>
                )}
              </div>
            )}

            {!unit.subBrand?.logo && unit.subBrand && (
              <div className="rounded-sm border border-ink/10 bg-paper-soft p-6">
                <p className="text-xs font-medium uppercase tracking-widest2 text-gold">
                  Our brands
                </p>
                <p className="mt-3 font-display text-xl text-charcoal">{unit.subBrand.name}</p>
                {unit.subBrand.tagline && (
                  <p className="mt-1 text-sm text-mist">{unit.subBrand.tagline}</p>
                )}
              </div>
            )}

            <div className="rounded-sm border border-ink/10 bg-paper-soft p-6">
              <p className="text-xs font-medium uppercase tracking-widest2 text-gold">
                Part of
              </p>
              <p className="mt-3 font-display text-lg text-charcoal">
                {pillar?.name ?? "Business Ecosystem"}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-mist">{pillar?.description}</p>
            </div>

            <Button href="/contact" variant="primary" className="w-full">
              Inquire about this unit
            </Button>
          </aside>
        </Container>
      </section>

      <section className="border-t border-ink/10 py-20">
        <Container>
          <SectionHeading eyebrow="Explore more" title="Other business units" />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {otherUnits.map((other) => (
              <Link
                key={other.slug}
                href={`/ecosystem/${other.slug}`}
                className="group flex items-center justify-between rounded-sm border border-ink/10 p-6 transition-colors hover:border-gold"
              >
                <span className="font-display text-lg text-charcoal group-hover:text-gold-deep">
                  {other.shortName}
                </span>
                <ArrowUpRight
                  className="h-5 w-5 text-mist group-hover:text-gold"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
