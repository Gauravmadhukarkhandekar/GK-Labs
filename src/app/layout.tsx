import type { Metadata } from "next";
import { Instrument_Serif, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "GKLABS. — Independent Software & AI Engineering Studio",
  description:
    "Custom web applications, AI agents & co-pilots, POS & inventory systems, and scalable AWS cloud platforms engineered by Gaurav Khandekar in Seattle, WA.",
  openGraph: {
    title: "GKLABS. — You imagine it. I engineer it.",
    description:
      "Independent Software & AI Studio in Seattle, WA. Production web apps, AWS serverless platforms, POS systems, and intelligent AI co-pilots.",
    type: "website",
    locale: "en_US",
    siteName: "GKLABS.",
  },
  twitter: {
    card: "summary_large_image",
    title: "GKLABS. — Independent Software & AI Studio",
    description:
      "Custom web apps, AI co-pilots, POS systems & AWS cloud platforms engineered by Gaurav Khandekar.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${plusJakartaSans.variable} ${jetBrainsMono.variable} scroll-smooth`}
    >
      <body className="bg-obsidian-950 text-zinc-100 font-sans antialiased selection:bg-gold-400/25 selection:text-gold-200 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
