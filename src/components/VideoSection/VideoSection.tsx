"use client";

import { useRef, useState } from "react";
import { PomegranatePlayIcon } from "@/components/PomegranatePlayIcon";
import { containerYalda } from "@/lib/ui";
import { cn } from "@/lib/utils";

/** Video section copy — edit these strings. */
const videoCopy = {
  badge: "ویدیو یلدا",
  title: "پیام ویژه پراپکو برای شب چله",
  description:
    "چند دقیقه با ما همراه باشید؛ از حال‌وهوای یلدا تا نگاهی کوتاه به آنچه در پراپکو می‌سازیم.",
  playLabel: "پخش ویدیو",
  soon: "به‌زودی ویدیو اضافه می‌شود",
};

/** Strip markdown links / quotes / spaces from env values. */
function normalizeVideoEnv(raw: string | undefined) {
  const value = raw?.trim() ?? "";
  if (!value) return "";
  const md = value.match(/^\[[^\]]*\]\((https?:\/\/[^)\s]+)\)/);
  if (md) return md[1];
  const bare = value.match(/https?:\/\/[^\s\]]+/);
  return bare ? bare[0] : value.replace(/^["']|["']$/g, "");
}

type ResolvedVideo =
  | { kind: "file"; src: string }
  | { kind: "embed"; src: string };

/** Aparat page URLs need an iframe; mp4/webm can use <video>. */
function resolveVideo(url: string): ResolvedVideo | null {
  if (!url) return null;

  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\./, "");

    if (host === "aparat.com" || host.endsWith(".aparat.com")) {
      const embed =
        u.pathname.match(/\/embed\/videohash\/([^/]+)/i)?.[1] ??
        u.pathname.match(/\/shorts\/([^/]+)/i)?.[1] ??
        u.pathname.match(/\/v\/([^/]+)/i)?.[1];
      if (embed) {
        return {
          kind: "embed",
          src: `https://www.aparat.com/video/video/embed/videohash/${embed}/vt/frame`,
        };
      }
      if (/\.(mp4|webm|ogg)(\?|$)/i.test(u.pathname + u.search)) {
        return { kind: "file", src: url };
      }
    }

    if (/\.(mp4|webm|ogg)(\?|$)/i.test(u.pathname + u.search)) {
      return { kind: "file", src: url };
    }
  } catch {
    return null;
  }

  return null;
}

const videoUrl = normalizeVideoEnv(process.env.NEXT_PUBLIC_YALDA_VIDEO_URL);
const resolved = resolveVideo(videoUrl);

export function VideoSection() {
  const [hint, setHint] = useState(false);
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const handlePlay = () => {
    if (!resolved) {
      setHint(true);
      return;
    }
    setPlaying(true);
    if (resolved.kind === "file") {
      const el = videoRef.current;
      if (el) {
        void el.play().catch(() => {
          /* autoplay policies — native controls remain */
        });
      }
    }
  };

  return (
    <section id="yalda-video" className="scroll-mt-24 py-8 md:py-10 lg:py-12">
      {/* dir=ltr so desktop columns are physical left/right (video | text) */}
      <div
        dir="ltr"
        className={cn(
          containerYalda,
          "grid items-center gap-6 md:gap-10 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-16",
        )}
      >
        {/* Text — above video on mobile; physical right on desktop */}
        <div
          dir="rtl"
          className="order-1 px-1 text-center lg:order-2 lg:px-0 lg:text-start"
        >
          <p
            className={cn(
              "inline-flex items-center justify-center text-[13px] font-medium text-gold md:text-[20px]",
              "rounded-full bg-[rgba(221,160,110,0.12)] px-3.5 py-1.5",
              "md:border-0 md:bg-transparent md:px-0 md:py-0",
            )}
          >
            {videoCopy.badge}
          </p>
          <h2 className="mt-4 text-[28px] leading-normal font-bold text-text-primary md:mt-5 md:text-[38px]">
            {videoCopy.title}
          </h2>
          <p className="mt-4 text-[15px] leading-[1.9] text-text-secondary md:mt-5 md:text-[17px]">
            {videoCopy.description}
          </p>
        </div>

        {/* Video card — 9:16 portrait; physical left on desktop */}
        <div className="order-2 flex justify-center lg:order-1 lg:justify-start">
          <div className="relative w-[min(100%,220px)] overflow-hidden rounded-md border border-border bg-surface sm:w-65 md:w-75 md:rounded-[24px] lg:w-[320px]">
            <div className="relative aspect-9/16 bg-linear-to-br from-surface-raised to-bg-secondary">
              {resolved?.kind === "file" && (
                <video
                  ref={videoRef}
                  src={resolved.src}
                  className="absolute inset-0 size-full object-cover"
                  playsInline
                  controls={playing}
                  preload="metadata"
                  onPlay={() => setPlaying(true)}
                  onPause={() => setPlaying(false)}
                  onEnded={() => setPlaying(false)}
                />
              )}

              {resolved?.kind === "embed" && playing && (
                <iframe
                  title={videoCopy.title}
                  src={`${resolved.src}?autoplay=true`}
                  className="absolute inset-0 size-full border-0"
                  allow="autoplay; fullscreen; encrypted-media"
                  allowFullScreen
                />
              )}

              {!resolved && (
                <div
                  className="absolute inset-0 opacity-40"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 30% 40%, rgba(156,54,62,0.35), transparent 55%), radial-gradient(circle at 70% 60%, rgba(221,160,110,0.12), transparent 50%)",
                  }}
                />
              )}

              {!playing && (
                <button
                  type="button"
                  onClick={handlePlay}
                  aria-label={videoCopy.playLabel}
                  className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 transition-opacity duration-250 hover:opacity-95"
                >
                  <PomegranatePlayIcon className="size-18 md:size-20" />
                  {hint && !resolved && (
                    <span className="rounded-full border border-border bg-bg-secondary/90 px-4 py-1.5 text-[12px] text-text-secondary">
                      {videoCopy.soon}
                    </span>
                  )}
                </button>
              )}

              {!playing && (
                <>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-linear-to-t from-black/50 to-transparent" />
                  <div className="pointer-events-none absolute inset-x-4 bottom-3 flex items-center gap-2">
                    <span className="h-1 flex-1 rounded-full bg-white/20">
                      <span className="block h-full w-1/5 rounded-full bg-primary" />
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
