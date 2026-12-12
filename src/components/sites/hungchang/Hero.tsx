"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { company, heroSlides } from "./data";

const SLIDE_MS = 7000;

export function Hero() {
  const [active, setActive] = useState(0);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    const t = setInterval(() => setActive((i) => (i + 1) % heroSlides.length), SLIDE_MS);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    videos.current.forEach((v, i) => {
      if (!v) return;
      if (i === active) {
        v.currentTime = 0;
        v.play().catch(() => {});
      } else {
        v.pause();
      }
    });
  }, [active]);

  return (
    <section id="top" className="relative h-[calc(100svh-84px)] min-h-[560px] max-h-[820px] overflow-hidden bg-hc-navy">
      {heroSlides.map((s, i) => (
        <video
          key={s.video}
          ref={(el) => {
            videos.current[i] = el;
          }}
          src={s.video}
          poster={s.poster}
          muted
          loop
          playsInline
          preload={i === 0 ? "auto" : "metadata"}
          autoPlay={i === 0}
          className={cn(
            "absolute inset-0 size-full object-cover transition-opacity duration-1000",
            i === active ? "opacity-100" : "opacity-0",
          )}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-hc-navy/55 via-hc-navy/35 to-hc-navy/80" />

      <div className="relative mx-auto flex h-full max-w-[1180px] flex-col justify-center px-6 text-white md:px-7">
        <p className="font-roboto text-sm font-medium tracking-[0.3em] text-hc-yellow md:text-base">
          VIỆT NAM ・ INDONESIA ・ CAMBODIA
        </p>
        <h1 className="mt-4 font-roboto text-[38px] leading-tight font-bold tracking-[0.08em] md:text-[64px]">{company.nameZh}</h1>
        <p className="mt-2 font-roboto text-xs font-medium tracking-[0.18em] text-white/80 md:text-base">{company.nameEn}</p>
        <p className="mt-8 max-w-[620px] font-quicksand text-lg leading-8 font-bold md:text-2xl md:leading-10">
          越南・印尼・柬埔寨 來臺居留、定居、歸化
          <br />
          移民署註冊登記 C0094 合法專業代辦
        </p>
        <p className="mt-4 font-quicksand text-sm text-white/85 md:text-base">
          Xin chào・Selamat datang・សូមស្វាគមន៍ — 歡迎來到弘昌
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a
            href="#contact"
            className="rounded-full bg-hc-yellow px-7 py-3 font-quicksand text-base font-bold text-hc-navy transition-transform hover:-translate-y-0.5"
          >
            免費諮詢 Tư vấn miễn phí
          </a>
          <a
            href="#services"
            className="rounded-full border-2 border-white/80 px-7 py-3 font-quicksand text-base font-bold text-white transition-colors hover:bg-white hover:text-hc-navy"
          >
            服務項目
          </a>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-6">
        <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-4 px-6 md:px-7">
          <p className="font-quicksand text-sm text-white/90 md:text-base">{heroSlides[active].label}</p>
          <div className="flex gap-2">
            {heroSlides.map((s, i) => (
              <button
                key={s.label}
                type="button"
                aria-label={s.label}
                onClick={() => setActive(i)}
                className={cn("h-1.5 rounded-full transition-all", i === active ? "w-10 bg-hc-yellow" : "w-5 bg-white/50")}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
