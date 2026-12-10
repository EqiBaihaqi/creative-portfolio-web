"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { resolveVideoItem } from "@/lib/video-platform";
import type { ResolvedVideoItem, VideoItem, VideoPlatform } from "@/types/video";
import { VideoModal } from "./VideoModal";
import { VideoThumbnail } from "./VideoThumbnail";

interface SectionAccentPhoto {
  src: string;
  alt: string;
}

export type GalleryLayoutVariant =
  | "banner-top"
  | "left-rail"
  | "right-spotlight"
  | "split-header";

interface VideoGalleryProps {
  videos: VideoItem[];
  eyebrow?: string;
  title?: string;
  description?: string;
  accentPhoto?: SectionAccentPhoto;
  layoutVariant?: GalleryLayoutVariant;
  showPlatformFilter?: boolean;
  columns?: 2 | 3 | 4;
}

type PlatformFilter = "all" | VideoPlatform;

const FILTER_OPTIONS: { value: PlatformFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "instagram", label: "Instagram" },
  { value: "tiktok", label: "TikTok" },
  { value: "youtube", label: "YouTube" },
];

const ORIENTATION_ORDER: Record<ResolvedVideoItem["orientation"], number> = {
  portrait: 0,
  "portrait-4-5": 1,
  square: 2,
  landscape: 3,
};

