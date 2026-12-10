"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { Menu, X } from "lucide-react";
import { profileData } from "@/data/profile";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sectionIds = [
      ...profileData.navLinks.map((link) => link.href.replace("#", "")),
      profileData.secondaryCta.href.replace("#", ""),
    ];

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const updateActiveSection = () => {
      const scrollTop = window.scrollY;
      const viewportHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      // Clear highlight when at the top hero area
      if (scrollTop < 220) {
        setActiveHref("");
        return;
      }

      // Highlight contact when scrolled to the bottom of the page
      if (scrollTop + viewportHeight >= docHeight - 80) {
        setActiveHref(profileData.secondaryCta.href);
        return;
      }

      const probeY = scrollTop + viewportHeight * 0.35;
      let currentId = "";

      for (const el of elements) {
        if (el.offsetTop <= probeY) {
          currentId = el.id;
        }
      }

      setActiveHref(currentId ? `#${currentId}` : "");
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  const isContactActive = activeHref === profileData.secondaryCta.href;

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
          onClick={() => {
            setMobileOpen(false);
            setActiveHref("");
          }}
          className="flex items-center gap-2.5 text-sm font-medium text-[#f2efe9] transition-opacity hover:opacity-85"
        >
          <span className="font-mono text-base font-bold tracking-tight text-[#d6c7b2]">
            {profileData.monogram}
          </span>
          <span className="text-[#f2efe9]/90">{profileData.name}</span>
        </a>

        <nav aria-label="Primary navigation" className="flex items-center gap-2.5 sm:gap-5">
          {/* Desktop Links with Animated Active Highlight */}
          <ul className="hidden items-center gap-1.5 md:flex">
            {profileData.navLinks.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setActiveHref(link.href)}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative inline-flex items-center rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      isActive
                        ? "text-[#f2efe9]"
                        : "text-[#9c968d] hover:text-[#f2efe9]"
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="navbar-active-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 -z-10 rounded-full border border-[#d6c7b2]/35 bg-[#d6c7b2]/15"
                      />
                    ) : null}
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href={profileData.secondaryCta.href}
            onClick={() => {
              setMobileOpen(false);
              setActiveHref(profileData.secondaryCta.href);
            }}
            aria-current={isContactActive ? "location" : undefined}
            className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-all hover:scale-[1.03] active:scale-[0.98] sm:px-4 ${
              isContactActive
                ? "bg-[#d6c7b2] text-[#121210] ring-2 ring-[#d6c7b2]/40"
                : "bg-[#f2efe9] text-[#121210]"
            }`}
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

      {/* Scroll Progress Indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-[2px] w-full origin-left bg-gradient-to-r from-[#d6c7b2]/40 via-[#d6c7b2] to-[#f472b6]/80"
      />

      {/* Mobile Navigation Drawer with Active Section Highlight */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-white/10 bg-[#151426]/95 backdrop-blur-lg md:hidden"
          >
            <ul className="flex flex-col gap-1 px-4 py-3">
              {profileData.navLinks.map((link) => {
                const isActive = activeHref === link.href;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => {
                        setActiveHref(link.href);
                        setMobileOpen(false);
                      }}
                      aria-current={isActive ? "location" : undefined}
                      className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? "border border-[#d6c7b2]/30 bg-[#d6c7b2]/15 text-[#f2efe9]"
                          : "text-[#9c968d] hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive ? (
                        <span className="h-2 w-2 rounded-full bg-[#d6c7b2]" />
                      ) : null}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
