import type { Fortune } from "@/lib/fortunes";

/** Story-sized, so it drops straight into Instagram / WhatsApp status. */
const W = 1080;
const H = 1920;

function loadImage(src: string) {
  return new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      // SVGs without width/height can report 0×0; give logo-type a usable size
      if (!img.naturalWidth || !img.naturalHeight) {
        img.width = 1680;
        img.height = 396;
      }
      resolve(img);
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

/** Split Persian text into lines no wider than `max` at the current font. */
function wrap(ctx: CanvasRenderingContext2D, text: string, max: number) {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(next).width > max) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function fontFamilyFromCssVar(varName: string) {
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue(varName)
    .trim();
  if (!value) return null;
  // next/font may yield a quoted stack — take the first face only
  const first = value
    .split(",")[0]
    .trim()
    .replace(/^["']|["']$/g, "");
  return first || null;
}

/** Canvas-safe ordinary (sans) stack — never Nastaliq. */
function ordinaryFontStack(face: string | null) {
  const primary = face ? `"${face}"` : `"Vazirmatn"`;
  return `${primary}, "Vazirmatn", Tahoma, sans-serif`;
}

function downloadBlob(blob: Blob, filename: string) {
  const href = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = href;
  a.download = filename;
  // Firefox only follows a download link that's in the document
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(href), 1000);
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

/** Gold corner flourish for the custom poem frame. */
function drawCornerOrnament(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  rot: number,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.strokeStyle = "#dda06e";
  ctx.fillStyle = "rgba(221,160,110,0.85)";
  ctx.lineWidth = 2.5;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Outer vine
  ctx.beginPath();
  ctx.moveTo(0, size * 0.72);
  ctx.quadraticCurveTo(0, 0, size * 0.72, 0);
  ctx.stroke();

  // Inner vine
  ctx.beginPath();
  ctx.moveTo(size * 0.12, size * 0.58);
  ctx.quadraticCurveTo(size * 0.12, size * 0.12, size * 0.58, size * 0.12);
  ctx.stroke();

  // Leaf buds along the corner
  const buds = [
    [size * 0.08, size * 0.38],
    [size * 0.22, size * 0.18],
    [size * 0.38, size * 0.08],
  ] as const;
  for (const [bx, by] of buds) {
    ctx.beginPath();
    ctx.ellipse(bx, by, 5.5, 3.2, Math.atan2(by, bx), 0, Math.PI * 2);
    ctx.fill();
  }

  // Small diamond tip at the corner
  ctx.beginPath();
  ctx.moveTo(size * 0.04, size * 0.04);
  ctx.lineTo(size * 0.14, 0);
  ctx.lineTo(size * 0.04, -size * 0.04);
  ctx.lineTo(-size * 0.02, 0);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

/** Custom Yalda frame — burgundy panel, gold double border, corner vines. */
function drawPoemFrame(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
) {
  // Drop shadow
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.55)";
  ctx.shadowBlur = 28;
  ctx.shadowOffsetY = 14;
  ctx.fillStyle = "#241418";
  roundRect(ctx, x, y, w, h, 28);
  ctx.fill();
  ctx.restore();

  // Panel fill
  const fill = ctx.createLinearGradient(x, y, x, y + h);
  fill.addColorStop(0, "#2c181c");
  fill.addColorStop(0.5, "#241418");
  fill.addColorStop(1, "#1e1216");
  ctx.fillStyle = fill;
  roundRect(ctx, x, y, w, h, 28);
  ctx.fill();

  // Outer gold border
  ctx.strokeStyle = "rgba(221,160,110,0.88)";
  ctx.lineWidth = 3;
  roundRect(ctx, x + 10, y + 10, w - 20, h - 20, 22);
  ctx.stroke();

  // Inner gold border
  ctx.strokeStyle = "rgba(221,160,110,0.45)";
  ctx.lineWidth = 1.5;
  roundRect(ctx, x + 22, y + 22, w - 44, h - 44, 16);
  ctx.stroke();

  // Soft inner glow
  const glow = ctx.createRadialGradient(
    x + w / 2,
    y + h * 0.4,
    20,
    x + w / 2,
    y + h * 0.45,
    Math.max(w, h) * 0.55,
  );
  glow.addColorStop(0, "rgba(156,54,62,0.16)");
  glow.addColorStop(1, "rgba(156,54,62,0)");
  ctx.fillStyle = glow;
  roundRect(ctx, x + 24, y + 24, w - 48, h - 48, 14);
  ctx.fill();

  const orn = 78;
  const inset = 28;
  drawCornerOrnament(ctx, x + inset, y + inset, orn, 0);
  drawCornerOrnament(ctx, x + w - inset, y + inset, orn, Math.PI / 2);
  drawCornerOrnament(ctx, x + w - inset, y + h - inset, orn, Math.PI);
  drawCornerOrnament(ctx, x + inset, y + h - inset, orn, -Math.PI / 2);
}

/**
 * Keepable Yalda fortune poster: logo, star, poem in a custom gold frame,
 * interpretation, and branding.
 */
export async function renderFortunePoster(fortune: Fortune): Promise<Blob> {
  const uiFace = fontFamilyFromCssVar("--font-vazirmatn");
  const uiFamily = ordinaryFontStack(uiFace);
  const poemFace = fontFamilyFromCssVar("--font-iran-nastaliq");
  const poemFamily = poemFace ? `"${poemFace}", Tahoma, serif` : uiFamily;

  await Promise.all([
    document.fonts.load(`800 56px ${uiFamily}`, "فال شما در شب یلدا"),
    document.fonts.load(`400 104px ${poemFamily}`, fortune.verses[0] ?? "حافظ"),
    document.fonts.load(`400 34px ${uiFamily}`, fortune.interpretation),
  ]).catch(() => {});

  const [logo, star] = await Promise.all([
    loadImage("/logo-type.svg"),
    loadImage("/yalda-star-ornament.png"),
  ]);

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;

  // Atmosphere — matches the site’s dark burgundy night
  ctx.fillStyle = "#111113";
  ctx.fillRect(0, 0, W, H);
  let g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, "#09090b");
  g.addColorStop(0.35, "#141014");
  g.addColorStop(0.7, "#171216");
  g.addColorStop(1, "#1f1317");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  g = ctx.createRadialGradient(W * 0.2, H * 0.45, 0, W * 0.2, H * 0.45, 520);
  g.addColorStop(0, "rgba(76,33,32,0.28)");
  g.addColorStop(1, "rgba(76,33,32,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  g = ctx.createRadialGradient(W * 0.85, H * 0.25, 0, W * 0.85, H * 0.25, 480);
  g.addColorStop(0, "rgba(156,54,62,0.18)");
  g.addColorStop(1, "rgba(156,54,62,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  if (logo && (logo.naturalWidth || logo.width)) {
    const lw = 420;
    const ratio =
      (logo.naturalHeight || logo.height) / (logo.naturalWidth || logo.width);
    ctx.drawImage(logo, (W - lw) / 2, 88, lw, lw * ratio);
  } else {
    ctx.fillStyle = "#dda06e";
    ctx.font = `700 48px ${uiFamily}`;
    ctx.textAlign = "center";
    ctx.fillText("PROOP.CO", W / 2, 150);
  }

  if (star) {
    const sw = 92;
    const sh = (star.height / star.width) * sw;
    ctx.drawImage(star, (W - sw) / 2, 250, sw, sh);
  }

  ctx.direction = "rtl";
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "#f2eee9";
  ctx.font = `800 56px ${uiFamily}`;
  ctx.fillText("فال شما در شب یلدا", W / 2, 420);

  // Custom framed poem — only this text is enlarged
  const frame = { x: 90, y: 448, w: W - 180, h: 800 };
  drawPoemFrame(ctx, frame.x, frame.y, frame.w, frame.h);

  const poemPadX = 56;
  const poemPadTop = 56;
  const poemPadBot = 52;
  const poemMax = frame.w - poemPadX * 2;
  const poemAreaH = frame.h - poemPadTop - poemPadBot;

  let poemSize = 104;
  do {
    ctx.font = `400 ${poemSize}px ${poemFamily}`;
    const widest = Math.max(
      ...fortune.verses.map((v) => ctx.measureText(v).width),
      0,
    );
    const blockH = fortune.verses.length * poemSize * 1.5;
    if ((widest <= poemMax && blockH <= poemAreaH) || poemSize <= 80) break;
    poemSize -= 2;
  } while (poemSize > 80);

  ctx.fillStyle = "#f2eee9";
  ctx.font = `400 ${poemSize}px ${poemFamily}`;
  const poemLineH = poemSize * 1.5;
  const poemBlockH = fortune.verses.length * poemLineH;
  const poemStartY =
    frame.y + poemPadTop + (poemAreaH - poemBlockH) / 2 + poemSize * 0.85;

  fortune.verses.forEach((line, i) => {
    ctx.fillText(line, frame.x + frame.w / 2, poemStartY + i * poemLineH);
  });

  // Interpretation card — Vazirmatn only (no Nastaliq), with clearer gaps
  const cardX = 90;
  const cardY = frame.y + frame.h + 44;
  const cardW = W - 180;
  const cardPad = 40;
  const titleGap = 28; // space under «تعبیر فال»
  const lineH = 58; // gap between interpretation lines
  ctx.font = `400 34px ${uiFamily}`;
  const interpLines = wrap(
    ctx,
    fortune.interpretation,
    cardW - cardPad * 2,
  ).slice(0, 6);
  const titleH = 44 + titleGap;
  const cardH = Math.min(
    cardPad * 2 + titleH + interpLines.length * lineH,
    H - cardY - 180,
  );

  ctx.fillStyle = "rgba(42,27,32,0.92)";
  ctx.strokeStyle = "rgba(221,160,110,0.4)";
  ctx.lineWidth = 2;
  roundRect(ctx, cardX, cardY, cardW, cardH, 28);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#dda06e";
  ctx.font = `700 36px ${uiFamily}`;
  ctx.textAlign = "right";
  ctx.fillText("تعبیر فال", cardX + cardW - cardPad, cardY + cardPad + 34);

  ctx.fillStyle = "#e4dddd";
  ctx.font = `400 34px ${uiFamily}`;
  const maxInterpLines = Math.max(
    1,
    Math.floor((cardH - cardPad * 2 - titleH) / lineH),
  );
  interpLines.slice(0, maxInterpLines).forEach((l, i) => {
    ctx.fillText(
      l,
      cardX + cardW - cardPad,
      cardY + cardPad + titleH + 30 + i * lineH,
    );
  });

  ctx.textAlign = "center";
  ctx.fillStyle = "#dda06e";
  ctx.font = `400 48px ${poemFamily}`;
  ctx.fillText("یلدا مبارک", W / 2, H - 110);

  ctx.fillStyle = "rgba(185,170,163,0.9)";
  ctx.font = `600 28px ${uiFamily}`;
  ctx.fillText("پراپکو | شب یلدا", W / 2, H - 58);

  return new Promise((resolve, reject) =>
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error("poster"))),
      "image/png",
    ),
  );
}

