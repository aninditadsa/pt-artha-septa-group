import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { siteConfig } from "@/lib/site-config";

export function StatStrip() {
  return (
    <section className="border-y border-ink/10 bg-paper-soft py-14">
      <Container>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {siteConfig.stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 80} className="text-center sm:text-left">
              <p className="font-display text-4xl text-charcoal sm:text-5xl">
                <AnimatedNumber value={stat.value} />
              </p>
              <p className="mt-2 text-sm text-mist">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
