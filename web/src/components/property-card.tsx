"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Property } from "@/data/properties";
import { formatCurrency } from "@/utils/format";

type PropertyCardProps = {
  property: Property;
  priority?: boolean;
};

export const PropertyCard = ({ property, priority = false }: PropertyCardProps) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-primary/5 bg-white shadow-lg shadow-primary/5 transition hover:-translate-y-1 hover:shadow-elevated"
    >
      <div className="relative h-64 overflow-hidden">
        <Image
          src={property.coverImage}
          alt={property.title}
          fill
          priority={priority}
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/85 px-4 py-1 text-xs font-semibold text-primary shadow">
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
          {property.type}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-primary/50">
            {property.location}
          </p>
          <h3 className="mt-2 font-display text-2xl text-primary">
            {property.title}
          </h3>
        </div>
        <p className="line-clamp-3 text-sm text-primary/70">{property.summary}</p>
        <div className="mt-auto flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-primary/50">
              Investment
            </p>
            <p className="text-lg font-semibold text-accent">
              {formatCurrency(property.price)}
            </p>
          </div>
          <Link
            href={`/listings/${property.slug}`}
            className="rounded-full border border-primary/20 px-4 py-2 text-sm font-semibold text-primary transition hover:border-primary hover:bg-primary hover:text-white"
          >
            View Details
          </Link>
        </div>
      </div>
    </motion.article>
  );
};
