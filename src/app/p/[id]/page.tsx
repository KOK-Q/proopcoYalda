import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { connection } from "next/server";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fortunes } from "@/lib/fortunes";
import { event } from "@/lib/event";
import { resolvePostersDir } from "@/lib/posters-dir";
import { PosterRedirect } from "./poster-redirect";

/**
 * Shared poster landing — OG tags point crawlers at the uploaded PNG so
 * WhatsApp / Telegram / X show this user's fortune poster in the preview.
 *
 * Request-time (uploaded files + dynamic id). Cache Components: no `dynamic`
 * segment config — use Suspense + connection() instead.
 */
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://proopco.me";

type PosterRecord = { fortuneId: number };

async function loadRecord(id: string): Promise<PosterRecord | null> {
  if (!/^[0-9a-f]{12}$/.test(id)) return null;
  try {
    const dir = await resolvePostersDir();
    const rec = JSON.parse(
      await readFile(path.join(dir, `${id}.json`), "utf8"),
    ) as PosterRecord;
    if (!fortunes.some((f) => f.id === rec.fortuneId)) return null;
    return rec;
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const rec = await loadRecord(id);
  if (!rec) return { robots: { index: false } };

  const fortune = fortunes.find((f) => f.id === rec.fortuneId)!;
  const image = `${SITE_URL}/api/poster/${id}.png`;
  const title = "فال یلدای من از پراپکو";
  const description = `${fortune.verses[0] ?? "فال حافظ"} — تو هم فال شب یلدا بگیر.`;

  return {
    robots: { index: false, follow: true },
    alternates: { canonical: SITE_URL },
    openGraph: {
      type: "website",
      locale: "fa_IR",
      siteName: "پراپکو",
      title,
      description,
      url: `${SITE_URL}/p/${id}`,
      images: [
        {
          url: image,
          secureUrl: image,
          type: "image/png",
          width: 1080,
          height: 1920,
          alt: "پوستر فال یلدا — پراپکو",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

async function PosterContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  const { id } = await params;
  const rec = await loadRecord(id);
  if (!rec) notFound();

  return (
    <div className="flex max-w-md flex-col items-center">
      <h1 className="text-2xl font-extrabold">فال یلدای من</h1>
      <p className="mt-3 text-[15px] leading-7 text-[#b9aaa3]">
        {event.description}
      </p>
      <Link
        href="/#yalda-fortune"
        className="mt-6 inline-flex items-center justify-center rounded-full border border-[#dda06e]/50 bg-[rgba(221,160,110,0.08)] px-8 py-3.5 text-[15px] font-bold text-[#f2eee9] transition-colors hover:border-[#e8b88c] hover:bg-[rgba(221,160,110,0.14)]"
      >
        گرفتن فال یلدا
      </Link>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/api/poster/${id}.png`}
        alt="پوستر فال یلدا"
        className="mt-8 w-64 max-w-full rounded-2xl border border-white/10 shadow-2xl sm:w-72"
      />
    </div>
  );
}

/** Marks the route request-time so generateMetadata may read dynamic params. */
async function Connection() {
  await connection();
  return null;
}

export default function PosterPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main
      dir="rtl"
      className="grid min-h-dvh place-items-center bg-[#111113] px-6 py-16 text-center text-[#f2eee9]"
    >
      <Suspense fallback={null}>
        <Connection />
      </Suspense>
      <PosterRedirect />
      <Suspense fallback={<p className="text-[#b9aaa3]">در حال بارگذاری…</p>}>
        <PosterContent params={params} />
      </Suspense>
    </main>
  );
}
