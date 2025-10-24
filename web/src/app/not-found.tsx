import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 rounded-3xl border border-primary/10 bg-white/80 p-12 text-center shadow-lg shadow-primary/5">
      <p className="text-xs uppercase tracking-[0.45em] text-primary/60">
        404 - Not found
      </p>
      <h1 className="font-display text-4xl text-primary">Property not available</h1>
      <p className="text-sm text-primary/70">
        The page you are looking for might have been sold, leased, or moved. Explore our
        current listings or reach out for bespoke assistance.
      </p>
      <Link
        href="/listings"
        className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition hover:bg-primary-light"
      >
        View available listings
      </Link>
    </div>
  );
}
