import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { KineticGridIntro } from "@/components/KineticGridIntro";

const inter = localFont({
  src: "../public/fonts/inter-normal-latin.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

const montserrat = localFont({
  src: "../public/fonts/montserrat-normal-latin.woff2",
  variable: "--font-montserrat",
  weight: "100 900",
  display: "swap",
});

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://www.lakshfunded.com/#website",
      name: "Lakshfunded",
      alternateName: ["Laksh Funded", "LakshFunded"],
      url: "https://www.lakshfunded.com",
      description:
        "Exclusive online course discounts platform connecting students directly with educational companies and course providers.",
    },
    {
      "@type": "Organization",
      "@id": "https://www.lakshfunded.com/#organization",
      name: "Lakshfunded",
      url: "https://www.lakshfunded.com",
      logo: "https://www.lakshfunded.com/icon.png",
      email: "contact@lakshfunded.com",
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.lakshfunded.com"),
  title: {
    default: "Lakshfunded | Exclusive Course Discounts Platform",
    template: "%s | Lakshfunded",
  },
  description:
    "Lakshfunded connects students and learners directly with educational companies for exclusive online course discounts and verified promotional offers.",
  alternates: {
    canonical: "./",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    title: "Lakshfunded | Exclusive Course Discounts Platform",
    description:
      "Unlock exclusive online course discounts directly from leading educational companies and course providers—all in one place on Lakshfunded.",
    url: "https://www.lakshfunded.com",
    siteName: "Lakshfunded",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lakshfunded | Exclusive Course Discounts Platform",
    description:
      "Exclusive online course discounts directly from educational companies and course providers on Lakshfunded.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${montserrat.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-[#FCF8EE] text-[#1D1D1B]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
        <KineticGridIntro />
        <ScrollProgressBar />
        <SiteHeader />
        <main id="content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
