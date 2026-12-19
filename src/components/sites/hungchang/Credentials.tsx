"use client";

import Image from "next/image";
import { useState } from "react";
import { company, process, registrationScope, specialists } from "./data";
import { Phrases } from "./Text";
import { useOverlay } from "./useOverlay";

export function Process() {
  return (
    <section id="process" className="relative isolate scroll-mt-24 overflow-hidden py-20 text-white">
      <Image src="/sites/hungchang/img/lanterns.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-hc-navy/88" />
      <div className="mx-auto max-w-[1180px] px-6 md:px-7">
        <p className="font-roboto text-sm font-bold tracking-[0.25em] text-hc-yellow">HOW WE WORK</p>
        <h2 className="mt-3 font-roboto text-[30px] font-bold md:text-[38px]">辦理流程</h2>
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
          {process.map((p) => (
            <li
              key={p.step}
              className="group relative rounded-xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm transition-[transform,box-shadow,background-color,border-color] duration-300 ease-out hover:-translate-y-2 hover:border-hc-yellow/60 hover:bg-white/12 hover:shadow-[0_18px_40px_rgba(0,0,0,0.35)]"
            >
              <p className="font-roboto text-4xl font-bold text-hc-yellow transition-transform duration-300 ease-out group-hover:scale-110 origin-left">{p.step}</p>
              <h3 className="mt-3 font-roboto text-lg font-bold">{p.title}</h3>
              <p className="mt-2 font-quicksand text-base leading-7 text-white/80 lg:text-sm lg:leading-6"><Phrases>{p.body}</Phrases></p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Credentials() {
  const [zoom, setZoom] = useState<{ src: string; alt: string } | null>(null);
  useOverlay(zoom !== null, () => setZoom(null));
  const registration = { src: "/sites/hungchang/img/registration.jpg", alt: "內政部移民署 移民業務機構註冊登記證 第 C0094 號" };

  return (
    <section id="credentials" className="scroll-mt-24 bg-hc-cream py-20">
      <div className="mx-auto max-w-[1180px] px-6 md:px-7">
        <p className="font-roboto text-sm font-bold tracking-[0.25em] text-hc-brown">LICENSED & CERTIFIED</p>
        <h2 className="mt-3 font-roboto text-[30px] font-bold text-hc-navy md:text-[38px]">合法資格</h2>
        <p className="mt-4 max-w-[720px] font-quicksand text-base leading-8 text-[#333]">
          <Phrases>依「入出國及移民法」|及「移民業務機構|及其從業人員|輔導管理辦法」，經營|移民業務|須向移民署|申請|註冊登記， |並置有領證之|移民專業人員。委託前，請認明|合法立案機構。</Phrases>
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[340px_1fr]">
          <button
            type="button"
            onClick={() => setZoom(registration)}
            className="group relative w-full max-w-[420px] self-start justify-self-center overflow-hidden rounded-xl border-4 border-white bg-white text-left shadow-[0_10px_40px_rgba(16,40,90,0.12)] lg:sticky lg:top-28 lg:max-w-none"
          >
            <div className="relative aspect-[910/1286]">
              <Image src={registration.src} alt={registration.alt} fill sizes="(min-width: 1024px) 340px, (min-width: 480px) 420px, 90vw" className="object-contain" />
            </div>
            <span className="absolute right-3 bottom-3 rounded-full bg-hc-navy/85 px-3 py-1 font-quicksand text-sm text-white transition-opacity group-hover:opacity-100 lg:text-xs lg:opacity-0 lg:pointer-coarse:opacity-100">
              點擊放大
            </span>
          </button>

          <div className="space-y-6">
            <div className="rounded-xl bg-white p-6 shadow-[0_6px_24px_rgba(16,40,90,0.07)] md:p-8">
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h3 className="font-roboto text-xl font-bold text-hc-navy">
                  <span className="whitespace-nowrap">內政部移民署</span> <span className="whitespace-nowrap">移民業務機構註冊登記證</span>
                </h3>
                <span className="rounded bg-hc-yellow px-2 py-0.5 font-roboto text-sm font-bold text-hc-navy">第 {company.registration} 號</span>
              </div>
              <dl className="mt-5 grid gap-x-8 gap-y-2 font-quicksand text-base leading-7 text-[#333] sm:grid-cols-2 lg:text-[15px]">
                <div className="flex gap-2"><dt className="shrink-0 font-bold text-hc-blue">負責人</dt><dd className="whitespace-nowrap">董事 葉爾燕</dd></div>
                <div className="flex gap-2"><dt className="shrink-0 font-bold text-hc-blue">資本額</dt><dd className="whitespace-nowrap">{company.capital}</dd></div>
                <div className="flex gap-2"><dt className="shrink-0 font-bold text-hc-blue">核准日期</dt><dd className="whitespace-nowrap">{company.registrationDate}</dd></div>
                <div className="flex gap-2"><dt className="shrink-0 font-bold text-hc-blue">統一編號</dt><dd className="whitespace-nowrap">{company.taxId}</dd></div>
              </dl>
              <p className="mt-5 font-quicksand text-sm font-bold text-hc-brown">核准營業範圍</p>
              <ul className="mt-2 space-y-1 font-quicksand text-base leading-7 lg:text-[15px] text-[#333]">
                {registrationScope.map((s, i) => (
                  <li key={s}>
                    <Phrases>{`（${["一", "二", "三"][i]}）${s}`}</Phrases>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-hc-blue/10 pt-4 font-quicksand text-sm text-[#555]">
                <span className="whitespace-nowrap">中華民國移民商業同業公會</span>{" "}
                <span className="whitespace-nowrap">會員編號 C0094</span>・
                <span className="whitespace-nowrap">承辦：外籍人士移入居留、</span>
                <span className="whitespace-nowrap">來臺留遊學</span>
              </p>
            </div>

            <div>
              <h3 className="font-roboto text-lg font-bold text-hc-navy">
                <span className="whitespace-nowrap">移民署「移民專業人員資格證明書」</span>
                <span className="whitespace-nowrap">持證人員</span>
              </h3>
              <ul className="mt-4 grid gap-4 sm:grid-cols-3">
                {specialists.map((p) => (
                  <li key={p.certNo} className="rounded-xl border-t-4 border-hc-yellow bg-white p-5 shadow-[0_6px_24px_rgba(16,40,90,0.07)] lg:p-4 xl:p-5">
                    <button
                      type="button"
                      onClick={() => setZoom({ src: p.cert.src, alt: `${p.name} 移民專業人員資格證明書 第 ${p.certNo} 號` })}
                      className="group relative mb-4 block w-full overflow-hidden rounded-lg border border-hc-blue/10 bg-[#f7f5ee]"
                      aria-label={`放大檢視 ${p.name} 的資格證明書`}
                    >
                      <div className="relative mx-auto aspect-[9/13] h-72 sm:h-auto sm:w-full">
                        <Image
                          src={p.cert.src}
                          alt={`${p.name} 移民專業人員資格證明書 第 ${p.certNo} 號（個資已遮蔽）`}
                          fill
                          sizes="(min-width: 640px) 240px, 90vw"
                          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      </div>
                      <span className="absolute right-2 bottom-2 rounded-full bg-hc-navy/85 px-2.5 py-0.5 font-quicksand text-sm text-white lg:text-xs">
                        點擊放大
                      </span>
                    </button>
                    <p className="font-quicksand text-sm font-bold text-hc-brown lg:text-xs">{p.role}</p>
                    <p className="mt-1 font-roboto text-xl font-bold text-hc-navy">
                      <span className="whitespace-nowrap">{p.name}</span>
                      {p.nameEn && <span className="block text-sm font-medium whitespace-nowrap text-[#666]">{p.nameEn}</span>}
                    </p>
                    <dl className="mt-3 space-y-2 font-quicksand text-sm leading-6 text-[#444]">
                      <div>
                        <dt className="text-sm font-bold text-hc-blue lg:text-xs">證書編號</dt>
                        <dd className="whitespace-nowrap">{p.certNo} 號</dd>
                      </div>
                      <div>
                        <dt className="text-sm font-bold text-hc-blue lg:text-xs">發證日期</dt>
                        <dd className="whitespace-nowrap">{p.issued}</dd>
                      </div>
                      <div>
                        <dt className="text-sm font-bold text-hc-blue lg:text-xs">訓練</dt>
                        <dd><span className="whitespace-nowrap">40 小時課程</span><span className="whitespace-nowrap">經測驗合格</span></dd>
                      </div>
                    </dl>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {zoom && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoom.alt}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={() => setZoom(null)}
        >
          <div className="relative h-[90vh] w-full max-w-[680px] supports-[height:100dvh]:h-[90dvh]">
            <Image src={zoom.src} alt={zoom.alt} fill sizes="680px" className="object-contain" />
          </div>
          <button
            type="button"
            aria-label="關閉"
            className="absolute top-4 right-4 flex size-11 items-center justify-center rounded-full bg-white/90 text-xl text-hc-navy"
          >
            ×
          </button>
        </div>
      )}
    </section>
  );
}
