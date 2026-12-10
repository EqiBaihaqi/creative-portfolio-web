import { NextRequest, NextResponse } from "next/server";
import { parseVideoUrl } from "@/lib/video-platform";

const TIKTOK_USER_AGENT =
  "Mozilla/5.0 (Windows NT; Windows NT 10.0; en-US) WindowsPowerShell/5.1";

function decodeHtmlEntities(value: string): string {
  return value.replaceAll("&amp;", "&");
}

async function resolveInstagramThumbnail(embedUrl: string): Promise<string | null> {
  const res = await fetch(embedUrl);
  if (!res.ok) return null;

  const html = await res.text();
  const match =
    html.match(/EmbeddedMediaImage[^>]+src="([^"]+)"/) ??
    html.match(/src="([^"]+)"[^>]+EmbeddedMediaImage/);

  if (!match?.[1]) return null;
  return decodeHtmlEntities(match[1]);
}

async function resolveTikTokThumbnail(originalUrl: string): Promise<string | null> {
  // Try TikTok official oEmbed first
  try {
    const oembedUrl = `https://www.tiktok.com/oembed?url=${encodeURIComponent(originalUrl)}`;
    const oembedRes = await fetch(oembedUrl);
    if (oembedRes.ok) {
      const data = (await oembedRes.json()) as { thumbnail_url?: string };
      if (data.thumbnail_url) {
        return data.thumbnail_url;
      }
    }
  } catch {
    // Fall through to video page cover extraction
  }

  // Fallback to video page cover metadata
  const pageRes = await fetch(originalUrl, {
    headers: {
      "User-Agent": TIKTOK_USER_AGENT,
    },
  });
  if (!pageRes.ok) return null;

  const html = await pageRes.text();
  const match =
    html.match(/"originCover"\s*:\s*"([^"]+)"/) ??
    html.match(/"cover"\s*:\s*"([^"]+)"/);

  if (!match?.[1]) return null;
  return match[1].replaceAll("\\u002F", "/");
}

export async function GET(request: NextRequest) {
  const rawUrl = request.nextUrl.searchParams.get("url");
  if (!rawUrl) {
    return NextResponse.json({ error: "Missing url parameter" }, { status: 400 });
  }

  const parsed = parseVideoUrl(rawUrl);
  if (!parsed || (parsed.platform !== "instagram" && parsed.platform !== "tiktok")) {
    return NextResponse.json({ error: "Unsupported video URL" }, { status: 400 });
  }

  try {
    const imageUrl =
      parsed.platform === "instagram"
        ? await resolveInstagramThumbnail(parsed.embedUrl)
        : await resolveTikTokThumbnail(parsed.originalUrl);

    if (!imageUrl) {
      return NextResponse.json({ error: "Thumbnail not found" }, { status: 404 });
    }

    const imageRes = await fetch(imageUrl, {
      headers: {
        Accept: "image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
      },
    });

    if (!imageRes.ok) {
      return NextResponse.json({ error: "Failed to fetch thumbnail" }, { status: 502 });
    }

    const contentType = imageRes.headers.get("content-type") ?? "image/jpeg";
    const buffer = await imageRes.arrayBuffer();

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
      },
    });
  } catch {
    return NextResponse.json({ error: "Thumbnail lookup failed" }, { status: 500 });
  }
}
