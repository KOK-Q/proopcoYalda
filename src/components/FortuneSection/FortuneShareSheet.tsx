"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, Copy, Link2, MessageCircle, MoreHorizontal, Send, X } from "lucide-react";
import { cn } from "@/lib/utils";

const TITLE = "شب یلدا | پراپکو";

/** The X wordmark — lucide no longer ships brand icons. */
function XLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-6.4L6.4 22H3.3l7.3-8.3L2.8 2h6.4l4.4 5.9L18.9 2Zm-1.1 18.1h1.7L8.3 3.8H6.5l11.3 16.3Z" />
    </svg>
  );
}

/**
 * Share sheet — bottom sheet on phones, centred dialog on desktop.
 * Messenger deep links carry the /p/<id> URL (poster = OG image). Native
 * share is an extra target when the browser has one. Copy-link always works,
 * including in in-app browsers that lack navigator.share.
 */
export function FortuneShareSheet({
  open,
  onOpenChange,
  text,
  url,
  onCopied,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  text: string;
  url: string;
  onCopied?: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const copiedTimer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(copiedTimer.current), []);

  if (!open || typeof document === "undefined") return null;

  const canNativeShare = typeof navigator.share === "function";
  const desktop = window.matchMedia("(min-width: 1024px)").matches;

  const handleOpenChange = (next: boolean) => {
    if (!next) setCopied(false);
    onOpenChange(next);
  };

  const e = encodeURIComponent;
  const apps = [
    {
      label: "تلگرام",
      href: `https://t.me/share/url?url=${e(url)}&text=${e(text)}`,
      icon: <Send className="size-6 -translate-x-px" />,
      tint: "bg-[#229ED9]",
    },
    {
      label: "واتس‌اپ",
      href: `https://wa.me/?text=${e(`${text}\n${url}`)}`,
      icon: <MessageCircle className="size-6" />,
      tint: "bg-[#25D366]",
    },
    {
      label: "ایکس",
      href: `https://x.com/intent/post?text=${e(text)}&url=${e(url)}`,
      icon: <XLogo className="size-5" />,
      tint: "bg-black border border-white/15",
    },
  ];

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      onCopied?.();
      window.clearTimeout(copiedTimer.current);
      copiedTimer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  };

  const nativeShare = async () => {
    try {
      await navigator.share({ title: TITLE, text, url });
      handleOpenChange(false);
    } catch {
      /* dismissed */
    }
  };

  return createPortal(
    <div className="fixed inset-0 z-110" role="presentation">
      <button
        type="button"
        aria-label="بستن"
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={() => handleOpenChange(false)}
      />

      <div
        className={cn(
          "pointer-events-none absolute z-1 flex",
          desktop
            ? "inset-0 items-center justify-center p-4"
            : "inset-x-0 bottom-0",
        )}
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="fortune-share-title"
          dir="rtl"
          className={cn(
            "pointer-events-auto relative w-full border border-border bg-surface text-text-primary shadow-[0_24px_64px_rgba(0,0,0,0.45)]",
            desktop
              ? "max-w-md rounded-3xl p-6"
              : "rounded-t-3xl px-5 pt-3 pb-[max(1.5rem,env(safe-area-inset-bottom))]",
          )}
        >
          {!desktop && (
            <div
              aria-hidden
              className="mx-auto mb-4 h-1 w-10 rounded-full bg-white/20"
            />
          )}

          <div className="mb-5 flex items-center justify-between">
            <h2
              id="fortune-share-title"
              className="text-base font-extrabold text-text-primary"
            >
              اشتراک‌گذاری فال
            </h2>
            <button
              type="button"
              onClick={() => handleOpenChange(false)}
              className="rounded-full p-1.5 text-text-secondary transition-colors hover:bg-white/10 hover:text-text-primary"
              aria-label="بستن"
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="flex justify-center gap-2">
            {apps.map((a) => (
              <a
                key={a.label}
                href={a.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleOpenChange(false)}
                className="flex min-w-0 max-w-[25%] flex-1 flex-col items-center gap-2 rounded-2xl py-2 text-[12px] text-text-secondary transition-colors hover:bg-white/6"
              >
                <span
                  className={cn(
                    "grid size-13 place-items-center rounded-full text-white",
                    a.tint,
                  )}
                >
                  {a.icon}
                </span>
                {a.label}
              </a>
            ))}
            {canNativeShare && (
              <button
                type="button"
                onClick={nativeShare}
                className="flex min-w-0 max-w-[25%] flex-1 cursor-pointer flex-col items-center gap-2 rounded-2xl py-2 text-[12px] text-text-secondary transition-colors hover:bg-white/6"
              >
                <span className="grid size-13 place-items-center rounded-full border border-white/12 bg-white/6 text-white">
                  <MoreHorizontal className="size-6" />
                </span>
                سایر برنامه‌ها
              </button>
            )}
          </div>

          <div
            aria-hidden
            className="mt-5 flex items-center gap-3 text-[12px] text-text-muted"
          >
            <span className="h-px flex-1 bg-white/10" />
            یا لینک رو کپی کن
            <span className="h-px flex-1 bg-white/10" />
          </div>

          <button
            type="button"
            onClick={copyLink}
            aria-label={copied ? "لینک کپی شد" : "کپی لینک"}
            className={cn(
              "group mt-3 flex w-full cursor-pointer items-center gap-3 rounded-2xl border p-2 transition-colors duration-200",
              copied
                ? "border-emerald-400/40 bg-emerald-500/10"
                : "border-white/12 bg-white/4 hover:border-white/20 hover:bg-white/6",
            )}
          >
            <span
              className={cn(
                "grid size-10 shrink-0 place-items-center rounded-xl transition-colors duration-200",
                copied
                  ? "bg-emerald-500/20 text-emerald-300"
                  : "bg-white/8 text-text-secondary",
              )}
            >
              {copied ? <Check className="size-5" /> : <Link2 className="size-5" />}
            </span>
            <span
              dir="ltr"
              className="min-w-0 flex-1 truncate text-right font-[system-ui,sans-serif] text-[14px] text-white/85"
            >
              {url.replace(/^https?:\/\//, "")}
            </span>
            <span
              className={cn(
                "inline-flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-2.5 text-[13px] font-bold transition-colors duration-200",
                copied
                  ? "bg-emerald-500/20 text-emerald-300"
                  : "bg-gold text-[#1a1012] group-hover:bg-gold-light",
              )}
            >
              {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
              {copied ? "کپی شد" : "کپی لینک"}
            </span>
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
