"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Calendar, ExternalLink, User, X } from "lucide-react";
import type { ResolvedVideoItem } from "@/types/video";
import { PlatformBadge } from "./PlatformBadge";
import { VideoEmbedPlayer } from "./VideoEmbedPlayer";

interface VideoModalProps {
  video: ResolvedVideoItem | null;
  onClose: () => void;
}

export function VideoModal({ video, onClose }: VideoModalProps) {
  useEffect(() => {
    if (!video) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [video, onClose]);

  const isPortrait =
    video?.orientation === "portrait" || video?.orientation === "portrait-4-5";

  return (
    <AnimatePresence>
      {video ? (
        <motion.div
          key="video-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            key={video.id}
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className={`relative max-h-[94dvh] w-full overflow-y-auto rounded-[20px] border border-[#f2efe9]/15 bg-[#1a1917] p-4 shadow-2xl sm:max-h-[92vh] sm:rounded-[24px] sm:p-6 ${
              isPortrait ? "max-w-3xl" : "max-w-4xl"
            }`}
          >
            {/* Top bar: Platform badge + prominent Watch/View button + Close */}
            <div className="mb-4 flex items-center justify-between gap-3 border-b border-white/10 pb-3.5">
              <div className="flex min-w-0 flex-wrap items-center gap-2">
                <PlatformBadge
                  platform={video.platform}
                  isShortForm={video.parsed?.isShortForm}
                  mediaKind={video.mediaKind}
                />
                {video.brandOrArtist ? (
                  <span className="hidden truncate rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-zinc-300 sm:inline-block">
                    {video.brandOrArtist}
                  </span>
                ) : null}
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <a
                  href={video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#d6c7b2] px-3.5 py-1.5 text-xs font-semibold text-[#121210] shadow-sm transition-transform hover:scale-[1.03] active:scale-[0.98] sm:px-4"
                >
                  <span>{video.watchLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close video modal"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#f2efe9]/15 bg-[#121210]/75 text-[#f2efe9]/80 transition-colors hover:border-[#d6c7b2]/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d6c7b2]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              className={
                isPortrait
                  ? "grid grid-cols-1 items-center gap-6 md:grid-cols-[minmax(0,400px)_1fr]"
                  : "flex flex-col gap-5"
              }
            >
              <VideoEmbedPlayer video={video} />

              <div className="flex flex-col justify-between gap-4 pr-2">
                <div className="space-y-3">
                  {video.brandOrArtist ? (
                    <span className="inline-block rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-zinc-300 sm:hidden">
                      {video.brandOrArtist}
                    </span>
                  ) : null}

                  <h2
                    id="video-modal-title"
                    className="text-xl font-semibold tracking-tight text-white sm:text-2xl"
                  >
                    {video.title}
                  </h2>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-[#9c968d]">
                    <span className="inline-flex items-center gap-1.5">
                      <User className="h-3.5 w-3.5 text-[#d6c7b2]" aria-hidden="true" />
                      {video.role}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono">
                      <Calendar className="h-3.5 w-3.5 text-[#d6c7b2]" aria-hidden="true" />
                      {video.year}
                    </span>
                  </div>

                  <p className="text-sm leading-relaxed text-zinc-300">
                    {video.description}
                  </p>
                </div>

                <div className="border-t border-white/10 pt-3">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    {video.orientation === "portrait"
                      ? "Vertical 9:16"
                      : video.orientation === "portrait-4-5"
                        ? "Instagram Post 4:5"
                        : video.orientation === "square"
                          ? "Square 1:1"
                          : "Widescreen 16:9"}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
