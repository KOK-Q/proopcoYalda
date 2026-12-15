/**
 * Mobile-only hero atmosphere — smooth burgundy shadow, strong on the left
 * and fading out to the right. Desktop keeps HeroWaves.
 */

type HeroWavesMobileProps = {
  className?: string;
  /** Kept for call-site compatibility. */
  filterId?: string;
};

export function HeroWavesMobile({ className }: HeroWavesMobileProps) {
  return (
    <div className={className} aria-hidden="true">
      <div
        className="absolute inset-x-[-20%] bottom-[4%] top-[20%] blur-3xl"
        style={{
          background: `
            radial-gradient(
              95% 80% at 8% 55%,
              color-mix(in srgb, var(--color-primary-token) 75%, transparent) 0%,
              color-mix(in srgb, var(--color-primary-token) 42%, transparent) 28%,
              color-mix(in srgb, var(--color-primary-token) 16%, transparent) 55%,
              transparent 78%
            )
          `,
        }}
      />
      <div
        className="absolute inset-y-[30%] left-0 w-[85%] blur-2xl"
        style={{
          background: `
            linear-gradient(
              to right,
              color-mix(in srgb, var(--color-primary-token) 70%, transparent) 0%,
              color-mix(in srgb, var(--color-primary-token) 45%, transparent) 22%,
              color-mix(in srgb, var(--color-primary-token) 20%, transparent) 48%,
              color-mix(in srgb, var(--color-primary-token) 6%, transparent) 72%,
              transparent 100%
            )
          `,
        }}
      />
    </div>
  );
}
