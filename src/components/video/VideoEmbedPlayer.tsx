"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AlertCircle, ExternalLink, Loader2 } from "lucide-react";
import { getAspectRatioClass } from "@/lib/video-platform";
import type { ResolvedVideoItem, VideoEmbedStatus } from "@/types/video";

interface VideoEmbedPlayerProps {
  video: ResolvedVideoItem;
  /** Optional timeout in ms before offering fallback if embed does not load. */
  loadTimeoutMs?: number;
}

export function VideoEmbedPlayer({
  video,
  loadTimeoutMs = 10000,
}: VideoEmbedPlayerProps) {
  const canAttemptEmbed = Boolean(video.parsed?.embedUrl) && video.embeddable !== false;
  const [status, setStatus] = useState<VideoEmbedStatus>(
    canAttemptEmbed ? "loading" : "error"
  );

  useEffect(() => {
    if (!canAttemptEmbed) return;

    const timer = window.setTimeout(() => {
      setStatus((prev) => (prev === "loading" ? "error" : prev));
    }, loadTimeoutMs);

    return () => {
      window.clearTimeout(timer);
    };
  }, [canAttemptEmbed, loadTimeoutMs]);

  const aspectClass = getAspectRatioClass(video.orientation);
  const isPortrait =
    video.orientation === "portrait" || video.orientation === "portrait-4-5";
  const isInstagram = video.platform === "instagram";
  const playerSizeClass = isInstagram
    ? "mx-auto h-[62dvh] max-h-[680px] min-h-[420px] w-full max-w-[400px] sm:h-[74vh] sm:min-h-[500px]"
    : isPortrait
      ? `mx-auto max-h-[62dvh] w-full max-w-[360px] sm:max-h-[75vh] sm:max-w-[380px] ${aspectClass}`
      : `w-full ${aspectClass}`;

  if (!canAttemptEmbed || status === "error" || !video.parsed) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#f2efe9]/10 bg-[#121210] p-6 text-center ${playerSizeClass}`}
      >
        {video.resolvedThumbnailUrl ? (
          <>
            <Image
              src={video.resolvedThumbnailUrl}
              alt={`${video.title} preview`}
              fill
              sizes="(max-width: 768px) 100vw, 600px"
              className="object-cover opacity-30 blur-[2px]"
            />
            <div className="absolute inset-0 bg-black/65" aria-hidden="true" />
          </>
        ) : null}

        <div className="relative z-10 flex max-w-xs flex-col items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-zinc-200">
            <AlertCircle className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-semibold text-white">
              Preview unavailable in-page
            </p>
            <p className="text-xs leading-relaxed text-zinc-400">
              {video.embeddable === false
                ? `This ${video.platformLabel} video is configured to open externally.`
                : `${video.platformLabel} may restrict embedding for this post or account.`}
            </p>
          </div>
          <a
            href={video.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#d6c7b2] px-4 py-2 text-xs font-semibold text-[#121210] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d6c7b2]"
          >
            <span>{video.watchLabel}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-white/10 bg-black ${playerSizeClass}`}
    >
      {status === "loading" ? (
        <div
          className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2.5 bg-[#121210] text-[#9c968d]"
          role="status"
          aria-live="polite"
        >
          <Loader2 className="h-6 w-6 animate-spin text-[#d6c7b2]" aria-hidden="true" />
          <span className="text-xs font-medium">
            Loading {video.platformLabel} player...
          </span>
        </div>
      ) : null}

      <iframe
        key={video.parsed.embedUrl}
        src={video.parsed.embedUrl}
        title={video.title}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        onLoad={() => setStatus("ready")}
        onError={() => setStatus("error")}
        className="h-full w-full border-0"
      />
    </div>
  );
}
