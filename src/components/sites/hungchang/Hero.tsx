"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { heroSlides } from "./data";

// Each clip plays once (no looping, so no scene repeats).
// PRIME_S before the end, the next clip starts playing hidden so it is already decoding
// smoothly; FADE_S before the end it fades in ON TOP while the outgoing clip stays fully
// visible underneath (no dark dip mid-fade). Fallback timer only matters if autoplay is blocked.
const FADE_S = 1.8;
const PRIME_S = FADE_S + 0.5;
// Every scene gets the same length (the Bali clip is 7.2 s), so the rhythm stays even.
const CLIP_S = 7.2;
const FALLBACK_MS = 12000;
const n = heroSlides.length;

export function Hero() {
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const advancing = useRef(false);
  const primed = useRef(false);

  const goTo = (i: number) => {
    if (i === active) return;
    setPrev(active);
    setActive(i);
  };
  const next = () => {
    if (advancing.current) return;
    advancing.current = true;
    goTo((active + 1) % n);
  };

  const prime = (i: number) => {
    const v = videos.current[i];
    if (!v) return;
    v.currentTime = 0;
    v.play().catch(() => {});
  };

  useEffect(() => {
    advancing.current = false;
    primed.current = false;
    const v = videos.current[active];
    if (v && (v.paused || v.ended)) prime(active);
    // Once the new clip fully covers the old one, stop and hide the old one.
    const done = setTimeout(() => {
      setPrev(null);
      videos.current.forEach((o, i) => {
        if (o && i !== active) o.pause();
      });
    }, FADE_S * 1000 + 150);
    const fallback = setTimeout(next, FALLBACK_MS);
    return () => {
      clearTimeout(done);
      clearTimeout(fallback);
    };
    // `next` is recreated each render; this effect re-runs on every `active` change, so it never goes stale.
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
          playsInline
          onTimeUpdate={(e) => {
            if (i !== active) return;
            const el = e.currentTarget;
            if (!el.duration) return;
            const left = Math.min(el.duration, CLIP_S) - el.currentTime;
            if (left < PRIME_S && !primed.current) {
              primed.current = true;
              prime((active + 1) % n);
            }
            if (left < FADE_S) next();
          }}
          onEnded={() => {
            if (i === active) next();
          }}
          preload="auto"
          autoPlay={i === 0}
          className={cn(
            "absolute inset-0 size-full object-cover",
            i === active
              ? "z-[2] opacity-100 transition-opacity duration-[1800ms] ease-[cubic-bezier(0.45,0,0.2,1)]"
              : i === prev
                ? "z-[1] opacity-100"
                : "z-0 opacity-0",
          )}
        />
      ))}
      <div className="absolute inset-0 z-[3] bg-gradient-to-b from-hc-navy/55 via-hc-navy/35 to-hc-navy/80" />

      <div className="relative z-[4] mx-auto flex h-full max-w-[1180px] flex-col justify-center px-6 text-white md:px-7">
        <p className="font-roboto text-sm font-medium tracking-[0.3em] text-hc-yellow md:text-base">
          VIỆT NAM ・ INDONESIA ・ CAMBODIA
        </p>
        <h1 className="mt-4 font-roboto text-[clamp(28px,7.6vw,64px)] leading-tight font-bold tracking-[0.08em]">
          <span className="whitespace-nowrap">弘昌移民</span>
          <span className="whitespace-nowrap">服務有限公司</span>
        </h1>
        <p className="mt-2 font-roboto text-[clamp(9px,2.6vw,16px)] font-medium tracking-[0.12em] text-white/80 md:tracking-[0.18em]">
          <span className="whitespace-nowrap">HUNG CHANG TO IMMIGRATE</span> <span className="whitespace-nowrap">SERVICE CO., LTD.</span>
        </p>
        <p className="mt-8 max-w-[620px] font-quicksand text-lg leading-8 font-bold md:text-2xl md:leading-10">
          <span className="whitespace-nowrap">越南・印尼・柬埔寨</span>{" "}
          <span className="whitespace-nowrap">來臺居留、定居、歸化</span>
          <br />
          <span className="whitespace-nowrap">移民署註冊登記 C0094</span>{" "}
          <span className="whitespace-nowrap">合法專業代辦</span>
        </p>
        <p className="mt-4 font-quicksand text-sm text-white/85 md:text-base">
          <span className="whitespace-nowrap">Xin chào・Selamat datang・សូមស្វាគមន៍</span>{" "}
          <span className="whitespace-nowrap">— 歡迎來到弘昌</span>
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

      <div className="absolute inset-x-0 bottom-6 z-[4]">
        <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-4 px-6 md:px-7">
          <p className="grid font-quicksand text-sm text-white/90 md:text-base" aria-live="polite">
            {heroSlides.map((s, i) => (
              <span
                key={s.label}
                aria-hidden={i !== active}
                className={cn(
                  "col-start-1 row-start-1 transition-[opacity,transform] duration-1000 ease-out",
                  i === active ? "translate-y-0 opacity-100 delay-500" : "translate-y-1 opacity-0",
                )}
              >
                {s.label}
              </span>
            ))}
          </p>
          <div className="flex gap-2">
            {heroSlides.map((s, i) => (
              <button
                key={s.label}
                type="button"
                aria-label={s.label}
                onClick={() => goTo(i)}
                className={cn("h-1.5 rounded-full transition-all", i === active ? "w-10 bg-hc-yellow" : "w-5 bg-white/50")}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
