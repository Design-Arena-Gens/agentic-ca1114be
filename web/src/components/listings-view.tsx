"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Property } from "@/data/properties";
import { SearchFilters } from "./search-filters";
import { PropertyGrid } from "./property-grid";

type ListingsViewProps = {
  properties: Property[];
};

export const ListingsView = ({ properties }: ListingsViewProps) => {
  const [filtered, setFiltered] = useState<Property[]>(properties);
  const [isReady, setIsReady] = useState(false);

  const handleResults = useCallback((items: Property[]) => {
    setFiltered(items);
    setIsReady(true);
  }, []);

  useEffect(() => {
    setFiltered(properties);
  }, [properties]);

  const summary = useMemo(() => {
    if (!isReady) {
      return `Displaying ${properties.length} meticulously vetted properties.`;
    }
    if (filtered.length === 0) {
      return "No listings match your filters—connect with our agents for bespoke opportunities.";
    }
    if (filtered.length === 1) {
      return "1 listing matches your search.";
    }
    return `${filtered.length} listings match your search criteria.`;
  }, [filtered.length, isReady, properties.length]);

  return (
    <div className="space-y-10">
      <SearchFilters
        properties={properties}
        onResults={handleResults}
        layout="inline"
      />

      <p className="text-sm text-primary/70">{summary}</p>

      <PropertyGrid properties={filtered} />
    </div>
  );
};
