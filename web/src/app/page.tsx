import type { Metadata } from "next";
import { Hero } from "@/components/hero";
import { HomeSearch } from "@/components/home-search";
import { SectionHeader } from "@/components/section-header";
import { properties } from "@/data/properties";

const featuredProperties = properties.filter((property) => property.featured);

const differentiators = [
  {
    title: "Trusted Nairobi agents",
    description:
      "Our multilingual team has closed over 300 transactions across Karen, Runda, Lavington, Kilimani, and the coastal corridor.",
  },
  {
    title: "Tailored property curation",
    description:
      "From luxury villas and duplex apartments to commercial investments, we match opportunities to your lifestyle and returns.",
  },
  {
    title: "Concierge-level service",
    description:
      "Expect discreet private viewings, legal guidance, valuation reports, and post-sale support delivered with integrity.",
  },
];

export const metadata: Metadata = {
  title: "Find Your Dream Home in Nairobi",
  description:
    "Browse luxury homes, apartments, offices, and serviced plots with Prompt Real Estates—Nairobi's trusted property agency.",
};

export default function Home() {
  return (
    <div className="flex flex-col gap-20">
      <Hero />

      <HomeSearch properties={properties} featured={featuredProperties} />

      <section className="mt-10 rounded-3xl border border-primary/10 bg-white/80 p-10 shadow-lg shadow-primary/5">
        <SectionHeader
          eyebrow="Why Prompt"
          title="Luxury market expertise with a personal touch"
          description="We combine deep Nairobi market intelligence with unmatched marketing to deliver exceptional outcomes for buyers, sellers, and investors."
          align="left"
        />
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {differentiators.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-primary/5 bg-white/70 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <h3 className="font-display text-xl text-primary">{item.title}</h3>
              <p className="mt-3 text-sm text-primary/70">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl bg-primary text-white">
        <div className="mx-auto flex flex-col gap-6 px-10 py-14 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.5em] text-white/70">
              Seamless experience
            </p>
            <h2 className="mt-3 font-display text-3xl md:text-4xl">
              Dedicated support from discovery to handover
            </h2>
            <p className="mt-3 text-sm text-white/75">
              Book private viewings, receive curated investment memos, and access
              Kenya&apos;s premier network of valuers, architects, financiers, and legal experts.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <span className="rounded-full bg-white/10 px-5 py-2 text-sm font-semibold">
              Bespoke property tours
            </span>
            <span className="rounded-full bg-white/10 px-5 py-2 text-sm font-semibold">
              Transaction advisory
            </span>
            <span className="rounded-full bg-white/10 px-5 py-2 text-sm font-semibold">
              Property management
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
