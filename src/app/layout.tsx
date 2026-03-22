import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "LiftKit App",
  description: "LiftKit demo",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}