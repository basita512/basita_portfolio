import type { Metadata } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";
import { PERSON, SITE_URL, jsonLd } from "./lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const title = "Basita Tashfeen | Agentic AI & Full-Stack Engineer";
const description =
  "Basita Tashfeen is a software engineer in Hyderabad building agentic AI, voice systems, and full-stack products with Python, FastAPI, LangGraph, MCP, RAG, and Next.js.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  keywords: [
    "Basita Tashfeen",
    "software engineer",
    "agentic AI",
    "GenAI",
    "LangGraph",
    "MCP",
    "voice AI",
    "full stack",
    "Hyderabad",
  ],
  authors: [{ name: PERSON.name, url: SITE_URL }],
  creator: PERSON.name,
  alternates: {
    canonical: "/",
    types: {
      "text/plain": "/llms.txt",
    },
  },
  openGraph: {
    type: "profile",
    url: SITE_URL,
    title,
    description,
    siteName: PERSON.name,
    locale: "en_IN",
    images: [{ url: "/self/me.jpg", alt: "Portrait of Basita Tashfeen" }],
  },
  twitter: {
    card: "summary",
    title,
    description,
    creator: "@justAnotherDevv",
    images: ["/self/me.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${instrument.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
