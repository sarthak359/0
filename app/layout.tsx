import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { siteConfig } from "@/lib/site";
import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  manifest: "/manifest.webmanifest",
  title: {
    default: "Cric Store | Cricket & Lifestyle Essentials",
    template: "%s | Cric Store",
  },
  description: siteConfig.description,
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon" },
      { url: "/icon.png", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [{ url: "/apple-icon.png", type: "image/png" }],
  },
  keywords: [
    "cricket shoes",
    "mens cricket shoes",
    "rubber cricket shoes",
    "spike cricket shoes",
    "Cric Store",
    "metal spike cricket shoes",
    "Oakley sunglasses",
    "iPhone 15 Pro Max covers",
    "iPhone 16 Pro Max covers",
    "iPhone 17 Pro Max covers",
    "cricket footwear",
    "lightweight cricket shoes",
    "best cricket shoes in india",
    "batting bowling fielding shoes",
  ],
  authors: [{ name: "Sarthak Aggarwal" }],
  creator: "Sarthak Aggarwal",
  publisher: "Cric Store",
  alternates: {
    canonical: "/",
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
    title: "Cric Store | Cricket & Lifestyle Essentials",
    description:
      "Premium cricket footwear built for grip, comfort, and confident movement across batting, bowling, and fielding.",
    url: siteConfig.url,
    siteName: "Cric Store",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: `${siteConfig.url}/products/1.png`,
        width: 1200,
        height: 630,
        alt: "Cric Store cricket and lifestyle collection",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cric Store | Cricket & Lifestyle Essentials",
    description:
      "Premium cricket footwear built for grip, comfort, and confident movement across batting, bowling, and fielding.",
    images: [`${siteConfig.url}/products/1.png`],
  },
  category: "Shopping",
  applicationName: "Cric Store",
  appleWebApp: {
    capable: true,
    title: "Cric Store",
  },
  referrer: "origin-when-cross-origin",
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f6f5f0",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Cric Store",
    url: siteConfig.url,
    logo: `${siteConfig.url}/logo/logo.png`,
  };
  return (
    <html lang="en">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      </head>
      <body className="font-sans antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
