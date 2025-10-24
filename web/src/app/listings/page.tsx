import type { Metadata } from "next";
import { ListingsView } from "@/components/listings-view";
import { SectionHeader } from "@/components/section-header";
import { properties } from "@/data/properties";

export const metadata: Metadata = {
  title: "Luxury Property Listings in Nairobi",
  description:
    "Explore premium houses, apartments, plots, and office spaces listed by Prompt Real Estates across Nairobi and Kenya.",
};

export default function ListingsPage() {
  return (
    <div className="space-y-12">
      <SectionHeader
        eyebrow="Available now"
        title="Discover properties handpicked for you"
        description="Filter by location, price range, and property type to compare our curated collection of premium residential and commercial listings."
        align="left"
      />

      <ListingsView properties={properties} />
    </div>
  );
}
