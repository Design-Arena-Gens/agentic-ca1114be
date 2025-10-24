"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const heroImage =
  "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1920&q=80";

export const Hero = () => {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-primary text-white">
      <div className="absolute inset-0">
        <Image
          src={heroImage}
          alt="Premium Nairobi property skyline"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-hero-overlay" />
      </div>

      <div className="relative z-10 px-6 py-24 sm:px-10 md:px-16 md:py-28">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-xs uppercase tracking-[0.6em] text-white/80"
        >
          Discover Nairobi
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 max-w-3xl font-display text-4xl leading-tight sm:text-5xl lg:text-6xl"
        >
          Find Your Dream Home with Prompt Real Estates
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-6 max-w-2xl text-lg text-white/80"
        >
          Connecting you to trusted agents and prime properties across Kenya.
          From elegant villas to premium commercial spaces, our team curates
          exceptional opportunities tailored to your lifestyle.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <Link
            href="/listings"
            className="inline-flex items-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-primary shadow-lg shadow-black/20 transition hover:bg-accent-light"
          >
            Browse Listings
          </Link>
          <Link
            href="#featured"
            className="inline-flex items-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Explore Featured Homes
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
