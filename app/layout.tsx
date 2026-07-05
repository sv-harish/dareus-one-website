import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageTransitionWrapper } from "@/components/PageTransitionWrapper";
import { site } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL("https://dareusone.com"),
  title: {
    default: "Dareus One — Focused storefront software for small sellers",
    template: "%s | Dareus One"
  },
  description:
    "Dareus One is building early MVPs for ecommerce buying decisions and street food stall operations.",
  openGraph: {
    title: "Dareus One — Focused storefront software for small sellers",
    description:
      "Dareus One is building early MVPs for ecommerce buying decisions and street food stall operations.",
    siteName: "Dareus One",
    images: [
      {
        url: "/logos/dareus-one-logo.svg",
        width: 840,
        height: 190,
        alt: "Dareus One logo"
      }
    ],
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Dareus One — Focused storefront software for small sellers",
    description:
      "Dareus One is building early MVPs for ecommerce buying decisions and street food stall operations.",
    images: ["/logos/dareus-one-logo.svg"]
  },
  icons: {
    icon: "/logos/dareus-one-logo.svg"
  }
};

export const viewport: Viewport = {
  themeColor: "#F7FBFD",
  colorScheme: "light"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-volt focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-bone"
        >
          Skip to content
        </a>
        <Header nav={site.nav} />
        <PageTransitionWrapper>
          <main id="main">{children}</main>
        </PageTransitionWrapper>
        <Footer />
      </body>
    </html>
  );
}
