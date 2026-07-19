import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { siteConfig as fallbackSiteConfig } from "@/lib/site-config";

export async function StatStrip() {
  let cfg = fallbackSiteConfig;

  try {
    const mod = await import("@/lib/sanity");
    const remote = await mod.getSiteConfig();
    if (remote && remote.stats && Array.isArray(remote.stats) && remote.stats.length) {
      cfg = { ...cfg, stats: remote.stats };
    }
  } catch (e) {
    // keep fallback if Sanity isn't configured or fetch fails
  }

  return (
    <section className="border-y border-ink/10 bg-paper-soft py-14">
      <Container>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {cfg.stats.map((stat: any, index: number) => (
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
