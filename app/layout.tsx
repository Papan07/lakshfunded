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

export const metadata: Metadata = {
  metadataBase: new URL("https://www.lakshfunded.com"),
  title: {
    default: "Home | Lakshfunded",
    template: "%s | Lakshfunded",
  },
  description:
    "Lakshfunded is an exclusive course discounts platform connecting students and learners directly with educational companies for special discounted prices.",
  openGraph: {
    siteName: "Lakshfunded",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${montserrat.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-[#FCF8EE] text-[#1D1D1B]">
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
