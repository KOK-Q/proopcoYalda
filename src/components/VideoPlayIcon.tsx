import Image from "next/image";
import { cn } from "@/lib/utils";

type VideoPlayIconProps = {
  className?: string;
};

/** Pomegranate play mark for Yalda videos. */
export function VideoPlayIcon({ className }: VideoPlayIconProps) {
  return (
    <span
      className={cn(
        "video-play-icon relative inline-flex size-18 items-center justify-center md:size-20",
        className,
      )}
    >
      <span aria-hidden="true" className="video-play-icon__ring" />
      <span
        aria-hidden="true"
        className="video-play-icon__ring video-play-icon__ring--delay"
      />
      <Image
        src="/yalda-play-icon.png"
        alt=""
        width={512}
        height={512}
        aria-hidden="true"
        className="video-play-icon__mark relative z-1 size-full object-contain drop-shadow-[0_10px_24px_rgba(0,0,0,0.45)]"
      />
    </span>
  );
}
