"use client";

import { useState } from "react";
import { company, formEndpoint, mapLink, mapSrc, privacyNotice } from "./data";
import { SocialLinks } from "./Social";
import { Nb, Phrases } from "./Text";
import { useOverlay } from "./useOverlay";

const fields = [
  { name: "name", label: "姓名 Họ tên / Nama", type: "text", required: true },
  { name: "phone", label: "電話 Điện thoại / Telepon", type: "tel", required: true },
  { name: "email", label: "電子信箱 Email", type: "email", required: false },
];

const inputClass =
  "min-h-11 w-full rounded-md border border-hc-blue/20 bg-white px-3 py-2 font-quicksand text-base text-black focus:border-hc-blue focus:outline-none lg:min-h-0";

function Flags() {
  return (
    <div className="flex items-center gap-3" aria-label="越南、印尼、柬埔寨">
      <svg viewBox="0 0 30 20" className="h-6 w-9 rounded-sm shadow" aria-label="越南">
        <rect width="30" height="20" fill="#da251d" />
        <path fill="#ff0" d="M15 4l1.47 4.53h4.76l-3.85 2.8 1.47 4.52L15 13.06l-3.85 2.8 1.47-4.53-3.85-2.8h4.76z" />
      </svg>
      <svg viewBox="0 0 30 20" className="h-6 w-9 rounded-sm shadow" aria-label="印尼">
        <rect width="30" height="10" fill="#ce1126" />
        <rect y="10" width="30" height="10" fill="#fff" />
      </svg>
      <svg viewBox="0 0 30 20" className="h-6 w-9 rounded-sm shadow" aria-label="柬埔寨">
        <rect width="30" height="20" fill="#032ea1" />
        <rect y="5" width="30" height="10" fill="#e00025" />
        <path fill="#fff" d="M9 13.5h12v-1h-1v-2h-1v-1.5h-1V7.5h-1V6h-1V5h-1v1h-1v1.5h-1V9h-1v1.5h-1v2H9z" />
      </svg>
    </div>
  );
}

