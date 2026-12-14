"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { containerYalda } from "@/lib/ui";

const navItems = [
  { label: "خانه", href: "#top" },
  { label: "ویدیو یلدا", href: "#yalda-video" },
  { label: "فال یلدا", href: "#yalda-fortune" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#top");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash || "#top";
      setActive(hash);
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const linkClass = (href: string) => {
    const isActive = active === href;
    return [
      "relative pb-3 text-[14px] font-medium text-text-primary transition-colors duration-250",
      "hover:text-gold-light",
      isActive
        ? "after:absolute after:bottom-0 after:left-1/2 after:h-0.5 after:w-8 after:-translate-x-1/2 after:rounded-full after:bg-gold"
        : "",
    ].join(" ");
  };

  return (
    <header
      className={[
        "sticky top-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-300",
        scrolled || open
          ? "border-b border-white/5 bg-[#111113]/75 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      ].join(" ")}
    >
      <div className={`${containerYalda} flex h-[72px] items-center justify-between md:h-[88px]`}>

        <nav
          aria-label="ناوبری اصلی"
          className="hidden items-center gap-10 md:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setActive(item.href)}
              className={linkClass(item.href)}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a href="#top" aria-label="پراپکو" className="shrink-0">
          <Image
            src="/logo-type.svg"
            alt="PROOP.CO"
            width={160}
            height={36}
            priority
            className="h-auto w-[132px] md:w-[160px]"
          />
        </a>

        <button
          type="button"
          className="flex size-11 items-center justify-center rounded-xl text-text-primary transition-colors hover:text-gold-light md:hidden"
          aria-label={open ? "بستن منو" : "باز کردن منو"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-bg-secondary/95 backdrop-blur-md md:hidden">
          <nav
            aria-label="ناوبری موبایل"
            className={`${containerYalda} flex flex-col gap-5 py-6`}
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => {
                  setActive(item.href);
                  setOpen(false);
                }}
                className={linkClass(item.href)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
