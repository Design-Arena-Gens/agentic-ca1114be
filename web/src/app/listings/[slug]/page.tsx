import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaBath, FaBed, FaRulerCombined } from "react-icons/fa";
import { FiPhone, FiMail } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa6";
import { properties } from "@/data/properties";
import { formatCurrency, googleMapEmbedUrl } from "@/utils/format";

type PropertyPageProps = {
  params: {
    slug: string;
  };
};

export async function generateStaticParams() {
  return properties.map((property) => ({ slug: property.slug }));
}

export async function generateMetadata({
  params,
}: PropertyPageProps): Promise<Metadata> {
  const { slug } = params;
  const property = properties.find((item) => item.slug === slug);

  if (!property) {
    return {
      title: "Property not found",
    };
  }

  return {
    title: `${property.title} | ${property.location}`,
    description: property.summary,
    openGraph: {
      title: property.title,
      description: property.summary,
      type: "article",
      images: property.images.map((image) => ({ url: image })),
    },
  };
}

export default async function PropertyPage({ params }: PropertyPageProps) {
  const { slug } = params;
  const property = properties.find((item) => item.slug === slug);

  if (!property) {
    notFound();
  }

  const details = [
    {
      label: "Bedrooms",
      value: property.bedrooms ?? "-",
      icon: FaBed,
    },
    {
      label: "Bathrooms",
      value: property.bathrooms ?? "-",
      icon: FaBath,
    },
    {
      label: "Floor area",
      value: `${property.area.toLocaleString()} sqm`,
      icon: FaRulerCombined,
    },
  ];

  return (
    <div className="space-y-12">
      <section className="relative overflow-hidden rounded-3xl border border-primary/10 bg-white shadow-lg shadow-primary/5">
        <div className="relative h-[380px] w-full">
          <Image
            src={property.coverImage}
            alt={property.title}
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
            <p className="text-xs uppercase tracking-[0.5em] text-white/80">
              {property.location}
            </p>
            <h1 className="mt-4 font-display text-4xl lg:text-5xl">
              {property.title}
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-white/85">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1">
                {property.type}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1">
                {formatCurrency(property.price)}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-10 lg:grid-cols-[1.7fr,1fr]">
        <div className="space-y-8">
          <div className="rounded-3xl border border-primary/10 bg-white/80 p-8 shadow-sm">
            <h2 className="font-display text-2xl text-primary">Overview</h2>
            <p className="mt-4 text-primary/70">{property.summary}</p>
            <p className="mt-4 text-sm leading-7 text-primary/70">
              {property.description}
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {details.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="rounded-2xl border border-primary/10 bg-white/70 p-4 text-sm"
                >
                  <div className="flex items-center gap-3 text-primary">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/5 text-primary">
                      <Icon size={16} />
                    </span>
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-primary/50">
                        {label}
                      </p>
                      <p className="text-base font-semibold text-primary">{value}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-primary/10 bg-white/80 p-8 shadow-sm">
            <h3 className="font-display text-2xl text-primary">Amenities</h3>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {property.amenities.map((amenity) => (
                <li
                  key={amenity}
                  className="flex items-center gap-3 rounded-2xl border border-primary/5 bg-primary/5 px-4 py-3 text-sm text-primary"
                >
                  <span className="h-2 w-2 rounded-full bg-accent" />
                  {amenity}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <h3 className="font-display text-2xl text-primary">Gallery</h3>
            <div className="grid gap-6 md:grid-cols-2">
              {property.images.map((image) => (
                <div
                  key={image}
                  className="relative h-56 overflow-hidden rounded-3xl border border-primary/10"
                >
                  <Image
                    src={image}
                    alt={`${property.title} interior`}
                    fill
                    className="object-cover transition duration-700 hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="font-display text-2xl text-primary">Map</h3>
            <div className="overflow-hidden rounded-3xl border border-primary/10 bg-white shadow-sm">
              <iframe
                title={`${property.title} map location`}
                src={googleMapEmbedUrl(property.coordinates.lat, property.coordinates.lng)}
                width="100%"
                height="360"
                loading="lazy"
                allowFullScreen
                className="rounded-3xl"
              />
            </div>
          </div>
        </div>

        <aside className="space-y-8">
          <div className="glass-panel rounded-3xl p-8">
            <p className="text-xs uppercase tracking-[0.45em] text-primary/60">
              Contact our agent
            </p>
            <h3 className="mt-4 font-display text-2xl text-primary">
              {property.agent.name}
            </h3>
            <p className="mt-3 text-sm text-primary/70">
              Schedule a private viewing or request a detailed investment memo.
            </p>

            <div className="mt-6 space-y-3 text-sm text-primary">
              <div className="flex items-center gap-3">
                <FiPhone />
                <a href="tel:+254742350399" className="font-medium hover:text-accent">
                  {property.agent.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <FiMail />
                <a
                  href={`mailto:${property.agent.email}`}
                  className="font-medium hover:text-accent"
                >
                  {property.agent.email}
                </a>
              </div>
            </div>

            <Link
              href="https://wa.me/254742350399"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#25D366]/30 transition hover:scale-[1.01]"
            >
              <FaWhatsapp />
              WhatsApp Agent
            </Link>
          </div>

          <div className="rounded-3xl border border-accent/30 bg-accent/10 p-8 text-primary">
            <h4 className="font-display text-xl">Why clients choose Prompt</h4>
            <ul className="mt-4 space-y-3 text-sm text-primary/80">
              <li>• Confidential, pre-qualified buyer network</li>
              <li>• Bespoke marketing and virtual tours</li>
              <li>• Skilled negotiators securing premium value</li>
            </ul>
          </div>
        </aside>
      </section>
    </div>
  );
}
