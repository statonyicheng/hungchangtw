"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { services } from "./data";
import { Phrases } from "./Text";

function usePerView() {
  const [perView, setPerView] = useState(3);
  useEffect(() => {
    const lg = window.matchMedia("(min-width: 1024px)");
    const md = window.matchMedia("(min-width: 640px)");
    const update = () => setPerView(lg.matches ? 4 : md.matches ? 2 : 1);
    update();
    lg.addEventListener("change", update);
    md.addEventListener("change", update);
    return () => {
      lg.removeEventListener("change", update);
      md.removeEventListener("change", update);
    };
  }, []);
  return perView;
}

function Arrow({ direction, disabled, onClick }: { direction: "prev" | "next"; disabled: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={direction === "prev" ? "上一個" : "下一個"}
      disabled={disabled}
      onClick={onClick}
      className="flex size-11 items-center justify-center rounded-full border-2 border-hc-blue text-hc-blue transition-colors hover:bg-hc-blue hover:text-white disabled:cursor-default disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-hc-blue"
    >
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
        <path d={direction === "prev" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
      </svg>
    </button>
  );
}

export function Services() {
  const perView = usePerView();
  const maxIndex = Math.max(0, services.length - perView);
  const [index, setIndex] = useState(0);
  const current = Math.min(index, maxIndex);

  return (
    <section id="services" className="scroll-mt-24 bg-white py-20">
      <div className="mx-auto max-w-[1180px] px-6 md:px-7">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-roboto text-sm font-bold tracking-[0.25em] text-hc-brown">SERVICES・DỊCH VỤ・LAYANAN</p>
            <h2 className="mt-3 font-roboto text-[30px] font-bold text-hc-navy md:text-[38px]">服務項目</h2>
          </div>
          <div className="flex gap-3">
            <Arrow direction="prev" disabled={current === 0} onClick={() => setIndex(Math.max(0, current - 1))} />
            <Arrow direction="next" disabled={current === maxIndex} onClick={() => setIndex(Math.min(maxIndex, current + 1))} />
          </div>
        </div>

        <div className="mt-10 overflow-hidden">
          <ul
            className="-mx-2.5 flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${(current * 100) / perView}%)` }}
          >
            {services.map((s, i) => (
              <li key={s.title} className="w-full shrink-0 px-2.5 sm:w-1/2 lg:w-1/4">
                <article className="group h-full overflow-hidden rounded-xl border border-hc-blue/10 bg-white shadow-[0_6px_24px_rgba(16,40,90,0.07)]">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={s.image}
                      alt={s.title}
                      fill
                      sizes="(min-width:1024px) 280px, (min-width:640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-hc-yellow px-2.5 py-0.5 font-roboto text-sm font-bold text-hc-navy lg:text-xs">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-roboto text-lg font-bold text-hc-navy"><Phrases>{s.title}</Phrases></h3>
                    <p className="mt-1 font-quicksand text-sm font-bold lg:text-xs text-hc-brown">{s.sub}</p>
                    <p className="mt-3 font-quicksand text-base leading-7 text-[#333] lg:text-[15px]"><Phrases>{s.body}</Phrases></p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>

        <div className="-mx-6 mt-4 flex flex-wrap justify-center max-[359px]:mx-auto max-[359px]:max-w-[176px] lg:hidden">
          {Array.from({ length: maxIndex + 1 }, (_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`第 ${i + 1} 組`}
              onClick={() => setIndex(i)}
              className="flex size-11 items-center justify-center"
            >
              <span className={cn("h-1.5 rounded-full transition-all", i === current ? "w-8 bg-hc-blue" : "w-4 bg-hc-blue/25")} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
