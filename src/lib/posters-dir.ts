import { mkdir, unlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

let cachedDir: string | null = null;

/**
 * Writable directory for fortune poster uploads (/p/<id> OG images).
 * Tries POSTERS_DIR → cwd/.posters → os.tmpdir(). Needed because the
 * Docker standalone image runs as non-root and cannot create dirs under /app.
 */
export async function resolvePostersDir() {
  if (cachedDir) return cachedDir;

  const candidates = [
    process.env.POSTERS_DIR?.trim(),
    path.join(process.cwd(), ".posters"),
    path.join(tmpdir(), "yalda-posters"),
  ].filter((d): d is string => Boolean(d));

  for (const dir of candidates) {
    try {
      await mkdir(dir, { recursive: true });
      const probe = path.join(dir, `.w-${process.pid}`);
      await writeFile(probe, "");
      await unlink(probe);
      cachedDir = dir;
      return dir;
    } catch {
      /* try next */
    }
  }

  throw new Error("no writable posters directory");
}
