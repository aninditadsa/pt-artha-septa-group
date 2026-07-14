import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center bg-paper py-24">
      <Container className="text-center">
        <p className="font-display text-6xl text-gold-deep">404</p>
        <h1 className="mt-4 font-display text-2xl text-charcoal">Page not found</h1>
        <p className="mt-3 text-base text-mist">
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button href="/">Back to homepage</Button>
          <Button href="/contact" variant="secondary">
            Contact us
          </Button>
        </div>
      </Container>
    </section>
  );
}
