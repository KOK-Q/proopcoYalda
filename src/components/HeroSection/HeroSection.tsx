import { HeroWaves } from "@/components/HeroSection/HeroWaves";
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

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative flex min-h-105 flex-col items-center overflow-x-hidden px-5 pb-24 pt-7 md:min-h-120 md:px-16 md:pb-28 md:pt-6"
    >
      {/* Mobile — muted dark gradient, clipped to hero bounds */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 mask-[linear-gradient(to_bottom,black_0%,black_88%,transparent_100%)] md:hidden"
        style={{
          backgroundImage: `
            radial-gradient(
              ellipse 80% 55% at 18% 38%,
              color-mix(in srgb, var(--color-primary-token) 16%, transparent) 0%,
              transparent 68%
            ),
            radial-gradient(
              ellipse 70% 50% at 86% 62%,
              color-mix(in srgb, var(--color-primary-token) 10%, transparent) 0%,
              transparent 65%
            ),
            linear-gradient(
              180deg,
              #0a0a0c 0%,
              #100e11 36%,
              #141014 68%,
              #151115 88%,
              transparent 100%
            )
          `,
        }}
      />

      {/* Desktop — default dual waves with center fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 hidden overflow-hidden mask-[linear-gradient(to_right,black_0%,black_22%,transparent_42%,transparent_58%,black_78%,black_100%),linear-gradient(to_bottom,transparent,black_22%,black_78%,transparent)] mask-intersect md:block"
      >
        <HeroWaves className="absolute inset-x-0 bottom-0 aspect-2/1 w-full md:-bottom-24" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-180 flex-col items-center text-center">
        <StarOrnament tone="red" />

        <h1 className="mt-6 text-[32px] leading-normal font-bold text-text-primary md:mt-7 md:text-[48px] md:leading-[1.45]">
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
