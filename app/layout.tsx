import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fountain Social Media Content",
  description: "Key information for Fountain's social media team",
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

