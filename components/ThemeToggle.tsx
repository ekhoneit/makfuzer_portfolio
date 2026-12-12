"use client";
import { Moon, Sun } from "lucide-react";

/** Dark (default) ⇄ light. Icons switch via CSS ([.light_&]), so there's no hydration mismatch. */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  const toggle = () => {
    const light = document.documentElement.classList.toggle("light");
    try {
      localStorage.setItem("mr-theme", light ? "light" : "dark");
    } catch {}
  };
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle light mode"
      title="Toggle theme"
      className={`grid h-10 w-10 place-items-center rounded-full border border-line text-fg/80 transition hover:border-gold/50 hover:text-gold ${className}`}
    >
      <Sun size={16} className="[.light_&]:hidden" />
      <Moon size={16} className="hidden [.light_&]:block" />
    </button>
  );
}
