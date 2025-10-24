import Link from "next/link";
import { FaFacebookF, FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa";

const socials = [
  {
    icon: FaFacebookF,
    href: "https://www.facebook.com/PromptRealEstates",
    label: "Facebook",
  },
  {
    icon: FaInstagram,
    href: "https://www.instagram.com/PromptRealEstates",
    label: "Instagram",
  },
  {
    icon: FaTiktok,
    href: "https://www.tiktok.com/@PromptRealEstates",
    label: "TikTok",
  },
];

const footerLinks = [
  { label: "Our Story", href: "/about" },
  { label: "Available Listings", href: "/listings" },
  { label: "Agent Network", href: "/contact" },
  { label: "List Your Property", href: "/contact" },
];

export const Footer = () => {
  return (
    <footer className="mt-24 bg-primary text-white">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-12 md:flex-row md:justify-between md:px-10">
        <div className="max-w-md">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-lg font-semibold">
              PR
            </span>
            <div>
              <p className="font-display text-2xl">Prompt Real Estates</p>
              <p className="text-sm text-white/70">Nairobi&apos;s trusted property agency</p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/75">
            We connect discerning buyers and sellers to Kenya&apos;s most coveted homes,
            investment opportunities, and commercial spaces.
          </p>
          <div className="mt-6 flex items-center gap-4">
            {socials.map(({ icon: Icon, href, label }) => (
              <Link
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-accent hover:text-primary"
              >
                <Icon size={16} />
              </Link>
            ))}
            <Link
              href="https://wa.me/254742350399"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent text-primary transition hover:bg-accent-light"
              aria-label="WhatsApp"
            >
              <FaWhatsapp size={18} />
            </Link>
          </div>
        </div>

        <div className="grid flex-1 gap-8 text-sm md:grid-cols-2">
          <div>
            <h4 className="font-semibold uppercase tracking-widest text-white/80">
              Explore
            </h4>
            <ul className="mt-3 space-y-2 text-white/70">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="transition hover:text-accent-light">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold uppercase tracking-widest text-white/80">
              Contact
            </h4>
            <ul className="mt-3 space-y-2 text-white/70">
              <li>Two Rivers, Nairobi</li>
              <li>+254 742 350 399</li>
              <li>
                <a
                  href="mailto:mikejamal254@gmail.com"
                  className="transition hover:text-accent-light"
                >
                  mikejamal254@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-6 py-6 text-center text-xs text-white/60">
        © {new Date().getFullYear()} Prompt Real Estates. All rights reserved.
      </div>
    </footer>
  );
};
