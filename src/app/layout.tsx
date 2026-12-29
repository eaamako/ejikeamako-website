import type { Metadata, Viewport } from "next";
import { Archivo, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SITE_URL, socials } from "@/lib/site-data";

const display = Archivo({ variable: "--font-display", subsets: ["latin"], display: "swap" });
const body = Source_Sans_3({ variable: "--font-body", subsets: ["latin"], style: ["normal", "italic"], display: "swap" });

const title = "Ejikeme Amako | Power Systems Researcher";
const description =
  "Ejikeme Amako is an electrical engineering Ph.D. researcher at Tennessee Tech working on battery scheduling, smart inverters, and power–communication co-simulation for distribution grids.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s | Ejikeme Amako" },
  description,
  authors: [{ name: "Ejikeme Amako", url: SITE_URL }],
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ejikeme Amako",
    title,
    description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Ejikeme Amako, power systems researcher" }],
  },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: [{ color: "#fbfcfd" }],
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ejikeme Amako",
  alternateName: "Ejikeme A. Amako",
  url: SITE_URL,
  image: `${SITE_URL}/images/profile.jpg`,
  jobTitle: "Graduate Research Assistant",
  affiliation: { "@type": "CollegeOrUniversity", name: "Tennessee Technological University" },
  knowsAbout: ["Power systems", "Battery energy storage scheduling", "Smart inverters", "IEEE 1547", "Co-simulation", "Hardware-in-the-loop testing"],
  sameAs: socials.map((s) => s.href),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${body.variable}`}>
      <body suppressHydrationWarning>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        <a href="#main" className="skip-to-main btn btn-primary">
          Skip to main content
        </a>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
