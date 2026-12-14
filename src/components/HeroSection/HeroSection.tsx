import { Sparkles } from "lucide-react";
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

function Ornament() {
  return (
    <svg
      width="72"
      height="28"
      viewBox="0 0 72 28"
      fill="none"
      aria-hidden="true"
      className="text-gold"
    >
      <path
        d="M4 14h18M50 14h18"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.7"
      />
      <circle cx="36" cy="14" r="5.5" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="36" cy="14" r="2" fill="currentColor" />
      <path
        d="M28 8c2.5 2 5.5 3 8 3s5.5-1 8-3M28 20c2.5-2 5.5-3 8-3s5.5 1 8 3"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}

function CurvedLines() {
  return (
    <svg
      className="pointer-events-none absolute inset-x-0 bottom-0 h-24 w-full text-burgundy md:h-28"
      viewBox="0 0 1200 120"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0 80C200 40 400 110 600 70C800 30 1000 90 1200 55"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.45"
      />
      <path
        d="M0 100C220 55 420 115 620 85C820 55 1020 105 1200 75"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.28"
      />
    </svg>
  );
}

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative flex min-h-[380px] flex-col items-center overflow-hidden px-5 pb-14 pt-7 md:min-h-[420px] md:px-16 md:pb-16 md:pt-6"
    >
      <CurvedLines />

      <div className="relative z-10 mx-auto flex w-full max-w-[720px] flex-col items-center text-center">
        <Ornament />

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
