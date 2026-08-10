type LogoProps = {
  variant?: "full" | "mark" | "wordmark";
  tone?: "light" | "dark" | "lime";
  className?: string;
};

export function Logo({
  variant = "full",
  tone = "light",
  className = "",
}: LogoProps) {
  const fill =
    tone === "dark" ? "#0B1220" : tone === "lime" ? "#B7F34A" : "#F7F8F3";
  const accent = tone === "dark" ? "#0B1220" : "#B7F34A";

  const Mark = (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
      aria-hidden
    >
      {/* Path mark: start node → rising arc → proof node with upward arrow */}
      <path
        d="M8 30V14L18 22L8 30Z"
        fill={fill}
        opacity={tone === "lime" ? 0.9 : 1}
      />
      <path
        d="M16 28C20 20 28 16 36 16"
        stroke={accent}
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="14" cy="30" r="3.2" fill={accent} />
      <circle cx="36" cy="16" r="3.2" fill={fill} />
      <path
        d="M36 10V16M36 10L32.5 13.5M36 10L39.5 13.5"
        stroke={accent}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 34H40"
        stroke={fill}
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity={0.55}
      />
    </svg>
  );

  if (variant === "mark") {
    return (
      <span className={`inline-flex h-10 w-10 ${className}`} aria-label="ProofPath">
        {Mark}
      </span>
    );
  }

  if (variant === "wordmark") {
    return (
      <span
        className={`font-display text-xl font-semibold tracking-tight ${className}`}
        style={{ color: fill }}
      >
        ProofPath
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="inline-flex h-9 w-9">{Mark}</span>
      <span className="font-display text-xl font-semibold tracking-tight" style={{ color: fill }}>
        ProofPath
      </span>
    </span>
  );
}
