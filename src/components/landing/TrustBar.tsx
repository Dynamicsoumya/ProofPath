const signals = [
  { label: "Verified deliverables", sub: "Mentor-reviewed" },
  { label: "Skill → outcome", sub: "Not course hours" },
  { label: "Hiring-ready proof", sub: "Shareable passport" },
  { label: "First opportunity", sub: "From Skills to Work" },
];

export function TrustBar() {
  return (
    <section
      aria-label="Why ProofPath earns trust"
      className="border-b border-navy/10 bg-cream"
    >
      <div className="mx-auto grid max-w-6xl gap-0 px-5 sm:grid-cols-2 md:grid-cols-4 md:px-8">
        {signals.map((s, i) => (
          <div
            key={s.label}
            className={`py-8 md:py-10 ${
              i < signals.length - 1
                ? "border-b border-navy/10 sm:border-b-0 md:border-r md:pr-6"
                : ""
            } ${i % 2 === 0 ? "sm:border-r sm:pr-6" : "sm:pl-6"} ${
              i < 2 ? "sm:border-b md:border-b-0" : ""
            } ${i > 0 ? "md:pl-6" : ""}`}
          >
            <p className="font-display text-sm font-semibold tracking-tight text-navy md:text-[15px]">
              {s.label}
            </p>
            <p className="mt-1.5 text-xs text-gray md:text-sm">{s.sub}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
