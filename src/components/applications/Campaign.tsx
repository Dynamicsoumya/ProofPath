import { Logo } from "../brand/Logo";

const posts = [
  {
    large: "You don’t have experience.",
    small: "But you have built 7 projects.",
  },
  {
    large: "Certificates don’t show everything.",
    small: "Your work does.",
  },
  {
    large: "Stop saying you’re ready.",
    small: "SHOW IT.",
    accent: true,
  },
  {
    large: "SKILLS → PROOF → OPPORTUNITY",
    small: "ProofPath · From Skills to Work.",
    brand: true,
  },
];

export function Campaign() {
  return (
    <section id="campaign" className="bg-cream px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <p className="font-display text-sm tracking-[0.2em] text-gray uppercase">
          Application 03 · Campaign
        </p>
        <h2 className="font-display mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-navy md:text-5xl">
          No experience?
          <br />
          Show your proof.
        </h2>
        <p className="mt-4 max-w-xl text-gray">
          Campaign line:{" "}
          <span className="font-medium text-navy">
            “No experience? Show your proof.”
          </span>{" "}
          — Proof &gt; Promises.
        </p>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {posts.map((post) => (
            <article
              key={post.large}
              className={`flex aspect-[4/5] flex-col justify-between p-6 ${
                post.brand
                  ? "bg-navy text-cream"
                  : post.accent
                    ? "bg-lime text-navy"
                    : "bg-navy text-cream"
              }`}
            >
              <div className="flex justify-between">
                <Logo variant="mark" tone={post.accent ? "dark" : "lime"} className="h-8 w-8" />
                <span
                  className={`text-[10px] tracking-widest uppercase ${
                    post.accent ? "text-navy/50" : "text-cream/40"
                  }`}
                >
                  Post
                </span>
              </div>
              <div>
                <p className="font-display text-2xl leading-tight font-semibold">
                  {post.large}
                </p>
                <p
                  className={`mt-4 text-sm ${
                    post.accent ? "text-navy/70" : "text-cream/60"
                  }`}
                >
                  {post.small}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
