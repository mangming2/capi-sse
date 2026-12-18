import type { Metadata, Viewport } from "next";
import { Black_Han_Sans, Gowun_Dodum, Jua } from "next/font/google";
import { name } from "@/data";
import "./globals.css";

const display = Black_Han_Sans({ weight: "400", subsets: ["latin"], preload: false, variable: "--f-display" });
const round = Jua({ weight: "400", subsets: ["latin"], preload: false, variable: "--f-round" });
const body = Gowun_Dodum({ weight: "400", subsets: ["latin"], preload: false, variable: "--f-body" });

const SITE = "https://capi-sse.vercel.app";
const TITLE = `카피바라 닮은 친구 ${name}을 소개합니다`;
const DESC = "선글라스 뒤엔 언제나 평온. 카피바라 도감 No.001";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: TITLE,
  description: DESC,
  twitter: { card: "summary_large_image", title: TITLE, description: DESC },
  openGraph: { title: TITLE, description: DESC, url: SITE, siteName: TITLE, locale: "ko_KR", type: "website" },
};

export const viewport: Viewport = { themeColor: "#2b1d12" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={`${display.variable} ${round.variable} ${body.variable}`}>
      <body>
        <noscript>
          <style>{`.intro{display:none!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
