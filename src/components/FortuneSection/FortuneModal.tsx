"use client";

import { useEffect, useState } from "react";
import { RefreshCw, Share2, X } from "lucide-react";
import type { Fortune } from "@/lib/fortunes";

type FortuneModalProps = {
  fortune: Fortune;
  open: boolean;
  onClose: () => void;
  onRedraw: () => void;
};

const modalCopy = {
  title: "فال حافظ شما",
  interpretationTitle: "تفسیر فال",
  redraw: "فال دوباره",
  share: "اشتراک‌گذاری فال",
  copied: "کپی شد",
};

export function FortuneModal({
  fortune,
  open,
  onClose,
  onRedraw,
}: FortuneModalProps) {
  const [shareHint, setShareHint] = useState("");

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

  if (!open) return null;

  const shareText = `${fortune.poem}\n\n${modalCopy.interpretationTitle}:\n${fortune.interpretation}\n\n— پراپکو | شب یلدا`;

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: modalCopy.title,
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

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/72 p-3 backdrop-blur-[8px] md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="fortune-modal-title"
      onClick={onClose}
    >
      <div
        className="modal-yalda-enter relative flex max-h-[calc(100dvh-24px)] w-[calc(100vw-24px)] flex-col overflow-y-auto rounded-[24px] border border-border bg-bg-secondary p-5 md:max-h-[min(760px,calc(100vh-64px))] md:w-[min(1120px,calc(100vw-64px))] md:rounded-[32px] md:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="بستن"
          className="absolute start-4 top-4 flex size-11 items-center justify-center rounded-xl border border-border text-text-secondary transition-colors duration-250 hover:text-text-primary md:start-6 md:top-6"
        >
          <X className="size-5" />
        </button>

        <h2
          id="fortune-modal-title"
          className="pe-12 text-[24px] font-bold text-text-primary md:text-[32px]"
        >
          {modalCopy.title}
        </h2>

        <div className="mt-6 grid flex-1 gap-8 md:mt-8 md:grid-cols-2 md:gap-10">
          {/* Poem first on mobile */}
          <div className="order-1">
            <p className="whitespace-pre-line text-center text-[17px] leading-[2] text-text-primary md:text-[20px]">
              {fortune.poem}
            </p>
          </div>

          <div className="order-2 border-t border-border pt-6 md:border-t-0 md:border-s md:pt-0 md:ps-10">
            <h3 className="text-[18px] font-semibold text-gold">
              {modalCopy.interpretationTitle}
            </h3>
            <p className="mt-3 text-[15px] leading-[1.9] text-text-secondary md:text-[17px]">
              {fortune.interpretation}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center md:gap-4">
          <button
            type="button"
            onClick={onRedraw}
            className="btn-primary-yalda btn-fortune-yalda"
          >
            <RefreshCw className="size-4 text-gold-light" aria-hidden="true" />
            {modalCopy.redraw}
          </button>
          <button
            type="button"
            onClick={handleShare}
            className="btn-secondary-yalda"
          >
            <Share2 className="size-4 text-gold" aria-hidden="true" />
            {shareHint || modalCopy.share}
          </button>
        </div>
      </div>
    </div>
  );
}
