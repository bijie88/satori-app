import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SATORI Life Technology | Engineering the Future of Life",
  description:
    "SATORI is a biotechnology company at the intersection of synthetic biology and AI, pioneering algal-based innovations and cellular engineering for cosmetics, health, and sustainability.",
  keywords: [
    "SATORI",
    "biotech",
    "synthetic biology",
    "AI",
    "algae",
    "cosmetics",
    "cellular engineering",
  ],
  openGraph: {
    title: "SATORI Life Technology",
    description: "Engineering the Future of Life",
    type: "website",
    url: "https://www.satori365.com",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
