import Link from "next/link";
import Logo from "@/components/Logo";
import SiteLink from "@/components/SiteLink";
import { brand, clubPages, contact, nav, officialSites } from "@/lib/site";

export default function Footer() {
  const links = nav.flatMap((item) => ("children" in item ? clubPages : [item]));

  return (
    <footer className="on-dark bg-pine text-white/80">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:py-20">
        <div>
          <h2 className="font-sans text-lg font-semibold text-white">회원권 상담</h2>
          <a
            href={contact.membership.href}
            className="phone mt-2 inline-block text-[clamp(2.25rem,5vw,3.5rem)] leading-tight text-white hover:text-flag"
          >
            {contact.membership.tel}
          </a>
          <p className="mt-3 font-sans text-base">
            서울 사무소, {contact.seoulOffice}
            <br />
            판매회사 {contact.seller}
          </p>
        </div>
        <div>
          <h2 className="font-sans text-lg font-semibold text-white">혼치바CC 예약과 이용 문의</h2>
          <a
            href={contact.honchiba.href}
            className="phone mt-2 inline-block text-[clamp(2.25rem,5vw,3.5rem)] leading-tight text-white hover:text-flag"
          >
            {contact.honchiba.tel}
          </a>
          <p className="mt-3 font-sans text-base">
            한국어 회원전용 고객센터
            <br />
            라스베가스CC와 팜밸리CC 예약은 {contact.usClubs.tel}
          </p>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="container-x flex flex-col gap-8 py-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex items-center gap-4 sm:gap-5">
            <Logo white className="h-20 w-auto sm:h-24" />
            <div>
              <p className="font-serif text-[1.0625rem] font-semibold whitespace-nowrap text-white sm:text-xl">{brand.ko}</p>
              <p className="mt-1 font-sans text-xs tracking-[0.02em] whitespace-nowrap sm:text-sm">{brand.en}</p>
            </div>
          </div>
          <nav aria-label="하단 메뉴" className="lg:text-right">
            <ul className="flex flex-wrap gap-x-7 gap-y-2 text-base lg:justify-end">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white hover:underline hover:underline-offset-4">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-white/65">골프장 공식 홈페이지</p>
            <ul className="mt-1 flex flex-wrap gap-x-7 gap-y-2 text-base lg:justify-end">
              {Object.values(officialSites).map((s) => (
                <li key={s.href}>
                  <SiteLink href={s.href} className="hover:text-white hover:underline hover:underline-offset-4">
                    {s.name}
                  </SiteLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="container-x pb-10 font-sans text-sm text-pretty text-white/65">
          혼치바 컨트리클럽: {contact.clubAddress}
          <br />본 내용은 혼치바컨트리클럽 운영 규정안에 따라 변경될 수 있습니다.
        </p>
      </div>
    </footer>
  );
}
