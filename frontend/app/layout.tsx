import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sentryn",
  description: "Agentic economy dashboard for Arc"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

