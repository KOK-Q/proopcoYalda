import Image from "next/image";
import { cn } from "@/lib/utils";

type StarOrnamentProps = {
  className?: string;
  /** Show thin lines on both sides of the star. Default true. */
  withLines?: boolean;
  size?: "sm" | "md";
  /** Hero uses theme red; fortune keeps gold. */
  tone?: "red" | "gold";
};

/**
 * Yalda geometric star mark — same /public/yalda-star-ornament.png artwork.
 * Red tone only recolors it (CSS mask); shape is unchanged.
 */
export function StarOrnament({
  className,
  withLines = true,
  size = "md",
  tone = "gold",
}: StarOrnamentProps) {
  const starSize = size === "sm" ? "size-8" : "size-10";
  // Fortune (gold): thicker gold streaks matching the icon. Hero (red): thin primary.
  const lineColor =
    tone === "red" ? "var(--color-primary-token)" : "var(--color-gold-token)";
  const lineThickness = tone === "gold" ? "h-0.5" : "h-px";
  // 90deg = left → right. Bright beside the star, transparent at outer tips.
  const lineLeftStyle = {
    backgroundImage: `linear-gradient(90deg, transparent 0%, color-mix(in oklab, ${lineColor} 90%, transparent) 100%)`,
  } as const;
  const lineRightStyle = {
    backgroundImage: `linear-gradient(90deg, color-mix(in oklab, ${lineColor} 90%, transparent) 0%, transparent 100%)`,
  } as const;

  return (
    <div
      dir="ltr"
      className={cn(
        "flex items-center justify-center",
        withLines ? "gap-2 md:gap-3" : "",
        className,
      )}
      aria-hidden="true"
    >
      {withLines && (
        <span
          className={cn("block w-9 md:w-16", lineThickness)}
          style={lineLeftStyle}
        />
      )}

      {tone === "red" ? (
        <span
          className={cn(starSize, "bg-primary")}
          style={{
            maskImage: "url(/yalda-star-ornament.png)",
            WebkitMaskImage: "url(/yalda-star-ornament.png)",
            maskSize: "contain",
            WebkitMaskSize: "contain",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
            maskPosition: "center",
            WebkitMaskPosition: "center",
          }}
        />
      ) : (
        <Image
          src="/yalda-star-ornament.png"
          alt=""
          width={160}
          height={160}
          className={cn(starSize, "object-contain")}
        />
      )}

      {withLines && (
        <span
          className={cn("block w-9 md:w-16", lineThickness)}
          style={lineRightStyle}
        />
      )}
    </div>
  );
}
