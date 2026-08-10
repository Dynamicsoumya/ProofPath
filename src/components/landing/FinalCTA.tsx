import Link from "next/link";

export function FinalCTA() {
  return (
    <section id="cta" className="relative overflow-hidden bg-navy px-5 py-28 text-cream md:px-8 md:py-36">
      <div className="pointer-events-none absolute inset-0 bridge-grid opacity-50" />
      <div className="relative mx-auto max-w-3xl text-center">
        <p className="font-display text-sm tracking-[0.2em] text-lime uppercase">
          Get started
        </p>
        <h2 className="font-display mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
          Ready to turn skills into proof?
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-cream/65">
          Join early access as a student, or talk to us if you hire fresh talent
          and want verified project outcomes.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="#waitlist"
            className="rounded-full bg-lime px-7 py-3.5 text-sm font-semibold text-navy transition hover:bg-lime-dim"
          >
            Join the waitlist →
          </Link>
          <Link
            href="#faq"
            className="rounded-full border border-cream/20 px-7 py-3.5 text-sm font-medium text-cream transition hover:border-lime hover:text-lime"
          >
            Read FAQ
          </Link>
        </div>
        <p className="mt-12 text-sm text-cream/40">
          ProofPath · From Skills to Work · Proof &gt; Promises
        </p>
      </div>
    </section>
  );
}
