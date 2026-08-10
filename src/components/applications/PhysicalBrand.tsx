import { Logo } from "../brand/Logo";

export function PhysicalBrand() {
  return (
    <section id="physical" className="bg-navy-soft px-5 py-24 text-cream md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <p className="font-display text-sm tracking-[0.2em] text-lime uppercase">
          Application 04 · Physical
        </p>
        <h2 className="font-display mt-4 max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl">
          Proof you can hold.
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Project Card */}
          <div className="space-y-4">
            <p className="text-xs tracking-widest text-cream/40 uppercase">Project Card</p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <div className="flex aspect-[1.6/1] flex-col justify-between bg-lime p-5 text-navy">
                <Logo variant="mark" tone="dark" className="h-8 w-8" />
                <p className="font-display text-2xl font-bold tracking-tight">I BUILT THIS.</p>
              </div>
              <div className="flex aspect-[1.6/1] flex-col justify-between border border-cream/15 bg-navy p-5">
                <div>
                  <p className="text-[10px] tracking-widest text-cream/40 uppercase">Project</p>
                  <p className="font-display mt-1 text-lg font-semibold">Food Delivery Dashboard</p>
                </div>
                <div className="text-xs text-cream/60">
                  <p>React · Node.js · MongoDB</p>
                  <p className="mt-1 text-lime">Verified by ProofPath ✓</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sticker */}
          <div className="space-y-4">
            <p className="text-xs tracking-widest text-cream/40 uppercase">Laptop Sticker</p>
            <div className="flex aspect-square items-center justify-center border border-dashed border-cream/20 bg-navy">
              <div className="flex h-40 w-40 rotate-[-8deg] flex-col items-center justify-center rounded-full border-4 border-lime bg-navy text-center">
                <Logo variant="mark" tone="lime" className="h-10 w-10" />
                <p className="font-display mt-2 text-sm font-bold text-lime">PROOF &gt;</p>
                <p className="font-display text-sm font-bold text-cream">PROMISES</p>
              </div>
            </div>
          </div>

          {/* Hoodie / Notebook */}
          <div className="space-y-4 md:col-span-2 lg:col-span-1">
            <p className="text-xs tracking-widest text-cream/40 uppercase">Merch · Notebook</p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <div className="flex min-h-[160px] items-end bg-[#1a2233] p-6">
                <div>
                  <p className="font-display text-xl font-semibold">ProofPath</p>
                  <p className="text-sm text-lime">From Skills to Work.</p>
                </div>
              </div>
              <div className="flex min-h-[160px] flex-col justify-between border border-cream/15 bg-cream p-5 text-navy">
                <Logo variant="mark" tone="dark" className="h-8 w-8" />
                <div>
                  <p className="font-display text-lg font-semibold">Build notes</p>
                  <p className="text-xs text-gray">Show what you can do.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
