import { SparkleIcon } from "@/components/SparkleIcon";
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
 * Hero waves matched to the landing photo: hairline rose strokes with a
 * soft wash above them. The left line descends and fades at the button;
 * the right line rises from the button, flattens at the edge, with a
 * fainter line underneath.
 */
function CurvedLines() {
  const leftWave = "M0 128C93 161 170 220 270 240";
  const rightWave = "M400 240C478 214 575 176 682 196";
  const rightSoft = "M430 262C510 242 560 228 630 222";

  return (
    <svg
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
      viewBox="0 0 682 322"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="heroWaveLeft"
          x1="0"
          y1="128"
          x2="270"
          y2="240"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#B85A62" stopOpacity="0.95" />
          <stop offset="0.55" stopColor="#A34852" stopOpacity="0.82" />
          <stop offset="0.88" stopColor="#A34852" stopOpacity="0.22" />
          <stop offset="1" stopColor="#A34852" stopOpacity="0" />
        </linearGradient>
        {/* Left fold: faint at the top-left, a bit denser toward the line, gone at the button */}
        <linearGradient
          id="heroFoldLeft"
          x1="0"
          y1="30"
          x2="230"
          y2="232"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#8A303A" stopOpacity="0.07" />
          <stop offset="0.55" stopColor="#8A303A" stopOpacity="0.17" />
          <stop offset="0.9" stopColor="#8A303A" stopOpacity="0.21" />
          <stop offset="1" stopColor="#8A303A" stopOpacity="0" />
        </linearGradient>
        {/* Right glow: soft haze floating above the line */}
        <radialGradient
          id="heroGlowRight"
          cx="590"
          cy="172"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(590 172) scale(190 78) translate(-590 -172)"
        >
          <stop stopColor="#A34852" stopOpacity="0.3" />
          <stop offset="0.5" stopColor="#8A303A" stopOpacity="0.15" />
          <stop offset="1" stopColor="#8A303A" stopOpacity="0" />
        </radialGradient>
        <linearGradient
          id="heroWaveRight"
          x1="400"
          y1="240"
          x2="682"
          y2="196"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#A34852" stopOpacity="0" />
          <stop offset="0.08" stopColor="#A34852" stopOpacity="0.45" />
          <stop offset="0.4" stopColor="#C46A72" stopOpacity="0.9" />
          <stop offset="1" stopColor="#C46A72" stopOpacity="0.72" />
        </linearGradient>
        <linearGradient
          id="heroWaveRightSoft"
          x1="430"
          y1="262"
          x2="630"
          y2="222"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#7A3038" stopOpacity="0" />
          <stop offset="0.35" stopColor="#8A3840" stopOpacity="0.45" />
          <stop offset="0.75" stopColor="#8A3840" stopOpacity="0.28" />
          <stop offset="1" stopColor="#8A3840" stopOpacity="0" />
        </linearGradient>
        <filter id="heroLineGlow" x="-10%" y="-60%" width="120%" height="220%">
          <feGaussianBlur stdDeviation="2" />
        </filter>
        {/* Keep washes above the strokes so nothing spills under the lines */}
        <clipPath id="heroClipLeft">
          <path d="M0 128C93 161 170 220 270 240L270 0L0 0Z" />
        </clipPath>
        <clipPath id="heroClipRight">
          <path d="M400 240C478 214 575 176 682 196L682 0L400 0Z" />
        </clipPath>
      </defs>

      {/* Left fold: crisp upper edge sweeping from the top-left corner into the line */}
      <g clipPath="url(#heroClipLeft)">
        <path
          d="M0 30C60 95 140 190 228 231L270 240L270 400L0 400Z"
          fill="url(#heroFoldLeft)"
        />
      </g>
      <path
        d={leftWave}
        stroke="#A34852"
        strokeOpacity="0.25"
        strokeWidth="3.5"
        filter="url(#heroLineGlow)"
        fill="none"
      />
      <path
        d={leftWave}
        stroke="url(#heroWaveLeft)"
        strokeWidth="1.5"
        fill="none"
      />

      {/* Right glow above the line */}
      <g clipPath="url(#heroClipRight)">
        <rect x="400" y="0" width="282" height="260" fill="url(#heroGlowRight)" />
      </g>
      <path
        d={rightWave}
        stroke="#C46A72"
        strokeOpacity="0.22"
        strokeWidth="3.5"
        filter="url(#heroLineGlow)"
        fill="none"
      />
      <path
        d={rightWave}
        stroke="url(#heroWaveRight)"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        d={rightSoft}
        stroke="url(#heroWaveRightSoft)"
        strokeWidth="1.05"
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
          <SparkleIcon />
          {hero.cta.label}
        </a>
      </div>
    </section>
  );
}
