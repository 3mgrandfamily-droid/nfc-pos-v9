import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import React from "react"; // Ye line laazmi add karein

// Hum @/ use karenge taake dots ka chakkar hi khatam ho jaye
import { StoreProvider } from "@/context/StoreContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "NFC POS System",
  description: "Smart Inventory and Sales Management",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}