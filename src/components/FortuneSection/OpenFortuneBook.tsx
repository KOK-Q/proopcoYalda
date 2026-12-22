"use client";

import type { RefObject } from "react";
import type { Fortune } from "@/lib/fortunes";
import { cn } from "@/lib/utils";

const poemLineClass =
  "w-full min-w-0 max-w-full text-center break-words text-[#3a2418] [overflow-wrap:anywhere] text-[length:clamp(1.35rem,10cqi,1.95rem)] leading-[1.28] md:text-[length:clamp(1.6rem,7cqi,2.35rem)] md:leading-[1.5]";

type OpenFortuneBookProps = {
  fortune: Fortune;
  bookRef?: RefObject<HTMLImageElement | null>;
  isMobile?: boolean;
  className?: string;
};

function fortuneCouplets(verses: string[]) {
  const couplets: { right: string; left?: string }[] = [];
  for (let index = 0; index < verses.length; index += 2) {
    couplets.push({
      right: verses[index]!,
      left: verses[index + 1],
    });
  }
  return couplets;
}

/** Open Divan with each couplet facing across the two pages. */
export function OpenFortuneBook({
  fortune,
  bookRef,
  isMobile = false,
  className,
}: OpenFortuneBookProps) {
  const couplets = fortuneCouplets(fortune.verses);

  return (
    <div className={cn("@container relative mx-auto w-full", className)}>
      {isMobile ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key="fortune-scroll"
          src="/fortune-scroll-v4.png"
          alt="طومار فال"
          width={819}
          height={545}
          className="h-[clamp(300px,94vw,480px)] w-full object-fill drop-shadow-[0_24px_24px_rgba(0,0,0,0.48)]"
          decoding="async"
          fetchPriority="high"
        />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key="fortune-book"
          ref={bookRef}
          src="/open-divan-hafez.png"
          alt="دیوان حافظ باز"
          width={1024}
          height={682}
          className="h-auto w-full object-contain drop-shadow-[0_24px_24px_rgba(0,0,0,0.48)]"
          decoding="async"
          fetchPriority="high"
        />
      )}

      <div
        dir="ltr"
        className="poem-nastaliq pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        {isMobile ? (
          <div className="absolute inset-[10.44%_15.95%_19.91%_12.94%] flex min-h-0 translate-y-[14px] rotate-[-4.8deg] flex-col items-center justify-center gap-[0.14em] overflow-hidden px-2">
            {fortune.verses.map((line, index) => (
              <p key={`${fortune.id}-m-${index}`} className={poemLineClass}>
                {line}
              </p>
            ))}
          </div>
        ) : (
          <>
            <div
              className={cn(
                "absolute top-[12%] right-[17%] bottom-[23%] left-[51%]",
                "flex min-h-0 flex-col items-stretch justify-center gap-[0.55em] overflow-hidden",
              )}
            >
              {couplets.map((couplet, index) => (
                <div
                  key={`${fortune.id}-r-${index}`}
                  className="flex min-h-[2.6em] items-center justify-center"
                >
                  <p className={poemLineClass}>{couplet.right}</p>
                </div>
              ))}
            </div>
            <div
              className={cn(
                "absolute top-[12%] right-[51%] bottom-[23%] left-[17%]",
                "flex min-h-0 flex-col items-stretch justify-center gap-[0.55em] overflow-hidden",
              )}
            >
              {couplets.map((couplet, index) => (
                <div
                  key={`${fortune.id}-l-${index}`}
                  className="flex min-h-[2.6em] items-center justify-center"
                >
                  <p className={poemLineClass}>{couplet.left ?? ""}</p>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <p className="sr-only">{fortune.verses.join(" ")}</p>
    </div>
  );
}
