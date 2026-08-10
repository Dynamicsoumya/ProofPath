import Link from "next/link";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="no-print border-t border-white/10 bg-navy text-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.2fr_1fr] md:px-8">
        <div className="space-y-4">
          <Logo tone="light" />
          <p className="max-w-sm text-sm leading-relaxed text-cream/60">
            ProofPath helps emerging talent turn skills into mentor-verified proof —
            and helps teams hire on evidence, not guesswork.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8 text-sm">
          <div className="space-y-3">
            <p className="text-xs tracking-widest text-cream/40 uppercase">Product</p>
            <Link href="/#how" className="block text-cream/70 hover:text-lime">
              How it works
            </Link>
            <Link href="/#projects" className="block text-cream/70 hover:text-lime">
              Projects
            </Link>
            <Link href="/#waitlist" className="block text-cream/70 hover:text-lime">
              Waitlist
            </Link>
            <Link href="/#faq" className="block text-cream/70 hover:text-lime">
              FAQ
            </Link>
          </div>
          <div className="space-y-3">
            <p className="text-xs tracking-widest text-cream/40 uppercase">Company</p>
            <Link href="/#for-you" className="block text-cream/70 hover:text-lime">
              For hiring teams
            </Link>
            <Link href="/case-study" className="block text-cream/70 hover:text-lime">
              Brand story
            </Link>
            <a href="mailto:hello@proofpath.in" className="block text-cream/70 hover:text-lime">
              hello@proofpath.in
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-4 text-xs text-cream/40 md:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 sm:flex-row sm:justify-between">
          <span>© 2026 ProofPath</span>
          <span>From Skills to Work</span>
        </div>
      </div>
    </footer>
  );
}
