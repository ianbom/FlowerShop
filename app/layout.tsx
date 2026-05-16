import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WebFlorist",
  description:
    "Fresh flower bouquets, daily flowers, and special occasion arrangements.",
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
