"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useScrolled } from "@/hooks/useScrolled";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/security", label: "Security" },
  { href: "/for-legal", label: "For Legal" },
  { href: "/about", label: "About" },
];

export function Nav() {
  const scrolled = useScrolled(20);
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 h-16 transition-all duration-300",
          scrolled
            ? "bg-surface/80 backdrop-blur-md border-b border-[#262626]"
            : "bg-transparent border-b border-transparent"
        )}
      >
        <div className="max-w-[1180px] mx-auto px-6 h-full flex items-center justify-between">
          <Link href="/" className="font-mono text-[19px] tracking-tight text-white">
            Veri0x
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-3 py-2 rounded text-sm transition-colors",
                  pathname === link.href ? "text-white" : "text-text-3 hover:text-white"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/waitlist"
              className="inline-flex items-center gap-2 px-4 py-2 rounded text-sm font-medium bg-veri-accent text-white hover:bg-veri-accent-700 transition-colors"
            >
              Request Demo →
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden flex items-center justify-center w-10 h-10 rounded text-white"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="fixed inset-0 top-16 z-40 bg-surface/97 backdrop-blur-md border-b border-[#262626] flex flex-col px-8 py-6 gap-1 md:hidden">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="py-3 text-base text-text-2 border-b border-[#1a1a1a] last:border-0 hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/waitlist"
            className="mt-4 flex justify-center items-center px-4 py-3 rounded text-sm font-medium bg-veri-accent text-white hover:bg-veri-accent-700 transition-colors"
          >
            Request Demo →
          </Link>
        </div>
      )}
    </>
  );
}
