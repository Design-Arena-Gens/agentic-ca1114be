import type { Metadata } from "next";
import { Playfair_Display, Work_Sans } from "next/font/google";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const workSans = Work_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Prompt Real Estates | Nairobi Luxury Property Agency",
    template: "%s | Prompt Real Estates",
  },
  description:
    "Prompt Real Estates connects buyers, sellers, and investors to the finest residential and commercial properties across Nairobi and Kenya.",
  keywords: [
    "Prompt Real Estates",
    "Nairobi properties",
    "Kenya real estate",
    "luxury homes Nairobi",
    "property agency Kenya",
  ],
  openGraph: {
    title: "Prompt Real Estates | Nairobi Luxury Property Agency",
    description:
      "Discover prime properties, trusted agents, and bespoke real estate services with Prompt Real Estates in Nairobi, Kenya.",
    url: "https://agentic-ca1114be.vercel.app",
    siteName: "Prompt Real Estates",
    locale: "en_KE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prompt Real Estates | Nairobi Luxury Property Agency",
    description:
      "Find your dream home or investment opportunity in Nairobi with Prompt Real Estates.",
  },
  metadataBase: new URL("https://agentic-ca1114be.vercel.app"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${workSans.variable} bg-[url('https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1800&q=60')] bg-fixed bg-cover bg-center antialiased`}
      >
        <div className="min-h-screen bg-white/95">
          <Navigation />
          <main className="mx-auto w-full max-w-6xl px-6 pb-20 pt-16 md:px-10">
            {children}
          </main>
          <Footer />
        </div>
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
