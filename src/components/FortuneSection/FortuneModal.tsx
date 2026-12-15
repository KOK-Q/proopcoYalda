"use client";

import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { BookOpen, Share2, X } from "lucide-react";
import { SparkleIcon } from "@/components/SparkleIcon";
import { StarOrnament } from "@/components/StarOrnament";
import type { Fortune } from "@/lib/fortunes";
import { btnFortune, btnPrimary, btnSecondary } from "@/lib/ui";
import { cn } from "@/lib/utils";

type FortuneModalProps = {
  fortune: Fortune;
  open: boolean;
  onClose: () => void;
  onRedraw: () => void;
};

const subscribeNoop = () => () => {};

/** True after hydration, so the modal can portal onto document.body. */
function useIsClient() {
  return useSyncExternalStore(subscribeNoop, () => true, () => false);
}

const modalCopy = {
  headlineLead: "فال شما",
  headlineAccent: "در شب یلدا",
  interpretationTitle: "تعبیر فال",
  redraw: "گرفتن فال جدید",
  share: "اشتراک‌گذاری فال",
  copied: "کپی شد",
};

function ModalWaves() {
  return (
    <svg
      className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-45 w-full md:h-62.5"
      viewBox="0 0 1282 250"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="fortuneWaveStroke" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#a43b4d" stopOpacity=".2" />
          <stop offset=".48" stopColor="#8d2b3e" stopOpacity=".08" />
          <stop offset="1" stopColor="#a43b4d" stopOpacity=".18" />
        </linearGradient>
        <linearGradient id="fortuneWaveFill" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#742333" stopOpacity=".08" />
          <stop offset="1" stopColor="#742333" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0 42 C110 70 195 132 310 165 C430 201 535 212 650 206 C835 196 930 102 1065 102 C1150 102 1222 130 1282 150 L1282 250 L0 250Z"
        fill="url(#fortuneWaveFill)"
      />
      <path
        d="M0 42 C110 70 195 132 310 165 C430 201 535 212 650 206 C835 196 930 102 1065 102 C1150 102 1222 130 1282 150"
        stroke="url(#fortuneWaveStroke)"
        strokeWidth="1.3"
        fill="none"
      />
      <path
        d="M0 108 C140 128 228 179 345 206 C485 238 600 245 725 228 C885 207 982 160 1100 164 C1170 166 1230 184 1282 202"
        stroke="#8f2d40"
        strokeOpacity=".14"
        strokeWidth="1.1"
        fill="none"
      />
    </svg>
  );
}

function OpenFortuneBook({ fortune }: { fortune: Fortune }) {
  const mid = Math.ceil(fortune.verses.length / 2);
  const rightPage = fortune.verses.slice(0, mid);
  const leftPage = fortune.verses.slice(mid);

  return (
    <div className="relative mx-auto w-full max-w-165">
      <Image
        src="/open-divan-hafez.png"
        alt="دیوان حافظ باز"
        width={819}
        height={592}
        priority
        className="h-auto w-full object-contain drop-shadow-[0_24px_24px_rgba(0,0,0,0.48)]"
      />

      {/* Poem overlays — Iran Nastaliq, packed toward the book gutter */}
      <div
        dir="ltr"
        className="poem-nastaliq pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        {/* Visual right page — hug the left edge of this page (toward spine) */}
        <div
          className={cn(
            "absolute top-[12%] right-[18%] bottom-[24%] left-[50%]",
            "flex flex-col items-start justify-center gap-0 pl-2 pr-1 text-center",
            "md:gap-1.25 md:pl-3 md:pr-2",
          )}
        >
          {rightPage.map((line) => (
            <p
              key={line}
              className="max-w-full text-[32px] leading-[1.45] text-[#3a2418] md:text-[28px] md:leading-loose lg:text-[34px]"
            >
              {line}
            </p>
          ))}
        </div>

        {/* Visual left page — hug the right edge of this page (toward spine) */}
        <div
          className={cn(
            "absolute top-[12%] right-[50%] bottom-[24%] left-[18%]",
            "flex flex-col items-end justify-center gap-0 pl-1 pr-2 text-center",
            "md:gap-1.25 md:pl-2 md:pr-3",
          )}
        >
          {leftPage.map((line) => (
            <p
              key={line}
              className="max-w-full text-[28px] leading-[1.45] text-[#3a2418] md:text-[28px] md:leading-loose lg:text-[34px]"
            >
              {line}
            </p>
          ))}
        </div>
      </div>

      {/* Screen-reader poem */}
      <p className="sr-only">{fortune.verses.join(" ")}</p>
    </div>
  );
}

