import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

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
  title: {
    default: "Gateway School Complex & Trusted Gate High School",
    template: "%s | Gateway School",
  },
  description:
    "Gateway School Complex and Trusted Gate High School provide a complete educational journey in Ghana — from preschool through senior high school.",
  keywords: [
    "Gateway School Complex",
    "Trusted Gate High School",
    "Ghana school",
    "Accra school",
    "private school Ghana",
    "preschool Ghana",
    "senior high school Ghana",
  ],
  openGraph: {
    title: "Gateway School Complex & Trusted Gate High School",
    description:
      "Building Foundations. Shaping Futures. A premium educational journey in Ghana.",
    locale: "en_GH",
    type: "website",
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
