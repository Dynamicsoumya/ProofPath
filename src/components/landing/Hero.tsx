"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import Link from "next/link";

const stages = ["SKILLS", "PROJECT", "PROOF", "OPPORTUNITY"] as const;

export function Hero() {
  const [index, setIndex] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;
    if (index >= stages.length) {
      const t = setTimeout(() => setDone(true), 600);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setIndex((i) => i + 1), 850);
    return () => clearTimeout(t);
  }, [index, done]);

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-navy text-cream">
      {/* Full-bleed atmosphere */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,rgba(183,243,74,0.14),transparent_45%),radial-gradient(ellipse_at_90%_70%,rgba(183,243,74,0.08),transparent_40%),linear-gradient(160deg,#0b1220_0%,#10192c_55%,#0b1220_100%)]" />
        <div className="absolute inset-0 bridge-grid opacity-40" />
        <div className="grain absolute inset-0 opacity-50" />
        {/* Abstract bridge path — visual metaphor, not a card */}
        <svg
          className="absolute right-[-8%] top-[18%] hidden h-[70%] w-[58%] opacity-90 lg:block"
          viewBox="0 0 640 640"
          fill="none"
          aria-hidden
        >
          <motion.path
            d="M40 480 C180 480 220 220 320 220 C420 220 460 480 600 480"
            stroke="rgba(183,243,74,0.35)"
            strokeWidth="2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.2, ease: "easeInOut" }}
          />
          <motion.circle
            cx="40"
            cy="480"
            r="8"
            fill="#B7F34A"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
          />
          <motion.circle
            cx="320"
            cy="220"
            r="10"
            fill="#F7F8F3"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1 }}
          />
          <motion.circle
            cx="600"
            cy="480"
            r="8"
            fill="#B7F34A"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.5 }}
          />
          <motion.path
            d="M600 440 V480 M600 440 L585 455 M600 440 L615 455"
            stroke="#B7F34A"
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.7 }}
          />
          <text x="20" y="520" fill="rgba(247,248,243,0.35)" fontSize="14" fontFamily="var(--font-space-grotesk)">
            SKILL
          </text>
          <text x="290" y="195" fill="rgba(183,243,74,0.7)" fontSize="14" fontFamily="var(--font-space-grotesk)">
            PROOF
          </text>
          <text x="530" y="520" fill="rgba(247,248,243,0.35)" fontSize="14" fontFamily="var(--font-space-grotesk)">
            WORK
          </text>
        </svg>
      </div>

      <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-14 pt-28 md:justify-center md:px-8 md:pb-20 md:pt-28">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mb-7 inline-flex items-center gap-3"
          >
            <span className="h-px w-8 bg-lime" />
            <span className="font-display text-xs font-medium tracking-[0.28em] text-lime uppercase">
              ProofPath · From Skills to Work
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08 }}
            className="font-display text-[clamp(2.75rem,8vw,5.75rem)] leading-[0.92] font-semibold tracking-[-0.03em]"
          >
            No experience?
            <br />
            <span className="text-lime">Show your proof.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22 }}
            className="mt-7 max-w-lg text-base leading-relaxed text-cream/68 md:text-lg"
          >
            Mentor-verified micro-projects that turn skills into hiring-ready
            proof — for talent who need a first chance, and leaders who need
            real signal.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Link
              href="#waitlist"
              className="group inline-flex items-center gap-2 rounded-full bg-lime px-7 py-3.5 text-sm font-semibold text-navy transition hover:bg-lime-dim"
            >
              Join waitlist
              <span className="transition group-hover:translate-x-0.5">→</span>
            </Link>
            <Link
              href="#projects"
              className="rounded-full border border-cream/25 bg-cream/[0.03] px-7 py-3.5 text-sm font-medium text-cream backdrop-blur-sm transition hover:border-lime hover:text-lime"
            >
              See open projects
            </Link>
          </motion.div>
        </div>

        <div className="mt-16 border-t border-cream/10 pt-8 md:mt-20">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="min-h-[4.5rem]">
              <p className="mb-3 text-[11px] tracking-[0.24em] text-cream/40 uppercase">
                The journey
              </p>
              <AnimatePresence mode="wait">
                {!done ? (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="font-display text-xl font-medium tracking-wide md:text-2xl"
                  >
                    {stages.slice(0, Math.min(index + 1, stages.length)).map((s, i) => (
                      <span key={s} className="inline-flex items-center">
                        {i > 0 && <span className="mx-2.5 text-lime/80">→</span>}
                        <span className={i === index ? "text-lime" : "text-cream/55"}>
                          {s}
                        </span>
                      </span>
                    ))}
                  </motion.div>
                ) : (
                  <motion.p
                    key="final"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="font-display text-2xl font-semibold tracking-tight text-lime md:text-3xl"
                  >
                    From Skills to Work.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
            <p className="max-w-xs text-xs leading-relaxed text-cream/40 md:text-right">
              Proof &gt; Promises · Built for emerging talent and the leaders who hire them.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
