import { SunIcon, MoonIcon } from "@heroicons/react/24/solid";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { theme, systemTheme, resolvedTheme, setTheme } = useTheme();
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  // Log systemTheme and resolvedTheme to the console - debugging
  /*  useEffect(() => {
    console.log("systemTheme:", systemTheme);
    console.log("resolvedTheme:", resolvedTheme);
  }, [systemTheme, resolvedTheme]);*/
  // !!! debugging!!!

  // Set initial theme based on systemTheme only on first load
  useEffect(() => {
    if (isInitialLoad && systemTheme) {
      // Ensure systemTheme is defined
      setTheme(systemTheme); // Set to "light" or "dark" based on system
      setIsInitialLoad(false); // Mark initial load as complete
    }
  }, [systemTheme, isInitialLoad, setTheme]); // Dependencies include systemTheme

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <button
      type="button"
      className="ml-2 max-w-fit cursor-pointer rounded-md border border-yellow-400 p-1 transition-colors duration-150 hover:bg-gray-100 active:bg-gray-200 dark:hover:bg-gray-800 dark:active:bg-gray-700"
      title="Toggle Theme"
      aria-label="Toggle theme"
      onClick={toggleTheme}
    >
      <SunIcon className="h-4 w-4 text-yellow-400 dark:hidden" />
      <MoonIcon className="hidden h-4 w-4 text-yellow-400 dark:block" />
    </button>
  );
}
