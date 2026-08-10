export function SuccessStories() {
  return (
    <section id="stories" className="bg-cream px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <p className="font-display text-sm tracking-[0.2em] text-gray uppercase">
          Why this exists
        </p>
        <h2 className="font-display mt-4 text-4xl font-semibold tracking-tight text-navy md:text-5xl">
          Built around people like Rahul.
        </h2>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="border border-navy/10 bg-white p-8 md:p-10">
            <p className="text-xs tracking-widest text-gray uppercase">
              Typical fresher profile
            </p>
            <dl className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                ["Age", "22"],
                ["Education", "BSc IT"],
                ["Skills", "React · JS · Node"],
                ["Goal", "First developer job"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-xs tracking-widest text-gray uppercase">{k}</dt>
                  <dd className="font-display mt-1 text-xl font-medium text-navy">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 text-lg text-gray">
              He finished courses. He has GitHub repos. Recruiters still ask for
              1–2 years of experience. The missing piece isn’t another certificate
              — it’s credible proof of shipped work.
            </p>
            <p className="font-display mt-8 text-2xl font-semibold tracking-tight text-navy md:text-3xl">
              “I don’t need another course. I need something I can show in an interview.”
            </p>
          </div>

          <div className="flex flex-col justify-between bg-navy p-8 text-cream md:p-10">
            <div>
              <p className="text-xs tracking-[0.2em] text-lime uppercase">
                What companies actually need
              </p>
              <p className="font-display mt-4 text-2xl leading-snug font-medium md:text-3xl">
                Not more applicants. Better evidence of who can do the work.
              </p>
            </div>
            <div className="mt-10 space-y-2 border-t border-cream/10 pt-6 font-display text-lg">
              <p>Skill ≠ Proof</p>
              <p>Certificate ≠ Experience</p>
              <p className="text-lime">Project + Verification = Proof</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
