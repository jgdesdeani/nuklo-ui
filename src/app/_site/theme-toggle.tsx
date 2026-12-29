"use client";

import { MoonIcon, SunIcon } from "lucide-react";
import { Button } from "@/registry/free/atoms/button";

export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const isDark = root.classList.contains("dark")
      || (!root.classList.contains("light") && window.matchMedia("(prefers-color-scheme: dark)").matches);
    root.classList.toggle("dark", !isDark);
    root.classList.toggle("light", isDark);
    try {
      localStorage.setItem("nuklo-theme", isDark ? "light" : "dark");
    } catch {
      // Storage can be blocked. The choice then lasts until the page reloads.
    }
  }

  return (
    <Button variant="outline" size="icon" aria-label="Switch between light and dark" onClick={toggle} className="rounded-full">
      <SunIcon aria-hidden="true" className="show-in-dark size-4" />
      <MoonIcon aria-hidden="true" className="show-in-light size-4" />
    </Button>
  );
}
