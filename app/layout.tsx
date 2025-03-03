import { Roboto } from "next/font/google"; // Подключаем шрифт Roboto

import { ReactNode } from "react";

import type { Metadata } from "next";
import "./globals.css";

const roboto = Roboto({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Digital Smart Learning: Build Yourself\n",
  description: "Digital Smart Learning: Build Yourself\n",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${roboto.className} bg-gradient-custom flex min-h-screen items-center justify-center p-4 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
