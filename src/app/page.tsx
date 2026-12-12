import type { Metadata } from "next";
import { HungChangPage } from "@/components/sites/hungchang/HungChangPage";

const title = "弘昌移民｜越南・印尼・柬埔寨 來臺居留・歸化代辦";
const description =
  "移民署註冊 C0094・桃園 25 年。專辦越南、印尼、柬埔寨配偶來臺依親居留、永久居留、歸化與身分證，中文・越文・印尼文服務。";

export const metadata: Metadata = {
  title,
  description:
    "弘昌移民服務有限公司（HUNG CHANG TO IMMIGRATE SERVICE CO., LTD.），民國90年桃園成立，移民署註冊登記證 C0094。專辦越南、印尼、柬埔寨配偶結婚來臺、依親居留、永久居留、歸化定居、探親簽證與來臺留遊學。",
  metadataBase: new URL("https://hungchangtw.com"),
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "https://hungchangtw.com",
    siteName: "弘昌移民服務有限公司",
    images: [{ url: "/sites/hungchang/brand/og.jpg", width: 1200, height: 630, alt: "弘昌移民服務有限公司｜越南・印尼・柬埔寨 來臺居留・定居・歸化代辦" }],
    locale: "zh_TW",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description, images: ["/sites/hungchang/brand/og.jpg"] },
};

export default function Page() {
  return <HungChangPage />;
}
