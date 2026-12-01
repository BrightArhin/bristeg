import { Button, Container, Kicker } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-24 sm:py-32">
      <Kicker>Page not found</Kicker>
      <h1 className="mt-5 max-w-2xl text-[clamp(2.4rem,5.4vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
        That page is not on our shelves.
      </h1>
      <p className="mt-6 max-w-xl text-lg text-ink-soft">The link may be old or mistyped. The home page will get you back to our services and products.</p>
      <div className="mt-9 flex flex-wrap gap-4">
        <Button href="/">Back to home</Button>
        <Button href="/contact" variant="outline">
          Contact us
        </Button>
      </div>
    </Container>
  );
}
