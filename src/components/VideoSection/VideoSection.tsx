"use client";

import { useRef, useState } from "react";
import { VideoPlayIcon } from "@/components/VideoPlayIcon";
import { containerYalda } from "@/lib/ui";
import { cn } from "@/lib/utils";

/** Video section copy — edit these strings. */
const videoCopy = {
  badge: "ویدیو یلدا",
  title: "پیام ویژه پراپکو برای شب چله",
  description:
    "چند دقیقه با ما همراه باشید؛ از حال‌وهوای یلدا تا نگاهی کوتاه به آنچه در پراپکو می‌سازیم.",
  playLabel: "پخش ویدیو",
};

const videoSrc = "/video_2026-12-16_18-27-27.mp4";

export function VideoSection() {
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const handlePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    setPlaying(true);
    void el.play().catch(() => {
      /* autoplay policies — native controls remain */
    });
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
              <video
                ref={videoRef}
                src={videoSrc}
                className="absolute inset-0 size-full object-cover"
                playsInline
                controls={playing}
                preload="metadata"
                onPlay={() => setPlaying(true)}
                onEnded={() => {
                  setPlaying(false);
                  if (videoRef.current) videoRef.current.currentTime = 0;
                }}
              />

              {!playing && (
                <button
                  type="button"
                  onClick={handlePlay}
                  aria-label={videoCopy.playLabel}
                  className="absolute inset-0 z-10 flex items-center justify-center transition-opacity duration-250 hover:opacity-95"
                >
                  <VideoPlayIcon className="size-18 md:size-20" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
