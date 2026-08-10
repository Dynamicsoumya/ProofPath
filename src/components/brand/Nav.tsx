"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";

const links = [
  { href: "/#how", label: "How it works" },
  { href: "/#projects", label: "Projects" },
  { href: "/#for-you", label: "For teams" },
  { href: "/#faq", label: "FAQ" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`no-print fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-cream/10 bg-navy/80 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <Link href="/" aria-label="ProofPath home">
          <Logo tone="light" />
        </Link>
        <nav className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-cream/65 transition hover:text-lime"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/#waitlist"
          className="rounded-full bg-lime px-4 py-2 text-sm font-semibold text-navy transition hover:bg-lime-dim"
        >
          Join waitlist
        </Link>
      </div>
    </header>
  );
}
