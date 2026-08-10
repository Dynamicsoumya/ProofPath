const projects = [
  {
    company: "Local commerce startup",
    role: "Frontend",
    title: "Food Delivery Dashboard",
    difficulty: "Intermediate",
    duration: "5 days",
    spots: "12 open",
    skills: ["React", "API", "UI"],
  },
  {
    company: "Campus ops team",
    role: "Full-stack",
    title: "Event Booking API",
    difficulty: "Intermediate",
    duration: "7 days",
    spots: "8 open",
    skills: ["Node.js", "MongoDB", "Auth"],
  },
  {
    company: "Fintech product squad",
    role: "UI Engineer",
    title: "Onboarding Flow Redesign",
    difficulty: "Beginner+",
    duration: "4 days",
    spots: "15 open",
    skills: ["Figma", "React", "A11y"],
  },
];

export function LiveProjects() {
  return (
    <section id="projects" className="bg-cream px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-display text-sm tracking-[0.2em] text-gray uppercase">
              Open projects
            </p>
            <h2 className="font-display mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-navy md:text-5xl">
              Work that looks like the job.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-gray md:text-right">
            Briefs inspired by real product problems. Complete one, get reviewed,
            earn verified proof.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {projects.map((p) => (
            <article
              key={p.title}
              className="flex flex-col border border-navy/10 bg-white p-6 transition hover:border-navy/25 hover:shadow-[0_20px_50px_-30px_rgba(11,18,32,0.35)]"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs tracking-widest text-gray uppercase">{p.role}</p>
                <span className="rounded-full bg-lime/20 px-2.5 py-1 text-[11px] font-semibold text-navy">
                  {p.spots}
                </span>
              </div>
              <h3 className="font-display mt-3 text-2xl font-medium text-navy">
                {p.title}
              </h3>
              <p className="mt-2 text-sm text-gray">{p.company}</p>
              <dl className="mt-6 space-y-2 text-sm text-gray">
                <div className="flex justify-between">
                  <dt>Level</dt>
                  <dd className="text-navy">{p.difficulty}</dd>
                </div>
                <div className="flex justify-between">
                  <dt>Time</dt>
                  <dd className="text-navy">{p.duration}</dd>
                </div>
              </dl>
              <div className="mt-6 flex flex-wrap gap-2">
                {p.skills.map((s) => (
                  <span
                    key={s}
                    className="rounded-full bg-navy/5 px-3 py-1 text-xs font-medium text-navy"
                  >
                    {s}
                  </span>
                ))}
              </div>
              <a
                href="#waitlist"
                className="mt-8 block w-full rounded-full bg-navy py-3 text-center text-sm font-semibold text-cream transition hover:bg-navy-soft"
              >
                Request access
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
