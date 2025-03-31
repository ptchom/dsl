"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function useThemeLogger() {
  const { theme, systemTheme, setTheme } = useTheme();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted) {
      console.log("Текущая тема:", theme);
      console.log("Системная тема:", systemTheme);
    }
  }, [theme, systemTheme, isMounted]);

  // Возвращаем значения темы и функцию для её изменения
  return {
    theme,
    systemTheme,
    setTheme,
    isMounted,
    logTheme: () => console.log({ currentTheme: theme, systemTheme }),
  };
}
