import type { Metadata } from "next";
import Link from "next/link";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa6";
import { ContactForm } from "@/components/contact-form";
import { SectionHeader } from "@/components/section-header";

export const metadata: Metadata = {
  title: "Contact Prompt Real Estates",
  description:
    "Reach Prompt Real Estates for property inquiries, listings, and consultations in Nairobi, Kenya.",
};

export default function ContactPage() {
  return (
    <div className="space-y-16">
      <SectionHeader
        eyebrow="Get in touch"
        title="Talk to our Nairobi property specialists"
        description="Share your property goals and our agents will curate tailored listings, schedule private tours, or guide you on listing your home with confidence."
      />

      <div className="grid gap-10 lg:grid-cols-[1.2fr,1fr]">
        <ContactForm />

        <div className="space-y-8">
          <div className="glass-panel rounded-3xl p-8 text-primary">
            <h3 className="font-display text-2xl">Direct contact</h3>
            <ul className="mt-6 space-y-3 text-sm text-primary/80">
              <li className="flex items-center gap-3">
                <FiPhone className="text-primary" />
                <a href="tel:+254742350399" className="font-medium hover:text-accent">
                  +254 742 350 399
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FiMail className="text-primary" />
                <a
                  href="mailto:mikejamal254@gmail.com"
                  className="font-medium hover:text-accent"
                >
                  mikejamal254@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaWhatsapp className="text-[#25D366]" />
                <Link
                  href="https://wa.me/254742350399"
                  className="font-medium text-[#25D366] hover:text-[#1ebe57]"
                  target="_blank"
                  rel="noreferrer"
                >
                  Chat on WhatsApp
                </Link>
              </li>
              <li className="flex items-start gap-3">
                <FiMapPin className="mt-1 text-primary" />
                <span>
                  Prompt Real Estates, Two Rivers Office Towers<br />
                  Limuru Road, Nairobi, Kenya
                </span>
              </li>
            </ul>
          </div>

          <div className="overflow-hidden rounded-3xl border border-primary/10 bg-white shadow-sm">
            <iframe
              title="Prompt Real Estates Nairobi map"
              src="https://www.google.com/maps?q=-1.2195,36.8301&hl=en&z=13&output=embed"
              width="100%"
              height="320"
              loading="lazy"
              allowFullScreen
              className="rounded-3xl"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
