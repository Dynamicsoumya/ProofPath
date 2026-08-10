import { Logo } from "../brand/Logo";

export function ProofPassport() {
  return (
    <section id="passport" className="bg-cream px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <p className="font-display text-sm tracking-[0.2em] text-gray uppercase">
          Your Proof Passport
        </p>
        <h2 className="font-display mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-navy md:text-5xl">
          Not another certificate. A verified passport.
        </h2>

        <div className="mx-auto mt-14 max-w-lg border border-navy/10 bg-navy p-10 text-cream shadow-xl">
          <div className="flex items-center justify-between">
            <Logo tone="light" />
            <span className="text-[10px] tracking-[0.25em] text-lime uppercase">
              Official
            </span>
          </div>
          <div className="mt-12 text-center">
            <p className="text-xs tracking-[0.3em] text-cream/40 uppercase">
              Proof Verified
            </p>
            <h3 className="font-display mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
              Soumya Ranjan
            </h3>
            <p className="mt-4 text-cream/70">Frontend Development</p>
            <p className="mt-2 text-sm text-cream/50">React · TypeScript · API</p>
          </div>
          <div className="mt-12 flex items-center justify-between border-t border-cream/10 pt-6">
            <span className="text-xs text-cream/40">ID · PP-2026-0142</span>
            <span className="font-medium text-lime">✓ Project Verified</span>
          </div>
        </div>
      </div>
    </section>
  );
}
