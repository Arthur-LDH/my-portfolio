import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const astronValley = localFont({
  src: "../public/fonts/astron-valley.bold-bold.otf",
  variable: "--font-astron-valley",
  display: "swap",
});

const xeonicKedua = localFont({
  src: "../public/fonts/xeonic.kedua.ttf",
  variable: "--font-xeonic",
  display: "swap",
});

const t012 = localFont({
  src: "../public/fonts/T-012.woff2",
  variable: "--font-t012",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Webcalibur",
  description: "Arthur Le D'Hervé - Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${astronValley.variable} ${xeonicKedua.variable} ${t012.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}