import type {
  MediaKind,
  ParsedVideoUrl,
  ResolvedVideoItem,
  VideoItem,
  VideoOrientation,
  VideoPlatform,
} from "@/types/video";

const YOUTUBE_WATCH_OR_SHARE =
  /(?:youtube\.com\/watch\?(?:.*&)?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
const YOUTUBE_SHORTS = /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/;
const YOUTUBE_EMBED = /youtube(?:-nocookie)?\.com\/embed\/([a-zA-Z0-9_-]{11})/;
const YOUTUBE_LIVE = /youtube\.com\/live\/([a-zA-Z0-9_-]{11})/;

const INSTAGRAM_PATTERN =
  /instagram\.com\/(reel|reels|p|tv)\/([a-zA-Z0-9_-]+)/;

const TIKTOK_PATTERN = /tiktok\.com\/(?:@[^/]+\/video\/|v\/)(\d+)/;

const PLATFORM_LABELS: Record<VideoPlatform, string> = {
  instagram: "Instagram",
  tiktok: "TikTok",
  youtube: "YouTube",
};

/**
 * Detects the video platform from a given URL.
 */
export function detectVideoPlatform(url: string): VideoPlatform | null {
  const normalized = url.trim().toLowerCase();
  if (!normalized) return null;

  if (
    normalized.includes("youtube.com") ||
    normalized.includes("youtu.be") ||
    normalized.includes("youtube-nocookie.com")
  ) {
    return "youtube";
  }

  if (normalized.includes("instagram.com")) {
    return "instagram";
  }

  if (normalized.includes("tiktok.com")) {
    return "tiktok";
  }

  return null;
}

/**
 * Extracts platform, video ID, official embed URL, and default orientation
 * for YouTube (standard, Shorts, embed), Instagram (Reels, posts, TV), and TikTok.
 */
export function parseVideoUrl(url: string): ParsedVideoUrl | null {
  const trimmed = url.trim();
  const platform = detectVideoPlatform(trimmed);
  if (!platform) return null;

  if (platform === "youtube") {
    const shortsMatch = trimmed.match(YOUTUBE_SHORTS);
    if (shortsMatch?.[1]) {
      const videoId = shortsMatch[1];
      return {
        platform,
        videoId,
        originalUrl: trimmed,
        embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&playsinline=1`,
        isShortForm: true,
        mediaKind: "video",
        defaultOrientation: "portrait",
        derivedThumbnailUrl: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
      };
    }

    for (const pattern of [YOUTUBE_WATCH_OR_SHARE, YOUTUBE_EMBED, YOUTUBE_LIVE]) {
      const match = trimmed.match(pattern);
      if (match?.[1]) {
        const videoId = match[1];
        return {
          platform,
          videoId,
          originalUrl: trimmed,
          embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&playsinline=1`,
          isShortForm: false,
          mediaKind: "video",
          defaultOrientation: "landscape",
          derivedThumbnailUrl: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
        };
      }
    }

    return null;
  }

  if (platform === "instagram") {
    const match = trimmed.match(INSTAGRAM_PATTERN);
    if (match?.[1] && match?.[2]) {
      const kind = match[1] === "reels" ? "reel" : match[1];
      const videoId = match[2];
      const isShortForm = kind === "reel" || kind === "tv";
      const mediaKind: MediaKind = kind === "p" ? "post" : "video";
      const embedKind = kind === "reel" ? "reel" : "p";
      return {
        platform,
        videoId,
        originalUrl: trimmed,
        embedUrl: `https://www.instagram.com/${embedKind}/${videoId}/embed/`,
        isShortForm,
        mediaKind,
        defaultOrientation: kind === "p" ? "portrait-4-5" : "portrait",
        derivedThumbnailUrl: `/api/thumbnail?url=${encodeURIComponent(trimmed)}`,
      };
    }
    return null;
  }

  if (platform === "tiktok") {
    const match = trimmed.match(TIKTOK_PATTERN);
    if (match?.[1]) {
      const videoId = match[1];
      return {
        platform,
        videoId,
        originalUrl: trimmed,
        embedUrl: `https://www.tiktok.com/embed/v2/${videoId}`,
        isShortForm: true,
        mediaKind: "video",
        defaultOrientation: "portrait",
        derivedThumbnailUrl: `/api/thumbnail?url=${encodeURIComponent(trimmed)}`,
      };
    }
    return null;
  }

  return null;
}

/**
 * Resolves a VideoItem with auto-detected platform, parsed embed metadata,
 * orientation, thumbnail fallback, and user-facing labels.
 */
export function resolveVideoItem(item: VideoItem): ResolvedVideoItem {
  const parsed = parseVideoUrl(item.url);
  const platform = item.platform ?? parsed?.platform ?? detectVideoPlatform(item.url);

  const defaultOrientation: VideoOrientation =
    parsed?.defaultOrientation ??
    (platform === "instagram" || platform === "tiktok" ? "portrait" : "landscape");

  const orientation: VideoOrientation = item.orientation ?? defaultOrientation;
  const mediaKind: MediaKind = item.mediaKind ?? parsed?.mediaKind ?? "video";
  const platformLabel = platform ? PLATFORM_LABELS[platform] : "External Video";
  const watchLabel = platform
    ? mediaKind === "post"
      ? `View on ${platformLabel}`
      : `Watch on ${platformLabel}`
    : "View Original";

  return {
    ...item,
    platform,
    orientation,
    mediaKind,
    parsed,
    resolvedThumbnailUrl: item.thumbnailUrl ?? parsed?.derivedThumbnailUrl,
    platformLabel,
    watchLabel,
  };
}

/**
 * Returns Tailwind aspect-ratio classes matching the video's orientation.
 */
export function getAspectRatioClass(orientation: VideoOrientation): string {
  switch (orientation) {
    case "portrait":
      return "aspect-[9/16]";
    case "portrait-4-5":
      return "aspect-[4/5]";
    case "square":
      return "aspect-square";
    case "landscape":
    default:
      return "aspect-video";
  }
}