export function downloadFortunePoster(blob: Blob, fortuneId: number) {
  downloadBlob(blob, `proopco-yalda-fal-${fortuneId}.png`);
}

export function posterFileName(fortuneId: number) {
  return `proopco-yalda-fal-${fortuneId}.png`;
}

/** Upload a rendered poster and return the public /p/<id> share URL. */
export async function uploadFortunePoster(
  blob: Blob,
  fortuneId: number,
): Promise<string> {
  const res = await fetch(`/api/poster?f=${fortuneId}`, {
    method: "POST",
    headers: { "content-type": "image/png" },
    body: blob,
  });
  if (!res.ok) throw new Error("upload failed");
  const { id } = (await res.json()) as { id: string };
  return `${window.location.origin}/p/${id}`;
}

/** Render and trigger a file download for the current fortune. */
export async function saveFortunePoster(fortune: Fortune) {
  const blob = await renderFortunePoster(fortune);
  downloadFortunePoster(blob, fortune.id);
  return blob;
}

export const SHARE_TITLE = "شب یلدا | پراپکو";
export const SHARE_TEXT = "فال یلدای من از پراپکو — تو هم فال بگیر!";

export type PreparedFortuneShare = {
  blob: Blob;
  /** Public /p/<id> page — OG image is the uploaded poster. */
  url: string;
};

