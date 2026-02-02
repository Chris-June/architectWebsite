import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import clsx from "clsx";
import { SmoothScroll } from "@/components/SmoothScroll";
import Scene from "@/components/canvas/Scene";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Axis Studio | Architecture & Spatial Design",
  description: "Walking through built spaces with intentionality and light.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={clsx(
          inter.variable,
          playfair.variable,
          "antialiased bg-background text-foreground font-sans overflow-x-hidden min-h-screen"
        )}
      >
        <SmoothScroll>
          <Scene />
          <div className="relative z-10 w-full min-h-screen">
            {children}
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
