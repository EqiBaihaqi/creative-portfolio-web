"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { profileData } from "@/data/profile";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#151426]/80 backdrop-blur-md"
    >
      <div className="mx-auto flex h-[64px] w-full max-w-6xl items-center justify-between px-4 sm:h-[72px] sm:px-6 lg:px-8">
        <a
          href="#"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 text-sm font-medium text-[#f2efe9] transition-opacity hover:opacity-85"
        >
          <span className="font-mono text-base font-bold tracking-tight text-[#d6c7b2]">
            {profileData.monogram}
          </span>
          <span className="text-[#f2efe9]/90">
            {profileData.name}
          </span>
        </a>

        <nav aria-label="Primary navigation" className="flex items-center gap-3 sm:gap-7">
          <ul className="hidden items-center gap-6 md:flex">
            {profileData.navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-xs font-medium text-[#9c968d] transition-colors hover:text-[#f2efe9]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href={profileData.secondaryCta.href}
            className="rounded-full bg-[#f2efe9] px-3.5 py-2 text-xs font-semibold text-[#121210] transition-transform hover:scale-[1.03] active:scale-[0.98] sm:px-4"
          >
            {profileData.secondaryCta.label}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#f2efe9] transition-colors hover:border-white/30 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </nav>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-white/10 bg-[#151426]/95 backdrop-blur-lg md:hidden"
          >
            <ul className="flex flex-col px-4 py-3">
              {profileData.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl px-3 py-2.5 text-sm font-medium text-[#f2efe9]/90 transition-colors hover:bg-white/5 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
