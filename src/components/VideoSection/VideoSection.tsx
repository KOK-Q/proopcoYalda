"use client";

import { Play } from "lucide-react";
import { useState } from "react";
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

export function VideoSection() {
  const [hint, setHint] = useState(false);

  return (
    <section id="yalda-video" className="scroll-mt-24 py-8 md:py-10 lg:py-12">
      {/* dir=ltr so desktop columns are physical left/right (video | text) */}
      <div
        dir="ltr"
        className={cn(
          containerYalda,
          "grid items-center gap-6 md:gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-16",
        )}
      >
        {/* Text — above video on mobile; physical right on desktop */}
        <div
          dir="rtl"
          className="order-1 px-1 text-center lg:order-2 lg:px-0 lg:text-start"
        >
          <p
            className={cn(
              "inline-flex items-center justify-center text-[13px] font-medium text-gold md:text-[13px]",
              "rounded-full bg-[rgba(221,160,110,0.12)] px-3.5 py-1.5",
              "md:border-0 md:bg-transparent md:px-0 md:py-0",
            )}
          >
            {videoCopy.badge}
          </p>
          <h2 className="mt-4 text-[26px] leading-normal font-bold text-text-primary md:mt-5 md:text-[36px]">
            {videoCopy.title}
          </h2>
          <p className="mt-4 text-[15px] leading-[1.9] text-text-secondary md:mt-5 md:text-[17px]">
            {videoCopy.description}
          </p>
        </div>

        {/* Video card — physical left on desktop */}
        <div className="order-2 lg:order-1">
          <div className="relative mx-auto w-full max-w-160 overflow-hidden rounded-md border border-border bg-surface md:rounded-[24px]">
            <div className="relative aspect-video bg-linear-to-br from-surface-raised to-bg-secondary">
              {/* Decorative poster stand-in */}
              <div
                className="absolute inset-0 opacity-40"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 30% 40%, rgba(156,54,62,0.35), transparent 55%), radial-gradient(circle at 70% 60%, rgba(221,160,110,0.12), transparent 50%)",
                }}
              />

              <button
                type="button"
                onClick={() => setHint(true)}
                aria-label={videoCopy.playLabel}
                className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 transition-opacity duration-250 hover:opacity-95"
              >
                <span className="flex size-16 items-center justify-center rounded-full bg-linear-to-t from-[#4C2120] to-[#B34850] text-text-primary">
                  <Play className="size-7 fill-current ms-0.5" aria-hidden="true" />
                </span>
                {hint && (
                  <span className="rounded-full border border-border bg-bg-secondary/90 px-4 py-1.5 text-[12px] text-text-secondary">
                    {videoCopy.soon}
                  </span>
                )}
              </button>

              {/* Fake bottom controls bar */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-linear-to-t from-black/50 to-transparent" />
              <div className="pointer-events-none absolute inset-x-4 bottom-3 flex items-center gap-2">
                <span className="h-1 flex-1 rounded-full bg-white/20">
                  <span className="block h-full w-1/5 rounded-full bg-primary" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
