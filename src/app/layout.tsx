import type { Metadata, Viewport } from "next";
import { Lora, Karla } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { SITE } from "@/lib/site";

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
});

const karla = Karla({
  subsets: ["latin"],
  variable: "--font-karla",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — Private K-12 School`,
    template: `%s — ${SITE.name}`,
  },
  description: SITE.description,
  keywords: ["school", "private school", "K-12", "academy", "admissions", "education"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} — Private K-12 School`,
    description: SITE.description,
    images: [
      {
        url: "https://picsum.photos/seed/hawthorne-og/1200/630",
        width: 1200,
        height: 630,
        alt: `${SITE.name} — private K-12 school`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — Private K-12 School`,
    description: SITE.description,
    images: ["https://picsum.photos/seed/hawthorne-og/1200/630"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#1b2540",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${lora.variable} ${karla.variable}`}>
      <head>
        {/* Warm up the connection to the placeholder image CDN (hero LCP). */}
        <link rel="preconnect" href="https://picsum.photos" />
        <link rel="preconnect" href="https://fastly.picsum.photos" />
      </head>
      <body className="bg-cream text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-terracotta focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
