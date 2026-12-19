import type { Metadata } from "next";
import Image from "next/image";
import { company } from "@/components/sites/hungchang/data";
import { Phrases } from "@/components/sites/hungchang/Text";

export const metadata: Metadata = { title: "找不到頁面｜弘昌移民" };

export default function NotFound() {
  return (
    <main className="hc-site flex min-h-screen flex-col items-center justify-center bg-hc-cream px-6 py-10 text-center short:py-4 supports-[height:100dvh]:min-h-dvh">
      <Image src="/sites/hungchang/brand/logo.png" alt={company.nameZh} width={120} height={120} preload className="size-20 short:size-14" />
      <p className="mt-6 short:mt-3 font-roboto text-5xl font-bold text-hc-blue">404</p>
      <h1 className="mt-3 font-roboto text-[26px] font-bold text-hc-navy md:text-[34px]">找不到這個頁面</h1>
      <p className="mt-4 font-quicksand text-base leading-8 text-[#333]">
        <Phrases>網址可能已變更或輸入有誤，|請回首頁|重新查看。</Phrases>
      </p>
      {/* A full page load, so the home page starts clean from the static 404 file. */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a
        href="/"
        className="mt-8 short:mt-4 rounded-full bg-hc-blue px-8 py-3 font-quicksand text-base font-bold whitespace-nowrap text-white transition-colors hover:bg-hc-navy"
      >
        回首頁
      </a>
    </main>
  );
}
