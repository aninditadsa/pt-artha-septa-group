import { Container } from "@/components/ui/Container";

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="border-b border-ink/10 bg-ink py-20 text-paper sm:py-28">
      <Container>
        <p className="text-xs font-medium uppercase tracking-widest2 text-gold-light">
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl leading-tight sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-paper/70 sm:text-lg">
            {description}
          </p>
        )}
      </Container>
    </section>
  );
}
