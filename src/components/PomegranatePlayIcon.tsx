import Image from "next/image";
import { cn } from "@/lib/utils";
import pomegranatePlay from "../../public/pomegranate-play.png";

type PomegranatePlayIconProps = {
  className?: string;
};

/**
 * Photoreal pomegranate — no play glyph; bob + glow invite a click.
 * Static import so replacing the PNG changes the hashed URL (no stale cache).
 */
export function PomegranatePlayIcon({ className }: PomegranatePlayIconProps) {
  return (
    <span
      className={cn(
        "pomegranate-play relative inline-flex size-18 items-center justify-center md:size-20",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "pomegranate-play__glow pointer-events-none absolute inset-[-22%] rounded-full",
          "bg-[radial-gradient(circle,rgba(196,72,80,0.5)_0%,rgba(196,72,80,0.14)_46%,transparent_72%)]",
        )}
      />
      <Image
        src={pomegranatePlay}
        alt=""
        className="relative z-1 size-full object-contain drop-shadow-[0_10px_22px_rgba(76,33,32,0.55)]"
        aria-hidden="true"
        priority={false}
      />
    </span>
  );
}
