import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nova v01",
  description: "Next.js App Router starter without Tailwind",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
