import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MetaGen — AI Meta Tag Generator",
  description: "Generate SEO-optimized meta titles and descriptions from any URL.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
