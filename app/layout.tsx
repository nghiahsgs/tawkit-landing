import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { GridBackdrop } from "@/components/grid-backdrop";
import { JsonLd } from "@/components/json-ld";
import { copy } from "@/lib/copy/vi";

const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  variable: "--font-display",
  display: "swap",
});

// Use Inter as Geist substitute (similar neo-grotesque; Geist unavailable in Next 14 google fonts)
const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500", "700"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://tawkit-landing.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    template: "%s · taw-kit",
    default: copy.meta.title,
  },
  description: copy.meta.description,
  keywords: copy.meta.keywords,
  authors: [{ name: "theagents.work", url: "https://www.theagents.work/" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    siteName: "taw-kit",
    locale: "vi_VN",
    type: "website",
    url: "/",
    title: copy.meta.title,
    description: copy.meta.description,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: copy.meta.og_alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: copy.meta.title,
    description: copy.meta.description,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={cn(
        fraunces.variable,
        inter.variable,
        jetbrainsMono.variable
      )}
    >
      <body className="antialiased relative">
        <GridBackdrop />
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
