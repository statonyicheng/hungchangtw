import type { Metadata } from "next";
import "./globals.css";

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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;700&family=Quicksand:wght@300;400;500;700&family=Roboto:wght@300;500;700&display=swap"
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
