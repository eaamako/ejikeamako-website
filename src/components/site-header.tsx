"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Menu, Moon, Sun, X } from "lucide-react";
import { navItems } from "@/lib/site-data";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = navItems.map((item) => (
    <Link
      key={item.href}
      href={item.href}
      className="nav-link"
      onClick={() => setOpen(false)}
      aria-current={pathname === item.href || pathname.startsWith(`${item.href}/`) ? "page" : undefined}
    >
      {item.label}
    </Link>
  ));

  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="brand">
          Ejikeme Amako
        </Link>
        <nav className="nav-desktop" aria-label="Main">
          {links}
        </nav>
        <ThemeToggle />
        <button
          type="button"
          className="icon-btn menu-btn"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" className="nav-mobile px-5" aria-label="Main">
          {links}
        </nav>
      )}
    </header>
  );
}

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = mounted && resolvedTheme === "dark";
  const label = dark ? "Switch to light theme" : "Switch to dark theme";

  return (
    <button type="button" className="icon-btn" aria-label={label} title={label} onClick={() => setTheme(dark ? "light" : "dark")}>
      {dark ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
}