export function Contact() {
  const [showNotice, setShowNotice] = useState(false);
  const [status, setStatus] = useState<{ kind: "ok" | "err"; text: string } | null>(null);
  const [sending, setSending] = useState(false);
  useOverlay(showNotice, () => setShowNotice(false));

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    if (fd.get("_honey")) return; // bot
    const payload = {
      name: String(fd.get("name") || "").trim(),
      phone: String(fd.get("phone") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      country: String(fd.get("country") || ""),
      message: String(fd.get("message") || "").trim(),
      page: window.location.href,
      _t: Math.round(performance.now()), // time on page; the backend treats instant submits as bots
    };

    setSending(true);
    setStatus(null);
    try {
      if (!formEndpoint) throw new Error("form endpoint not set");
      // text/plain keeps this a "simple" request, so Apps Script needs no CORS preflight.
      const res = await fetch(formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean };
      if (!res.ok || data.ok !== true) throw new Error("send failed");
      form.reset();
      setStatus({ kind: "ok", text: "已送出，謝謝您！|專人會|盡快與您聯絡。|Đã gửi, cảm ơn bạn! / Terkirim, terima kasih!" });
    } catch {
      setStatus({ kind: "err", text: `送出失敗，請稍後再試，或|直接來電 |${company.tel}。` });
    } finally {
      setSending(false);
    }
  }

  const rows: [string, React.ReactNode][] = [
    ["地址", <Nb key="a">{company.address}</Nb>],
    ["電話", <a key="t" href={company.telHref} className="inline-flex min-h-11 min-w-11 items-center whitespace-nowrap text-hc-blue underline-offset-4 hover:underline lg:inline lg:min-h-0">{company.tel}</a>],
    ["傳真", <span key="f" className="whitespace-nowrap">{company.fax}</span>],
    ["E-mail", <a key="m" href={`mailto:${company.email}`} className="inline-flex min-h-11 min-w-11 items-center whitespace-nowrap text-hc-blue underline-offset-4 hover:underline lg:inline lg:min-h-0">{company.email}</a>],
    ["WeChat", company.wechat],
    ["負責人", <Nb key="c">{company.chairman}</Nb>],
  ];

  return (
    <section id="contact" className="scroll-mt-24 bg-[#f4f6fb] py-20">
      <div className="mx-auto max-w-[1180px] px-6 md:px-7">
        <div className="text-center">
          <p className="font-roboto text-sm font-bold tracking-[0.25em] text-hc-brown">CONTACT・LIÊN HỆ・KONTAK</p>
          <h2 className="mt-3 font-roboto text-[clamp(24px,7vw,38px)] font-bold text-hc-navy">
            <span className="whitespace-nowrap">弘昌移民</span>
            <span className="whitespace-nowrap">服務有限公司</span>
          </h2>
          <p className="mt-1 font-roboto text-sm font-medium tracking-[0.1em] text-hc-navy/70 sm:tracking-[0.15em]">
            <span className="whitespace-nowrap">HUNG CHANG TO IMMIGRATE</span> <span className="whitespace-nowrap">SERVICE CO., LTD.</span>
          </p>
        </div>
        <hr className="mx-auto mt-6 w-24 border-t-4 border-hc-yellow" />

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <div className="flex flex-col rounded-xl bg-white p-6 shadow-[0_6px_24px_rgba(16,40,90,0.07)] md:p-8">
            <dl className="space-y-3 font-quicksand text-base leading-7 text-[#222]">
              {rows.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[72px_1fr] items-baseline gap-2 lg:items-stretch">
                  <dt className="font-bold text-hc-brown">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
              <Flags />
              <p className="font-quicksand text-sm whitespace-nowrap text-[#555]">移民署註冊登記 {company.registration}</p>
            </div>
            <div className="mt-6 border-t border-hc-blue/10 pt-5">
              <p className="font-quicksand text-sm font-bold text-hc-brown">加好友直接聊 Nhắn tin / Chat langsung</p>
              <SocialLinks withLabel className="mt-3 gap-5" />
            </div>
            <div className="relative mt-6">
              <iframe title="弘昌移民服務有限公司地圖" src={mapSrc} loading="lazy" className="block h-[260px] w-full rounded-lg border-0" />
              {/* Covers Google's own「在 Google 地圖中開啟」button so it opens the business profile link instead. */}
              <a
                href={mapLink}
                target="_blank"
                rel="noreferrer"
                aria-label="在 Google 地圖中開啟弘昌移民服務有限公司"
                title="在 Google 地圖中開啟"
                className="absolute top-0 left-0 h-[72px] w-[300px] max-w-full rounded-tl-lg"
              />
            </div>
            <a
              href={mapLink}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center justify-center min-h-11 gap-2 self-start rounded-full border-2 border-hc-blue px-5 py-2 lg:min-h-0 font-quicksand text-sm font-bold whitespace-nowrap text-hc-blue transition-colors hover:bg-hc-blue hover:text-white"
            >
              <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
                <path d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z" />
              </svg>
              Google 地圖導航
            </a>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col rounded-xl bg-white p-6 shadow-[0_6px_24px_rgba(16,40,90,0.07)] md:p-8">
            <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
            <h3 className="font-roboto text-xl font-bold text-hc-navy"><span className="whitespace-nowrap">線上諮詢</span> <span className="whitespace-nowrap">Tư vấn trực tuyến</span></h3>
            <p className="mt-1 font-quicksand text-sm text-[#555]"><Phrases>留下|聯絡方式，專人將以|中文、越文|或印尼文|回覆您。</Phrases></p>
            <div className="mt-6 space-y-4">
              {fields.map((f) => (
                <label key={f.name} className="block font-quicksand text-base text-[#222] lg:text-[15px]">
                  {f.required && <span className="mr-0.5 text-[#dc3545]">*</span>}
                  {f.label}
                  <input name={f.name} type={f.type} required={f.required} className={`${inputClass} mt-1 block`} />
                </label>
              ))}
              <label className="block font-quicksand text-base text-[#222] lg:text-[15px]">
                國籍 Quốc tịch / Kewarganegaraan
                <select name="country" className={`${inputClass} mt-1 block`} defaultValue="">
                  <option value="" disabled>請選擇</option>
                  <option>越南 Việt Nam</option>
                  <option>印尼 Indonesia</option>
                  <option>柬埔寨 Cambodia</option>
                  <option>臺灣 Taiwan</option>
                  <option>其他 Other</option>
                </select>
              </label>
              <label className="block font-quicksand text-base text-[#222] lg:text-[15px]">
                諮詢內容 Nội dung / Pesan
                <textarea name="message" rows={4} className={`${inputClass} mt-1 block resize-y`} />
              </label>
            </div>

            <div className="mt-auto pt-6">
              <div className="flex justify-end">
                <button type="button" onClick={() => setShowNotice(true)} className="min-h-11 font-quicksand text-sm text-hc-blue underline lg:min-h-0 underline-offset-4">
                  個資聲明
                </button>
              </div>
              <button
                type="submit"
                disabled={sending}
                className="mt-3 h-12 w-full rounded-full bg-hc-blue font-quicksand text-base font-bold tracking-wide text-white transition-colors hover:bg-hc-navy disabled:cursor-wait disabled:opacity-70"
              >
                {sending ? "送出中…" : "同意個資聲明並送出"}
              </button>
              {status && (
                <p
                  role="status"
                  className={`mt-3 rounded-lg px-4 py-3 font-quicksand text-sm ${status.kind === "ok" ? "bg-[#e8f6ec] text-[#1d6b34]" : "bg-[#fdecec] text-[#a12a2a]"}`}
                >
                  <Phrases>{status.text}</Phrases>
                </p>
              )}
            </div>
          </form>
        </div>
      </div>

      {showNotice && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="個資聲明"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setShowNotice(false)}
        >
          <div className="flex max-h-[calc(100vh-2rem)] w-full max-w-md flex-col rounded-xl bg-white p-6 font-quicksand supports-[height:100dvh]:max-h-[calc(100dvh-2rem)]" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-bold text-hc-navy">個資聲明</h3>
            <div className="mt-3 min-h-0 space-y-2 overflow-y-auto overscroll-contain text-base leading-7 lg:text-sm lg:leading-6">
              {privacyNotice.map((line) => (
                <p key={line}><Phrases>{line}</Phrases></p>
              ))}
            </div>
            <button type="button" onClick={() => setShowNotice(false)} className="mt-5 h-11 w-full shrink-0 rounded-full bg-hc-blue text-sm font-bold text-white">
              關閉
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
