"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Property, propertyTypes } from "@/data/properties";

type PriceBracket = {
  label: string;
  value: string;
  min?: number;
  max?: number;
};

const priceBrackets: PriceBracket[] = [
  { label: "Any budget", value: "any" },
  { label: "Under KSh 20M", value: "under-20", max: 20000000 },
  { label: "KSh 20M - 35M", value: "20-35", min: 20000000, max: 35000000 },
  { label: "Above KSh 35M", value: "above-35", min: 35000000 },
];

type SearchFiltersProps = {
  properties: Property[];
  onResults: (properties: Property[]) => void;
  layout?: "stacked" | "inline";
};

export const SearchFilters = ({
  properties,
  onResults,
  layout = "stacked",
}: SearchFiltersProps) => {
  const [location, setLocation] = useState("");
  const [priceRange, setPriceRange] = useState("any");
  const [propertyType, setPropertyType] = useState("All");

  const filtered = useMemo(() => {
    return properties.filter((property) => {
      const matchesLocation = location
        ? property.location.toLowerCase().includes(location.toLowerCase()) ||
          property.title.toLowerCase().includes(location.toLowerCase())
        : true;

      const selectedBracket = priceBrackets.find(
        (bracket) => bracket.value === priceRange,
      );

      const matchesPrice = selectedBracket
        ? (!selectedBracket.min || property.price >= selectedBracket.min) &&
          (!selectedBracket.max || property.price <= selectedBracket.max)
        : true;

      const matchesType =
        propertyType === "All" || property.type === propertyType;

      return matchesLocation && matchesPrice && matchesType;
    });
  }, [location, priceRange, propertyType, properties]);

  useEffect(() => {
    onResults(filtered);
  }, [filtered, onResults]);

  const containerClasses =
    layout === "inline"
      ? "grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4"
      : "grid gap-4 md:grid-cols-2 lg:grid-cols-4";

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="glass-panel rounded-3xl px-6 py-6 shadow-elevated md:px-10"
      onSubmit={(event) => event.preventDefault()}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-primary/60">
            Tailored property matches
          </p>
          <h3 className="font-display text-2xl text-primary">
            Refine your search
          </h3>
        </div>
        <motion.span
          key={filtered.length}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-full bg-primary/5 px-4 py-1 text-xs font-medium text-primary"
        >
          {filtered.length} properties available
        </motion.span>
      </div>

      <div className={containerClasses}>
        <label className="flex flex-col gap-2 text-sm font-medium text-primary/90">
          Location or keywords
          <input
            type="text"
            placeholder="e.g. Karen, Westlands"
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            className="w-full rounded-2xl border border-primary/10 bg-white/70 px-4 py-3 text-sm text-primary shadow-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/40"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium text-primary/90">
          Price range
          <select
            value={priceRange}
            onChange={(event) => setPriceRange(event.target.value)}
            className="w-full rounded-2xl border border-primary/10 bg-white/70 px-4 py-3 text-sm text-primary shadow-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/40"
          >
            {priceBrackets.map((bracket) => (
              <option value={bracket.value} key={bracket.value}>
                {bracket.label}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium text-primary/90">
          Property type
          <select
            value={propertyType}
            onChange={(event) => setPropertyType(event.target.value)}
            className="w-full rounded-2xl border border-primary/10 bg-white/70 px-4 py-3 text-sm text-primary shadow-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/40"
          >
            <option value="All">All property types</option>
            {propertyTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>

        <div className="flex flex-col justify-end xl:items-end">
          <button
            type="submit"
            className="rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition hover:bg-primary-light"
          >
            Apply filters
          </button>
        </div>
      </div>
    </motion.form>
  );
};
