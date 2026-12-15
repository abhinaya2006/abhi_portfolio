import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <div className="notebook-card bg-cream-card p-8 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-teal">
          Page Not Found · 404
        </p>
        <h1 className="mt-3 font-serif text-3xl font-semibold text-ink">
          This notebook page hasn&rsquo;t been drafted yet.
        </h1>
        <p className="mt-3 text-sm text-ink-muted">
          Return to the desk to inspect featured research, selected work, or Morrow &amp; Mint.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block border-[1.5px] border-ink bg-teal px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-cream shadow-notebook-sm"
        >
          Return to Homepage
        </Link>
      </div>
    </div>
  );
}
