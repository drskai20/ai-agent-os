"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button type="button" className="btn" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>
      <Sun aria-hidden size={18} className="hidden dark:block" />
      <Moon aria-hidden size={18} className="dark:hidden" />
      <span className="sr-only">Switch light or dark</span>
    </button>
  );
}
