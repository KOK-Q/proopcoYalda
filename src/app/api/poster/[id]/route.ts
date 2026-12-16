import { NextResponse } from "next/server";
import { readFile } from "node:fs/promises";
import path from "node:path";

/** Serves an uploaded poster PNG for the og:image of its /p/<id> page. */
const DIR = path.join(process.cwd(), ".posters");

export async function GET(
  _req: Request,
  ctx: { params: Promise<{ id: string }> },
) {
  const raw = (await ctx.params).id.replace(/\.png$/i, "");
  if (!/^[0-9a-f]{12}$/.test(raw)) {
    return NextResponse.json({ error: "not found" }, { status: 404 });
  }
  try {
    const png = await readFile(path.join(DIR, `${raw}.png`));
    return new Response(new Uint8Array(png), {
      headers: {
        "content-type": "image/png",
        "cache-control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return NextResponse.json({ error: "not found" }, { status: 404 });
  }
}
