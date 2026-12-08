import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import { c } from "@/lib/content";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const url = process.env.NEXT_PUBLIC_SITE_URL || "https://centillionlabs.com";
const description = c.heroSubtitle + " " + c.missionBody;

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: c.metaTitle,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: c.metaTitle,
    description,
    url,
    images: ["/images/og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: c.metaTitle,
    description,
    images: ["/images/og.png"],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={jetbrainsMono.variable}>
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=switzer@400,500,600&display=swap"
        />
        <link
          rel="alternate"
          type="text/markdown"
          href="/index.md"
          title="Markdown version for AI agents"
        />
      </head>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": ["Organization", "ProfessionalService"],
              name: c.brand,
              url,
              description,
            }).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
