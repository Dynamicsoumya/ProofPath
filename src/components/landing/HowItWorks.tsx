"use client";

import { motion } from "framer-motion";

const steps = [
  {
    title: "Discover",
    body: "Pick a micro-project mapped to your skills — not another course.",
  },
  {
    title: "Build",
    body: "Solve a real brief. Ship a concrete deliverable in days.",
  },
  {
    title: "Verify",
    body: "Mentor review turns your work into ProofPath-verified proof.",
  },
  {
    title: "Show",
    body: "Add a Proof Card and Passport to applications and LinkedIn.",
  },
  {
    title: "Connect",
    body: "Match verified proof with roles that care what you can ship.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="relative overflow-hidden bg-navy px-5 py-24 text-cream md:px-8 md:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-lime/40 to-transparent" />
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="eyebrow text-lime">How it works</p>
          <h2 className="display mt-5 text-4xl md:text-5xl lg:text-6xl">
            Not “learn more.”
            <br />
            <span className="text-lime">Prove more.</span>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/60 md:text-lg">
            Five steps from skill to opportunity. No job guarantee — just
            credible proof that helps you earn one.
          </p>
        </div>

        <div className="mt-16">
          {/* Desktop timeline */}
          <div className="hidden lg:grid lg:grid-cols-5 lg:gap-4">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="relative"
              >
                <div className="mb-6 flex items-center gap-3">
                  <span className="font-display text-sm text-lime">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {i < steps.length - 1 && (
                    <span className="h-px flex-1 bg-cream/15" />
                  )}
                </div>
                <h3 className="font-display text-xl font-semibold">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-cream/55">{step.body}</p>
              </motion.div>
            ))}
          </div>

          {/* Mobile list */}
          <div className="space-y-0 lg:hidden">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="grid grid-cols-[3rem_1fr] gap-4 border-t border-cream/10 py-7"
              >
                <span className="font-display text-lime">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm text-cream/60">{step.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
