import Image from "next/image";
import { PlayCircle, Send, Clapperboard } from "lucide-react";
import { containerYalda } from "@/lib/ui";
import { cn } from "@/lib/utils";

/** Instagram logo — inherits color via `currentColor`. */
function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinejoin="round"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

/** Bale messenger logo — inherits color via `currentColor`. */
function BaleIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinejoin="round"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 12c2-4 6-7 10-7s6 2 6 5-2 5-5 5c-1.5 0-2.5-.5-3.5-1.5L8 18l1-3.5C6.5 15 4.5 14 4 12Z" />
    </svg>
  );
}

/** Footer copy — edit these strings. */
const footer = {
  greeting: "یلدا مبارک",
  copyright: "© پراپکو — تمامی حقوق محفوظ است",
  socials: [
    {
      icon: InstagramIcon,
      label: "اینستاگرام",
      href: "https://instagram.com/proop.co",
    },
    { icon: Send, label: "تلگرام", href: "https://t.me/proopco" },
    { icon: BaleIcon, label: "بله", href: "https://ble.ir/proopco" },
    {
      icon: Clapperboard,
      label: "یوتیوب",
      href: "https://youtube.com/@proopco",
    },
    {
      icon: PlayCircle,
      label: "آپارات",
      href: "https://aparat.com/proopco",
    },
  ],
};

export function Footer() {
  return (
    <footer className="relative z-10 mt-auto border-t border-border bg-transparent">
      <div
        className={cn(
          containerYalda,
          "flex min-h-0 flex-col items-center gap-5 py-7 text-center",
          "md:min-h-30 md:flex-row md:items-center md:justify-between md:gap-8 md:py-8 md:text-start",
        )}
      >
        <div className="flex flex-col items-center gap-2 md:items-start">
          <a href="#top" aria-label="پراپکو" className="inline-block">
            <Image
              src="/logo-type.svg"
              alt="PROOP.CO"
              width={160}
              height={36}
              className="h-auto w-35 md:w-40"
            />
          </a>
          <p className="text-[12px] leading-[1.7] text-text-secondary">
            {footer.copyright}
          </p>
        </div>

        <p className="font-nastaliq text-[40px] md:text-[60px] leading-[1.8] text-gold">{footer.greeting}</p>

        <div className="flex items-center gap-6 md:gap-5">
          {footer.socials.map((social) => (
            <a
              key={social.href}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="text-text-primary transition-colors duration-250 hover:text-gold-light"
            >
              <social.icon className="size-5" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
