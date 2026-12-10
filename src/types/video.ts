export type VideoPlatform = "youtube" | "instagram" | "tiktok";

export type VideoOrientation = "landscape" | "portrait" | "portrait-4-5" | "square";

export type MediaKind = "video" | "post";

export type VideoEmbedStatus = "loading" | "ready" | "error";

export type VideoCategory =
  | "dance"
  | "dance-on-camera"
  | "commercial"
  | "visual-stories"
  | "brand-collaborations"
  | "performances";

export interface ParsedVideoUrl {
  platform: VideoPlatform;
  videoId: string;
  originalUrl: string;
  embedUrl: string;
  isShortForm: boolean;
  mediaKind: MediaKind;
  defaultOrientation: VideoOrientation;
  derivedThumbnailUrl?: string;
}

export interface VideoItem {
  id: string;
  title: string;
  /** Optional: automatically detected from `url` if omitted. */
  platform?: VideoPlatform;
  url: string;
  category: VideoCategory;
  year: string;
  role: string;
  description: string;
  brandOrArtist?: string;
  thumbnailUrl?: string;
  /** Optional: inferred as "post" for Instagram /p/ URLs, otherwise "video". */
  mediaKind?: MediaKind;
  /** Optional: inferred from platform/URL format (9:16 for Reels, TikTok, Shorts; 16:9 for YouTube; 4:5 for IG posts). */
  orientation?: VideoOrientation;
  duration?: string;
  tags?: string[];
  featured?: boolean;
  /** Set to false to force thumbnail + external watch link fallback. */
  embeddable?: boolean;
}

export interface ResolvedVideoItem extends Omit<VideoItem, "platform" | "orientation" | "mediaKind"> {
  platform: VideoPlatform | null;
  orientation: VideoOrientation;
  mediaKind: MediaKind;
  parsed: ParsedVideoUrl | null;
  resolvedThumbnailUrl?: string;
  platformLabel: string;
  watchLabel: string;
}
