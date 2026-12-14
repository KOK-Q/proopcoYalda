import Image from "next/image";
import { cn } from "@/lib/utils";

type SparkleIconProps = {
  className?: string;
};

/** White sparkle mark for primary (red) CTAs. */
export function SparkleIcon({ className }: SparkleIconProps) {
  return (
    <Image
      src="/sparkle-icon.png"
      alt=""
      width={20}
      height={20}
      aria-hidden="true"
      className={cn(
        "size-7 shrink-0 brightness-0 invert",
        className,
      )}
    />
  );
}
