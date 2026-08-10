"use client";

import { motion } from "framer-motion";
import { Logo } from "../brand/Logo";

export function ProofPortfolio() {
  return (
    <section id="proof" className="relative overflow-hidden bg-navy-soft px-5 py-24 text-cream md:px-8 md:py-32">
      <div className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-lime/10 blur-3xl" />
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
        <div>
          <p className="eyebrow text-lime">Proof you can share</p>
          <h2 className="display mt-5 text-4xl md:text-5xl lg:text-6xl">
            Skill ≠ Proof.
            <br />
            <span className="text-lime">Verified work does.</span>
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-cream/60 md:text-lg">
            Finish a micro-project, pass mentor review, and walk away with a
            Proof Card that answers “experience required” with evidence.
          </p>
          <ul className="mt-9 space-y-4 text-sm text-cream/80">
            {[
              "Mentor-reviewed deliverables",
              "Skills mapped to real outcomes",
              "Shareable Proof Passport for applications",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-lime/15 text-xs text-lime">
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="absolute -inset-3 rotate-[-2deg] bg-lime/20" />
          <div className="absolute -inset-1 rotate-[1.5deg] border border-cream/10" />
          <div className="relative overflow-hidden bg-navy shadow-[0_40px_100px_-40px_rgba(0,0,0,0.7)]">
            <div className="h-1.5 w-full bg-lime" />
            <div className="p-8 md:p-9">
              <div className="flex items-center justify-between">
                <Logo variant="mark" tone="lime" className="h-10 w-10" />
                <span className="rounded-full bg-lime px-3 py-1 text-[11px] font-bold tracking-wider text-navy uppercase">
                  Verified
                </span>
              </div>
              <p className="mt-10 text-[11px] tracking-[0.28em] text-cream/40 uppercase">
                ProofPath Proof Card
              </p>
              <h3 className="font-display mt-3 text-3xl font-semibold tracking-tight">
                React Dashboard
              </h3>
              <p className="mt-2 text-cream/55">Completed by Soumya Ranjan</p>
              <div className="mt-8 flex flex-wrap gap-2">
                {["React", "TypeScript", "REST API", "Responsive UI"].map((s) => (
                  <span
                    key={s}
                    className="border border-cream/15 px-3 py-1.5 text-xs text-cream/75"
                  >
                    {s}
                  </span>
                ))}
              </div>
              <div className="mt-10 flex items-center justify-between border-t border-cream/10 pt-6 text-sm">
                <span className="text-cream/40">Status</span>
                <span className="font-medium text-lime">✓ Project Verified</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
