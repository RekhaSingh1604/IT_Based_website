"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Solutions", href: "#solutions" },
  { name: "Technologies", href: "#technologies" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-white/[0.08] bg-[#05070d]/80 backdrop-blur-2xl"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6">
        <nav className="flex h-[76px] items-center justify-between">

          {/* Logo */}
          <Link href="#home" className="flex items-center gap-3">
            <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 shadow-lg shadow-blue-500/20">
              <span className="text-lg font-black text-white">R</span>
            </div>

            <div>
              <span className="text-[17px] font-bold tracking-tight text-white">
                More
              </span>

              <span className="ml-1 text-[17px] font-medium text-slate-500">
                TECH
              </span>
            </div>
          </Link>

          {/* Desktop */}
          <div className="hidden items-center gap-7 lg:flex">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-[13px] font-medium text-slate-400 transition-colors hover:text-white"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <Link
            href="#contact"
            className="hidden rounded-xl border border-blue-400/20 bg-blue-500/10 px-4 py-2.5 text-sm font-semibold text-blue-300 transition hover:bg-blue-500/20 lg:flex"
          >
            Start a Project
          </Link>

          {/* Mobile */}
          <button
            onClick={() => setOpen(!open)}
            className="rounded-lg border border-white/10 p-2 text-white lg:hidden"
            aria-label="Toggle navigation"
          >
            {open ? "✕" : "☰"}
          </button>
        </nav>

        {/* Mobile menu */}
        {open && (
          <div className="border-t border-white/[0.08] bg-[#05070d]/95 py-5 lg:hidden">
            <div className="flex flex-col gap-2">
              {links.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white"
                >
                  {link.name}
                </Link>
              ))}

              <Link
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-3 rounded-xl bg-blue-600 px-4 py-3 text-center text-sm font-semibold text-white"
              >
                Start a Project
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}