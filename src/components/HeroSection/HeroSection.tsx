import { Sparkles } from "lucide-react";
import { StarOrnament } from "@/components/StarOrnament";
import { btnPrimary } from "@/lib/ui";
import { cn } from "@/lib/utils";

/** Hero copy — edit these strings. */
const hero = {
  line1: "شب یلدا با",
  highlight: "پراپکو",
  line2: "گرم‌تر از همیشه",
  description:
    "در بلندترین شب سال، ویدیوی ویژه یلدا را ببینید و با فال حافظ، نیت شب چله را روشن کنید.",
  cta: { label: "گرفتن فال یلدا", href: "#yalda-fortune" },
};

/**
 * Hero waves — exact structure from proopco_yalda_full_landing_page.html
 * Left: fold wash + plain red stroke (no shadow)
 * Right: blurred shadow + thin stroke + secondary thin stroke
 */
function CurvedLines() {
  // Whole left wave shifted up ~4px
  const leftWave =
    "M1 184C120 228 166 289 267 330C296 342 326 354 455 382";
  const rightWave =
    "M612 401C690 374 750 333 818 302C884 273 952 267 1024 272";
  const rightWaveSoft =
    "M612 416C696 394 764 364 832 351C900 338 966 346 1024 359";
  // Fold wash sits ABOVE the left wave — bottom edge is the exact reverse of leftWave
  const leftFold =
    "M0 28C80 96 140 226 240 286C300 326 380 361 455 382C326 354 296 342 267 330C166 289 120 228 1 184Z";

  return (
    <svg
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
      viewBox="0 0 1024 438"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="heroFold"
          x1="0"
          y1="0"
          x2="300"
          y2="350"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#54252B" stopOpacity="0.16" />
          <stop offset="1" stopColor="#54252B" stopOpacity="0" />
        </linearGradient>
        {/* Left wave fades out toward the button (right end of the path) */}
        <linearGradient
          id="heroWaveLeft"
          x1="1"
          y1="184"
          x2="455"
          y2="382"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#8A303A" stopOpacity="0.9" />
          <stop offset="0.55" stopColor="#8A303A" stopOpacity="0.55" />
          <stop offset="0.82" stopColor="#8A303A" stopOpacity="0.18" />
          <stop offset="1" stopColor="#8A303A" stopOpacity="0" />
        </linearGradient>
        <linearGradient
          id="heroWaveRight"
          x1="620"
          y1="400"
          x2="1024"
          y2="270"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#762D35" stopOpacity="0" />
          <stop offset="0.65" stopColor="#963740" stopOpacity="0.65" />
          <stop offset="1" stopColor="#963740" stopOpacity="0.72" />
        </linearGradient>
        <filter
          id="heroBlur"
          x="-10%"
          y="-100%"
          width="120%"
          height="300%"
        >
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      {/* Soft left fold wash — clipped to sit above the red line */}
      <path d={leftFold} fill="url(#heroFold)" />

      {/* Left wave: red line that fades near the button */}
      <path
        d={leftWave}
        stroke="url(#heroWaveLeft)"
        strokeWidth="1.25"
        fill="none"
      />

      {/* Right wave: blur shadow + thin line + secondary line */}
      <path
        d={rightWave}
        stroke="#8A303A"
        strokeOpacity="0.2"
        strokeWidth="9"
        filter="url(#heroBlur)"
        fill="none"
      />
      <path
        d={rightWave}
        stroke="url(#heroWaveRight)"
        strokeWidth="1.3"
        fill="none"
      />
      <path
        d={rightWaveSoft}
        stroke="#762D35"
        strokeOpacity="0.35"
        strokeWidth="1"
        fill="none"
      />
    </svg>
  );
}

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative flex min-h-[420px] flex-col items-center overflow-hidden px-5 pb-24 pt-7 md:min-h-[480px] md:px-16 md:pb-28 md:pt-6"
    >
      <CurvedLines />

      <div className="relative z-10 mx-auto flex w-full max-w-[720px] flex-col items-center text-center">
        <StarOrnament tone="red" />

        <h1 className="mt-6 text-[32px] leading-[1.5] font-bold text-text-primary md:mt-7 md:text-[48px] md:leading-[1.45]">
          {hero.line1}{" "}
          <span className="text-primary">{hero.highlight}</span>
          <br />
          {hero.line2}
        </h1>

        <p className="mt-5 max-w-2xl text-[16px] leading-[1.9] font-normal text-text-secondary md:mt-6 md:text-[20px]">
          {hero.description}
        </p>

        <a href={hero.cta.href} className={cn(btnPrimary, "mt-7 md:mt-8")}>
          <Sparkles className="size-5 text-gold-light" aria-hidden="true" />
          {hero.cta.label}
        </a>
      </div>
    </section>
  );
}
