"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { BookOpen, Share2, X, RefreshCcw } from "lucide-react";
import { StarOrnament } from "@/components/StarOrnament";
import type { Fortune } from "@/lib/fortunes";
import { btnFortune, btnPrimary, btnSecondary } from "@/lib/ui";
import { cn } from "@/lib/utils";
import { FortuneShareSheet } from "@/components/FortuneSection/FortuneShareSheet";
import {
  downloadFortunePoster,
  renderFortunePoster,
  shareFortunePosterNative,
  SHARE_TEXT,
  uploadFortunePoster,
  type PreparedFortuneShare,
} from "@/components/FortuneSection/poster";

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

const MOBILE_MAX_MQ = "(max-width: 767px)";

function subscribeMobileMd(onStoreChange: () => void) {
  const mq = window.matchMedia(MOBILE_MAX_MQ);
  mq.addEventListener("change", onStoreChange);
  return () => mq.removeEventListener("change", onStoreChange);
}

/** True below Tailwind `md` (768px) — used to swap fortune art mobile vs desktop. */
function useIsMobileLayout() {
  return useSyncExternalStore(
    subscribeMobileMd,
    () => window.matchMedia(MOBILE_MAX_MQ).matches,
    () => true,
  );
}

const modalCopy = {
  headlineLead: "فال شما",
  headlineAccent: "در شب یلدا",
  interpretationTitle: "تعبیر فال",
  redraw: "گرفتن فال جدید",
  share: "اشتراک‌گذاری فال",
  downloaded: "پوستر ذخیره شد",
  shared: "پوستر و لینک آماده شد",
  linkCopied: "لینک کپی شد",
  downloadFailed: "ساخت پوستر نشد",
};

const poemLineClass =
  "w-full min-w-0 max-w-full text-center break-words text-[#3a2418] [overflow-wrap:anywhere] text-[length:clamp(1.35rem,10cqi,1.95rem)] leading-[1.28] md:text-[length:clamp(1.6rem,7cqi,2.35rem)] md:leading-[1.5]";

/** Soft gold sparkles orbiting the redraw star. */
const REDRAW_SPARKLES = [
  { top: "8%", left: "52%", size: 7, delay: "0s", duration: "1.15s", dx: "5px", dy: "-8px", ray: false },
  { top: "18%", left: "78%", size: 5, delay: "0.18s", duration: "1.35s", dx: "7px", dy: "-3px", ray: false },
  { top: "42%", left: "92%", size: 6, delay: "0.35s", duration: "1.2s", dx: "6px", dy: "4px", ray: true },
  { top: "72%", left: "82%", size: 8, delay: "0.12s", duration: "1.45s", dx: "4px", dy: "7px", ray: false },
  { top: "88%", left: "55%", size: 5, delay: "0.48s", duration: "1.25s", dx: "-3px", dy: "8px", ray: false },
  { top: "78%", left: "22%", size: 6, delay: "0.28s", duration: "1.4s", dx: "-7px", dy: "5px", ray: true },
  { top: "48%", left: "8%", size: 7, delay: "0.08s", duration: "1.3s", dx: "-8px", dy: "-2px", ray: false },
  { top: "20%", left: "18%", size: 5, delay: "0.55s", duration: "1.5s", dx: "-5px", dy: "-7px", ray: false },
  { top: "32%", left: "62%", size: 4, delay: "0.22s", duration: "1.1s", dx: "3px", dy: "-5px", ray: false },
  { top: "62%", left: "38%", size: 4, delay: "0.4s", duration: "1.28s", dx: "-4px", dy: "3px", ray: false },
] as const;