export function FortuneModal({
  fortune,
  open,
  onClose,
  onRedraw,
}: FortuneModalProps) {
  const [shareHint, setShareHint] = useState("");
  const isClient = useIsClient();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!shareHint) return;
    const id = setTimeout(() => setShareHint(""), 2000);
    return () => clearTimeout(id);
  }, [shareHint]);

  if (!open || !isClient) return null;

  const poemText = fortune.verses.join("\n");
  const shareText = `${poemText}\n\n${modalCopy.interpretationTitle}:\n${fortune.interpretation}\n\n— پراپکو | شب یلدا`;

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${modalCopy.headlineLead} ${modalCopy.headlineAccent}`,
          text: shareText,
        });
        return;
      }
      await navigator.clipboard.writeText(shareText);
      setShareHint(modalCopy.copied);
    } catch {
      // User cancelled share or clipboard unavailable — ignore.
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-100 flex items-center justify-center bg-black/55 p-3 backdrop-blur-[5px] md:p-7"
      role="dialog"
      aria-modal="true"
      aria-labelledby="fortune-modal-title"
      onClick={onClose}
    >
      <div
        className={cn(
          "relative flex max-h-[calc(100dvh-24px)] w-[calc(100vw-24px)] flex-col overflow-y-auto",
          "rounded-[22px] border border-[rgba(165,59,76,0.68)]",
          "bg-[radial-gradient(ellipse_at_22%_78%,rgba(83,21,33,0.25),transparent_38%),radial-gradient(ellipse_at_80%_34%,rgba(53,24,31,0.18),transparent_42%),linear-gradient(112deg,rgba(24,16,19,0.98),rgba(21,14,18,0.98))]",
          "shadow-[0_25px_100px_rgba(0,0,0,0.62)]",
          "md:max-h-[min(780px,calc(100vh-56px))] md:w-[min(1282px,calc(100vw-56px))] md:rounded-[34px]",
          "animate-in fade-in zoom-in-95 duration-400 motion-reduce:animate-none",
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="بستن"
          className="absolute inset-e-3 top-3 z-20 flex size-10 items-center justify-center rounded-full bg-[rgba(78,57,61,0.46)] text-text-primary transition-colors hover:bg-[rgba(78,57,61,0.7)] md:inset-e-5.5 md:top-5.5 md:size-12"
        >
          <X className="size-5 md:size-6" />
        </button>

        <ModalWaves />

        <div
          dir="ltr"
          className={cn(
            "relative z-10 grid items-start gap-5 px-4 pb-28 pt-14",
            "md:grid-cols-[1.08fr_0.92fr] md:gap-10 md:px-11 md:pb-28 md:pt-19.5",
            "max-md:gap-4 max-md:px-4.5 max-md:pb-44 max-md:pt-14.5",
            "max-md:[grid-template-areas:'title'_'book'_'meaning']",
            "md:[grid-template-areas:'book_title'_'book_meaning']",
          )}
        >
          <div className="flex min-w-0 justify-center [grid-area:book]">
            <OpenFortuneBook fortune={fortune} />
          </div>

          <section
            dir="rtl"
            className="flex flex-col items-center text-center [grid-area:title]"
          >
            <StarOrnament className="mb-3 w-full md:mb-4" />

            <h2
              id="fortune-modal-title"
              className="w-full text-center text-[27px] leading-[1.45] font-extrabold text-text-primary md:mb-0 md:text-[36px] lg:text-[40px]"
            >
              {modalCopy.headlineLead}{" "}
              <span className="text-[#b84455]">{modalCopy.headlineAccent}</span>
            </h2>
          </section>

          <div
            dir="rtl"
            className={cn(
              "w-full rounded-md border border-[rgba(135,86,91,0.38)] p-5 text-right [grid-area:meaning]",
              "bg-[linear-gradient(135deg,rgba(42,27,32,0.8),rgba(35,22,27,0.88))]",
              "md:rounded-[28px] md:px-8 md:py-7",
            )}
          >
            <div className="mb-3 flex items-center gap-3 text-gold md:mb-4.5">
              <BookOpen className="size-6 shrink-0 md:size-7" aria-hidden="true" />
              <span className="text-xl font-semibold md:text-[25px]">
                {modalCopy.interpretationTitle}
              </span>
            </div>
            <p className="text-[15px] leading-[1.8] font-normal text-[#e4dddd] md:text-[20px] md:leading-[1.72] lg:text-[23px]">
              {fortune.interpretation}
            </p>
          </div>
        </div>

        <div
          dir="rtl"
          className={cn(
            "absolute inset-x-0 bottom-4 z-20 flex flex-col items-center justify-center gap-3 px-4",
            "sm:flex-row sm:gap-5 md:bottom-8 md:gap-7",
          )}
        >
          <button
            type="button"
            onClick={onRedraw}
            className={cn(btnPrimary, btnFortune, "max-sm:w-full")}
          >
            {modalCopy.redraw}
            <SparkleIcon className="size-5" />
          </button>
          <button
            type="button"
            onClick={handleShare}
            className={cn(btnSecondary, "max-sm:w-full")}
          >
            {shareHint || modalCopy.share}
            <Share2 className="size-4 text-gold" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
