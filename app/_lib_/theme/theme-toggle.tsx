"use client";

import { SunIcon, MoonIcon } from "@heroicons/react/24/solid";
import { useTheme } from "next-themes";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <button
      type="button"
      className="hover:bg-hover-background active:bg-active-background ml-2 max-w-fit cursor-pointer rounded-md border border-yellow-400 p-1.5 [transition:background_20ms_ease-in,_color_0.15s]"
      title="Dev Test - Toggle Theme Doesn't Work"
      aria-label="Toggle theme"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
    >
      <SunIcon className="h-4 w-4 text-yellow-400 dark:hidden" />
      <MoonIcon className="hidden h-4 w-4 text-yellow-400 dark:block" />
    </button>
  );
}
