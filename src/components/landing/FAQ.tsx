const faqs = [
  {
    q: "Is ProofPath a course platform?",
    a: "No. We don’t sell more tutorials. You pick a real micro-project, build it, get mentor review, and leave with verified proof.",
  },
  {
    q: "Do you guarantee a job?",
    a: "No — and we won’t pretend to. We help you create credible proof of what you can do, which makes first opportunities easier to earn.",
  },
  {
    q: "Who reviews my work?",
    a: "Industry mentors and reviewers score your deliverable against the brief. Only work that meets the bar gets a ProofPath Verified mark.",
  },
  {
    q: "What do companies get?",
    a: "A clearer hiring signal: candidates with verified project outcomes, skill maps, and shareable Proof Passports — not just certificates.",
  },
  {
    q: "How long does a project take?",
    a: "Most tracks are 4–7 days of focused work. You move at your pace, then submit for review.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="bg-navy px-5 py-24 text-cream md:px-8 md:py-28">
      <div className="mx-auto max-w-3xl">
        <p className="font-display text-sm tracking-[0.2em] text-lime uppercase">
          FAQ
        </p>
        <h2 className="font-display mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
          Straight answers.
        </h2>
        <div className="mt-10 divide-y divide-cream/10 border-t border-cream/10">
          {faqs.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="font-display cursor-pointer list-none text-lg font-medium marker:content-none [&::-webkit-details-marker]:hidden">
                <span className="flex items-start justify-between gap-4">
                  {item.q}
                  <span className="text-lime transition group-open:rotate-45">+</span>
                </span>
              </summary>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-cream/65">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
