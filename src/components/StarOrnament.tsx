import Image from "next/image";
import { cn } from "@/lib/utils";

type StarOrnamentProps = {
  className?: string;
  /** Show thin burgundy lines on both sides of the star. Default true. */
  withLines?: boolean;
  size?: "sm" | "md";
};

/**
 * Yalda geometric star mark — /public/yalda-star-ornament.png
 */
export function StarOrnament({
  className,
  withLines = true,
  size = "md",
}: StarOrnamentProps) {
  const starSize = size === "sm" ? "size-8" : "size-10";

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
        <span className="block h-px w-9 bg-burgundy md:w-16" />
      )}
      <Image
        src="/yalda-star-ornament.png"
        alt=""
        width={160}
        height={160}
        className={cn(starSize, "object-contain")}
      />
      {withLines && (
        <span className="block h-px w-9 bg-burgundy md:w-16" />
      )}
    </div>
  );
}