/**
 * Mobile OS share sheet — /p/<id> link first (poster via OG), then retry with
 * the PNG attached when the platform allows it.
 */
export async function shareFortunePosterNative(
  fortune: Fortune,
  prepared: PreparedFortuneShare,
): Promise<{ shared: boolean }> {
  if (typeof navigator.share !== "function") return { shared: false };

  const { blob, url } = prepared;
  const linkOnly: ShareData = {
    title: SHARE_TITLE,
    text: SHARE_TEXT,
    url,
  };

  const attempts: ShareData[] = [linkOnly];
  try {
    const file = new File([blob], posterFileName(fortune.id), {
      type: "image/png",
    });
    if (navigator.canShare?.({ files: [file], ...linkOnly })) {
      attempts.unshift({ ...linkOnly, files: [file] });
    } else if (navigator.canShare?.({ files: [file] })) {
      attempts.unshift({
        title: SHARE_TITLE,
        text: `${SHARE_TEXT}\n${url}`,
        files: [file],
      });
    }
  } catch {
    /* link-only attempts still run */
  }

  for (const data of attempts) {
    try {
      await navigator.share(data);
      return { shared: true };
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        return { shared: false };
      }
      // NotAllowedError / DataError — try the next payload
    }
  }

  return { shared: false };
}
