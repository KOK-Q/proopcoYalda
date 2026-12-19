import Image from "next/image";
import { cn } from "@/lib/utils";

type VideoPlayIconProps = {
  className?: string;
};

/** Pomegranate play mark for Yalda videos. */
export function VideoPlayIcon({ className }: VideoPlayIconProps) {
  return (
    <Image
      src="/yalda-play-icon.png"
      alt=""
      width={512}
      height={512}
      aria-hidden="true"
      className={cn(
        "size-18 object-contain drop-shadow-[0_10px_24px_rgba(0,0,0,0.45)] md:size-20",
        className,
      )}
    />
  );
}
