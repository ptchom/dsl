import { GoogleAnalytics } from "@next/third-parties/google";
import { Metadata, Viewport } from "next";
import { Roboto } from "next/font/google";
import { ReactNode } from "react";

import { googleAnalyticsDSL } from "@/app/_config_/config";
import { Footer } from "@/app/components/entities/footer";
import { Navbar } from "@/app/components/features/navbar/nav-bar";

import ThemeProvider from "./_lib_/theme/theme-provider";

import "./globals.css";

// Configure Roboto font with optimized loading
const roboto = Roboto({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-roboto",
});

// Viewport configuration
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="ru" className={roboto.variable} suppressHydrationWarning>
      <body className="bg-gradient-custom flex min-h-screen flex-col antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-blue-600 focus:p-1 focus:text-white"
          >
            Skip to content
          </a>

          {/* Header area with navigation */}
          <Navbar />

          {/* Main content */}
          <main
            id="main-content"
            // className="bg-white dark:bg-[#191919] text-[#37352f] dark:text-[#ffffffcf]"
            className="container mx-auto mt-12 flex-grow px-0 py-1 sm:px-6 lg:px-8"
          >
            {children}
          </main>
          {/* Simple footer */}
          <Footer />
        </ThemeProvider>
        {/* Accessibility skip link */}
      </body>
      <GoogleAnalytics gaId={googleAnalyticsDSL} />
    </html>
  );
}

// Metadata configuration
export const metadata: Metadata = {
  metadataBase: new URL("https://dsl.by"),
  title: {
    template: "%s | онлайн",
    default: "Бесплатные компьютерные курсы | Обучение для всех",
  },
  description:
    "Онлайн-курсы по программированию, веб-разработке, дизайну и IT. Обучение для всех! - DSL.BY",
  keywords: [
    "бесплатные курсы",
    "онлайн-обучение",
    "программирование",
    "веб-разработка",
    "дизайн",
    "IT-образование",
  ],
  authors: [{ name: "DSL.BY - Команда Digital Smart Learning" }],
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  openGraph: {
    type: "website",
    title: "Бесплатные компьютерные курсы | DSL.BY",
    description:
      "Образовательная платформа с бесплатными курсами по программированию, дизайну и IT. Учись бесплатно и развивай свои навыки!",
    siteName: "Компьютерные курсы",
    images: ["/images/front-default.png"],
  },
};
