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
  const lineClass = tone === "red" ? "bg-primary/80" : "bg-burgundy";

  return (
    <div
      className={cn(
        "flex items-center justify-center",
        withLines ? "gap-2 md:gap-3" : "",
        className,
      )}
      aria-hidden="true"
    >
      {withLines && (
        <span className={cn("block h-px w-9 md:w-16", lineClass)} />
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
        <span className={cn("block h-px w-9 md:w-16", lineClass)} />
      )}
    </div>
  );
}
