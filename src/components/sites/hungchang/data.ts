// 弘昌移民服務有限公司 — content sources:
// 經濟部商工登記公示資料（統編 12997466）、移民署移民業務機構註冊登記證 C0094、
// 中華民國移民商業同業公會會員名錄 C0094、移民專業人員資格證明書三份。
// 公開頁面：不放身分證字號、出生日期。

export const company = {
  nameZh: "弘昌移民服務有限公司",
  nameEn: "HUNG CHANG TO IMMIGRATE SERVICE CO., LTD.",
  taxId: "12997466",
  founded: "民國 90 年 12 月 21 日",
  foundedYear: 2001,
  capital: "新臺幣 500 萬元",
  registration: "C0094",
  registrationDate: "民國 112 年 11 月 16 日",
  chairman: "葉爾燕 Charly Yeh",
  representative: "葉高沂 Kao-I Yeh",
  address: "330047 桃園市桃園區延平路 49 之 1 號 4 樓",
  tel: "(03) 361-9923",
  telHref: "tel:+88633619923",
  fax: "(03) 364-9072",
  email: "dixonyeh@gmail.com",
  wechat: "yemiyan001",
};

export type SocialKey = "line" | "whatsapp" | "tiktok";

// 待客戶提供正式帳號連結；空字串時點擊會帶到「聯絡我們」區塊。
export const socials: { key: SocialKey; label: string; href: string }[] = [
  { key: "line", label: "LINE", href: "" },
  { key: "whatsapp", label: "WhatsApp", href: "" },
  { key: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@presidentyeh" },
];

export const navItems = [
  { label: "首頁", href: "#top" },
  { label: "關於弘昌", href: "#about" },
  { label: "服務項目", href: "#services" },
  { label: "辦理流程", href: "#process" },
  { label: "合法資格", href: "#credentials" },
  { label: "聯絡我們", href: "#contact" },
];

export const heroSlides = [
  { video: "/sites/hungchang/video/vn-cityhall.mp4", poster: "/sites/hungchang/video/vn-cityhall.jpg", label: "越南 Việt Nam・胡志明市" },
  { video: "/sites/hungchang/video/id-bali.mp4", poster: "/sites/hungchang/video/id-bali.jpg", label: "印尼 Indonesia・峇里島" },
  { video: "/sites/hungchang/video/kh-phnompenh.mp4", poster: "/sites/hungchang/video/kh-phnompenh.jpg", label: "柬埔寨 Cambodia・金邊" },
  { video: "/sites/hungchang/video/vn-hcmc.mp4", poster: "/sites/hungchang/video/vn-hcmc.jpg", label: "越南 Việt Nam・西貢" },
];

export type Lang = "zh" | "vi" | "id";

export const langLabels: Record<Lang, string> = { zh: "中文", vi: "Tiếng Việt", id: "Bahasa Indonesia" };

export const intro: Record<Lang, { title: string; lines: string[] }> = {
  zh: {
    title: "越南・印尼・柬埔寨 來臺手續專業代辦",
    lines: [
      "1. 越南 / 印尼 / 柬埔寨配偶結婚來臺：停留、依親居留、定居",
      "2. 歸化我國國籍、放棄原國籍、初設戶籍申領臺灣身分證",
      "3. 外僑永久居留證申請",
      "4. 居留證延期、換發、變更登記（含離婚、喪偶後之變更）",
      "5. 父母來臺探親、子女來臺依親居留及就學",
      "6. 非觀光旅遊之停留簽證代辦",
      "7. 來臺留學、遊學申請",
      "8. 文件翻譯、驗證及各項移民諮詢",
    ],
  },
  vi: {
    title: "Chuyên làm thủ tục cho người Việt Nam, Indonesia, Campuchia tại Đài Loan",
    lines: [
      "1. Kết hôn sang Đài Loan: thăm thân, cư trú theo diện vợ/chồng, định cư",
      "2. Nhập quốc tịch Đài Loan, thôi quốc tịch gốc, đăng ký hộ khẩu và làm chứng minh thư",
      "3. Xin thẻ cư trú vĩnh viễn",
      "4. Gia hạn, đổi mới, thay đổi đăng ký thẻ cư trú (kể cả sau khi ly hôn)",
      "5. Cha mẹ sang Đài Loan thăm con, con cái sang Đài Loan cư trú và đi học",
      "6. Làm visa thăm thân / công tác (không phải du lịch)",
      "7. Du học, học tập ngắn hạn tại Đài Loan",
      "8. Dịch thuật, chứng thực giấy tờ và tư vấn di trú",
    ],
  },
  id: {
    title: "Spesialis urusan imigrasi WNI, Vietnam dan Kamboja di Taiwan",
    lines: [
      "1. Menikah dengan warga Taiwan: izin tinggal kunjungan, izin tinggal ikut keluarga, menetap",
      "2. Naturalisasi, pelepasan kewarganegaraan asal, pendaftaran KTP Taiwan",
      "3. Pengajuan izin tinggal tetap (APRC)",
      "4. Perpanjangan, penggantian dan perubahan data ARC (termasuk setelah cerai)",
      "5. Orang tua berkunjung ke Taiwan, anak ikut tinggal dan sekolah di Taiwan",
      "6. Visa kunjungan non-wisata",
      "7. Studi dan kursus singkat di Taiwan",
      "8. Penerjemahan, legalisasi dokumen dan konsultasi imigrasi",
    ],
  },
};

export const stats = [
  { value: "2001", label: "桃園創立" },
  { value: "25+", label: "年專業經驗" },
  { value: "C0094", label: "移民署註冊登記" },
  { value: "3 國", label: "越南・印尼・柬埔寨 專精" },
];

export const services = [
  { title: "結婚來臺・依親居留", sub: "Kết hôn・Menikah", body: "越南、印尼、柬埔寨配偶結婚來臺，停留、依親居留到定居一路代辦。", image: "/sites/hungchang/img/residence.jpg" },
  { title: "歸化・臺灣身分證", sub: "Nhập quốc tịch・Naturalisasi", body: "歸化國籍、放棄原國籍證明、初設戶籍申領身分證。", image: "/sites/hungchang/img/naturalize.jpg" },
  { title: "永久居留", sub: "Thẻ cư trú vĩnh viễn・APRC", body: "外僑永久居留證申請，條件評估與文件準備。", image: "/sites/hungchang/img/permanent.jpg" },
  { title: "居留證延期・變更", sub: "Gia hạn ARC・Perpanjang ARC", body: "居留證延期、換發、住址及婚姻狀況變更登記。", image: "/sites/hungchang/img/passport.jpg" },
  { title: "父母探親・停留簽證", sub: "Thăm thân・Kunjungan keluarga", body: "父母來臺探親、坐月子等非觀光旅遊停留簽證代辦。", image: "/sites/hungchang/img/visit.jpg" },
  { title: "子女來臺居留・就學", sub: "Con cái sang Đài・Anak ke Taiwan", body: "子女來臺依親居留、入學及後續居留延期。", image: "/sites/hungchang/img/children.jpg" },
  { title: "來臺留遊學", sub: "Du học・Studi di Taiwan", body: "語言學校、大專院校申請與學生居留手續。", image: "/sites/hungchang/img/study.jpg" },
  { title: "翻譯驗證・移民諮詢", sub: "Dịch thuật・Penerjemahan", body: "越文、印尼文文件翻譯驗證，各項移民法規諮詢。", image: "/sites/hungchang/img/consult.jpg" },
];

export const process = [
  { step: "01", title: "免費諮詢評估", body: "了解您的身分與需求，說明適用的申請項目與時程。" },
  { step: "02", title: "文件準備", body: "列出所需文件清單，協助翻譯、驗證與表格填寫。" },
  { step: "03", title: "代為送件", body: "由移民專業人員向移民署及相關機關遞件。" },
  { step: "04", title: "進度追蹤", body: "隨時回報審核進度，補件即時通知處理。" },
  { step: "05", title: "領件完成", body: "核准後協助領件，並提醒後續延期與變更期限。" },
];

// 證書圖：身分證字號、出生日期已遮蔽（原檔在 CRM 261211網站 資料夾，切勿上傳未遮蔽版）
export const specialists = [
  { name: "葉爾燕", nameEn: "Charly Yeh", role: "負責人・董事", certNo: "0000059", issued: "民國 97 年 11 月 5 日", training: "民國 91 年 11 月 18 日至 12 月 8 日", cert: { src: "/sites/hungchang/img/cert-ye-eryan.jpg", w: 900, h: 1310 } },
  { name: "葉高沂", nameEn: "Kao-I Yeh", role: "公會會員代表", certNo: "0001232", issued: "民國 103 年 8 月 15 日", training: "民國 91 年 11 月 18 日至 12 月 8 日", cert: { src: "/sites/hungchang/img/cert-ye-kaoi.jpg", w: 900, h: 1350 } },
  { name: "陳建凱", nameEn: "", role: "移民專業人員", certNo: "0000380", issued: "民國 97 年 11 月 24 日", training: "民國 97 年 9 月 7 日至 10 月 19 日", cert: { src: "/sites/hungchang/img/cert-chen-jiankai.jpg", w: 900, h: 1273 } },
];

export const registrationScope = [
  "代辦居留、定居、永久居留|或歸化業務",
  "代辦非觀光旅遊之|停留簽證業務",
  "其他與移民有關之|諮詢業務",
];

// 線上諮詢表單：送到 Google Apps Script（yicheng.zeng@staton.com.tw 帳號），
// 寫入「弘昌官網線上諮詢紀錄」試算表並寄通知信。收件人在 Apps Script 的 TEST_MODE 切換，網站不用改。
// 部署後把 Web App 網址（https://script.google.com/macros/s/…/exec）填在這裡。
export const formEndpoint =
  "https://script.google.com/macros/s/AKfycbz5pMK6CebLIfyv97YBncgiDG7eyADuEFMHBFcGDBB4s919OYwdYuvnd8qkT53SSDpxCQ/exec";

export const privacyNotice = [
  "1. 本公司就申請聯絡人填具之上開資料，僅作服務聯繫之用。",
  "2. 本公司非經 貴客戶書面同意或依法律規定，不得將上開個人資料提供予第三人。",
];

// Google 商家檔案「弘昌移民服務有限公司」（客戶提供的分享連結）
export const mapLink = "https://share.google/jswFcO4s3KfnSEOKl";
export const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent("弘昌移民服務有限公司 桃園市桃園區延平路49之1號")}&z=17&hl=zh-TW&output=embed`;
