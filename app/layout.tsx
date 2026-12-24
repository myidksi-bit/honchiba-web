import type { Metadata } from "next";
import "@fontsource/noto-serif-kr/400.css";
import "@fontsource/noto-serif-kr/600.css";
import "@fontsource/noto-serif-kr/700.css";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { SITE_URL, brand } from "@/lib/site";
import "./globals.css";

const title = `${brand.ko} | 혼치바CC·라스베가스CC·팜밸리CC 평생 회원권`;
const description =
  "일본 치바의 혼치바 컨트리클럽을 평생 내 골프장처럼. 미국 라스베가스 컨트리클럽과 팜밸리 컨트리클럽 그린피 50% 할인까지 함께 누리는 회원권. 상담 02-3498-3215";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s | ${brand.ko}` },
  description,
  openGraph: {
    title,
    description,
    siteName: brand.ko,
    locale: "ko_KR",
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
  // 네이버 서치어드바이저 소유확인. 지우면 확인이 풀린다. 구글은 public/google08d9053a57765f21.html
  verification: {
    other: { "naver-site-verification": "07190c4539e2b4261420dec513bf45f9ddbb0ff1" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-white focus:px-4 focus:py-2"
        >
          본문 바로가기
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
