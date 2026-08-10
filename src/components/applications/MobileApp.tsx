"use client";

import { useState } from "react";
import { Logo } from "../brand/Logo";

const screens = [
  {
    id: "discover",
    label: "Discover",
    content: (
      <div className="flex h-full flex-col p-5">
        <p className="text-[10px] tracking-[0.2em] text-cream/40 uppercase">Discover Projects</p>
        <h4 className="font-display mt-3 text-lg font-semibold text-cream">
          Frontend Developer
        </h4>
        <p className="mt-1 text-sm text-cream/70">Build a Food Delivery Dashboard</p>
        <div className="mt-6 space-y-2 text-xs text-cream/55">
          <p>Difficulty: Intermediate</p>
          <p>Duration: 5 days</p>
          <p>Skills: React · API · UI</p>
        </div>
        <button
          type="button"
          className="mt-auto rounded-full bg-lime py-2.5 text-sm font-semibold text-navy"
        >
          Start Project
        </button>
      </div>
    ),
  },
  {
    id: "progress",
    label: "Progress",
    content: (
      <div className="flex h-full flex-col p-5">
        <p className="text-[10px] tracking-[0.2em] text-cream/40 uppercase">My Progress</p>
        <h4 className="font-display mt-3 text-lg font-semibold text-cream">
          Food Delivery Dashboard
        </h4>
        <div className="mt-5 h-2 overflow-hidden rounded-full bg-cream/10">
          <div className="h-full w-4/5 bg-lime" />
        </div>
        <p className="mt-2 text-xs text-lime">80% complete</p>
        <ul className="mt-6 space-y-2 text-sm text-cream/80">
          {["Brief", "Research", "Wireframe", "Development"].map((s) => (
            <li key={s} className="flex items-center gap-2">
              <span className="text-lime">✓</span> {s}
            </li>
          ))}
          <li className="flex items-center gap-2 text-cream/40">
            <span>○</span> Review
          </li>
        </ul>
      </div>
    ),
  },
  {
    id: "proof",
    label: "Proof",
    content: (
      <div className="flex h-full flex-col p-5">
        <div className="flex items-center justify-between">
          <Logo variant="mark" tone="lime" className="h-8 w-8" />
          <span className="text-[10px] font-semibold tracking-wider text-lime uppercase">
            Verified
          </span>
        </div>
        <p className="mt-8 text-[10px] tracking-[0.2em] text-cream/40 uppercase">
          Proof Card
        </p>
        <h4 className="font-display mt-2 text-xl font-semibold text-cream">
          React Dashboard
        </h4>
        <p className="mt-1 text-xs text-cream/60">Completed by Soumya</p>
        <div className="mt-6 flex flex-wrap gap-1.5">
          {["React", "TypeScript", "REST API", "UI"].map((s) => (
            <span key={s} className="border border-cream/15 px-2 py-0.5 text-[10px] text-cream/80">
              {s}
            </span>
          ))}
        </div>
        <p className="mt-auto text-sm text-lime">✓ ProofPath Verified</p>
      </div>
    ),
  },
  {
    id: "opportunity",
    label: "Opportunity",
    content: (
      <div className="flex h-full flex-col p-5">
        <p className="text-[10px] tracking-[0.2em] text-cream/40 uppercase">Matches</p>
        <h4 className="font-display mt-3 text-2xl font-semibold leading-tight text-cream">
          Your proof matches 8 opportunities.
        </h4>
        <p className="mt-4 text-sm text-cream/60">
          Roles that value verified project outcomes — not just years on a resume.
        </p>
        <button
          type="button"
          className="mt-auto rounded-full border border-lime py-2.5 text-sm font-semibold text-lime"
        >
          View Opportunities
        </button>
      </div>
    ),
  },
];

export function MobileApp() {
  const [active, setActive] = useState(0);

  return (
    <section id="app" className="bg-navy px-5 py-24 text-cream md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <p className="font-display text-sm tracking-[0.2em] text-lime uppercase">
          Product · Mobile
        </p>
        <h2 className="font-display mt-4 max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl">
          Track projects. Ship proof. Match opportunities.
        </h2>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1fr_auto]">
          <div className="flex flex-wrap gap-2">
            {screens.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActive(i)}
                className={`rounded-full px-4 py-2 text-sm transition ${
                  active === i
                    ? "bg-lime font-semibold text-navy"
                    : "border border-cream/20 text-cream/70 hover:border-lime hover:text-lime"
                }`}
              >
                {s.label}
              </button>
            ))}
            <p className="mt-6 w-full max-w-md text-cream/60">
              Use ProofPath on your phone: pick a brief, track milestones, unlock a
              verified Proof Card, then see roles that match what you shipped.
            </p>
          </div>

          <div className="mx-auto w-[280px] rounded-[2rem] border border-cream/15 bg-navy-soft p-3 shadow-2xl shadow-black/40">
            <div className="mb-3 flex justify-center">
              <div className="h-1.5 w-16 rounded-full bg-cream/20" />
            </div>
            <div className="h-[480px] overflow-hidden rounded-[1.4rem] bg-navy">
              {screens[active].content}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
