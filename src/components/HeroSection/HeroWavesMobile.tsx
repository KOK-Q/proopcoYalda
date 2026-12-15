/**
 * Mobile-only hero atmosphere — faded burgundy wave lines + soft glow.
 * Left fold into lower-right ribbons; strokes dissolve toward the center.
 * Desktop keeps HeroWaves.
 */

type HeroWavesMobileProps = {
  className?: string;
  /** Unique SVG filter/gradient id prefix when multiple instances are on screen. */
  filterId?: string;
};

/** Soft left fold edge (broad glow body) */
const LEFT_FOLD =
  "M-40 40 C40 120 90 210 120 320 C145 410 150 500 130 620";

/** Bright leading edge of the left fold */
const LEFT_EDGE =
  "M-20 80 C50 150 95 240 125 340 C148 425 155 510 145 600";

/** Lower-right primary ribbon */
const RIGHT_RIBBON =
  "M220 520 C310 490 400 470 520 500 C620 525 700 560 780 620";

/** Fainter companion ribbon under the right line */
const RIGHT_RIBBON_SOFT =
  "M240 545 C330 515 420 500 530 528 C630 552 710 585 790 640";

export function HeroWavesMobile({
  className,
  filterId = "hwm",
}: HeroWavesMobileProps) {
  const wideId = `${filterId}-wide`;
  const glowId = `${filterId}-glow`;
  const softId = `${filterId}-soft`;
  const leftStroke = `${filterId}-lStroke`;
  const rightStroke = `${filterId}-rStroke`;
  const rightSoftStroke = `${filterId}-rsStroke`;

  return (
    <div className={className} aria-hidden="true">
      {/* Ambient left fold haze — keeps center readable */}
      <div
        className="absolute inset-x-[-30%] bottom-[8%] top-[8%] blur-3xl"
        style={{
          background: `
            radial-gradient(
              70% 55% at 0% 35%,
              color-mix(in srgb, var(--color-primary-token) 58%, transparent) 0%,
              color-mix(in srgb, var(--color-primary-token) 28%, transparent) 32%,
              color-mix(in srgb, var(--color-primary-token) 8%, transparent) 58%,
              transparent 78%
            )
          `,
        }}
      />

      {/* Soft right pocket so ribbons feel lit */}
      <div
        className="absolute inset-y-[42%] right-[-25%] left-[35%] blur-3xl"
        style={{
          background: `
            radial-gradient(
              65% 70% at 85% 70%,
              color-mix(in srgb, var(--color-primary-token) 32%, transparent) 0%,
              color-mix(in srgb, var(--color-primary-token) 12%, transparent) 40%,
              transparent 72%
            )
          `,
        }}
      />

      <svg
        viewBox="0 0 720 720"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <filter id={wideId} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="28" />
          </filter>
          <filter id={glowId} x="-20%" y="-60%" width="140%" height="220%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
          <filter id={softId} x="-10%" y="-40%" width="120%" height="180%">
            <feGaussianBlur stdDeviation="1.4" />
          </filter>

          {/* Left lines: strong at edge, fade toward center / bottom */}
          <linearGradient
            id={leftStroke}
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="60"
            x2="160"
            y2="520"
          >
            <stop offset="0" stopColor="var(--color-primary-token)" stopOpacity="0.95" />
            <stop offset="0.45" stopColor="var(--color-primary-token)" stopOpacity="0.55" />
            <stop offset="0.78" stopColor="var(--color-primary-token)" stopOpacity="0.12" />
            <stop offset="1" stopColor="var(--color-primary-token)" stopOpacity="0" />
          </linearGradient>

          {/* Right primary: fades in from mid, bright near right edge */}
          <linearGradient
            id={rightStroke}
            gradientUnits="userSpaceOnUse"
            x1="220"
            y1="0"
            x2="780"
            y2="0"
          >
            <stop offset="0" stopColor="var(--color-primary-token)" stopOpacity="0" />
            <stop offset="0.28" stopColor="var(--color-primary-token)" stopOpacity="0.15" />
            <stop offset="0.55" stopColor="var(--color-primary-token)" stopOpacity="0.75" />
            <stop offset="0.82" stopColor="var(--color-primary-token)" stopOpacity="0.95" />
            <stop offset="1" stopColor="var(--color-primary-token)" stopOpacity="0.35" />
          </linearGradient>

          {/* Right soft companion — lighter fade envelope */}
          <linearGradient
            id={rightSoftStroke}
            gradientUnits="userSpaceOnUse"
            x1="240"
            y1="0"
            x2="790"
            y2="0"
          >
            <stop offset="0" stopColor="var(--color-primary-token)" stopOpacity="0" />
            <stop offset="0.35" stopColor="var(--color-primary-token)" stopOpacity="0.12" />
            <stop offset="0.62" stopColor="var(--color-primary-token)" stopOpacity="0.42" />
            <stop offset="0.88" stopColor="var(--color-primary-token)" stopOpacity="0.22" />
            <stop offset="1" stopColor="var(--color-primary-token)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Left fold body */}
        <path
          d={LEFT_FOLD}
          fill="none"
          stroke={`url(#${leftStroke})`}
          strokeWidth="72"
          opacity="0.35"
          filter={`url(#${wideId})`}
        />
        <path
          d={LEFT_EDGE}
          fill="none"
          stroke={`url(#${leftStroke})`}
          strokeWidth="18"
          opacity="0.55"
          filter={`url(#${glowId})`}
        />
        <path
          d={LEFT_EDGE}
          fill="none"
          stroke={`url(#${leftStroke})`}
          strokeWidth="2.2"
          opacity="0.9"
          filter={`url(#${softId})`}
        />

        {/* Right luminous ribbons */}
        <path
          d={RIGHT_RIBBON}
          fill="none"
          stroke={`url(#${rightStroke})`}
          strokeWidth="22"
          opacity="0.4"
          filter={`url(#${glowId})`}
        />
        <path
          d={RIGHT_RIBBON}
          fill="none"
          stroke={`url(#${rightStroke})`}
          strokeWidth="2.4"
          opacity="0.95"
          filter={`url(#${softId})`}
        />
        <path
          d={RIGHT_RIBBON_SOFT}
          fill="none"
          stroke={`url(#${rightSoftStroke})`}
          strokeWidth="12"
          opacity="0.35"
          filter={`url(#${glowId})`}
        />
        <path
          d={RIGHT_RIBBON_SOFT}
          fill="none"
          stroke={`url(#${rightSoftStroke})`}
          strokeWidth="1.6"
          opacity="0.7"
        />
      </svg>
    </div>
  );
}
