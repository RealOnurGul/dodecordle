import type { Metadata } from "next";
import "./globals.css";
import { GameProvider } from "@/lib/context/GameContext";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  title: { default: 'Dodecordle - Solve 12 Wordles at Once', template: '%s | Dodecordle' },
  description: 'A word puzzle game where you solve 12 Wordle puzzles simultaneously',
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <GameProvider>{children}</GameProvider>
        <Analytics />
      </body>
    </html>
  );
}

