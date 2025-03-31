"use client";
import {
  ThemeProvider as NextThemesProvider,
  ThemeProviderProps,
} from "next-themes";
import { ReactNode } from "react";

interface Props extends ThemeProviderProps {
  children: ReactNode;
}

export default function ThemeProvider({ children, ...props }: Props) {
  return (
    <NextThemesProvider
      {...props}
      attribute="class"
      defaultTheme="system"
      enableSystem
    >
      {children}
    </NextThemesProvider>
  );
}
