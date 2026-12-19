"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type RefObject,
} from "react";
import { hafezFortunes } from "@/lib/hafez-fortunes";
import type { Fortune } from "@/lib/fortunes";
import { cn } from "@/lib/utils";
import { OpenFortuneBook } from "@/components/FortuneSection/OpenFortuneBook";

const LEAF_COUNT = 6;
const OPEN_DELAY_MS = 520;
const COVER_FLIP_MS = 760;
const PAGE_FLIP_MS = 500;
const PAGE_FLIP_GAP_MS = 70;
const OPEN_PAUSE_MS = 640;

const REDUCED_MOTION_MQ = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onStoreChange: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION_MQ);
  mq.addEventListener("change", onStoreChange);
  return () => mq.removeEventListener("change", onStoreChange);
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION_MQ).matches,
    () => false,
  );
}

export const FORTUNE_BOOK_SETTLE_MS = 980;

type FortuneFlipBookProps = {
  className?: string;
  fortune: Fortune;
  settleTargetRef: RefObject<HTMLElement | null>;
  onSettled?: () => void;
};

type SettleBox = {
  left: number;
  top: number;
  width: number;
  height: number;
};

function pageVerses(fortune: Fortune, leafIndex: number, side: "front" | "back") {
  const lastLeaf = LEAF_COUNT - 1;
  const isFinalLeft = leafIndex === lastLeaf - 1 && side === "back";
  const isFinalRight = leafIndex === lastLeaf && side === "front";

  if (isFinalLeft || isFinalRight) {
    return fortune.verses.filter((_, index) =>
      isFinalRight ? index % 2 === 0 : index % 2 === 1,
    );
  }

  const pool =
    hafezFortunes[(leafIndex * 2 + (side === "back" ? 1 : 0)) % hafezFortunes.length];
  return pool.verses;
}

function getFixedContainingBlock(el: HTMLElement): HTMLElement | null {
  let node = el.parentElement;
  while (node) {
    const style = window.getComputedStyle(node);
    const willChange = style.willChange.split(",").map((value) => value.trim());
    if (
      style.transform !== "none" ||
      style.perspective !== "none" ||
      style.filter !== "none" ||
      willChange.includes("transform") ||
      willChange.includes("perspective") ||
      willChange.includes("filter") ||
      /(paint|layout|strict|content)/.test(style.contain)
    ) {
      return node;
    }
    node = node.parentElement;
  }
  return null;
}

/** Convert a viewport rect into coordinates for `position: fixed` on this element. */
function toFixedContainingBox(el: HTMLElement, rect: DOMRect): SettleBox {
  const containing = getFixedContainingBlock(el);
  if (!containing) {
    return {
      left: rect.left,
      top: rect.top,
      width: rect.width,
      height: rect.height,
    };
  }

  const box = containing.getBoundingClientRect();
  const style = window.getComputedStyle(containing);
  const borderLeft = Number.parseFloat(style.borderLeftWidth) || 0;
  const borderTop = Number.parseFloat(style.borderTopWidth) || 0;

  return {
    left: rect.left - box.left - borderLeft,
    top: rect.top - box.top - borderTop,
    width: rect.width,
    height: rect.height,
  };
}

function CoverPhoto() {
  return (
    <div className="fortune-flip-cover fortune-flip-cover--photo">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/divan-hafez-cover.png"
        alt=""
        width={472}
        height={551}
        draggable={false}
      />
    </div>
  );
}

function BackCoverFace() {
  return (
    <div className="fortune-flip-cover fortune-flip-cover--back">
      <span
        className="fortune-flip-cover__spine fortune-flip-cover__spine--back"
        aria-hidden="true"
      />
      <span className="fortune-flip-cover__frame" aria-hidden="true" />
    </div>
  );
}

