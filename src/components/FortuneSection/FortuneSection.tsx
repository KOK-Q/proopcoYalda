"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { Sparkles } from "lucide-react";
import { pickFortune, type Fortune } from "@/lib/fortunes";
import { btnFortune, btnPrimary, containerYalda } from "@/lib/ui";
import { cn } from "@/lib/utils";
import { FortuneModal } from "./FortuneModal";
import { HafezCover } from "./HafezCover";

/** Fortune card copy — edit these strings. */
const fortuneCopy = {
  title: "نیت کن، فالت رو بگیر",
  description:
    "به رسم شب یلدا، با دیوان حافظ نیت کن و ببین این شب بلند چه پیامی برات داره.",
  cta: "فال من رو بگیر",
};

function CardCurves() {
  return (
    <svg
      className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[42%] w-full opacity-55"
      viewBox="0 0 1200 200"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0 120C180 70 360 160 540 100C720 40 900 140 1200 80"
        stroke="#762D2D"
        strokeWidth="1"
        opacity="0.9"
      />
      <path
        d="M0 155C200 95 400 175 620 125C840 75 1020 160 1200 110"
        stroke="#762D2D"
        strokeWidth="1"
        opacity="0.65"
      />
      <path
        d="M40 180C260 130 480 190 720 150C960 110 1100 175 1180 145"
        stroke="#762D2D"
        strokeWidth="1"
        opacity="0.4"
      />
    </svg>
  );
}

export function FortuneSection() {
  const [open, setOpen] = useState(false);
  const [fortune, setFortune] = useState<Fortune | null>(null);

  const draw = useCallback((excludeId?: string) => {
    const next = pickFortune(excludeId);
    setFortune(next);
    setOpen(true);
  }, []);

  return (
    <section id="yalda-fortune" className="scroll-mt-24 py-8 md:py-10 lg:py-12">
      <div className={containerYalda}>
        <div
          className={cn(
            "relative isolate mx-auto w-full max-w-[1200px] overflow-hidden",
            "min-h-0 rounded-3xl border border-border shadow-[0_18px_48px_rgba(0,0,0,0.18)]",
            "bg-[linear-gradient(145deg,#1F1317_0%,#1B1316_48%,#171216_100%)]",
            "md:min-h-[380px] md:rounded-[28px] lg:min-h-[420px] lg:rounded-[32px]",
          )}
        >
          <CardCurves />

          {/* Book left | content right on desktop; book above on mobile */}
          <div
            dir="ltr"
            className={cn(
              "relative z-10 grid items-center gap-5 px-5 py-6",
              "md:min-h-[380px] md:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] md:gap-7 md:p-7",
              "lg:min-h-[420px] lg:grid-cols-[minmax(0,0.44fr)_minmax(0,0.56fr)] lg:gap-10 lg:p-8",
              "max-[379px]:px-4",
            )}
          >
            <div className="flex justify-center">
              <HafezCover />
            </div>

            <div
              dir="rtl"
              className="flex flex-col items-center text-center"
            >
              <div
                className="mb-4 flex w-full items-center justify-center gap-2 md:mb-5 md:gap-3"
                aria-hidden="true"
              >
                <span className="block h-px w-9 bg-burgundy md:w-16" />
                <Image
                  src="/yalda-star-ornament.svg"
                  alt=""
                  width={40}
                  height={40}
                  unoptimized
                  className="size-8 object-contain md:size-10"
                />
                <span className="block h-px w-9 bg-burgundy md:w-16" />
              </div>

              <h2
                className={cn(
                  "mb-3 text-[26px] leading-[1.5] font-bold text-text-primary",
                  "md:mb-4 md:text-[32px] lg:text-[36px]",
                  "max-[379px]:text-2xl",
                )}
              >
                {fortuneCopy.title}
              </h2>

              <p
                className={cn(
                  "max-w-[480px] text-[15px] leading-[1.9] font-normal text-text-secondary",
                  "md:text-base lg:text-lg",
                )}
              >
                {fortuneCopy.description}
              </p>

              <button
                type="button"
                onClick={() => draw(fortune?.id)}
                className={cn(btnPrimary, btnFortune, "mt-6 md:mt-7")}
              >
                <Sparkles
                  className="size-4 shrink-0 text-gold-light"
                  aria-hidden="true"
                />
                {fortuneCopy.cta}
              </button>
            </div>
          </div>
        </div>
      </div>

      {fortune && (
        <FortuneModal
          fortune={fortune}
          open={open}
          onClose={() => setOpen(false)}
          onRedraw={() => draw(fortune.id)}
        />
      )}
    </section>
  );
}
