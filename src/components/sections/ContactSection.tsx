"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Check,
  Clapperboard,
  Copy,
  Film,
  Mail,
  MapPin,
} from "lucide-react";
import { profileData } from "@/data/profile";

export function ContactSection() {
  const { contact, monogram, name } = profileData;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in some contexts; ignore silently.
    }
  };

  return (
    <footer id="contact" className="scroll-mt-24 space-y-12 pb-8 pt-4">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        {/* Left: Heading + Highlighted Instagram & TikTok */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-8"
        >
          <div className="space-y-3">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#d6c7b2]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#d6c7b2]" />
              {contact.eyebrow}
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-[#f2efe9] sm:text-4xl">
              {contact.heading}
            </h2>
            <p className="max-w-lg text-sm leading-relaxed text-[#9c968d] sm:text-base">
              {contact.subheading}
            </p>
          </div>

          {/* Highlighted Social Platforms: Instagram & TikTok */}
          <div className="space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
              Featured Channels
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {contact.highlightedSocials.map((social) => {
                const isInstagram = social.platform.toLowerCase() === "instagram";
                return (
                  <motion.a
                    key={social.platform}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className={`group relative flex flex-col justify-between gap-4 overflow-hidden rounded-[20px] border p-5 transition-colors ${
                      isInstagram
                        ? "border-[#d6c7b2]/25 bg-gradient-to-br from-[#d6c7b2]/10 via-[#1a1917] to-[#121210] hover:border-[#d6c7b2]/55"
                        : "border-[#f2efe9]/15 bg-gradient-to-br from-[#f2efe9]/8 via-[#1a1917] to-[#121210] hover:border-[#d6c7b2]/50"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-1 text-[11px] font-medium ${
                          isInstagram
                            ? "border-[#d6c7b2]/30 bg-[#d6c7b2]/15 text-[#f2efe9]"
                            : "border-[#f2efe9]/20 bg-[#f2efe9]/10 text-[#f2efe9]"
                        }`}
                      >
                        {isInstagram ? (
                          <Clapperboard className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <Film className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        {social.platform}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-zinc-400 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="space-y-1">
                      <p className="text-lg font-semibold tracking-tight text-white">
                        {social.handle}
                      </p>
                      <p className="text-xs leading-relaxed text-zinc-400">
                        {social.description}
                      </p>
                    </div>
                  </motion.a>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Right: Direct Contact Details Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-6 rounded-[24px] border border-[#f2efe9]/10 bg-[#1a1917] p-6 sm:p-8"
        >
          <div className="space-y-5">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#9c968d]">
              Direct Contact
            </p>

            {/* Email with copy button */}
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#f2efe9]/10 bg-[#121210] p-4">
              <a
                href={`mailto:${contact.email}`}
                className="flex min-w-0 items-center gap-3 text-sm font-medium text-[#f2efe9] transition-colors hover:text-[#d6c7b2]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#d6c7b2]/15 text-[#d6c7b2]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="truncate">{contact.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-medium text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Location */}
            <div className="flex items-center gap-3 rounded-2xl border border-[#f2efe9]/10 bg-[#121210] p-4 text-sm text-[#f2efe9]">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f2efe9]/5 text-[#d6c7b2]">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-[#9c968d]">
                  Location
                </span>
                <span className="block truncate font-medium">
                  {contact.location}
                </span>
              </div>
            </div>
          </div>

          {/* LinkedIn & GitHub */}
          <div className="space-y-3 border-t border-[#f2efe9]/10 pt-5">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#9c968d]">
              Elsewhere
            </p>
            <div className="flex flex-wrap gap-2.5">
              {contact.professionalLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#f2efe9]/15 bg-[#f2efe9]/5 px-4 py-2 text-xs font-medium text-[#f2efe9] transition-colors hover:border-[#d6c7b2]/60 hover:bg-[#d6c7b2]/15"
                >
                  <span>{link.label}</span>
                  <span className="hidden text-zinc-500 sm:inline">
                    &middot; {link.displayValue}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2">
          <span className="font-mono font-bold text-zinc-300">{monogram}</span>
          <span>&middot;</span>
          <span>{name}</span>
        </div>
        <p>&copy; 2026 {name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
