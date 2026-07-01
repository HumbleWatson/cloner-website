import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "2025 McLaren Formula 1 Driver — Lando Norris",
  description:
    "Official hub for British racing star Lando Norris: breaking news, 2025 race wins, exclusive merch, videos and behind-the-scenes access.",
  openGraph: {
    title: "2025 McLaren Formula 1 Driver — Lando Norris",
    description:
      "Official hub for British racing star Lando Norris: breaking news, 2025 race wins, exclusive merch, videos and behind-the-scenes access.",
    images: [
      {
        url: "https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/68eb91477bcf3ee7d055ab45_lando-OpenGraph.webp",
        width: 1200,
        height: 630,
      },
    ],
  },
  icons: {
    icon: "https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/67b5a0969616f526f020ec0e_ln-favicon.png",
    apple:
      "https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/67b5a098cbef46b41e40dfd2_ln-webclip.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
