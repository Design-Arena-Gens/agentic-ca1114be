"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Property } from "@/data/properties";
import { SearchFilters } from "./search-filters";
import { PropertyGrid } from "./property-grid";
import { SectionHeader } from "./section-header";

type HomeSearchProps = {
  properties: Property[];
  featured: Property[];
};

export const HomeSearch = ({ properties, featured }: HomeSearchProps) => {
  const [results, setResults] = useState<Property[]>([]);
  const [hasFiltered, setHasFiltered] = useState(false);
  const hasMounted = useRef(false);

  const handleResults = useCallback((items: Property[]) => {
    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }
    setResults(items);
    setHasFiltered(true);
  }, []);

  const headingDescription = useMemo(() => {
    if (!hasFiltered) {
      return "Our signature portfolio of homes and investments across Nairobi.";
    }
    if (results.length === 0) {
      return "No exact matches yet—share your brief and we will curate bespoke options.";
    }
    if (results.length === properties.length) {
      return "All properties currently available through Prompt Real Estates.";
    }
    return "Properties that fit your search preferences.";
  }, [hasFiltered, properties.length, results.length]);

  return (
    <section id="featured" className="relative -mt-12 flex flex-col gap-10">
      <SearchFilters properties={properties} onResults={handleResults} />

      <SectionHeader
        eyebrow="Featured collection"
        title="Handpicked residences and investments"
        description={headingDescription}
        actions={
          <Link
            href="/listings"
            className="inline-flex items-center rounded-full border border-primary/20 px-5 py-2 text-sm font-semibold text-primary transition hover:border-primary hover:bg-primary hover:text-white"
          >
            View all listings
          </Link>
        }
      />

      <PropertyGrid
        properties={hasFiltered ? results : featured}
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        className="glass-panel relative overflow-hidden rounded-3xl px-8 py-10 md:px-12 md:py-14"
      >
        <div className="relative z-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <p className="text-xs uppercase tracking-[0.5em] text-primary/60">
              Sell or lease with confidence
            </p>
            <h3 className="mt-3 font-display text-3xl text-primary">
              List your property with Nairobi&apos;s trusted agents
            </h3>
            <p className="mt-2 text-sm text-primary/70">
              We market your property to verified buyers, negotiate the best value,
              and guide you with transparency at every step.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition hover:bg-primary-light"
          >
            Start the conversation
          </Link>
        </div>
        <div className="pointer-events-none absolute -right-20 -top-10 hidden h-48 w-48 rounded-full bg-accent/30 blur-3xl md:block" />
        <div className="pointer-events-none absolute -bottom-12 -left-10 hidden h-56 w-56 rounded-full bg-primary/10 blur-3xl md:block" />
      </motion.div>
    </section>
  );
};
