import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "A/B Test Pricing Pages With One Click | SaaS Pricing Converter",
  description: "Generate multiple pricing page variants with different psychological triggers, anchoring strategies, and layouts. Track conversion rates automatically."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="6fec9a47-b7e4-48cc-9436-08e04dcbbed1"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
