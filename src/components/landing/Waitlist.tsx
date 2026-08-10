"use client";

import { FormEvent, useState } from "react";

export function Waitlist() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<"talent" | "company">("talent");
  const [done, setDone] = useState(false);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setDone(true);
  }

  return (
    <section id="waitlist" className="bg-cream px-5 py-24 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <p className="font-display text-sm tracking-[0.2em] text-gray uppercase">
            Early access
          </p>
          <h2 className="font-display mt-4 text-4xl font-semibold tracking-tight text-navy md:text-5xl">
            Join the waitlist.
            Get matched to real projects.
          </h2>
          <p className="mt-5 max-w-xl text-lg text-gray">
            We’re onboarding the first cohort of students and a small set of
            hiring partners. No fake jobs. No certificate mill. Just verified
            project work you can put in front of recruiters.
          </p>
          <ul className="mt-8 space-y-2 text-sm text-navy/80">
            <li>→ Free for the first 500 students</li>
            <li>→ Companies can post micro-briefs or review verified talent</li>
            <li>→ You’ll get email access when your track opens</li>
          </ul>
        </div>

        <div className="border border-navy/10 bg-white p-6 shadow-[0_24px_60px_-36px_rgba(11,18,32,0.4)] md:p-8">
          {done ? (
            <div className="py-10 text-center">
              <p className="font-display text-2xl font-semibold text-navy">
                You’re on the list.
              </p>
              <p className="mt-3 text-gray">
                We’ll email <span className="font-medium text-navy">{email}</span> when
                your track opens.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-5">
              <div className="flex gap-2 rounded-full bg-navy/5 p-1">
                {(
                  [
                    ["talent", "I’m a student / fresher"],
                    ["company", "I hire / lead a team"],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setRole(id)}
                    className={`flex-1 rounded-full px-3 py-2.5 text-xs font-medium transition sm:text-sm ${
                      role === id
                        ? "bg-navy text-cream"
                        : "text-gray hover:text-navy"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <label className="block">
                <span className="text-xs tracking-widest text-gray uppercase">
                  Work email
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={
                    role === "talent"
                      ? "you@college.edu"
                      : "you@company.com"
                  }
                  className="mt-2 w-full border border-navy/15 bg-cream px-4 py-3 text-navy outline-none transition focus:border-navy"
                />
              </label>
              <button
                type="submit"
                className="w-full rounded-full bg-lime py-3.5 text-sm font-semibold text-navy transition hover:bg-lime-dim"
              >
                {role === "talent" ? "Join as talent →" : "Talk to us about hiring →"}
              </button>
              <p className="text-center text-xs text-gray">
                No spam. One update when access opens.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
