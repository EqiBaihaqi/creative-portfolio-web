"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight, Camera } from "lucide-react";
import { profileData } from "@/data/profile";

export function HeroSection() {
  return (
    <section
      aria-label="Introduction"
      className="relative isolate overflow-hidden border-b border-white/10"
    >
      {/* Colorful ambient studio lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_50%_42%,rgba(244,114,182,0.16),rgba(139,92,246,0.14)_45%,transparent_75%)]"
      />

      {/* Subtle kinetic arc motif */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 720"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
        preserveAspectRatio="xMidYMid slice"
      >
        <circle
          cx="600"
          cy="380"
          r="270"
          stroke="#d6c7b2"
          strokeOpacity="0.25"
          strokeDasharray="4 8"
        />
        <circle
          cx="600"
          cy="380"
          r="390"
          stroke="#f2efe9"
          strokeOpacity="0.1"
        />
      </svg>

      <div className="relative mx-auto flex min-h-[calc(100svh-64px)] w-full max-w-6xl flex-col justify-between px-4 pb-8 pt-5 sm:min-h-[calc(100svh-72px)] sm:px-6 sm:pb-10 sm:pt-8 lg:px-8 lg:pb-12">
        {/* Oversized Editorial Name */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 text-center"
        >
          <h1 className="select-none text-[clamp(2.9rem,11.2vw,7.75rem)] font-black uppercase leading-[0.9] tracking-[-0.04em] text-[#f2efe9]">
            {profileData.name}
          </h1>
        </motion.div>

        {/* Center Portrait + Annotated Callouts */}
        <div className="relative my-6 flex flex-1 items-center justify-center md:my-2">
          {/* Desktop Floating Callouts */}
          <div className="pointer-events-none hidden md:block">
            {profileData.callouts.map((callout, index) => (
              <motion.div
                key={callout.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.25 + index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`absolute z-20 flex items-center gap-3 ${callout.positionClass}`}
              >
                {callout.arrowDirection === "left" ? (
                  <svg
                    width="64"
                    height="26"
                    viewBox="0 0 64 26"
                    fill="none"
                    aria-hidden="true"
                    className="shrink-0 text-[#d6c7b2]/80"
                  >
                    <path
                      d="M62 12C44 4 22 4 4 16"
                      stroke="currentColor"
                      strokeWidth="1.25"
                      strokeLinecap="round"
                    />
                    <path
                      d="M9 11L3.5 16.5L10.5 18.5"
                      stroke="currentColor"
                      strokeWidth="1.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : null}

                <div
                  className={
                    callout.arrowDirection === "right"
                      ? "text-right"
                      : "text-left"
                  }
                >
                  <span className="block text-[11px] italic tracking-wide text-[#d6c7b2]/70">
                    {callout.label}
                  </span>
                  <span className="block text-sm font-medium italic text-[#f2efe9]/95">
                    {callout.caption}
                  </span>
                </div>

                {callout.arrowDirection === "right" ? (
                  <svg
                    width="64"
                    height="26"
                    viewBox="0 0 64 26"
                    fill="none"
                    aria-hidden="true"
                    className="shrink-0 text-[#d6c7b2]/80"
                  >
                    <path
                      d="M2 12C20 4 42 4 60 16"
                      stroke="currentColor"
                      strokeWidth="1.25"
                      strokeLinecap="round"
                    />
                    <path
                      d="M55 11L60.5 16.5L53.5 18.5"
                      stroke="currentColor"
                      strokeWidth="1.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : null}
              </motion.div>
            ))}
          </div>

          {/* Portrait Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 aspect-[3/4] w-full max-w-[260px] overflow-hidden rounded-[24px] bg-gradient-to-b from-[#23211e] via-[#1a1917] to-[#121210] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)] sm:max-w-[340px]"
          >
            {profileData.portraitUrl ? (
              <Image
                src={profileData.portraitUrl}
                alt={profileData.portraitAlt}
                fill
                priority
                sizes="(max-width: 640px) 300px, 340px"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#f2efe9]/15 bg-[#f2efe9]/5 text-[#d6c7b2]">
                  <Camera className="h-6 w-6" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-[#f2efe9]">
                    Your Portrait Photo
                  </p>
                  <p className="text-xs leading-relaxed text-[#9c968d]">
                    Add your photo to{" "}
                    <code className="rounded bg-[#f2efe9]/10 px-1.5 py-0.5 font-mono text-[11px] text-[#f2efe9]">
                      public/images/me.png
                    </code>
                    .
                  </p>
                </div>
              </div>
            )}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 shadow-[inset_0_0_40px_10px_#121210]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121210]/75 via-transparent to-transparent"
            />
          </motion.div>
        </div>

        {/* Mobile Callouts Summary */}
        <div className="mb-6 grid grid-cols-2 gap-2 md:hidden">
          {profileData.callouts.map((callout) => (
            <div
              key={callout.id}
              className="rounded-xl border border-[#f2efe9]/10 bg-[#1a1917]/80 px-3 py-2"
            >
              <span className="block text-[10px] italic text-[#d6c7b2]/70">
                {callout.label}
              </span>
              <span className="block text-xs font-medium italic text-[#f2efe9]/90">
                {callout.caption}
              </span>
            </div>
          ))}
        </div>

        {/* Bottom-Left Introduction + CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-20 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-md space-y-3">
            <p className="text-xs font-medium text-[#d6c7b2] sm:text-sm">
              <span className="font-semibold text-xl text-[#f2efe9]">
                {profileData.role}
              </span>
              <span className="mx-2 text-[#9c968d]">&middot;</span>
              <span className="text-[#9c968d]">{profileData.location}</span>
            </p>
            <p className="text-sm leading-relaxed text-[#f2efe9]/90 sm:text-base">
              {profileData.intro}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={profileData.primaryCta.href}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#f2efe9] px-5 py-2.5 text-xs font-semibold text-[#121210] transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              <span>{profileData.primaryCta.label}</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={profileData.secondaryCta.href}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#d6c7b2]/35 bg-[#1a1917]/80 px-5 py-2.5 text-xs font-semibold text-[#f2efe9] backdrop-blur-sm transition-colors hover:border-[#d6c7b2]/65 hover:bg-[#23211e]"
            >
              <span>{profileData.secondaryCta.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
