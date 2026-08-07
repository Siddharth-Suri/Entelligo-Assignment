import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "User Directory",
  description: "A simple user directory built with Next.js, TypeScript, Tailwind CSS, and shadcn/ui."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
