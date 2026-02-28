import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Banua Realty Media",
  description: "Portal iklan properti terbaik di Banjarmasin dan Banjarbaru",
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#0B1F3B",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${inter.className} antialiased bg-slate-50 text-slate-900 pb-20 md:pb-0`}>
        {children}
      </body>
    </html>
  );
}
