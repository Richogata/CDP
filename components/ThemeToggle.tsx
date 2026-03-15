"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const isDark = theme !== "light";

  return (
    <button
      type="button"
      className="rounded-full border border-white/20 p-2 transition hover:border-brand-electric"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label="Basculer le theme"
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}