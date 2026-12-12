"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { company, navItems } from "./data";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className={cn("fixed inset-x-0 top-0 z-40 bg-white transition-shadow", scrolled && "shadow-md")}>
        <div className="h-1 bg-hc-yellow" />
        <div className="mx-auto flex h-20 max-w-[1180px] items-center justify-between px-5 md:px-7">
          <a href="#top" className="flex items-center gap-3">
            <Image src="/sites/hungchang/brand/logo.png" alt="弘昌 HUNG CHANG" width={120} height={120} preload className="size-14" />
            <span className="min-w-0 leading-tight">
              <span className="block font-roboto text-[clamp(15px,4.6vw,20px)] font-bold tracking-wider whitespace-nowrap text-hc-navy">
                {company.nameZh}
              </span>
              <span className="block font-roboto text-[clamp(7px,2.2vw,11px)] font-medium tracking-[0.08em] whitespace-nowrap text-hc-brown md:tracking-[0.12em]">
                {company.nameEn}
              </span>
            </span>
          </a>

          <nav className="hidden lg:block">
            <ul className="flex items-center gap-4 xl:gap-6">
              {navItems.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="font-quicksand text-[15px] font-medium whitespace-nowrap text-[#222] transition-colors hover:text-hc-blue">
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={company.telHref}
                  className="rounded-full bg-hc-blue px-4 py-2 font-roboto text-sm font-bold whitespace-nowrap text-white transition-colors hover:bg-hc-navy"
                >
                  {company.tel}
                </a>
              </li>
            </ul>
          </nav>

          <button
            type="button"
            aria-label="選單"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="flex h-10 w-11 items-center justify-center lg:hidden"
          >
            <span className="flex w-[22px] flex-col gap-[5px]">
              <span className={cn("h-[3px] rounded bg-hc-navy transition-transform", open && "translate-y-2 rotate-45")} />
              <span className={cn("h-[3px] rounded bg-hc-navy transition-opacity", open && "opacity-0")} />
              <span className={cn("h-[3px] rounded bg-hc-navy transition-transform", open && "-translate-y-2 -rotate-45")} />
            </span>
          </button>
        </div>

        <nav
          className={cn(
            "absolute inset-x-0 top-[84px] bg-white shadow-md transition-[opacity,visibility] lg:hidden",
            open ? "visible opacity-100" : "invisible opacity-0",
          )}
        >
          <ul className="px-6 py-2">
            {navItems.map((item) => (
              <li key={item.label} className="border-b border-black/5 last:border-0">
                <a href={item.href} onClick={() => setOpen(false)} className="block py-3 font-quicksand text-base text-[#222]">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <div aria-hidden className="h-[84px]" />
    </>
  );
}
