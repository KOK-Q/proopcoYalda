"use client";

import { useRef, useState } from "react";
import { VideoPlayIcon } from "@/components/VideoPlayIcon";
import { containerYalda } from "@/lib/ui";
import { cn } from "@/lib/utils";

/** Video section copy — edit these strings. */
const videoCopy = {
  badge: "به رسم یلدا",
  title: " بلندترین شب، بهانه‌ای برای نزدیک‌تر شدن",
  description:
    "به پاسداشت آیین کهن یلدا، شنونده پیام مهر و شادباش بنیان‌گذاران خانواده بزرگ اسپرلوس قصر آریا و پراپکو باشید.",
};

const videos = [
  {
    id: "message",
    src: "/video_2026-12-16_18-27-27.mp4",
    poster: "/yalda-proopco-poster.jpg",
    title: "یلدا به روایت پراپکو",
    caption: "پیام یلدایی بنیان‌گذار پراپکو",
    playLabel: "پخش پیام ویژه",
  },
  {
    id: "gathering",
    src: "/yalda-gathering.mp4",
    poster: "/yalda-gathering-poster.jpg",
    title: "یلدا در کنار خانواده اسپرلوس",
    caption: "پیام یلدایی بنیان‌گذاران اسپرلوس قصر آریا",
    playLabel: "پخش دورهمی یلدا",
  },
] as const;

type VideoId = (typeof videos)[number]["id"];

export function VideoSection() {
  const [started, setStarted] = useState<Partial<Record<VideoId, boolean>>>({});
  const videoRefs = useRef<Partial<Record<VideoId, HTMLVideoElement | null>>>(
    {},
  );

  const pauseOthers = (id: VideoId) => {
    for (const video of videos) {
      if (video.id === id) continue;
      videoRefs.current[video.id]?.pause();
    }
  };

  const handlePlay = (id: VideoId) => {
    const el = videoRefs.current[id];
    if (!el) return;
    pauseOthers(id);
    setStarted((current) => ({ ...current, [id]: true }));
    void el.play().catch(() => {
      /* autoplay policies — native controls remain */
    });
  };

  return (
    <section id="yalda-video" className="scroll-mt-24 py-8 md:py-10 lg:py-12">
      <div className={cn(containerYalda, "flex flex-col items-center")}>
        <div className="max-w-2xl px-1 text-center">
          <p
            className={cn(
              "hidden items-center justify-center text-[13px] font-medium text-gold md:inline-flex md:text-[20px]",
              "md:border-0 md:bg-transparent md:px-0 md:py-0",
            )}
          >
            {videoCopy.badge}
          </p>
          <h2 className="text-[28px] leading-normal font-bold text-text-primary md:mt-5 md:text-[38px]">
            {videoCopy.title}
          </h2>
          <p className="mt-4 text-[15px] leading-[1.9] text-text-secondary md:mt-5 md:text-[17px] md:w-150">
            {videoCopy.description}
          </p>
        </div>

        <div
          className={cn(
            "mt-7 grid w-full grid-cols-1 gap-8",
            "md:mt-10 md:max-w-190 md:grid-cols-2 md:gap-8",
            "lg:max-w-210 lg:gap-12",
          )}
        >
          {videos.map((video) => {
            const isStarted = Boolean(started[video.id]);

            return (
              <figure
                key={video.id}
                className={cn(
                  "flex flex-col items-center",
                  video.id === "message" ? "order-2 md:order-1" : "order-1 md:order-2",
                )}
              >
                <div className="relative w-full overflow-hidden rounded-md border border-border bg-surface md:rounded-[24px]">
                  <div className="relative aspect-9/16 bg-linear-to-br from-surface-raised to-bg-secondary">
                    <video
                      ref={(el) => {
                        videoRefs.current[video.id] = el;
                      }}
                      src={video.src}
                      poster={video.poster}
                      className="yalda-video absolute inset-0 size-full object-cover"
                      playsInline
                      controls={isStarted}
                      preload="metadata"
                      onPlay={() => {
                        pauseOthers(video.id);
                        setStarted((current) => ({
                          ...current,
                          [video.id]: true,
                        }));
                      }}
                      onEnded={() => {
                        setStarted((current) => ({
                          ...current,
                          [video.id]: false,
                        }));
                        const el = videoRefs.current[video.id];
                        if (el) el.currentTime = 0;
                      }}
                    />

                    {!isStarted && (
                      <button
                        type="button"
                        onClick={() => handlePlay(video.id)}
                        aria-label={video.playLabel}
                        className="absolute inset-0 z-10 flex cursor-pointer items-center justify-center transition-opacity duration-250 hover:opacity-95 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-gold"
                      >
                        <VideoPlayIcon />
                      </button>
                    )}
                  </div>
                </div>

                <figcaption className="mt-4 text-center">
                  <p className="text-[18px] font-bold text-text-primary md:text-[20px]">
                    {video.title}
                  </p>
                  <p className="mt-1 text-[14px] leading-[1.8] text-text-secondary md:text-[15px]">
                    {video.caption}
                  </p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
