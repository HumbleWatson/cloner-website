"use client";

import { useEffect, useState } from "react";
import { LogoIcon, StoreIcon } from "@/components/icons";
import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "On Track", href: "/on-track" },
  { label: "Off Track", href: "/off-track" },
  { label: "Calendar", href: "/calendar" },
];

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navTheme = scrolled ? "dark" : "light";

  return (
    <>
      <nav
        data-nav-theme={navTheme}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 transition-all duration-1000"
        style={{ transitionTimingFunction: "cubic-bezier(0.65, 0.05, 0, 1)" }}
      >
        <Link href="/" className="w-[8.2rem] text-current" data-nav-group="brand">
          <div
            className="transition-all duration-1000"
            style={{ color: navTheme === "light" ? "#8a8a8a" : "#101400" }}
          >
            <LogoIcon className="w-full h-auto" />
          </div>
        </Link>

        <div className="flex items-center gap-4" data-nav-group="btns">
          <Link
            href="https://store.landonorris.com/"
            target="_blank"
            className="flex items-center gap-2 rounded-full border border-current px-4 py-2 text-sm transition-all duration-1000 hover:bg-white/10"
          >
            <div className="w-4 h-4">
              <StoreIcon />
            </div>
            <span className="text-xs font-medium uppercase tracking-wide">Store</span>
          </Link>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex items-center justify-center w-10 h-10 rounded-full border transition-all duration-1000"
            style={{
              borderColor: navTheme === "light" ? "#ffffff" : "#101400",
              backgroundColor: "transparent",
            }}
            aria-label="Open / Close Menu"
          >
            <div className="w-5 h-5 flex flex-col justify-center gap-1">
              <span
                className={`block h-0.5 w-full bg-current transition-all duration-500 ${menuOpen ? "rotate-45 translate-y-1.5" : ""}`}
              />
              <span
                className={`block h-0.5 w-full bg-current transition-all duration-500 ${menuOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`block h-0.5 w-full bg-current transition-all duration-500 ${menuOpen ? "-rotate-45 -translate-y-1.5" : ""}`}
              />
            </div>
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-[#101400] text-white flex flex-col items-center justify-center">
          <nav className="flex flex-col items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-4xl font-medium tracking-tight hover:text-[#d2ff00] transition-colors duration-500"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
