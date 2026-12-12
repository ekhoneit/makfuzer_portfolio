import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { siteUrl } from "@/lib/site-url";

// Plus Jakarta Sans (UI/body) · Playfair Display (editorial headings)
const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const display = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Md. Makfuzer Rahman — Managing Director, ekhone.com",
    template: "%s · Md. Makfuzer Rahman",
  },
  description:
    "Md. Makfuzer Rahman — Managing Director of ekhone.com. A digital marketer turned founder, leading growth, brands and teams.",
  keywords: ["Md. Makfuzer Rahman", "Managing Director", "ekhone.com", "Digital Marketing", "Entrepreneur", "Bangladesh"],
  authors: [{ name: "Md. Makfuzer Rahman" }],
  openGraph: {
    type: "profile",
    title: "Md. Makfuzer Rahman — Managing Director, ekhone.com",
    description: "From digital marketer to founder — leading growth, brands and teams.",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#070c18" },
    { media: "(prefers-color-scheme: light)", color: "#f5f7fb" },
  ],
};

// Runs before paint: dark is the default; apply a saved "light" choice without a flash.
const themeScript = `try{if(localStorage.getItem("mr-theme")==="light")document.documentElement.classList.add("light")}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh font-sans">{children}</body>
    </html>
  );
}
