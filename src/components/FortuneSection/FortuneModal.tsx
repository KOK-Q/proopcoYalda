"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { BookOpen, Share2, X, RefreshCcw } from "lucide-react";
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

const poemLineClass =
  "w-full min-w-0 max-w-full text-center break-words text-[#3a2418] [overflow-wrap:anywhere] text-[length:clamp(1.125rem,8.4cqi,1.65rem)] leading-[1.22] md:text-[length:clamp(1.45rem,6.2cqi,2.15rem)] md:leading-[1.45]";

function OpenFortuneBook({ fortune }: { fortune: Fortune }) {
  const mid = Math.ceil(fortune.verses.length / 2);
  const rightPage = fortune.verses.slice(0, mid);
  const leftPage = fortune.verses.slice(mid);

  return (
    <div className="@container relative mx-auto w-full">
      <img
        src="/open-divan-hafez.png"
        alt="دیوان حافظ باز"
        width={1024}
        height={682}
        className="h-auto w-full object-contain drop-shadow-[0_24px_24px_rgba(0,0,0,0.48)]"
        decoding="async"
      />

      {/* Poem overlays — Iran Nastaliq, packed toward the book gutter */}
      <div
        dir="ltr"
        className="poem-nastaliq pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        {/* Visual right page — hug the left edge of this page (toward spine) */}
        <div
          className={cn(
            "absolute top-[11%] right-[15%] bottom-[23%] left-[52%]",
            "flex min-h-0 flex-col items-center justify-center gap-[0.12em] overflow-hidden px-1",
            "md:top-[12%] md:right-[17%] md:bottom-[23%] md:left-[51%] md:gap-[0.2em] md:px-2",
          )}
        >
          {rightPage.map((line) => (
            <p key={line} className={poemLineClass}>
              {line}
            </p>
          ))}
        </div>

        {/* Visual left page — hug the right edge of this page (toward spine) */}
        <div
          className={cn(
            "absolute top-[11%] right-[52%] bottom-[23%] left-[15%]",
            "flex min-h-0 flex-col items-center justify-center gap-[0.12em] overflow-hidden px-1",
            "md:top-[12%] md:right-[51%] md:bottom-[23%] md:left-[17%] md:gap-[0.2em] md:px-2",
          )}
        >
          {leftPage.map((line) => (
            <p key={line} className={poemLineClass}>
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

const REDRAW_OUT_MS = 280;
const REDRAW_IN_MS = 480;

export function FortuneModal({
  fortune,
  open,
  onClose,
  onRedraw,
}: FortuneModalProps) {
  const [shareHint, setShareHint] = useState("");
  const [isRedrawing, setIsRedrawing] = useState(false);
  const [fortuneVisible, setFortuneVisible] = useState(true);
  const pendingRevealRef = useRef(false);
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

  useEffect(() => {
    if (!open) {
      pendingRevealRef.current = false;
      setIsRedrawing(false);
      setFortuneVisible(true);
    }
  }, [open]);

  // Reveal only after the parent has swapped in the next fortune.
  useEffect(() => {
    if (!pendingRevealRef.current) return;
    pendingRevealRef.current = false;

    const frame = requestAnimationFrame(() => {
      setFortuneVisible(true);
      window.setTimeout(() => setIsRedrawing(false), REDRAW_IN_MS);
    });

    return () => cancelAnimationFrame(frame);
  }, [fortune.id]);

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

  const handleRedraw = () => {
    if (isRedrawing) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) {
      onRedraw();
      return;
    }

    setIsRedrawing(true);
    setFortuneVisible(false);
    pendingRevealRef.current = true;

    window.setTimeout(() => {
      onRedraw();
      // Fallback if the fortune id somehow did not change.
      window.setTimeout(() => {
        if (!pendingRevealRef.current) return;
        pendingRevealRef.current = false;
        setFortuneVisible(true);
        setIsRedrawing(false);
      }, 120);
    }, REDRAW_OUT_MS);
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
          "relative flex max-h-[calc(100dvh-24px)] w-[calc(100vw-24px)] flex-col overflow-x-hidden overflow-y-auto",
          "rounded-[22px] border border-[rgba(165,59,76,0.68)]",
          "bg-[radial-gradient(ellipse_at_22%_78%,rgba(83,21,33,0.25),transparent_38%),radial-gradient(ellipse_at_80%_34%,rgba(53,24,31,0.18),transparent_42%),linear-gradient(112deg,rgba(24,16,19,0.98),rgba(21,14,18,0.98))]",
          "shadow-[0_25px_100px_rgba(0,0,0,0.62)]",
          "md:h-[min(780px,calc(100vh-56px))] md:max-h-[min(780px,calc(100vh-56px))] md:w-[min(1282px,calc(100vw-56px))] md:overflow-hidden md:rounded-[34px]",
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

        <div
          className={cn(
            "relative z-10 flex min-h-0 flex-col",
            "max-md:gap-5 max-md:px-4 max-md:pb-5 max-md:pt-14",
            "md:h-full md:flex-row md:items-center md:gap-6 md:px-10 md:pb-24 md:pt-12",
          )}
        >
          <div
            className={cn(
              "flex w-full min-w-0 shrink-0 justify-center",
              "max-md:-mx-4 max-md:w-[calc(100%+2rem)]",
              "md:w-[58%]",
              "transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none",
              fortuneVisible
                ? "translate-y-0 scale-100 opacity-100 max-md:scale-[1.08]"
                : "translate-y-3 scale-[0.96] opacity-0",
            )}
          >
            <OpenFortuneBook key={fortune.id} fortune={fortune} />
          </div>

          <div className="flex min-w-0 flex-1 flex-col items-center md:items-stretch md:justify-center md:gap-5">
            <section
              dir="rtl"
              className="flex flex-col items-center text-center"
            >
              <StarOrnament className="mb-2 w-full max-w-56 md:mb-4 md:max-w-none" />

              <h2
                id="fortune-modal-title"
                className="w-full text-center text-[22px] leading-[1.45] font-extrabold text-text-primary sm:text-[27px] md:mb-0 md:text-[36px] lg:text-[40px]"
              >
                {modalCopy.headlineLead}{" "}
                <span className="text-[#b84455]">{modalCopy.headlineAccent}</span>
              </h2>
            </section>

            <div
              dir="rtl"
              className={cn(
                "w-full rounded-2xl border border-[rgba(135,86,91,0.38)] p-4 text-right",
                "bg-[linear-gradient(135deg,rgba(42,27,32,0.8),rgba(35,22,27,0.88))]",
                "sm:rounded-md sm:p-5 md:rounded-[28px] md:px-8 md:py-7",
                "transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none",
                fortuneVisible
                  ? "translate-y-0 scale-100 opacity-100"
                  : "translate-y-3 scale-[0.98] opacity-0",
              )}
            >
              <div className="mb-2.5 flex items-center gap-2.5 text-gold md:mb-4.5 md:gap-3">
                <BookOpen className="size-5 shrink-0 md:size-7" aria-hidden="true" />
                <span className="text-lg font-semibold md:text-[25px]">
                  {modalCopy.interpretationTitle}
                </span>
              </div>
              <p
                key={fortune.id}
                className={cn(
                  "text-[14px] leading-[1.85] font-normal text-[#e4dddd] sm:text-[15px] md:text-[20px] md:leading-[1.72] lg:text-[23px]",
                  fortuneVisible &&
                    "animate-in fade-in slide-in-from-bottom-2 duration-500 motion-reduce:animate-none",
                )}
              >
                {fortune.interpretation}
              </p>
            </div>
          </div>
        </div>

        <div
          dir="rtl"
          className={cn(
            "relative z-20 mt-auto flex flex-col items-center justify-center gap-3 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-2",
            "sm:flex-row sm:gap-5 sm:pb-5",
            "md:absolute md:inset-x-0 md:bottom-8 md:mt-0 md:gap-7 md:pb-0 md:pt-0",
          )}
        >
          <button
            type="button"
            onClick={handleRedraw}
            disabled={isRedrawing}
            aria-busy={isRedrawing}
            className={cn(
              btnPrimary,
              btnFortune,
              "box-border h-13 w-[min(100%,260px)] min-h-13 min-w-[min(100%,260px)] max-w-[260px] shrink-0",
              "sm:h-auto sm:min-h-[52px] sm:w-[232px] sm:min-w-[232px] sm:max-w-none",
              "disabled:pointer-events-none disabled:opacity-80",
            )}
          >
            {modalCopy.redraw}
            <RefreshCcw
              className={cn(
                "size-4 shrink-0 transition-transform",
                isRedrawing && "animate-spin",
              )}
              aria-hidden="true"
            />
          </button>
          <button
            type="button"
            onClick={handleShare}
            disabled={isRedrawing}
            className={cn(
              btnSecondary,
              "box-border h-13 w-[min(100%,260px)] min-h-13 min-w-[min(100%,260px)] max-w-[260px] shrink-0",
              "sm:h-auto sm:min-h-[52px] sm:w-[232px] sm:min-w-[232px] sm:max-w-none",
              "disabled:pointer-events-none disabled:opacity-80",
            )}
          >
            {shareHint || modalCopy.share}
            <Share2 className="size-4 shrink-0 text-gold" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
