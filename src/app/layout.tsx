import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk"
});

export const metadata: Metadata = {
  title: "Al Neville Hall | Full-Stack Developer & Business Systems Analyst",
  description:
    "Al Neville Hall — Full-stack developer and business systems analyst building dispatch, inventory and point-of-sale software with TypeScript, React, Next.js and PostgreSQL.",
  keywords: [
    "Al Neville Hall",
    "Business Systems Analyst",
    "Full-Stack Developer",
    "Next.js",
    "TypeScript"
  ]
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={spaceGrotesk.className}>{children}</body>
    </html>
  );
}
