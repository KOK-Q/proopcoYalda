/**
 * Yalda Hafez fortunes — random pick on each draw.
 * excludeId avoids an immediate repeat on redraw.
 */

import { hafezFortunes, type HafezFortune } from "@/lib/hafez-fortunes";

export type Fortune = HafezFortune;

export const fortunes: Fortune[] = hafezFortunes;

export function pickFortune(excludeId?: number): Fortune {
  const pool =
    excludeId != null && fortunes.length > 1
      ? fortunes.filter((f) => f.id !== excludeId)
      : fortunes;
  const index = Math.floor(Math.random() * pool.length);
  return pool[index]!;
}
