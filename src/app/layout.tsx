import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ion Cojocari — Web & Flutter Developer",
  description: "Web and Flutter developer building fast, clean digital products. React, Next.js, TypeScript, Flutter.",
  metadataBase: new URL("https://ioncojocari.dev"),
  openGraph: {
    title: "Ion Cojocari — Web & Flutter Developer",
    description: "Web and Flutter developer building fast, clean digital products.",
    siteName: "Ion Cojocari Portfolio",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
