"use client";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="rounded-full border border-navy/15 px-4 py-2 text-navy transition hover:border-navy"
    >
      Print / Save PDF
    </button>
  );
}
