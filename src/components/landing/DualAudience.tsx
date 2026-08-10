"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const talent = [
  "Real micro-projects, not more courses",
  "Mentor-verified Proof Cards",
  "A portfolio that answers “experience?”",
];

const leaders = [
  "See verified work, not just resumes",
  "Lower risk on first-hire decisions",
  "Pipeline of talent who already shipped",
];

export function DualAudience() {
  return (
    <section id="for-you" className="relative overflow-hidden bg-cream px-5 py-24 md:px-8 md:py-32">
      <div className="pointer-events-none absolute -right-20 top-10 h-64 w-64 rounded-full bg-lime/10 blur-3xl" />
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="font-display text-sm tracking-[0.2em] text-gray uppercase">
            Designed for both sides of the table
          </p>
          <h2 className="font-display mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-navy md:text-5xl">
            Students feel seen.
            <br />
            Leaders see signal.
          </h2>
          <p className="mt-5 max-w-2xl text-lg text-gray">
            One brand, two jobs: help emerging talent prove capability — and help
            decision-makers hire on evidence, not guesswork.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative flex flex-col overflow-hidden bg-navy p-8 text-cream md:p-10"
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(183,243,74,0.16),transparent_45%)] opacity-80 transition group-hover:opacity-100" />
            <div className="relative">
              <p className="text-xs tracking-[0.22em] text-lime uppercase">
                For talent
              </p>
              <h3 className="font-display mt-4 text-3xl font-semibold tracking-tight">
                Stop collecting certificates.
                <br />
                Start collecting proof.
              </h3>
              <ul className="mt-8 flex-1 space-y-3 text-cream/70">
                {talent.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-lime">→</span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="#waitlist"
                className="mt-10 inline-flex w-fit rounded-full bg-lime px-5 py-3 text-sm font-semibold text-navy transition hover:bg-lime-dim"
              >
                Join waitlist →
              </Link>
            </div>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="flex flex-col border border-navy/10 bg-white p-8 shadow-[0_30px_80px_-40px_rgba(11,18,32,0.35)] md:p-10"
          >
            <p className="text-xs tracking-[0.22em] text-gray uppercase">
              For founders · HR · CEOs
            </p>
            <h3 className="font-display mt-4 text-3xl font-semibold tracking-tight text-navy">
              Hire potential you can actually verify.
            </h3>
            <ul className="mt-8 flex-1 space-y-3 text-gray">
              {leaders.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="font-medium text-navy">→</span>
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="#waitlist"
              className="mt-10 inline-flex w-fit rounded-full bg-navy px-5 py-3 text-sm font-semibold text-cream transition hover:bg-navy-soft"
            >
              Join as a hiring partner →
            </Link>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
