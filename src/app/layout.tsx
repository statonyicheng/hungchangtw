import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

const GA_ID = "G-89BXGD5BH4";

// GitHub Pages cannot send security headers, so the policy ships as a <meta> tag.
// The site's own URL is listed because 'self' changes inside Google Translate's page view.
const SELF = "'self' https://hungchangtw.com";
// Analytics falls back to www.google.com/g/collect when its own host is unreachable.
const GA_HOSTS = "https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://www.google.com";
const TRANSLATE = "https://translate.google.com https://translate.googleapis.com https://www.gstatic.com";
const CSP = [
  `default-src ${SELF}`,
  `script-src ${SELF} 'unsafe-inline' https://www.googletagmanager.com ${TRANSLATE}`,
  `style-src ${SELF} 'unsafe-inline' https://fonts.googleapis.com ${TRANSLATE}`,
  `font-src ${SELF} https://fonts.gstatic.com`,
  `img-src ${SELF} data: ${GA_HOSTS} ${TRANSLATE}`,
  `connect-src ${SELF} https://script.google.com https://script.googleusercontent.com ${GA_HOSTS} ${TRANSLATE}`,
  "frame-src https://www.google.com https://translate.google.com",
  "object-src 'none'",
  `base-uri ${SELF}`,
  `form-action ${SELF}`,
].join("; ");

// Hides the page when another site frames it (GitHub Pages cannot send X-Frame-Options),
// and blocks saving images by right-click, long-press or drag. Text stays selectable
// so visitors can copy the address, phone and WeChat ID.
const GUARD = `(function(d){if(window.top!==window.self)d.documentElement.setAttribute("data-framed","");function f(e){var t=e.target;if(t&&t.closest&&t.closest("img,video"))e.preventDefault()}d.addEventListener("contextmenu",f);d.addEventListener("dragstart",f)})(document)`;

export const metadata: Metadata = {
  title: "弘昌移民服務有限公司",
};

const fontVars = {
  "--nf-roboto": '"Roboto"',
  "--nf-quicksand": '"Quicksand"',
  "--nf-opensans": '"Open Sans"',
} as React.CSSProperties;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant" className="h-full antialiased" style={fontVars}>
      <head>
        {/* Production only: the dev server needs eval and websockets. */}
        {process.env.NODE_ENV === "production" && <meta httpEquiv="Content-Security-Policy" content={CSP} />}
        <script dangerouslySetInnerHTML={{ __html: GUARD }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;700&family=Quicksand:wght@300;400;500;700&family=Roboto:wght@300;500;700&display=swap"
        />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
        <Script id="ga4" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
        </Script>
      </body>
    </html>
  );
}
