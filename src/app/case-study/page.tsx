import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { PrintButton } from "@/components/brand/PrintButton";

function PageShell({
  children,
  dark,
  id,
}: {
  children: React.ReactNode;
  dark?: boolean;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={`case-page flex min-h-screen flex-col justify-center px-6 py-16 md:px-16 lg:px-24 ${
        dark ? "bg-navy text-cream" : "bg-cream text-navy"
      }`}
    >
      <div className="mx-auto w-full max-w-5xl">{children}</div>
    </section>
  );
}

function Eyebrow({ children, lime }: { children: React.ReactNode; lime?: boolean }) {
  return (
    <p
      className={`font-display text-xs font-medium tracking-[0.25em] uppercase ${
        lime ? "text-lime" : "text-gray"
      }`}
    >
      {children}
    </p>
  );
}

export default function CaseStudyPage() {
  return (
    <div className="bg-cream">
      <div className="no-print sticky top-0 z-50 flex items-center justify-between border-b border-navy/10 bg-cream/95 px-5 py-3 backdrop-blur md:px-8">
        <Link href="/" className="flex items-center gap-2">
          <Logo tone="dark" />
        </Link>
        <div className="flex items-center gap-3 text-sm">
          <PrintButton />
          <Link
            href="/"
            className="rounded-full bg-navy px-4 py-2 font-medium text-cream"
          >
            Live Site
          </Link>
        </div>
      </div>

      {/* 01 Cover */}
      <PageShell dark>
        <Eyebrow lime>Brand & Creative Builder Award ’26</Eyebrow>
        <h1 className="font-display mt-8 text-6xl font-semibold tracking-tight md:text-8xl">
          ProofPath
        </h1>
        <p className="font-display mt-4 text-2xl text-lime md:text-4xl">
          From Skills to Work.
        </p>
        <div className="mt-16 flex flex-wrap items-center gap-4 font-display text-sm tracking-wide text-cream/50 uppercase md:gap-6 md:text-base">
          <span>Student</span>
          <span className="text-lime">→</span>
          <span>Bridge</span>
          <span className="text-lime">→</span>
          <span>Opportunity</span>
        </div>
        <p className="mt-20 max-w-md text-sm text-cream/50">
          New Brand Creation · Strategy · Storytelling · Creative Execution
        </p>
      </PageShell>

      {/* 02 Problem */}
      <PageShell>
        <Eyebrow>02 · The Problem</Eyebrow>
        <h2 className="font-display mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
          The Experience Paradox
        </h2>
        <p className="mt-6 max-w-2xl text-lg text-gray">
          Employers ask for experience. Students need experience to get hired.
          But where does the first experience come from?
        </p>
        <div className="mt-14 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
          {["Need Job", "Need Experience", "Need Opportunity", "Need Experience ↺"].map(
            (item, i) => (
              <div key={item} className="border border-navy/10 bg-white p-5">
                <span className="text-xs text-lime-dim">0{i + 1}</span>
                <p className="font-display mt-2 text-xl font-medium">{item}</p>
              </div>
            ),
          )}
        </div>
        <p className="font-display mt-14 text-2xl font-medium md:text-3xl">
          Millions learn. Few get to prove.
        </p>
      </PageShell>

      {/* 03 Human story */}
      <PageShell>
        <Eyebrow>03 · Human Story</Eyebrow>
        <h2 className="font-display mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
          Meet Rahul
        </h2>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <ul className="space-y-3 text-lg text-gray">
            <li>✓ BSc IT</li>
            <li>✓ 5 certificates</li>
            <li>✓ GitHub + tutorials</li>
            <li>✓ Skills: React, JS, Node</li>
            <li className="text-navy font-medium">✗ “Experience required.”</li>
          </ul>
          <div className="bg-navy p-8 text-cream">
            <p className="font-display text-3xl font-semibold leading-snug">
              Rahul doesn’t need another course.
            </p>
            <p className="font-display mt-6 text-3xl font-semibold text-lime">
              He needs proof.
            </p>
          </div>
        </div>
      </PageShell>

      {/* 04 Insight */}
      <PageShell dark>
        <Eyebrow lime>04 · Insight</Eyebrow>
        <h2 className="font-display mt-4 max-w-3xl text-4xl font-semibold tracking-tight md:text-5xl">
          Emerging talent isn’t always missing skills. They’re missing credible
          proof of those skills.
        </h2>
        <div className="mt-16 space-y-4 font-display text-2xl md:text-3xl">
          <p>Skill ≠ Proof</p>
          <p>Certificate ≠ Experience</p>
          <p className="text-lime">Project + Verification = Proof</p>
        </div>
      </PageShell>

      {/* 05 Opportunity */}
      <PageShell>
        <Eyebrow>05 · Opportunity</Eyebrow>
        <h2 className="font-display mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
          Introducing ProofPath
        </h2>
        <p className="mt-6 max-w-2xl text-lg text-gray">
          The bridge between learning and opportunity. Instead of another course,
          ProofPath says: <span className="font-medium text-navy">“Show us what you can do.”</span>
        </p>
        <div className="mt-14 flex flex-wrap items-center gap-3 font-display text-lg md:gap-5 md:text-2xl">
          {["Learn", "Build", "Verify", "Show", "Connect"].map((s, i, arr) => (
            <span key={s} className="inline-flex items-center gap-3 md:gap-5">
              <span className="font-semibold">{s}</span>
              {i < arr.length - 1 && <span className="text-lime-dim">↓</span>}
            </span>
          ))}
        </div>
        <p className="mt-14 max-w-xl border-l-4 border-lime pl-5 text-lg">
          Brand promise: ProofPath doesn’t promise a job. It creates the proof
          that helps you earn your first opportunity.
        </p>
      </PageShell>

      {/* 06 Strategy */}
      <PageShell>
        <Eyebrow>06 · Brand Strategy</Eyebrow>
        <h2 className="font-display mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
          Vision · Mission · Promise
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            {
              t: "Vision",
              b: "A world where potential is visible before experience is proven.",
            },
            {
              t: "Mission",
              b: "Help emerging talent turn practical skills into credible proof.",
            },
            {
              t: "Promise",
              b: "Show what you can do.",
            },
          ].map((item) => (
            <div key={item.t} className="border border-navy/10 bg-white p-6">
              <p className="text-xs tracking-widest text-gray uppercase">{item.t}</p>
              <p className="font-display mt-4 text-xl font-medium leading-snug">
                {item.b}
              </p>
            </div>
          ))}
        </div>
      </PageShell>

      {/* 07 Audience */}
      <PageShell dark>
        <Eyebrow lime>07 · Audience</Eyebrow>
        <h2 className="font-display mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
          Primary audience
        </h2>
        <p className="mt-4 max-w-2xl text-cream/65">
          18–26-year-old students and early-career professionals in India who
          have skills but lack practical experience.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="border border-cream/10 p-6">
            <p className="text-xs tracking-widest text-lime uppercase">Persona</p>
            <p className="font-display mt-3 text-3xl font-semibold">Rahul, 22</p>
            <ul className="mt-6 space-y-2 text-cream/70">
              <li>Frustration: every JD asks for 1–2 years</li>
              <li>Behavior: collects courses, applies widely</li>
              <li>Need: credible proof of capability</li>
              <li>Goal: first developer role</li>
            </ul>
          </div>
          <div className="bg-lime p-6 text-navy">
            <p className="font-display text-2xl font-semibold leading-snug">
              Strategic insight
            </p>
            <p className="mt-6 text-lg">
              Rahul doesn’t need another certificate. Rahul needs proof.
            </p>
          </div>
        </div>
      </PageShell>

      {/* 08 Positioning */}
      <PageShell>
        <Eyebrow>08 · Positioning</Eyebrow>
        <h2 className="font-display mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
          Where ProofPath sits
        </h2>
        <p className="mt-4 text-gray">
          Strategic map — not market statistics. Practical vs theoretical · Low
          proof vs high proof.
        </p>
        <div className="relative mt-14 aspect-[4/3] max-w-3xl border border-navy/15 bg-white p-6 md:p-10">
          <p className="absolute top-3 left-1/2 -translate-x-1/2 text-xs tracking-widest text-gray uppercase">
            Practical
          </p>
          <p className="absolute bottom-3 left-1/2 -translate-x-1/2 text-xs tracking-widest text-gray uppercase">
            Theoretical
          </p>
          <p className="absolute top-1/2 left-3 -translate-y-1/2 -rotate-90 text-xs tracking-widest text-gray uppercase">
            Low proof
          </p>
          <p className="absolute top-1/2 right-3 -translate-y-1/2 rotate-90 text-xs tracking-widest text-gray uppercase">
            High proof
          </p>
          <div className="absolute top-1/2 left-8 right-8 h-px bg-navy/15" />
          <div className="absolute top-8 bottom-8 left-1/2 w-px bg-navy/15" />
          <span className="absolute top-[28%] left-[22%] text-sm text-gray">Courses</span>
          <span className="absolute bottom-[28%] left-[20%] text-sm text-gray">Job Boards</span>
          <span className="absolute top-[22%] right-[18%] rounded-full bg-lime px-3 py-1 font-display text-sm font-semibold text-navy">
            ProofPath
          </span>
        </div>
      </PageShell>

      {/* 09 Big Idea */}
      <PageShell dark>
        <Eyebrow lime>09 · Big Idea</Eyebrow>
        <h2 className="font-display mt-10 text-6xl font-semibold tracking-tight md:text-8xl">
          PROOF &gt;
          <br />
          PROMISES
        </h2>
        <p className="mt-10 max-w-2xl text-lg text-cream/65">
          Education platforms say: learn more. Job platforms say: apply more.
          ProofPath says: prove more — a system to demonstrate, verify, and
          communicate skills.
        </p>
        <p className="font-display mt-10 text-xl text-lime md:text-2xl">
          No experience? Show your proof.
        </p>
      </PageShell>

      {/* 10 Naming */}
      <PageShell>
        <Eyebrow>10 · Naming</Eyebrow>
        <h2 className="font-display mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
          Proof + Path
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="bg-navy p-6 text-cream">
            <p className="text-xs tracking-widest text-lime uppercase">Proof</p>
            <p className="font-display mt-3 text-2xl font-semibold">Verified ability</p>
          </div>
          <div className="bg-navy p-6 text-cream">
            <p className="text-xs tracking-widest text-lime uppercase">Path</p>
            <p className="font-display mt-3 text-2xl font-semibold">Journey to opportunity</p>
          </div>
          <div className="bg-lime p-6 text-navy">
            <p className="text-xs tracking-widest uppercase opacity-60">Together</p>
            <p className="font-display mt-3 text-2xl font-semibold">
              The path from skills to real work
            </p>
          </div>
        </div>
        <p className="font-display mt-10 text-2xl font-medium">
          Tagline: From Skills to Work.
        </p>
      </PageShell>

      {/* 11 Logo */}
      <PageShell>
        <Eyebrow>11 · Logo</Eyebrow>
        <h2 className="font-display mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
          Mark · Wordmark · Clear space
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="flex flex-col items-center justify-center gap-4 bg-navy p-10 text-cream">
            <Logo variant="mark" tone="lime" className="h-16 w-16" />
            <p className="text-xs tracking-widest uppercase opacity-50">Icon</p>
          </div>
          <div className="flex flex-col items-center justify-center gap-4 bg-navy p-10">
            <Logo tone="light" />
            <p className="text-xs tracking-widest text-cream/50 uppercase">Primary</p>
          </div>
          <div className="flex flex-col items-center justify-center gap-4 border border-navy/10 bg-white p-10">
            <Logo tone="dark" />
            <p className="text-xs tracking-widest text-gray uppercase">On light</p>
          </div>
        </div>
        <p className="mt-8 text-sm text-gray">
          Symbol blends K structure, S-like bridge arc, and upward arrow —
          connection + progress without a literal bridge drawing.
        </p>
      </PageShell>

      {/* 12 Visual identity */}
      <PageShell>
        <Eyebrow>12 · Visual Identity</Eyebrow>
        <h2 className="font-display mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
          Color & Type
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {[
            ["#0B1220", "Deep Navy", "Trust"],
            ["#B7F34A", "Electric Lime", "Action"],
            ["#F7F8F3", "Soft White", "Clarity"],
            ["#687083", "Cool Gray", "Support"],
          ].map(([hex, name, meaning]) => (
            <div key={hex} className="overflow-hidden border border-navy/10">
              <div className="h-24" style={{ background: hex }} />
              <div className="bg-white p-3">
                <p className="font-display font-medium">{name}</p>
                <p className="text-xs text-gray">
                  {hex} · {meaning}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="border border-navy/10 bg-white p-6">
            <p className="text-xs tracking-widest text-gray uppercase">Heading</p>
            <p className="font-display mt-3 text-4xl font-semibold">Space Grotesk</p>
            <p className="font-display mt-4 text-2xl">NO EXPERIENCE?</p>
          </div>
          <div className="border border-navy/10 bg-white p-6">
            <p className="text-xs tracking-widest text-gray uppercase">Body</p>
            <p className="mt-3 text-4xl font-semibold">Inter</p>
            <p className="mt-4 text-lg text-gray">
              Clear, modern body copy for product and case study.
            </p>
          </div>
        </div>
      </PageShell>

      {/* 13 Brand system */}
      <PageShell dark>
        <Eyebrow lime>13 · Brand System</Eyebrow>
        <h2 className="font-display mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
          Components
        </h2>
        <div className="mt-10 flex flex-wrap gap-4">
          <button type="button" className="rounded-full bg-lime px-6 py-3 font-semibold text-navy">
            Build Your Proof →
          </button>
          <button
            type="button"
            className="rounded-full border border-cream/25 px-6 py-3 text-cream"
          >
            Explore Projects
          </button>
          <span className="rounded-full bg-lime/15 px-4 py-2 text-sm text-lime">
            ✓ Verified
          </span>
          <span className="rounded-full bg-cream/10 px-4 py-2 text-sm">React</span>
          <span className="rounded-full bg-cream/10 px-4 py-2 text-sm">TypeScript</span>
        </div>
        <div className="mt-8 max-w-sm border border-cream/15 p-5">
          <p className="text-xs tracking-widest text-cream/40 uppercase">Project card</p>
          <p className="font-display mt-2 text-xl font-semibold">Food Delivery Dashboard</p>
          <p className="mt-2 text-sm text-cream/55">Intermediate · 5 days</p>
        </div>
      </PageShell>

      {/* 14 Website */}
      <PageShell>
        <Eyebrow>14 · Application 01 · Website</Eyebrow>
        <h2 className="font-display mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
          Landing experience
        </h2>
        <p className="mt-4 text-gray">
          Hero, Experience Gap, How it Works, Live Projects, Proof, Stories, CTA.
        </p>
        <div className="mt-10 overflow-hidden border border-navy/10 bg-navy p-6 text-cream md:p-10">
          <p className="text-xs tracking-[0.2em] text-lime uppercase">ProofPath</p>
          <p className="font-display mt-4 text-4xl font-semibold md:text-5xl">
            No experience?
            <br />
            <span className="text-lime">Show your proof.</span>
          </p>
          <p className="mt-4 max-w-md text-cream/60">
            Turn skills into verified real-world experience.
          </p>
          <div className="mt-6 flex gap-3">
            <span className="rounded-full bg-lime px-4 py-2 text-sm font-semibold text-navy">
              Build Your Proof →
            </span>
            <span className="rounded-full border border-cream/20 px-4 py-2 text-sm">
              Explore Projects
            </span>
          </div>
        </div>
        <p className="mt-6 text-sm text-gray">
          Live: open the home page of this project for the full animated site.
        </p>
      </PageShell>

      {/* 15 Mobile */}
      <PageShell>
        <Eyebrow>15 · Application 02 · Mobile</Eyebrow>
        <h2 className="font-display mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
          Discover · Progress · Proof · Opportunity
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {["Discover Projects", "80% Progress", "Proof Card ✓", "8 Matches"].map(
            (label) => (
              <div
                key={label}
                className="aspect-[9/16] max-h-72 border border-navy/10 bg-navy p-4 text-cream"
              >
                <div className="mb-3 h-1 w-12 rounded-full bg-cream/20" />
                <p className="font-display mt-8 text-lg font-semibold">{label}</p>
              </div>
            ),
          )}
        </div>
      </PageShell>

      {/* 16 Campaign */}
      <PageShell dark>
        <Eyebrow lime>16 · Application 03 · Campaign</Eyebrow>
        <h2 className="font-display mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
          NO EXPERIENCE?
          <br />
          SHOW YOUR PROOF.
        </h2>
        <div className="mt-10 grid gap-3 sm:grid-cols-2">
          {[
            ["You don’t have experience.", "But you have built 7 projects."],
            ["Certificates don’t show everything.", "Your work does."],
            ["Stop saying you’re ready.", "SHOW IT."],
            ["SKILLS → PROOF → OPPORTUNITY", "ProofPath"],
          ].map(([a, b]) => (
            <div key={a} className="border border-cream/10 p-5">
              <p className="font-display text-xl font-semibold">{a}</p>
              <p className="mt-2 text-sm text-cream/55">{b}</p>
            </div>
          ))}
        </div>
      </PageShell>

      {/* 17 Physical */}
      <PageShell>
        <Eyebrow>17 · Application 04–05 · Physical + Passport</Eyebrow>
        <h2 className="font-display mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
          Touchpoints beyond the screen
        </h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <div className="bg-lime p-6 text-navy">
            <p className="font-display text-2xl font-bold">I BUILT THIS.</p>
            <p className="mt-4 text-sm">Project Card · front</p>
          </div>
          <div className="bg-navy p-6 text-cream">
            <p className="font-display text-xl font-semibold">Proof Passport</p>
            <p className="mt-2 text-sm text-cream/60">Soumya Ranjan · Verified ✓</p>
          </div>
          <div className="border border-navy/10 bg-white p-6">
            <p className="font-display text-xl font-semibold">Sticker · Hoodie · Notebook</p>
            <p className="mt-2 text-sm text-gray">Same mark, same voice</p>
          </div>
        </div>
      </PageShell>

      {/* 18 Journey */}
      <PageShell dark>
        <Eyebrow lime>18 · User Journey</Eyebrow>
        <h2 className="font-display mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
          A system, not just visuals
        </h2>
        <ol className="mt-12 space-y-3 font-display text-xl md:text-2xl">
          {[
            "Discover",
            "Choose Project",
            "Build",
            "Get Reviewed",
            "Get Verified",
            "Create Proof",
            "Discover Opportunities",
          ].map((step, i) => (
            <li key={step} className="flex items-center gap-4">
              <span className="text-lime">{String(i + 1).padStart(2, "0")}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </PageShell>

      {/* 19 Process */}
      <PageShell>
        <Eyebrow>19 · Process</Eyebrow>
        <h2 className="font-display mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
          How this brand was built
        </h2>
        <div className="mt-10 grid gap-2 sm:grid-cols-2 md:grid-cols-3">
          {[
            "Research",
            "Problem Definition",
            "Audience",
            "Insight",
            "Concept",
            "Naming",
            "Moodboard",
            "Identity",
            "Applications",
            "Testing",
            "Final",
          ].map((step, i) => (
            <div key={step} className="border border-navy/10 bg-white px-4 py-3">
              <span className="text-xs text-lime-dim">{String(i + 1).padStart(2, "0")}</span>
              <p className="font-display font-medium">{step}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 max-w-2xl text-sm text-gray">
          Process emphasis: strategy before pixels. Naming explorations led to
          ProofPath; rejected directions included generic “edu” blues and
          certificate-first messaging. Identity locked to navy + lime for a
          career-startup feel, not an edtech template.
        </p>
      </PageShell>

      {/* 20 Final + Disclosure */}
      <PageShell dark id="disclosure">
        <Eyebrow lime>20 · Closing</Eyebrow>
        <h2 className="font-display mt-6 max-w-3xl text-4xl font-semibold tracking-tight md:text-5xl">
          Your first opportunity shouldn’t depend on already having experience.
        </h2>
        <p className="font-display mt-10 text-3xl text-lime md:text-4xl">
          ProofPath
        </p>
        <p className="mt-2 text-xl text-cream/70">From Skills to Work.</p>
        <Link
          href="/"
          className="mt-10 inline-flex rounded-full bg-lime px-6 py-3 text-sm font-semibold text-navy"
        >
          Visit the experience →
        </Link>

        <div className="mt-20 border-t border-cream/15 pt-10">
          <p className="font-display text-lg font-semibold">
            AI & Third-Party Asset Disclosure
          </p>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-cream/60">
            AI tools were used during ideation and exploration for generating
            alternative concepts, copy directions, and structural references for
            this brand case study. The final brand strategy, positioning, naming
            decisions (ProofPath), visual identity system, layouts, interface
            design, campaign lines, and creative execution were developed,
            selected, and refined by the participant. No stock photography was
            used; all UI mockups, marks, and layouts are original to this
            project. Fonts: Space Grotesk and Inter via Google Fonts.
          </p>
        </div>
      </PageShell>

    </div>
  );
}
