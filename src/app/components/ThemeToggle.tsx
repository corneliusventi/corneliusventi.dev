"use client";

import React, { useSyncExternalStore } from "react";

type Theme = "light" | "dark";

// The "dark" class on <html> is the source of truth. The inline script in
// layout.tsx sets it before hydration.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["class"] });
  return () => observer.disconnect();
}

function getTheme(): Theme {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

export function ThemeToggle() {
  // The theme is unknown on the server
  const theme = useSyncExternalStore<Theme | null>(
    subscribe,
    getTheme,
    () => null,
  );

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  // Prevent hydration mismatch
  if (!theme) {
    return (
      <button className="text-xs font-mono uppercase tracking-widest text-zinc-400 invisible">
        Loading
      </button>
    );
  }

  return (
    <button
      onClick={toggleTheme}
      className="text-xs font-mono uppercase tracking-widest text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors flex items-center gap-2 cursor-pointer py-1"
      aria-label="Toggle dark mode"
    >
      {theme === "light" ? "Dark Mode" : "Light Mode"}
    </button>
  );
}
