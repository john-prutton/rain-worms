"use client"

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { PlayerContext } from "@/lib/context";
import { useState } from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [playerName, setPlayerName] = useState<string | null>(null);

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-800`}
      >
        <PlayerContext.Provider value={{ playerName, setPlayerName }}>
          {children}
        </PlayerContext.Provider>
      </body>
    </html>
  );
}
