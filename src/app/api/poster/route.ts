import { NextResponse, type NextRequest } from "next/server";
import { mkdir, writeFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import path from "node:path";
import { fortunes } from "@/lib/fortunes";

/**
 * Poster upload — the fortune modal renders a PNG in the browser; on share
 * that blob is POSTed here so /p/<id> can expose it as og:image.
 */
const DIR = path.join(process.cwd(), ".posters");
const MAX_BYTES = 5 * 1024 * 1024;
const fortuneIds = new Set(fortunes.map((f) => f.id));

export async function POST(req: NextRequest) {
  const f = Number(req.nextUrl.searchParams.get("f"));
  if (!Number.isFinite(f) || !fortuneIds.has(f)) {
    return NextResponse.json({ error: "bad fortune" }, { status: 400 });
  }

  const buf = Buffer.from(await req.arrayBuffer());
  if (buf.length < 8 || buf.length > MAX_BYTES) {
    return NextResponse.json({ error: "bad size" }, { status: 413 });
  }
  if (!(buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47)) {
    return NextResponse.json({ error: "not a png" }, { status: 415 });
  }

  const id = randomUUID().replace(/-/g, "").slice(0, 12);
  await mkdir(DIR, { recursive: true });
  await Promise.all([
    writeFile(path.join(DIR, `${id}.png`), buf),
    writeFile(path.join(DIR, `${id}.json`), JSON.stringify({ fortuneId: f })),
  ]);

  return NextResponse.json({ id }, { headers: { "cache-control": "no-store" } });
}
