import { cn } from "@/lib/utils";

type VideoPlayIconProps = {
  className?: string;
};

/**
 * Vercel triangle as a play mark.
 * The mark points up; a quarter-turn clockwise makes it point right.
 */
export function VideoPlayIcon({ className }: VideoPlayIconProps) {
  return (
    <span
      className={cn(
        "video-play-icon relative inline-flex size-18 items-center justify-center md:size-20",
        className,
      )}
    >
      <span aria-hidden="true" className="video-play-icon__ring" />
      <span aria-hidden="true" className="video-play-icon__ring video-play-icon__ring--delay" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/vercel.svg"
        alt=""
        aria-hidden="true"
        className="relative z-1 w-[55%] rotate-90 drop-shadow-[0_4px_12px_rgba(0,0,0,0.45)]"
      />
    </span>
  );
}
