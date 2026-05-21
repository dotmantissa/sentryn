import "../styles/globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sentryn",
  description: "Autonomous AI agent payments on Arc with Circle"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="page-shell">{children}</body>
    </html>
  );
}
