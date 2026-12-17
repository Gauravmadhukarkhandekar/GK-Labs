import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GKLABS. — Independent Software & AI Engineering Studio",
  description:
    "Custom web applications, AI agents & co-pilots, POS & inventory systems, and scalable AWS cloud platforms engineered by Gaurav Khandekar in Seattle, WA.",
  icons: {
    icon: [{ url: "/favicon.svg?v=2", type: "image/svg+xml" }],
    shortcut: "/favicon.svg?v=2",
    apple: "/favicon.svg?v=2",
  },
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
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.svg?v=2" type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-obsidian-950 text-zinc-100 font-sans antialiased selection:bg-gold-400/25 selection:text-gold-200 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
