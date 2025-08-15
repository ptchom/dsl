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
      enableSystem
      defaultTheme="system"
      themes={["light", "dark"]}
      attribute={["class", "data-mode"]}
      storageKey="theme"
      disableTransitionOnChange={false}
    >
      {children}
    </NextThemesProvider>
  );
}