function PoemPage({
  verses,
  side,
  inside = false,
}: {
  verses: string[];
  side: "front" | "back";
  inside?: boolean;
}) {
  return (
    <div
      className={cn(
        "fortune-flip-page",
        side === "front" ? "fortune-flip-page--front" : "fortune-flip-page--back",
        inside && "fortune-flip-page--inside",
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={side === "front" ? "/divan-page-back.png" : "/divan-page-front.png"}
        alt=""
        className="fortune-flip-page__art"
        draggable={false}
      />
      <div className="fortune-flip-page__poem" dir="rtl">
        {verses.map((line, index) => (
          <p key={`${line}-${index}`}>{line}</p>
        ))}
      </div>
    </div>
  );
}

function LeafFaces({
  index,
  fortune,
}: {
  index: number;
  fortune: Fortune;
}) {
  if (index === 0) {
    return (
      <>
        <div className="fortune-flip-leaf__face fortune-flip-leaf__face--front">
          <CoverPhoto />
        </div>
        <div className="fortune-flip-leaf__face fortune-flip-leaf__face--back">
          <PoemPage
            inside
            side="back"
            verses={[
              "به نام خداوند جان و خرد",
              "کزین برتر اندیشه برنگذرد",
              "خداوند نام و خداوند جای",
              "خداوند روزی‌ده رهنمای",
            ]}
          />
          <span
            className="fortune-flip-leaf__spine-shade fortune-flip-leaf__spine-shade--back"
            aria-hidden="true"
          />
        </div>
      </>
    );
  }

  if (index === LEAF_COUNT - 1) {
    return (
      <>
        <div className="fortune-flip-leaf__face fortune-flip-leaf__face--front">
          <PoemPage side="front" verses={pageVerses(fortune, index, "front")} />
          <span className="fortune-flip-leaf__spine-shade" aria-hidden="true" />
        </div>
        <div className="fortune-flip-leaf__face fortune-flip-leaf__face--back">
          <BackCoverFace />
          <span
            className="fortune-flip-leaf__spine-shade fortune-flip-leaf__spine-shade--back"
            aria-hidden="true"
          />
        </div>
      </>
    );
  }

  return (
    <>
      <div className="fortune-flip-leaf__face fortune-flip-leaf__face--front">
        <PoemPage side="front" verses={pageVerses(fortune, index, "front")} />
        <span className="fortune-flip-leaf__spine-shade" aria-hidden="true" />
      </div>
      <div className="fortune-flip-leaf__face fortune-flip-leaf__face--back">
        <PoemPage side="back" verses={pageVerses(fortune, index, "back")} />
        <span
          className="fortune-flip-leaf__spine-shade fortune-flip-leaf__spine-shade--back"
          aria-hidden="true"
        />
      </div>
    </>
  );
}

/** Desktop Hafez book: photo cover, poem pages, then settle onto the modal book. */
export function FortuneFlipBook({
  className,
  fortune,
  settleTargetRef,
  onSettled,
}: FortuneFlipBookProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const landingRef = useRef<HTMLImageElement | null>(null);
  const onSettledRef = useRef(onSettled);
  const reduceMotion = usePrefersReducedMotion();
  const [flippedCount, setFlippedCount] = useState(() =>
    reduceMotion ? LEAF_COUNT - 1 : 0,
  );
  const [isOpen, setIsOpen] = useState(reduceMotion);
  const [turningIndex, setTurningIndex] = useState<number | null>(null);
  const [showLanding, setShowLanding] = useState(false);
  const [settle, setSettle] = useState<SettleBox | null>(null);

  useEffect(() => {
    onSettledRef.current = onSettled;
  }, [onSettled]);

  useEffect(() => {
    if (reduceMotion) {
      onSettledRef.current?.();
      return;
    }

    const timers: number[] = [];
    const flipAt = (count: number, delay: number, duration: number) => {
      timers.push(
        window.setTimeout(() => {
          setIsOpen(true);
          setFlippedCount(count);
          setTurningIndex(count - 1);
        }, delay),
      );
      timers.push(
        window.setTimeout(() => {
          setTurningIndex((current) => (current === count - 1 ? null : current));
        }, delay + duration),
      );
    };

    flipAt(1, OPEN_DELAY_MS, COVER_FLIP_MS);

    for (let count = 2; count < LEAF_COUNT; count += 1) {
      const delay =
        OPEN_DELAY_MS +
        COVER_FLIP_MS +
        PAGE_FLIP_GAP_MS +
        (count - 2) * (PAGE_FLIP_MS + PAGE_FLIP_GAP_MS);
      flipAt(count, delay, PAGE_FLIP_MS);
    }

    const lastFlipStartsAt =
      OPEN_DELAY_MS +
      COVER_FLIP_MS +
      PAGE_FLIP_GAP_MS +
      (LEAF_COUNT - 3) * (PAGE_FLIP_MS + PAGE_FLIP_GAP_MS);
    const pagesDoneAt = lastFlipStartsAt + PAGE_FLIP_MS + OPEN_PAUSE_MS;

    timers.push(
      window.setTimeout(() => {
        setShowLanding(true);
      }, pagesDoneAt),
    );

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [fortune.id, reduceMotion, settleTargetRef]);

  useEffect(() => {
    if (!showLanding) return;

    let cancelled = false;
    const timers: number[] = [];

    const frame = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        if (cancelled) return;
        timers.push(
          window.setTimeout(() => {
            if (cancelled) return;
            const root = rootRef.current;
            const book = landingRef.current ?? root;
            const target = settleTargetRef.current;
            if (!root || !book || !target) {
              onSettledRef.current?.();
              return;
            }

            const from = book.getBoundingClientRect();
            const to = target.getBoundingClientRect();
            if (from.width < 8 || to.width < 8) {
              onSettledRef.current?.();
              return;
            }

            setSettle(toFixedContainingBox(root, from));

            timers.push(
              window.setTimeout(() => {
                if (cancelled || !rootRef.current) return;
                const latestTarget = settleTargetRef.current;
                if (!latestTarget) return;
                setSettle(
                  toFixedContainingBox(
                    rootRef.current,
                    latestTarget.getBoundingClientRect(),
                  ),
                );
              }, 40),
            );

            timers.push(
              window.setTimeout(() => {
                onSettledRef.current?.();
              }, FORTUNE_BOOK_SETTLE_MS + 220),
            );
          }, 520),
        );
      });
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [showLanding, settleTargetRef]);

  const settleStyle: CSSProperties | undefined = settle
    ? {
        position: "fixed",
        left: settle.left,
        top: settle.top,
        width: settle.width,
        height: settle.height,
        margin: 0,
      }
    : undefined;

  return (
    <div
      ref={rootRef}
      dir="ltr"
      className={cn(
        "fortune-flip-book",
        showLanding && "fortune-flip-book--landing",
        settle && "fortune-flip-book--settle",
        className,
      )}
      style={settleStyle}
      aria-hidden="true"
    >
      {showLanding ? (
        <OpenFortuneBook
          fortune={fortune}
          bookRef={landingRef}
          className="fortune-flip-landing"
        />
      ) : (
        <div
          className={cn(
            "fortune-flip-book__body",
            isOpen && "fortune-flip-book__body--open",
          )}
        >
          {Array.from({ length: LEAF_COUNT }, (_, index) => {
            const isFlipped = index < flippedCount;
            const isFlipping = index === turningIndex;
            // After rotateY(180), translateZ is reversed, so later flips need
            // the opposite depth to stay on top of the turned stack.
            const zOffset = (LEAF_COUNT - index) * 0.4;
            const zIndex = isFlipping
              ? 100
              : isFlipped
                ? LEAF_COUNT + index
                : LEAF_COUNT - index;

            return (
              <div
                key={index}
                className={cn(
                  "fortune-flip-leaf",
                  isFlipped && "fortune-flip-leaf--flipped",
                )}
                style={{
                  zIndex,
                  transform: isFlipped
                    ? `rotateY(180deg) translateZ(${zOffset}px)`
                    : `rotateY(0deg) translateZ(${zOffset}px)`,
                }}
              >
                <LeafFaces index={index} fortune={fortune} />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