export function VideoGallery({
  videos,
  eyebrow,
  title,
  description,
  accentPhoto,
  layoutVariant = "left-rail",
  showPlatformFilter = false,
  columns = 3,
}: VideoGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<PlatformFilter>("all");
  const [selectedVideo, setSelectedVideo] = useState<ResolvedVideoItem | null>(
    null
  );

  const resolvedVideos = useMemo(
    () =>
      videos
        .map((video) => resolveVideoItem(video))
        .sort(
          (a, b) =>
            ORIENTATION_ORDER[a.orientation] - ORIENTATION_ORDER[b.orientation]
        ),
    [videos]
  );

  const filteredVideos = useMemo(() => {
    if (activeFilter === "all") return resolvedVideos;
    return resolvedVideos.filter((video) => video.platform === activeFilter);
  }, [resolvedVideos, activeFilter]);

  const filterBar = showPlatformFilter ? (
    <div
      role="group"
      aria-label="Filter videos by platform"
      className="flex flex-wrap items-center gap-1.5 rounded-full border border-[#f2efe9]/10 bg-[#1a1917]/90 p-1 backdrop-blur-md"
    >
      {FILTER_OPTIONS.map((option) => {
        const isActive = activeFilter === option.value;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => setActiveFilter(option.value)}
            aria-pressed={isActive}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
              isActive
                ? "bg-[#d6c7b2] text-[#121210]"
                : "text-[#9c968d] hover:text-[#f2efe9]"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  ) : null;

  const isSideRail =
    Boolean(accentPhoto) &&
    (layoutVariant === "left-rail" || layoutVariant === "right-spotlight");

  const gridColsClass = isSideRail
    ? columns >= 3
      ? "grid-cols-2 sm:grid-cols-2 xl:grid-cols-3"
      : "grid-cols-2 sm:grid-cols-2"
    : columns === 4
      ? "grid-cols-2 sm:grid-cols-2 lg:grid-cols-4"
      : columns === 2
        ? "grid-cols-2 sm:grid-cols-2"
        : "grid-cols-2 sm:grid-cols-2 lg:grid-cols-3";

  const videoGrid =
    filteredVideos.length === 0 ? (
      <div className="rounded-[20px] border border-dashed border-white/15 bg-[#1b1b1b]/60 p-8 text-center text-sm text-zinc-400">
        No videos available for this filter yet.
      </div>
    ) : (
      <div className={`grid items-start gap-3 sm:gap-5 ${gridColsClass}`}>
        {filteredVideos.map((video) => (
          <VideoThumbnail
            key={video.id}
            video={video}
            onSelect={setSelectedVideo}
          />
        ))}
      </div>
    );

  // 1. Wide Cinematic Banner on Top (Performances)
  if (accentPhoto && layoutVariant === "banner-top") {
    return (
      <div className="space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="group relative flex min-h-[200px] flex-col justify-end overflow-hidden rounded-[22px] p-5 shadow-[0_24px_70px_-20px_rgba(214,199,178,0.16)] sm:min-h-[280px] sm:rounded-[28px] sm:p-8"
        >
          <Image
            src={accentPhoto.src}
            alt={accentPhoto.alt}
            fill
            sizes="(max-width: 1152px) 100vw, 1152px"
            className="object-cover object-[50%_22%] brightness-105 contrast-[1.03] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
          />

          {/* Light left-to-right fade only behind text so photo stays clear */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#151426]/90 via-[#151426]/45 via-50% to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151426]/70 via-transparent to-transparent"
          />

          <div className="relative z-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-xl space-y-2">
              {eyebrow ? (
                <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#d6c7b2]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#d6c7b2]" />
                  {eyebrow}
                </p>
              ) : null}
              {title ? (
                <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  {title}
                </h2>
              ) : null}
              {description ? (
                <p className="text-sm leading-relaxed text-zinc-300">
                  {description}
                </p>
              ) : null}
            </div>

            {filterBar}
          </div>
        </motion.div>

        {videoGrid}

        <VideoModal
          video={selectedVideo}
          onClose={() => setSelectedVideo(null)}
        />
      </div>
    );
  }

  // 2 & 3. Left Rail or Right Spotlight (Dance Content & Commercial Campaigns)
  if (accentPhoto && isSideRail) {
    const isRight = layoutVariant === "right-spotlight";

    const railAside = (
      <aside className="space-y-4 lg:sticky lg:top-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className={`group relative aspect-[4/3] w-full overflow-hidden rounded-[20px] sm:rounded-[24px] lg:aspect-[4/5] ${
            isRight
              ? "shadow-[0_24px_65px_-20px_rgba(242,239,233,0.12)]"
              : "shadow-[0_24px_65px_-20px_rgba(214,199,178,0.18)]"
          }`}
        >
          <Image
            src={accentPhoto.src}
            alt={accentPhoto.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 340px"
            className="object-cover object-top brightness-105 contrast-[1.03] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151426]/95 via-[#151426]/35 via-40% to-transparent"
          />

          <div
            className={`absolute inset-x-0 bottom-0 z-10 space-y-2 p-5 sm:p-6 ${
              isRight ? "text-right" : "text-left"
            }`}
          >
            {eyebrow ? (
              <p
                className={`inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#d6c7b2] ${
                  isRight ? "flex-row-reverse" : ""
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#d6c7b2]" />
                {eyebrow}
              </p>
            ) : null}
            {title ? (
              <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-[26px]">
                {title}
              </h2>
            ) : null}
            {description ? (
              <p className="text-xs leading-relaxed text-zinc-300 sm:text-sm">
                {description}
              </p>
            ) : null}
          </div>
        </motion.div>

        {filterBar ? (
          <div className={isRight ? "flex justify-end" : "flex justify-start"}>
            {filterBar}
          </div>
        ) : null}
      </aside>
    );

    return (
      <div
        className={`grid grid-cols-1 items-start gap-8 lg:gap-10 ${
          isRight
            ? "lg:grid-cols-[minmax(0,1fr)_310px] xl:grid-cols-[minmax(0,1fr)_340px]"
            : "lg:grid-cols-[310px_minmax(0,1fr)] xl:grid-cols-[340px_minmax(0,1fr)]"
        }`}
      >
        {isRight ? (
          <>
            <div className="order-2 min-w-0 lg:order-1">{videoGrid}</div>
            <div className="order-1 lg:order-2">{railAside}</div>
          </>
        ) : (
          <>
            {railAside}
            <div className="min-w-0">{videoGrid}</div>
          </>
        )}

        <VideoModal
          video={selectedVideo}
          onClose={() => setSelectedVideo(null)}
        />
      </div>
    );
  }

  // 4. Split Editorial Header (Selected Performances) or Default Header
  return (
    <div className="space-y-7">
      {title || description || accentPhoto || showPlatformFilter ? (
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4 sm:gap-5">
            {accentPhoto ? (
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full ring-2 ring-[#d6c7b2]/35 shadow-[0_14px_40px_-10px_rgba(214,199,178,0.3)] sm:h-32 sm:w-32"
              >
                <Image
                  src={accentPhoto.src}
                  alt={accentPhoto.alt}
                  fill
                  sizes="128px"
                  className="object-cover object-top brightness-105 contrast-[1.03]"
                />
              </motion.div>
            ) : null}

            <div className="space-y-1.5">
              {eyebrow ? (
                <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#d6c7b2]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#d6c7b2]" />
                  {eyebrow}
                </p>
              ) : null}
              {title ? (
                <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  {title}
                </h2>
              ) : null}
              {description ? (
                <p className="max-w-xl text-sm leading-relaxed text-zinc-400">
                  {description}
                </p>
              ) : null}
            </div>
          </div>

          {filterBar}
        </div>
      ) : null}

      {videoGrid}

      <VideoModal
        video={selectedVideo}
        onClose={() => setSelectedVideo(null)}
      />
    </div>
  );
}
