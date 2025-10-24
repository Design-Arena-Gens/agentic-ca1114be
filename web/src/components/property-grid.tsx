import { Property } from "@/data/properties";
import { PropertyCard } from "./property-card";

type PropertyGridProps = {
  properties: Property[];
};

export const PropertyGrid = ({ properties }: PropertyGridProps) => {
  if (properties.length === 0) {
    return (
      <div className="rounded-3xl border border-primary/10 bg-white/70 p-12 text-center text-primary/70 shadow-sm">
        <p className="font-medium">No properties match your filters just yet.</p>
        <p className="mt-1 text-sm">
          Talk to our agents and we&apos;ll curate options tailored to you.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
      {properties.map((property, index) => (
        <PropertyCard
          key={property.id}
          property={property}
          priority={index < 2}
        />
      ))}
    </div>
  );
};
