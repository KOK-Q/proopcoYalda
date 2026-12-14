"use client";

import { useCallback, useState } from "react";
import { Sparkles } from "lucide-react";
import { pickFortune, type Fortune } from "@/lib/fortunes";
import { FortuneModal } from "./FortuneModal";
import { HafezCover } from "./HafezCover";

/** Fortune section copy — edit these strings. */
const fortuneCopy = {
  title: "فال حافظ شب یلدا",
  description:
    "طبق رسم دیرین شب چله، نیت کنید و فال خود را از دیوان حافظ بگیرید. شعری کوتاه و تفسیری روشن برای شروع سال نو.",
  cta: "گرفتن فال",
};

function CardCurves() {
  return (
    <svg
      className="pointer-events-none absolute inset-x-0 bottom-0 h-20 w-full text-burgundy md:h-24"
      viewBox="0 0 1200 100"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M40 70C260 30 480 90 700 55C920 20 1080 75 1160 50"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.4"
      />
      <path
        d="M60 88C300 48 520 95 740 70C960 45 1100 85 1160 68"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.22"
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
      <div className="container-yalda">
        <div
          className="relative min-h-0 overflow-hidden rounded-[24px] border border-border p-5 md:min-h-[420px] md:rounded-[32px] md:p-8"
          style={{ background: "var(--gradient-card)" }}
        >
          <CardCurves />

          <div className="relative z-10 grid items-center gap-6 md:grid-cols-[56%_44%] md:gap-12">
            <div className="order-1 flex justify-center md:order-2 md:justify-end">
              <HafezCover className="mx-auto w-full" />
            </div>

            <div className="order-2 text-center md:order-1 md:text-right">
              <div className="mx-auto mb-5 flex justify-center md:mb-6 md:justify-start">
                <svg
                  width="48"
                  height="20"
                  viewBox="0 0 48 20"
                  fill="none"
                  aria-hidden="true"
                  className="text-gold"
                >
                  <path
                    d="M2 10h12M34 10h12"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeLinecap="round"
                    opacity="0.7"
                  />
                  <circle
                    cx="24"
                    cy="10"
                    r="4"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                </svg>
              </div>

              <h2 className="text-[26px] leading-[1.5] font-bold text-text-primary md:text-[36px]">
                {fortuneCopy.title}
              </h2>
              <p className="mt-4 text-[15px] leading-[1.9] text-text-secondary md:mt-5 md:text-[18px]">
                {fortuneCopy.description}
              </p>
              <div className="mt-6 flex justify-center md:mt-7 md:justify-start">
                <button
                  type="button"
                  onClick={() => draw(fortune?.id)}
                  className="btn-primary-yalda btn-fortune-yalda"
                >
                  <Sparkles
                    className="size-4 text-gold-light"
                    aria-hidden="true"
                  />
                  {fortuneCopy.cta}
                </button>
              </div>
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
