"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { brand, navLinks } from "@/data/landingContent";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="section-shell pt-4">
        <nav className="glass rounded-3xl shadow-glass-soft">
          <div className="flex items-center justify-between px-4 py-3 md:px-6">
            <Link href="#top" className="focus-ring flex items-center gap-3 rounded-xl">
              <Image src={brand.logoPath} alt={`${brand.name} logo`} width={40} height={40} />
              <div className="leading-tight">
                <p className="text-sm font-semibold text-brand-ink">{brand.name}</p>
                <p className="text-xs text-brand-slate">Karachi Residential Solar</p>
              </div>
            </Link>

            <div className="hidden items-center gap-6 md:flex">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="focus-ring rounded-md text-sm font-medium text-brand-ink transition-colors duration-300 ease-spring hover:text-brand-navy"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <Link
                href={brand.callLink}
                className="focus-ring hidden rounded-full bg-brand-gold px-4 py-2 text-sm font-semibold text-brand-ink transition-transform duration-300 ease-spring hover:-translate-y-0.5 md:inline-flex"
              >
                Call Now
              </Link>
              <button
                type="button"
                aria-label="Toggle menu"
                onClick={() => setOpen((prev) => !prev)}
                className="focus-ring inline-flex rounded-xl border border-slate-200 bg-white/80 p-2 text-brand-ink md:hidden"
              >
                <span className="block h-4 w-4">≡</span>
              </button>
            </div>
          </div>

          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-2 border-t border-slate-200 px-4 py-3 md:hidden"
              >
                {navLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="focus-ring block rounded-lg px-2 py-1.5 text-sm font-medium text-brand-ink"
                  >
                    {item.label}
                  </Link>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </div>
    </header>
  );
}
