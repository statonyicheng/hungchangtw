"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { company, socials } from "./data";
import { SocialIcon, SocialLinks } from "./Social";
import { Nb } from "./Text";

export function Footer() {
  return (
    <footer className="bg-hc-navy text-white/75">
      <div className="mx-auto flex max-w-[1180px] flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between md:px-7">
        <div className="flex items-center gap-3">
          <Image src="/sites/hungchang/brand/logo.png" alt="" width={96} height={96} className="size-12" />
          <div>
            <p className="font-roboto text-base font-bold text-white">{company.nameZh}</p>
            <p className="font-roboto text-sm tracking-[0.06em] lg:text-[11px] lg:tracking-[0.1em]"><span className="whitespace-nowrap">HUNG CHANG TO IMMIGRATE</span> <span className="whitespace-nowrap">SERVICE CO., LTD.</span></p>
            <SocialLinks size="sm" className="mt-3" />
          </div>
        </div>
        <div className="font-quicksand text-sm leading-6 md:text-right">
          <p><Nb>{company.address}</Nb></p>
          <p>
            <span className="whitespace-nowrap">TEL {company.tel}</span>・<span className="whitespace-nowrap">FAX {company.fax}</span>
          </p>
          <p>
            <span className="whitespace-nowrap">內政部移民署</span>{" "}
            <span className="whitespace-nowrap">移民業務機構註冊登記證第 {company.registration} 號</span>・
            <span className="whitespace-nowrap">統一編號 {company.taxId}</span>
          </p>
        </div>
      </div>
      <p className="border-t border-white/10 px-12 py-4 text-center font-quicksand text-sm text-white/45 lg:text-xs">
        <span className="whitespace-nowrap">© 2026 {company.nameZh}</span> <span className="whitespace-nowrap">All Rights Reserved.</span>
      </p>
    </footer>
  );
}

export function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);
  // Below 1280px the stack would cover page content, so it folds into one button.
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="hc-float fixed right-1 bottom-4 z-30 flex flex-col items-center gap-3 xl:right-7 xl:bottom-8">
      <div id="hc-float-list" className={cn("hc-float-list flex-col items-center gap-3 xl:flex", open ? "flex" : "hidden")}>
      {socials.map((s) => (
        <a
          key={s.key}
          href={s.href || "#contact"}
          target={s.href ? "_blank" : undefined}
          rel={s.href ? "noreferrer" : undefined}
          aria-label={s.label}
          title={s.label}
          className="rounded-full shadow-lg transition-transform hover:scale-105"
        >
          <SocialIcon name={s.key} className="size-12" />
        </a>
      ))}
      <a
        href={company.telHref}
        aria-label={`撥打電話 ${company.tel}`}
        className="flex size-12 items-center justify-center rounded-full bg-hc-yellow text-hc-navy shadow-lg transition-transform hover:scale-105"
      >
        <svg viewBox="0 0 512 512" className="size-5" fill="currentColor" aria-hidden>
          <path d="M497.4 361.8l-112-48a24 24 0 0 0-28 6.9l-49.6 60.6A370.7 370.7 0 0 1 130.6 204.1l60.6-49.6a23.9 23.9 0 0 0 6.9-28l-48-112A24.2 24.2 0 0 0 122.6.6l-104 24A24 24 0 0 0 0 48c0 256.5 207.9 464 464 464a24 24 0 0 0 23.4-18.6l24-104a24.3 24.3 0 0 0-14-27.6z" />
        </svg>
      </a>
      <button
        type="button"
        aria-label="回到頂端"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={cn(
          "flex size-12 flex-col items-center justify-center rounded-full border-2 border-hc-blue bg-white leading-none text-hc-blue shadow-lg transition-opacity",
          showTop ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <svg viewBox="0 0 24 14" className="h-2.5 w-5" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden>
          <path d="M2 12L12 2l10 10" />
        </svg>
        <span className="mt-0.5 font-roboto text-sm font-bold xl:text-[11px]">TOP</span>
      </button>
      </div>
      <button
        type="button"
        aria-label={open ? "收合聯絡按鈕" : "展開聯絡按鈕"}
        aria-expanded={open}
        aria-controls="hc-float-list"
        onClick={() => setOpen((o) => !o)}
        className="flex size-11 items-center justify-center rounded-full bg-hc-yellow text-hc-navy shadow-lg xl:hidden"
      >
        <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 5h16v11H11l-5 4v-4H4zM8 10.5h.01M12 10.5h.01M16 10.5h.01"} />
        </svg>
      </button>
    </div>
  );
}
