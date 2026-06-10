import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://gatewayschoolcomplex.vercel.app";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Gateway School Complex & Trusted Gate High School",
    template: "%s | Gateway School",
  },
  description:
    "Gateway School Complex and Trusted Gate High School provide a complete educational journey in Kasoa Windyhill — from preschool through senior high school.",
  keywords: [
    "Gateway School Complex",
    "Trusted Gate High School",
    "Kasoa Windyhill school",
    "Kasoa school",
    "private school Ghana",
    "preschool Kasoa",
    "senior high school Kasoa",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/logo.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "Gateway School Complex & Trusted Gate High School",
    description:
      "Building Foundations. Shaping Futures. A premium educational journey in Kasoa Windyhill.",
    url: siteUrl,
    siteName: "Gateway School Complex",
    locale: "en_GH",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Gateway School Complex & Trusted Gate High School logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gateway School Complex & Trusted Gate High School",
    description:
      "Building Foundations. Shaping Futures. A premium educational journey in Kasoa Windyhill.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen bg-background font-sans text-text antialiased">
        {children}
      </body>
    </html>
  );
}
