import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Divan-e Hafez illustration — ornate book photo with transparent edges.
 * File: /public/divan-hafez.png
 */

export function HafezCover({ className }: { className?: string }) {
  return (
    <Image
      src="/divan-hafez.png"
      alt="دیوان حافظ"
      width={819}
      height={682}
      priority
      className={cn(
        "mx-auto block h-auto w-[min(78%,280px)] max-h-[280px] object-contain",
        "md:w-full md:max-h-[320px] md:max-w-[340px]",
        "lg:max-h-[360px] lg:max-w-[420px]",
        className,
      )}
    />
  );
}
