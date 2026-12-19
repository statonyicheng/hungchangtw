"use client";

import Image from "next/image";
import { Fragment, useState } from "react";
import { cn } from "@/lib/utils";
import { company, intro, langLabels, stats, type Lang } from "./data";
import { Phrases } from "./Text";
import { CountUp } from "./CountUp";

export function Intro() {
  const [lang, setLang] = useState<Lang>("zh");
  const block = intro[lang];

  return (
    <section id="about" className="relative isolate scroll-mt-24 overflow-hidden bg-hc-cream">
      <div className="mx-auto grid max-w-[1180px] grid-cols-[minmax(0,1fr)] gap-12 px-6 pt-20 pb-16 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:gap-14 md:px-7">
        <div>
          <p className="font-roboto text-sm font-bold tracking-[0.25em] text-hc-brown">ABOUT HUNG CHANG</p>
          <h2 className="mt-3 font-roboto text-[28px] leading-tight font-bold text-hc-navy sm:text-[30px] md:text-[38px]">
            <span className="whitespace-nowrap">立足桃園 25 年</span>
            <br />
            <span className="whitespace-nowrap">陪新住民家庭</span>
            <span className="whitespace-nowrap">走過每一步</span>
          </h2>
          <p className="mt-6 font-quicksand text-base leading-8 text-[#333]">
            <Phrases>{`弘昌移民服務有限公司|於${company.founded}|在桃園成立，為|內政部移民署|核准註冊之|合法移民業務機構|（註冊登記證第 ${company.registration} 號），並為|中華民國移民商業同業公會會員。`}</Phrases>
          </p>
          <p className="mt-4 font-quicksand text-base leading-8 text-[#333]">
            <Phrases>我們專精|越南、印尼、柬埔寨|三國|來臺手續，從|結婚來臺、依親居留、永久居留|到歸化定居，由領有|移民署|「移民專業人員資格證明書」|的同仁|親自辦理，合法、透明、可追蹤。</Phrases>
          </p>
          <div className="relative mt-8 grid grid-cols-2 gap-3">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
              <Image src="/sites/hungchang/img/team-1.jpg" alt="弘昌團隊辦公情形" fill sizes="(min-width:768px) 260px, 50vw" className="object-cover" />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
              <Image src="/sites/hungchang/img/team-2.jpg" alt="弘昌團隊會議" fill sizes="(min-width:768px) 260px, 50vw" className="object-cover" />
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-[0_10px_40px_rgba(16,40,90,0.08)] md:p-9">
          <div role="tablist" aria-label="語言" className="flex flex-wrap gap-2">
            {(Object.keys(langLabels) as Lang[]).map((l) => (
              <button
                key={l}
                role="tab"
                type="button"
                aria-selected={lang === l}
                onClick={() => setLang(l)}
                className={cn(
                  "min-h-11 rounded-full px-4 py-1.5 font-quicksand text-sm font-bold transition-colors lg:min-h-0",
                  lang === l ? "bg-hc-blue text-white" : "bg-hc-blue/8 text-hc-blue hover:bg-hc-blue/15",
                )}
              >
                {langLabels[l]}
              </button>
            ))}
          </div>
          <p className="mt-6 font-opensans text-base font-bold text-hc-brown">合法 | 專業 | 透明 | 可靠</p>
          <p className="font-opensans text-sm font-bold text-hc-brown/80"><span className="whitespace-nowrap">HỢP PHÁP |</span> <span className="whitespace-nowrap">CHUYÊN NGHIỆP |</span> <span className="whitespace-nowrap">RESMI |</span> <span className="whitespace-nowrap">TERPERCAYA</span></p>
          <h3 className="mt-5 font-roboto text-xl leading-snug font-bold text-hc-navy md:text-2xl">
            {lang === "zh"
              ? block.title.split(" ").map((t, i) => (
                  <Fragment key={t}>
                    {i > 0 && " "}
                    <span className="whitespace-nowrap">{t}</span>
                  </Fragment>
                ))
              : block.title}
          </h3>
          <ul className="mt-5 space-y-2.5 font-quicksand text-base leading-7 text-[#222]" lang={lang === "zh" ? "zh-Hant" : lang}>
            {block.lines.map((line) => (
              <li key={line} className="border-b border-dashed border-hc-blue/15 pb-2.5 last:border-0">
                {lang === "zh" ? <Phrases>{line}</Phrases> : line}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="bg-hc-blue">
        <ul className="mx-auto grid max-w-[1180px] grid-cols-2 px-6 md:grid-cols-4 md:px-7">
          {stats.map((s, i) => (
            <li key={s.label} className="py-8 text-center text-white">
              <p className="font-roboto text-3xl font-bold text-hc-yellow md:text-4xl">
                <CountUp value={s.value} delay={i * 120} />
              </p>
              <p className="mt-1 font-quicksand text-sm md:text-base"><Phrases>{s.label}</Phrases></p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
