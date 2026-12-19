"use client";

import { useCallback, useEffect, useState } from "react";
import { SparkleIcon } from "@/components/SparkleIcon";
import { StarOrnament } from "@/components/StarOrnament";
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
      className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[42%] w-full opacity-30"
      viewBox="0 0 1200 200"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0 120C180 70 360 160 540 100C720 40 900 140 1200 80"
        stroke="#762D2D"
        strokeWidth="1"
        opacity="0.7"
      />
      <path
        d="M0 155C200 95 400 175 620 125C840 75 1020 160 1200 110"
        stroke="#762D2D"
        strokeWidth="1"
        opacity="0.5"
      />
      <path
        d="M40 180C260 130 480 190 720 150C960 110 1100 175 1180 145"
        stroke="#762D2D"
        strokeWidth="1"
        opacity="0.3"
      />
    </svg>
  );
}

export function FortuneSection() {
  const [open, setOpen] = useState(false);
  const [fortune, setFortune] = useState<Fortune | null>(null);

  // Warm fortune art so redraw / first open aren't blocked on decode
  useEffect(() => {
    const closedBook = new window.Image();
    closedBook.src = "/divan-hafez.png";
    const openingCover = new window.Image();
    openingCover.src = "/divan-hafez-cover.png";
    const book = new window.Image();
    book.src = "/open-divan-hafez.png";
    const pageFront = new window.Image();
    pageFront.src = "/divan-page-front.png";
    const pageBack = new window.Image();
    pageBack.src = "/divan-page-back.png";
    const scroll = new window.Image();
    scroll.src = "/fortune-scroll-v4.png";
  }, []);

  const draw = useCallback((excludeId?: number) => {
    const next = pickFortune(excludeId);
    setFortune(next);
    setOpen(true);
  }, []);

  const handleClose = useCallback(() => setOpen(false), []);

  const handleRedraw = useCallback(() => {
    setFortune((current) => pickFortune(current?.id));
  }, []);

  return (
    <section id="yalda-fortune" className="scroll-mt-24 py-8 md:py-10 lg:py-12">
      <div className={containerYalda}>
        <div
          className={cn(
            "relative isolate mx-auto w-full max-w-300 overflow-hidden",
            "min-h-0 rounded-3xl border border-border shadow-[0_18px_48px_rgba(0,0,0,0.18)]",
            "bg-[linear-gradient(145deg,#1F1317_0%,#1B1316_48%,#171216_100%)]",
            "md:min-h-95 md:rounded-[28px] lg:min-h-105 lg:rounded-[32px]",
          )}
        >
          <CardCurves />

          {/* Book left | content right on desktop; book above on mobile */}
          <div
            dir="ltr"
            className={cn(
              "relative z-10 grid items-center gap-5 px-5 py-6",
              "md:min-h-95 md:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] md:gap-7 md:p-7",
              "lg:min-h-105 lg:grid-cols-[minmax(0,0.44fr)_minmax(0,0.56fr)] lg:gap-10 lg:p-8",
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
              <StarOrnament className="mb-4 w-full md:mb-5" />

              <h2
                className={cn(
                  "mb-3 text-[26px] leading-normal font-bold text-text-primary",
                  "md:mb-4 md:text-[32px] lg:text-[36px]",
                  "max-[379px]:text-2xl",
                )}
              >
                {fortuneCopy.title}
              </h2>

              <p
                className={cn(
                  "max-w-120 text-[15px] leading-[1.9] font-normal text-text-secondary",
                  "md:text-base lg:text-lg",
                )}
              >
                {fortuneCopy.description}
              </p>

              <button
                type="button"
                onClick={() => draw(fortune?.id)}
                className={cn(btnPrimary, btnFortune, "mt-6 cursor-pointer md:mt-7")}
              >
                <SparkleIcon className="size-7" />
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
          onClose={handleClose}
          onRedraw={handleRedraw}
        />
      )}
    </section>
  );
}