function RedrawStarBurst() {
  return (
    <div className="relative flex size-36 items-center justify-center md:size-44">
      {REDRAW_SPARKLES.map((sparkle, index) => (
        <span
          key={index}
          className="fortune-sparkle-wrap"
          style={{
            top: sparkle.top,
            left: sparkle.left,
            ["--sparkle-delay" as string]: sparkle.delay,
            ["--sparkle-duration" as string]: sparkle.duration,
            ["--sparkle-dx" as string]: sparkle.dx,
            ["--sparkle-dy" as string]: sparkle.dy,
          }}
        >
          <span
            className={cn(
              "fortune-sparkle",
              sparkle.ray && "fortune-sparkle--ray",
            )}
            style={{
              width: sparkle.ray ? 2 : sparkle.size,
              height: sparkle.ray ? sparkle.size * 2.2 : sparkle.size,
            }}
          />
        </span>
      ))}

      <img
        src="/yalda-star-ornament.png"
        alt=""
        width={160}
        height={160}
        className={cn(
          "fortune-star-spin relative z-[1] size-16 object-contain drop-shadow-[0_0_28px_rgba(221,160,110,0.45)] md:size-20",
          "animate-in fade-in zoom-in-90 duration-500 motion-reduce:animate-none",
        )}
      />

      {/* Soft glow behind the star */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[22%] rounded-full bg-[radial-gradient(circle,rgba(221,160,110,0.28)_0%,rgba(221,160,110,0)_70%)]"
      />
    </div>
  );
}

function OpenFortuneBook({ fortune }: { fortune: Fortune }) {
  const isMobile = useIsMobileLayout();
  const mid = Math.ceil(fortune.verses.length / 2);
  const rightPage = fortune.verses.slice(0, mid);
  const leftPage = fortune.verses.slice(mid);

  return (
    <div className="@container relative mx-auto w-full">
      {isMobile ? (
        <img
          key="fortune-scroll"
          src="/fortune-scroll-v4.png"
          alt="طومار فال"
          width={819}
          height={545}
          className="h-[clamp(320px,90vw,480px)] w-full object-fill drop-shadow-[0_24px_24px_rgba(0,0,0,0.48)]"
          decoding="async"
          fetchPriority="high"
        />
      ) : (
        <img
          key="fortune-book"
          src="/open-divan-hafez.png"
          alt="دیوان حافظ باز"
          width={1024}
          height={682}
          className="h-auto w-full object-contain drop-shadow-[0_24px_24px_rgba(0,0,0,0.48)]"
          decoding="async"
          fetchPriority="high"
        />
      )}

      {/* Poem overlays — Iran Nastaliq */}
      <div
        dir="ltr"
        className="poem-nastaliq pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        {isMobile ? (
          <div className="absolute inset-[14%_12%_20%_12%] flex min-h-0 flex-col items-center justify-center gap-[0.14em] overflow-hidden px-2">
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
                "flex min-h-0 flex-col items-center justify-center gap-[0.2em] overflow-hidden",
              )}
            >
              {rightPage.map((line, index) => (
                <p key={`${fortune.id}-r-${index}`} className={poemLineClass}>
                  {line}
                </p>
              ))}
            </div>
            <div
              className={cn(
                "absolute top-[12%] right-[51%] bottom-[23%] left-[17%]",
                "flex min-h-0 flex-col items-center justify-center gap-[0.2em] overflow-hidden",
              )}
            >
              {leftPage.map((line, index) => (
                <p key={`${fortune.id}-l-${index}`} className={poemLineClass}>
                  {line}
                </p>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Screen-reader poem */}
      <p className="sr-only">{fortune.verses.join(" ")}</p>
    </div>
  );
}

/**
 * Open reveal: spinning star → crossfade (star out + fortune in) → idle
 * Redraw: content out → spinning star → crossfade → idle (exactly 2s)
 */
type RedrawPhase = "idle" | "content-out" | "star" | "crossfade";

const OPEN_STAR_HOLD_MS = 980;
const OPEN_CROSSFADE_MS = 480;

const REDRAW_CONTENT_OUT_MS = 280;
const REDRAW_STAR_HOLD_MS = 1320;
const REDRAW_CROSSFADE_MS = 400;
/** redraw: 280 + 1320 + 400 = 2000ms */

export function FortuneModal({
  fortune,
  open,
  onClose,
  onRedraw,
}: FortuneModalProps) {
  const [shareHint, setShareHint] = useState("");
  const [sharing, setSharing] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [preparedShare, setPreparedShare] = useState<
    (PreparedFortuneShare & { fortuneId: number }) | null
  >(null);
  // Start behind the star veil so the first paint never flashes the fortune.
  const [phase, setPhase] = useState<RedrawPhase>("star");
  // Bumps only when an animated open reveal should run (not on reduce-motion).
  const [revealGen, setRevealGen] = useState(0);
  // false so the first `open` still counts as a transition into the reveal.
  const [wasOpen, setWasOpen] = useState(false);
  const timersRef = useRef<number[]>([]);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const onCloseRef = useRef(onClose);
  const onRedrawRef = useRef(onRedraw);
  const isClient = useIsClient();

  const clearRedrawTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const queueTimeout = (fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  };

  // Adjust phase when `open` flips — avoids setState-in-effect cascading renders.
  if (open !== wasOpen) {
    setWasOpen(open);
    if (!open) {
      setPhase("star");
    } else {
      const reduceMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduceMotion) {
        setPhase("idle");
      } else {
        setPhase("star");
        setRevealGen((gen) => gen + 1);
      }
    }
  }

  // Keep latest callbacks without reading/writing refs during render
  // (avoids react-hooks/refs), and without re-subscribing Escape/scroll.
  useEffect(() => {
    onCloseRef.current = onClose;
    onRedrawRef.current = onRedraw;
  }, [onClose, onRedraw]);

  const handleClose = () => {
    clearRedrawTimers();
    setPhase("star");
    onCloseRef.current();
  };

  // Lock scroll + Escape while open. Do NOT clear redraw timers on cleanup —
  // parent re-renders must not abort the reveal mid-flight.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        clearRedrawTimers();
        setPhase("star");
        onCloseRef.current();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  // Schedule the open reveal timers only; phase is primed above when `open` changes.
  useEffect(() => {
    if (!open || revealGen === 0) {
      if (!open) clearRedrawTimers();
      return;
    }

    clearRedrawTimers();
    queueTimeout(() => {
      setPhase("crossfade");
      queueTimeout(() => {
        setPhase("idle");
      }, OPEN_CROSSFADE_MS);
    }, OPEN_STAR_HOLD_MS);

    return () => clearRedrawTimers();
  }, [open, revealGen]);

  // Keep the loading veil centered — no scroll under the star on mobile.
  useEffect(() => {
    if (phase === "idle") return;
    const panel = panelRef.current;
    if (!panel) return;
    panel.scrollTop = 0;
  }, [phase]);

  useEffect(() => {
    if (!shareHint) return;
    const id = setTimeout(() => setShareHint(""), 2000);
    return () => clearTimeout(id);
  }, [shareHint]);

  // Render (and upload when possible) while the user reads the fal.
  // Enable share as soon as the PNG blob is ready — do not block the button
  // on upload (production Docker used to fail mkdir .posters and leave share dead).
  useEffect(() => {
    if (!open) return;

    let cancelled = false;
    const fortuneId = fortune.id;

    void (async () => {
      const blob = await renderFortunePoster(fortune);
      if (cancelled) return;

      // Blob alone is enough to enable the button; prefer /p/<id> when upload works.
      setPreparedShare({
        fortuneId,
        blob,
        url: window.location.origin,
      });

      try {
        const url = await uploadFortunePoster(blob, fortuneId);
        if (!cancelled) setPreparedShare({ fortuneId, blob, url });
      } catch {
        /* keep origin fallback — share sheet / native share still work */
      }
    })().catch(() => {
      /* render failed — share stays disabled */
    });

    return () => {
      cancelled = true;
    };
  }, [open, fortune]);

  useEffect(() => () => clearRedrawTimers(), []);

  if (!open || !isClient) return null;

  const isRedrawing = phase !== "idle";
  const readyShare =
    preparedShare && preparedShare.fortuneId === fortune.id
      ? preparedShare
      : null;
  const shareReady = readyShare !== null;
  const showContent =
    phase === "idle" || phase === "content-out" || phase === "crossfade";
  const contentVisible = phase === "idle" || phase === "crossfade";
  const showStar = phase === "star" || phase === "crossfade";
  const starVisible = phase === "star";

  
const handleShare = async () => {
  if (sharing || isRedrawing || !readyShare) return;

  const isMobile = window.matchMedia(
    "(max-width: 767px)"
  ).matches;

  // Mobile: use the native OS share sheet
  if (isMobile) {
    if (typeof navigator.share !== "function") {
      console.error("Native Share API is unavailable", {
        secureContext: window.isSecureContext,
        userAgent: navigator.userAgent,
      });

      setShareHint("اشتراک‌گذاری در این مرورگر پشتیبانی نمی‌شود");
      return;
    }

    // Invoke native share immediately from the click handler.
    const sharePromise = shareFortunePosterNative(
      fortune,
      readyShare
    );

    setSharing(true);

    try {
      const result = await sharePromise;

      if (result.shared) {
        setShareHint(modalCopy.shared);
      } else {
        setShareHint("اشتراک‌گذاری انجام نشد");
      }
    } catch (error) {
      console.error("Native share failed:", error);
      setShareHint("اشتراک‌گذاری انجام نشد");
    } finally {
      setSharing(false);
    }

    return;
  }

  // Desktop: keep the existing custom modal
  setSharing(true);

  try {
    downloadFortunePoster(readyShare.blob, fortune.id);
    setSheetOpen(true);
    setShareHint(modalCopy.shared);
  } catch {
    setShareHint(modalCopy.downloadFailed);
  } finally {
    setSharing(false);
  }
};


  const handleRedraw = () => {
    if (isRedrawing) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) {
      onRedrawRef.current();
      return;
    }

    clearRedrawTimers();
    setPhase("content-out");

    queueTimeout(() => {
      onRedrawRef.current();
      setPhase("star");

      queueTimeout(() => {
        // Crossfade: new fortune fades in while the star veil fades out
        setPhase("crossfade");

        queueTimeout(() => {
          setPhase("idle");
        }, REDRAW_CROSSFADE_MS);
      }, REDRAW_STAR_HOLD_MS);
    }, REDRAW_CONTENT_OUT_MS);
  };

  return createPortal(
    <>
    <div
      className={cn(
        "fixed inset-0 z-100 flex items-center justify-center bg-black/55 p-3 backdrop-blur-[5px] md:p-7",
        "animate-in fade-in duration-500 ease-out motion-reduce:animate-none",
      )}
      role="dialog"
      aria-modal="true"
      aria-labelledby="fortune-modal-title"
      onClick={handleClose}
    >
      <div
        className={cn(
          "relative flex max-h-[calc(100dvh-24px)] w-[calc(100vw-24px)] flex-col overflow-x-hidden",
          // Lock scroll while the redraw star is showing (especially on mobile)
          isRedrawing
            ? "overflow-y-hidden overscroll-none"
            : "overflow-y-auto overscroll-contain",
          "rounded-[22px] border border-[rgba(165,59,76,0.68)]",
          "bg-[radial-gradient(ellipse_at_22%_78%,rgba(83,21,33,0.25),transparent_38%),radial-gradient(ellipse_at_80%_34%,rgba(53,24,31,0.18),transparent_42%),linear-gradient(112deg,rgba(24,16,19,0.98),rgba(21,14,18,0.98))]",
          "shadow-[0_25px_100px_rgba(0,0,0,0.62)]",
          "md:h-[min(780px,calc(100vh-56px))] md:max-h-[min(780px,calc(100vh-56px))] md:w-[min(1282px,calc(100vw-56px))] md:overflow-hidden md:rounded-[34px]",
          "animate-in fade-in zoom-in-95 slide-in-from-bottom-3 duration-500 ease-out motion-reduce:animate-none",
        )}
        ref={panelRef}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="بستن"
          disabled={isRedrawing}
          className="absolute inset-e-3 top-3 z-40 flex size-10 items-center justify-center rounded-full bg-[rgba(78,57,61,0.46)] text-text-primary transition-colors hover:bg-[rgba(78,57,61,0.7)] disabled:pointer-events-none md:inset-e-5.5 md:top-5.5 md:size-12"
        >
          <X className="size-5 md:size-6" />
        </button>

        {/* Full-card shadow veil + centered spinning star while redrawing */}
        <div
          aria-hidden={!showStar}
          className={cn(
            "pointer-events-none absolute inset-0 z-30 overflow-hidden rounded-[inherit]",
            "transition-opacity duration-500 ease-out motion-reduce:transition-none",
            showStar && starVisible
              ? "opacity-100"
              : showStar
                ? "opacity-0"
                : "opacity-0",
          )}
        >
          {/* Deep shadows covering the whole card background */}
          <div
            className="absolute inset-0 bg-[rgba(8,4,6,0.72)]"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(83,21,33,0.18)_0%,rgba(10,5,8,0.55)_48%,rgba(4,2,3,0.88)_100%)]"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(221,160,110,0.16)_0%,rgba(221,160,110,0.05)_28%,transparent_58%)]"
            aria-hidden="true"
          />
          {/* Soft corner shade for depth */}
          <div
            className="absolute inset-0 shadow-[inset_0_0_80px_rgba(0,0,0,0.55),inset_0_0_160px_rgba(0,0,0,0.35)]"
            aria-hidden="true"
          />

          <div className="absolute inset-0 flex items-center justify-center">
            {showStar && <RedrawStarBurst />}
          </div>
        </div>

        <div
          className={cn(
            "relative z-10 grid min-h-0 w-full shrink-0 grid-cols-1",
            "max-md:gap-5 max-md:px-4 max-md:pb-2 max-md:pt-14",
            // Desktop: title on top-left; tabir + book share one row (aligned)
            "md:h-full md:grid-cols-[42%_58%] md:grid-rows-[auto_minmax(0,1fr)] md:items-start md:gap-x-6 md:gap-y-0 md:px-10 md:pb-24 md:pt-12",
            "transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none",
            showContent && contentVisible
              ? "translate-y-0 scale-100 opacity-100"
              : "pointer-events-none translate-y-3 scale-[0.985] opacity-0",
          )}
          aria-hidden={!contentVisible}
        >
          {/* Mobile: star + title first. Desktop: top of left column. */}
          <section
            dir="rtl"
            className="order-1 flex flex-col items-center text-center md:col-start-1 md:row-start-1"
          >
            <StarOrnament className="mb-2 w-full max-w-56 md:mb-3 md:max-w-none" />

            <h2
              id="fortune-modal-title"
              className="w-full text-center text-[22px] leading-[1.45] font-extrabold text-text-primary sm:text-[27px] md:mb-0 md:text-[36px] lg:text-[40px]"
            >
              {modalCopy.headlineLead}{" "}
              <span className="text-[#b84455]">{modalCopy.headlineAccent}</span>
            </h2>
          </section>

          {/* Mobile: book after title. Desktop: same row as tabir card. */}
          <div
            className={cn(
              "order-2 flex w-full min-w-0 shrink-0 justify-center",
              "max-md:-mx-4 max-md:w-[calc(100%+2rem)]",
              "md:col-start-2 md:row-start-2 md:h-full md:items-center",
              contentVisible && "max-md:scale-[1.08]",
            )}
          >
            <OpenFortuneBook fortune={fortune} />
          </div>

          {/* Mobile: interpretation last. Desktop: same row as book. */}
          <div
            dir="rtl"
            className={cn(
              "order-3 w-full rounded-2xl border border-[rgba(135,86,91,0.38)] p-4 text-right",
              "bg-[linear-gradient(135deg,rgba(42,27,32,0.8),rgba(35,22,27,0.88))]",
              "sm:rounded-md sm:p-5 md:col-start-1 md:row-start-2 md:self-center md:rounded-[28px] md:px-8 md:py-7",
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
              className="text-[14px] leading-[1.85] font-normal text-[#e4dddd] sm:text-[15px] md:text-[20px] md:leading-[1.72] lg:text-[23px]"
            >
              {fortune.interpretation}
            </p>
          </div>
        </div>

        <div
          dir="rtl"
          className={cn(
            // Mobile: in-flow after content (no mt-auto — that pinned buttons over scroll)
            "relative z-20 flex shrink-0 flex-col items-center justify-center gap-3 px-4 pt-4",
            "pb-[max(1.25rem,env(safe-area-inset-bottom))]",
            "sm:flex-row sm:gap-5 sm:pb-5 sm:pt-3",
            // Desktop: unchanged — absolute bottom bar
            "md:absolute md:inset-x-0 md:bottom-8 md:mt-0 md:gap-7 md:pb-0 md:pt-0",
            "transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none",
            showContent && contentVisible
              ? "translate-y-0 opacity-100"
              : "pointer-events-none translate-y-3 opacity-0",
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
              "box-border h-13 w-[min(100%,260px)] min-h-13 min-w-[min(100%,260px)] max-w-65 shrink-0",
              "sm:h-auto sm:min-h-13 sm:w-58 sm:min-w-58 sm:max-w-none",
              "disabled:pointer-events-none disabled:opacity-80",
            )}
          >
            {modalCopy.redraw}
            <RefreshCcw className="size-4 shrink-0" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleShare}
            disabled={isRedrawing || sharing || !shareReady}
            aria-busy={sharing || !shareReady}
            className={cn(
              btnSecondary,
              "box-border h-13 w-[min(100%,260px)] min-h-13 min-w-[min(100%,260px)] max-w-65 shrink-0",
              "sm:h-auto sm:min-h-13 sm:w-58 sm:min-w-58 sm:max-w-none",
              "disabled:pointer-events-none disabled:opacity-80",
            )}
          >
            {shareHint || modalCopy.share}
            <Share2 className="size-4 shrink-0 text-gold" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
    <FortuneShareSheet
      open={sheetOpen && Boolean(readyShare)}
      onOpenChange={setSheetOpen}
      text={SHARE_TEXT}
      url={readyShare?.url ?? ""}
      onCopied={() => setShareHint(modalCopy.linkCopied)}
    />
    </>,
    document.body,
  );
}
