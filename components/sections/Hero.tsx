import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site-config";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink text-paper">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(169,133,47,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(169,133,47,0.6) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      <Container className="relative flex min-h-[86vh] flex-col justify-center py-28">
        <p className="mb-6 text-xs font-medium uppercase tracking-widest2 text-gold-light">
          {siteConfig.subtitle}
        </p>
        <h1 className="max-w-3xl font-display text-4xl leading-[1.1] sm:text-5xl lg:text-6xl">
          Shaping a sustainable future through{" "}
          <span className="italic text-gold-light">diversified excellence.</span>
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-paper/70 sm:text-lg">
          {siteConfig.description}
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button href="/ecosystem" variant="primary">
            Explore the ecosystem
          </Button>
          <Button href="/partnership" variant="ghost">
            Partner with us
          </Button>
        </div>
      </Container>
    </section>
  );
}
