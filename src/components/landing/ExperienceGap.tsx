"use client";

import { motion } from "framer-motion";

const loop = [
  { n: "01", t: "Need a job" },
  { n: "02", t: "Need experience" },
  { n: "03", t: "Need opportunity" },
  { n: "04", t: "Need experience" },
];

export function ExperienceGap() {
  return (
    <section id="gap" className="bg-cream px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow text-gray">The experience paradox</p>
        <h2 className="display mt-5 max-w-4xl text-4xl text-navy md:text-5xl lg:text-6xl">
          Employers ask for experience.
          <br />
          Students need experience to get hired.
        </h2>
        <p className="mt-7 max-w-2xl text-lg leading-relaxed text-gray">
          Certificates stack up. Tutorials get finished. Resumes look ready —
          until the rejection:{" "}
          <span className="font-medium text-navy">“Experience required.”</span>
        </p>

        <div className="mt-16 overflow-hidden border border-navy/10 bg-white">
          <div className="grid md:grid-cols-4">
            {loop.map((item, i) => (
              <motion.div
                key={item.n + item.t}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className={`relative p-6 md:p-8 ${
                  i < loop.length - 1 ? "border-b border-navy/10 md:border-r md:border-b-0" : ""
                } ${i === loop.length - 1 ? "bg-navy text-cream" : ""}`}
              >
                <span
                  className={`font-display text-xs tracking-[0.2em] uppercase ${
                    i === loop.length - 1 ? "text-lime" : "text-gray"
                  }`}
                >
                  {item.n}
                </span>
                <p className="font-display mt-4 text-xl font-semibold tracking-tight md:text-2xl">
                  {item.t}
                </p>
                {i === loop.length - 1 && (
                  <p className="mt-3 text-sm text-cream/55">↺ The loop continues</p>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        <p className="display mt-14 max-w-2xl text-2xl text-navy md:text-4xl">
          “How do you get experience when you never get the first opportunity?”
        </p>
      </div>
    </section>
  );
}
