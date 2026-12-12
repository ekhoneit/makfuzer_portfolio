"use client";
import { useEffect, useState } from "react";
import { Menu, X, CalendarDays } from "lucide-react";
import ThemeToggle from "../ThemeToggle";
import { initialsOf } from "./Portrait";

export type NavLink = { href: string; label: string };

export default function Navbar({ name, links, ctaHref }: { name: string; links: NavLink[]; ctaHref: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach((l) => {
      const el = document.querySelector(l.href);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, [links]);

  const external = ctaHref.startsWith("http");

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-line bg-bg/80 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <nav className="container flex h-[72px] items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-3" aria-label="Back to top">
          <span className="grid h-10 w-10 place-items-center rounded-full border border-gold/60 font-display text-sm font-bold text-gold">
            {initialsOf(name)}
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="block font-display text-[15px] font-semibold">{name}</span>
            <span className="block text-[10px] uppercase tracking-[0.25em] text-muted">Managing Director</span>
          </span>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`relative py-2 text-[13.5px] font-medium transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-gold after:transition-transform ${
                  active === l.href ? "text-gold after:scale-x-100" : "text-fg/70 after:scale-x-0 hover:text-fg"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <a
            href={ctaHref}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="btn-gold hidden h-10 px-5 text-[13px] sm:inline-flex"
          >
            <CalendarDays size={15} /> Let&apos;s talk
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full border border-line lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-line bg-bg/95 backdrop-blur-xl lg:hidden">
          <div className="container grid gap-1 py-4">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 text-sm text-fg/90 hover:bg-ink/5">
                {l.label}
              </a>
            ))}
            <a href={ctaHref} onClick={() => setOpen(false)} className="btn-gold mt-2">
              <CalendarDays size={15} /> Let&apos;s talk
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
