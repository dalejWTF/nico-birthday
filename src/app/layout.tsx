import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { BackgroundMusicProvider } from "@/features/audio/components/BackgroundMusicProvider";

import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-romantic",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nuestra historia",
  description: "Un regalo creado con amor.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${cormorant.variable} ${manrope.variable} antialiased`}
      >
        <BackgroundMusicProvider>
          {children}
        </BackgroundMusicProvider>
      </body>
    </html>
  );
}