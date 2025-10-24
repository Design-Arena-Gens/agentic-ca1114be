"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/listings", label: "Listings" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/85 border-b border-white/40 shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
        <Link href="/" className="group flex items-center gap-3" onClick={closeMenu}>
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white font-semibold shadow-md">
            PR
          </span>
          <div className="flex flex-col">
            <span className="font-display text-xl tracking-wide text-primary">
              Prompt Real Estates
            </span>
            <span className="text-xs uppercase tracking-[0.35em] text-primary/70">
              Nairobi, Kenya
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-primary/90 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative pb-1 transition-colors hover:text-primary"
            >
              {link.label}
              <span className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-accent transition-transform group-hover:scale-x-100" />
            </Link>
          ))}
          <Link
            href="/contact"
            className="rounded-full bg-accent px-5 py-2 text-sm font-semibold text-primary shadow-elevated transition hover:bg-accent-light"
          >
            List Your Property
          </Link>
        </nav>

        <button
          type="button"
          onClick={toggleMenu}
          className="rounded-full bg-white/80 p-2 text-primary shadow md:hidden"
          aria-label="Toggle navigation"
        >
          {isOpen ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>

      {isOpen && (
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-t border-white/50 bg-white/95 px-6 pb-6 pt-2 text-primary md:hidden"
        >
          <div className="flex flex-col gap-3 text-base">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="rounded-lg px-3 py-2 transition hover:bg-primary/5"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={closeMenu}
              className="rounded-full bg-accent px-4 py-2 text-center font-semibold text-primary shadow-elevated"
            >
              List Your Property
            </Link>
          </div>
        </motion.nav>
      )}
    </header>
  );
};
