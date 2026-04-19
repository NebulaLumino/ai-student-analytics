import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Student Analytics Dashboard",
  description: "AI-powered student performance analytics for educators",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
