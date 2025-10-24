import type { Metadata } from "next";
import Image from "next/image";
import { SectionHeader } from "@/components/section-header";

const team = [
  {
    name: "Michael Kamau",
    role: "Founder & Managing Partner",
    bio: "Leading high-value residential and commercial deals across Kenya for over 12 years with a focus on bespoke client care.",
    photo:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Neema Wanjiru",
    role: "Head of Sales",
    bio: "Specialises in new developments, investment advisory, and diaspora clientele seeking opportunities in Nairobi.",
    photo:
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Kevin Mwangi",
    role: "Lead Property Consultant",
    bio: "Combines urban planning expertise with deep market insight to match buyers with lifestyle-aligned properties.",
    photo:
      "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=800&q=80",
  },
];

export const metadata: Metadata = {
  title: "About Prompt Real Estates",
  description:
    "Learn about Prompt Real Estates, our mission, and the team empowering property buyers and sellers across Kenya.",
};

export default function AboutPage() {
  return (
    <div className="space-y-16">
      <SectionHeader
        eyebrow="Our story"
        title="Empowering property buyers and sellers through trust and innovation"
        description="Prompt Real Estates was founded in Nairobi to reimagine how Kenyans discover, evaluate, and transact property. We are storytellers and strategists who believe every space deserves a bespoke narrative and every client deserves radical transparency."
      />

      <div className="grid gap-10 rounded-3xl border border-primary/10 bg-white/80 p-10 shadow-lg shadow-primary/5 lg:grid-cols-[1.2fr,1fr]">
        <div className="space-y-5 text-primary/75">
          <p>
            Since 2012, we&apos;ve partnered with homeowners, developers, corporate tenants, and investors to unlock value in Nairobi&apos;s most sought-after neighbourhoods. From heritage residences in Karen and Runda to skyline apartments in Westlands and Kilimani, we curate properties that capture the soul of the city.
          </p>
          <p>
            Our mission is simple: <strong>Empowering property buyers and sellers through trust and innovation.</strong> We leverage data-driven insights, cinematic marketing, and a network of vetted professionals to deliver seamless transactions and memorable experiences.
          </p>
          <p>
            Beyond deals, we champion community—supporting local artisans, sustainable developments, and neighbourhood projects that elevate the quality of life across Kenya.
          </p>
        </div>
        <div className="glass-panel h-full rounded-3xl p-8 text-primary">
          <h3 className="font-display text-2xl text-primary">What sets us apart</h3>
          <ul className="mt-6 space-y-4 text-sm text-primary/75">
            <li>• Tailored advisory for diaspora investors and corporate relocations</li>
            <li>• Boutique marketing studio producing film-grade property showcases</li>
            <li>• Legal, valuation, and financing partners for an end-to-end journey</li>
          </ul>
        </div>
      </div>

      <section className="space-y-10">
        <h2 className="font-display text-3xl text-primary">Meet our leadership</h2>
        <div className="grid gap-8 md:grid-cols-3">
          {team.map((member) => (
            <div
              key={member.name}
              className="rounded-3xl border border-primary/10 bg-white/80 p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mx-auto h-36 w-36 overflow-hidden rounded-full border-4 border-white shadow-md">
                <Image
                  src={member.photo}
                  alt={member.name}
                  width={144}
                  height={144}
                  className="h-full w-full object-cover"
                />
              </div>
              <h3 className="mt-5 font-display text-xl text-primary">{member.name}</h3>
              <p className="text-sm uppercase tracking-[0.35em] text-primary/50">
                {member.role}
              </p>
              <p className="mt-4 text-sm text-primary/70">{member.bio}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
