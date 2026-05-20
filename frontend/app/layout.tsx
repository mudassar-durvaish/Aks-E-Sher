import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aks-e-Shehr | اکس-ے-شہر | Crisis Intelligence System",
  description:
    "AI-powered urban crisis detection and response orchestration for Lahore — #AISeekho2026 Challenge 3",
  keywords: ["crisis intelligence", "AI", "Lahore", "flood response", "emergency"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🏙️</text></svg>" />
      </head>
      <body className="h-screen overflow-hidden bg-[#0a0a0f]">{children}</body>
    </html>
  );
}
