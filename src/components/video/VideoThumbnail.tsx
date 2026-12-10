"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Eye, Play, Sparkles } from "lucide-react";
import { getAspectRatioClass } from "@/lib/video-platform";
import type { ResolvedVideoItem } from "@/types/video";
import { PlatformBadge } from "./PlatformBadge";

interface VideoThumbnailProps {
  video: ResolvedVideoItem;
  onSelect: (video: ResolvedVideoItem) => void;
  priority?: boolean;
}

const POSTER_GRADIENTS: Record<string, string> = {
  instagram:
    "from-[#26221e] via-[#1a1917] to-[#121210]",
  tiktok:
    "from-[#1f2120] via-[#1a1917] to-[#121210]",
  youtube:
    "from-[#25211e] via-[#1a1917] to-[#121210]",
  default:
    "from-[#23211e] via-[#1a1917] to-[#121210]",
};

export function VideoThumbnail({
  video,
  onSelect,
  priority = false,
}: VideoThumbnailProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const aspectClass = getAspectRatioClass(video.orientation);
  const showImage = Boolean(video.resolvedThumbnailUrl) && !imageFailed;
  const isPost = video.mediaKind === "post";
  const orientationLabel =
    video.orientation === "portrait"
      ? "9:16"
      : video.orientation === "portrait-4-5"
        ? "4:5"
        : video.orientation === "square"
          ? "1:1"
          : "16:9";
  const gradientClass =
    POSTER_GRADIENTS[video.platform ?? "default"] ?? POSTER_GRADIENTS.default;

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(video)}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.985 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      aria-label={`${isPost ? "View" : "Play"} ${video.title} (${video.platformLabel})`}
      className="group relative flex w-full flex-col overflow-hidden rounded-[20px] border border-[#f2efe9]/10 bg-[#1a1917] text-left transition-colors hover:border-[#d6c7b2]/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d6c7b2]"
    >
      <div
        className={`relative w-full overflow-hidden bg-gradient-to-br ${gradientClass} ${aspectClass}`}
      >
        {showImage && video.resolvedThumbnailUrl ? (
          video.resolvedThumbnailUrl.startsWith("/api/") ? (
            // Dynamic proxy thumbnails for Instagram & TikTok
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={video.resolvedThumbnailUrl}
              alt={`${video.title} video thumbnail`}
              loading="lazy"
              onError={() => setImageFailed(true)}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
            />
          ) : (
            <Image
              src={video.resolvedThumbnailUrl}
              alt={`${video.title} video thumbnail`}
              fill
              priority={priority}
              sizes={
                video.orientation === "portrait"
                  ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              }
              onError={() => setImageFailed(true)}
              className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
            />
          )
        ) : (
          <div className="absolute inset-0 flex flex-col justify-between p-5">
            <div className="flex items-center justify-end">
              <Sparkles
                className="h-4 w-4 text-white/30 transition-colors group-hover:text-white/60"
                aria-hidden="true"
              />
            </div>
            <div className="space-y-1.5">
              <p className="font-mono text-[11px] uppercase tracking-widest text-white/50">
                {video.year} &middot; {orientationLabel}
              </p>
              <p className="line-clamp-2 text-base font-medium leading-snug text-white/90">
                {video.title}
              </p>
            </div>
          </div>
        )}

        {/* Scrim overlay for contrast */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/30 opacity-85 transition-opacity duration-300 group-hover:opacity-95"
          aria-hidden="true"
        />

        {/* Top badges */}
        <div className="absolute inset-x-2 top-2 flex items-center justify-between gap-1.5 sm:inset-x-3 sm:top-3 sm:gap-2">
          <PlatformBadge
            platform={video.platform}
            isShortForm={video.parsed?.isShortForm}
            mediaKind={video.mediaKind}
          />
          {video.duration ? (
            <span className="hidden rounded-full border border-white/15 bg-black/60 px-2 py-0.5 font-mono text-[11px] text-zinc-200 backdrop-blur-md sm:inline-block">
              {video.duration}
            </span>
          ) : null}
        </div>

        {/* Center play / view button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#f2efe9]/25 bg-[#121210]/65 text-[#f2efe9] shadow-lg backdrop-blur-md transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:border-[#d6c7b2] group-hover:bg-[#d6c7b2] group-hover:text-[#121210] sm:h-13 sm:w-13">
            {isPost ? (
              <Eye className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
            ) : (
              <Play className="ml-0.5 h-4 w-4 fill-current sm:h-5 sm:w-5" aria-hidden="true" />
            )}
          </span>
        </div>
      </div>

      {/* Card metadata */}
      <div className="flex flex-1 flex-col justify-between gap-1.5 p-3 sm:gap-2 sm:p-4">
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-1.5 text-[11px] text-zinc-400 sm:gap-2 sm:text-xs">
            <span className="truncate font-medium text-zinc-300">
              {video.brandOrArtist ?? video.role}
            </span>
            <span className="shrink-0 font-mono text-[10px] text-zinc-500 sm:text-[11px]">
              {video.year}
            </span>
          </div>
          <h3 className="line-clamp-1 text-sm font-semibold tracking-tight text-zinc-100 transition-colors group-hover:text-white sm:text-base">
            {video.title}
          </h3>
          <p className="line-clamp-1 text-[11px] leading-relaxed text-zinc-400 sm:line-clamp-2 sm:text-xs">
            {video.description}
          </p>
        </div>
      </div>
    </motion.button>
  );
}
