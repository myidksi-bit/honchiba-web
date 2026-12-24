import type { Metadata } from "next";

export const SITE_URL = "https://honchibacc.com";
export const SITE_BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const brand = {
  ko: "혼치바 & 아메리칸 마스터스",
  en: "HONCHIBA & AMERICAN MASTERS",
};

/** 혼치바CC 아래로 묶이는 페이지. 상단 메뉴와 각 페이지의 탭에서 함께 쓴다. */
export const clubPages = [
  { href: "/course", label: "코스" },
  { href: "/facilities", label: "시설" },
  { href: "/cottage", label: "코티지" },
  { href: "/nearby", label: "주변 가볼 만한 곳" },
];

export type NavItem =
  | { label: string; href: string }
  | { label: string; children: { href: string; label: string }[] };

export const nav: NavItem[] = [
  { label: "회원권", href: "/membership" },
  { label: "혼치바CC", children: clubPages },
  { label: "패밀리CC", href: "/family-cc" },
  { label: "예약·오시는 길", href: "/reservation" },
];

// 연락처 출처: 카탈로그 26.12.21 뒤표지
export const contact = {
  membership: { tel: "02-3498-3215", href: "tel:0234983215" },
  honchiba: { tel: "070-4515-6154", href: "tel:07045156154" },
  usClubs: { tel: "02-3498-3215", href: "tel:0234983215" },
  seoulOffice: "서울 강남구 학동로 171 삼익악기빌딩 7층",
  clubAddress: "일본 치바현 치바시 미도리구 오카나자와초 311",
  seller: "(주)삼익악기",
};

/** 세 골프장의 공식 홈페이지. 모든 페이지 맨 위 줄, 메인 화면, 하단에서 함께 쓴다. */
export const officialSites = {
  honchiba: {
    short: "혼치바CC",
    name: "혼치바 컨트리클럽",
    label: "www.honchiba-cc.co.jp",
    href: "https://honchiba-cc.co.jp/",
  },
  lvcc: {
    short: "라스베가스CC",
    name: "라스베가스 컨트리클럽",
    label: "www.lasvegascc.com",
    href: "https://www.lasvegascc.com/",
  },
  pvcc: {
    short: "팜밸리CC",
    name: "팜밸리 컨트리클럽",
    label: "www.palmvalley-cc.com",
    href: "https://www.palmvalley-cc.com/",
  },
};

export function pageMeta(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${brand.ko}`,
      description,
      url: path,
      siteName: brand.ko,
      locale: "ko_KR",
      type: "website",
      images: [{ url: "/og.jpg", width: 1200, height: 630 }],
    },
  };
}
