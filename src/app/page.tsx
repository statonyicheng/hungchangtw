import type { Metadata } from "next";
import { HungChangPage } from "@/components/sites/hungchang/HungChangPage";

export const metadata: Metadata = {
  title: "弘昌移民服務有限公司 HUNG CHANG｜越南・印尼・柬埔寨 來台居留定居歸化代辦",
  description:
    "弘昌移民服務有限公司，民國90年桃園成立，移民署註冊登記證 C0094。專辦越南、印尼、柬埔寨配偶結婚來台、依親居留、永久居留、歸化定居、探親簽證與來台留遊學。",
  metadataBase: new URL("https://hungchangtw.com"),
  openGraph: {
    title: "弘昌移民服務有限公司 HUNG CHANG",
    description: "越南・印尼・柬埔寨 來台居留、定居、歸化｜移民署註冊登記 C0094",
    url: "https://hungchangtw.com",
    images: ["/sites/hungchang/video/vn-cityhall.jpg"],
    locale: "zh_TW",
    type: "website",
  },
};

export default function Page() {
  return <HungChangPage />;
}
