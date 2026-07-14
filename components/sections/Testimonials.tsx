import { Quote } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { testimonials } from "@/lib/data/testimonials";

export function Testimonials() {
  return (
    <section className="bg-ink py-24 text-paper">
      <Container>
        <SectionHeading
          eyebrow="Trusted by partners"
          title="What our partners say"
          align="center"
          dark
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((testimonial, index) => (
            <Reveal
              key={testimonial.organization}
              delay={index * 100}
              className="flex flex-col rounded-sm border border-paper/10 p-7"
            >
              <Quote className="h-6 w-6 text-gold-light" aria-hidden="true" />
              <p className="mt-4 flex-1 text-sm leading-relaxed text-paper/80">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <div className="mt-6 border-t border-paper/10 pt-4">
                <p className="text-sm font-medium text-paper">{testimonial.organization}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
