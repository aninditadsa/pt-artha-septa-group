import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function PartnershipCTA() {
  return (
    <section className="bg-paper-soft py-24">
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 rounded-sm border border-gold/30 bg-ink px-8 py-14 text-paper sm:px-14 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-widest2 text-gold-light">
              For investors & partners
            </p>
            <h2 className="mt-3 font-display text-3xl leading-tight sm:text-4xl">
              Looking to invest in, or partner with, the ecosystem?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-paper/70">
              We work with institutional partners, family offices, and
              government bodies across every unit in our ecosystem. Let&apos;s
              talk about where your capital or capability fits.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-4">
            <Button href="/partnership" variant="primary">
              Explore partnership
            </Button>
            <Button href="/contact" variant="ghost">
              Contact us
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
