"use client";
import { SunIcon, MoonIcon } from "@heroicons/react/24/solid";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { theme, systemTheme, resolvedTheme, setTheme } = useTheme();
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // // Логирование для отладки
  // useEffect(() => {
  //   if (mounted) {
  //     console.log("systemTheme:", systemTheme);
  //     console.log("resolvedTheme:", resolvedTheme);
  //     console.log("theme:", theme);
  //   }
  // }, [systemTheme, resolvedTheme, theme, mounted]);

  // Установка темы на основе systemTheme только при первой загрузке
  useEffect(() => {
    if (mounted && isInitialLoad && systemTheme) {
      // localStorage.removeItem("theme");
      setTheme(systemTheme);
      // localStorage.setItem("theme", systemTheme);
      setIsInitialLoad(false);
    }
  }, [systemTheme, isInitialLoad, setTheme, mounted]);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  if (!mounted) {
    return (
      <button
        type="button"
        className="cursor-not-allowed rounded-md border-2 border-gray-400 p-1.5 opacity-50"
        aria-label="Загрузка переключателя темы"
        disabled
      >
        <SunIcon className="h-4 w-4 text-gray-400" />
      </button>
    );
  }

  return (
    <button
      type="button"
      className="ml-2 max-w-fit cursor-pointer rounded-md border border-yellow-400 p-1 transition-colors duration-150 hover:bg-gray-500 active:bg-gray-600 dark:hover:bg-gray-500 dark:active:bg-gray-600"
      title="Toggle Theme"
      aria-label="Toggle theme"
      onClick={toggleTheme}
    >
      <SunIcon className="h-4 w-4 text-yellow-400 dark:hidden" />
      <MoonIcon className="hidden h-4 w-4 text-yellow-400 dark:block" />
    </button>
  );
}
