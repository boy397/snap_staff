import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Technorapide Admin",
  description: "Technorapide IT Company Administration Panel",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning>
      <body
        className={` ${geistSans.variable} ${geistMono.variable} bg-background text-foreground overflow-hidden font-sans antialiased`}>
        <div className="relative w-full bg-linear-to-br from-[#0f172a] via-[#0b1220] to-[#020617]">
          {/* Glow */}
          <div className="pointer-events-none absolute -top-40 -left-40 w-125 rounded-full bg-blue-600/20 blur-[120px]" />
          <div className="pointer-events-none absolute -right-40 -bottom-40 w-125 rounded-full bg-indigo-500/20 blur-[120px]" />

          {/* Main Content */}
          <div className="relative z-10 h-full">
            <SpeedInsights />
            <Analytics />
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
