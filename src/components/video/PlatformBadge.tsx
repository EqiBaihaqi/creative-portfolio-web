import { Clapperboard, Film, Image as ImageIcon, PlaySquare } from "lucide-react";
import type { MediaKind, VideoPlatform } from "@/types/video";

interface PlatformBadgeProps {
  platform: VideoPlatform | null;
  isShortForm?: boolean;
  mediaKind?: MediaKind;
  className?: string;
}

const PLATFORM_STYLES: Record<
  VideoPlatform,
  { label: string; badgeClass: string }
> = {
  instagram: {
    label: "Instagram",
    badgeClass: "border-pink-500/30 bg-pink-500/15 text-pink-200",
  },
  tiktok: {
    label: "TikTok",
    badgeClass: "border-cyan-400/30 bg-cyan-400/15 text-cyan-200",
  },
  youtube: {
    label: "YouTube",
    badgeClass: "border-rose-500/30 bg-rose-500/15 text-rose-200",
  },
};

export function PlatformBadge({
  platform,
  isShortForm = false,
  mediaKind = "video",
  className = "",
}: PlatformBadgeProps) {
  const config = platform
    ? PLATFORM_STYLES[platform]
    : {
        label: "Video",
        badgeClass: "border-white/15 bg-white/10 text-zinc-200",
      };

  const displayLabel =
    platform === "youtube" && isShortForm
      ? "YouTube Shorts"
      : platform === "instagram" && mediaKind === "post"
        ? "Instagram Post"
        : platform === "instagram" && isShortForm
          ? "Instagram Reel"
          : config.label;

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-medium tracking-wide backdrop-blur-md sm:gap-1.5 sm:px-2.5 sm:py-1 sm:text-[11px] ${config.badgeClass} ${className}`}
    >
      {platform === "instagram" && mediaKind === "post" ? (
        <ImageIcon className="h-3 w-3 shrink-0" aria-hidden="true" />
      ) : platform === "instagram" ? (
        <Clapperboard className="h-3 w-3 shrink-0" aria-hidden="true" />
      ) : platform === "tiktok" ? (
        <Film className="h-3 w-3 shrink-0" aria-hidden="true" />
      ) : (
        <PlaySquare className="h-3 w-3 shrink-0" aria-hidden="true" />
      )}
      <span>{displayLabel}</span>
    </span>
  );
}
