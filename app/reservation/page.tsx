import Image from "next/image";
import Link from "next/link";
import PageTop from "@/components/PageTop";
import Section from "@/components/Section";
import SiteLink from "@/components/SiteLink";
import { contact, officialSites, pageMeta } from "@/lib/site";
import accessMap from "@/public/images/access-map.webp";
import heroImage from "@/public/images/sunrise.webp";

export const metadata = pageMeta(
  "예약과 오시는 길",
  "혼치바CC는 공식 홈페이지 또는 한국어 회원전용 고객센터 070-4515-6154, 라스베가스CC와 팜밸리CC는 한국어 상담 고객센터 02-3498-3215로 예약합니다. 공항에서 골프장까지 약 50분.",
  "/reservation/",
);

const checks = [
  "회원 예약은 횟수 제한이 없으며, 정회원 동반이 필수입니다.",
  "성수기(3~5월, 9~11월)에도 회원은 최대 3박 연박이 가능합니다.",
  "2인 라운드는 회원만 가능합니다.",
  "나리타 ↔ 혼치바 왕복 픽업 서비스는 회원만 이용할 수 있습니다.",
];

const usClubs = [
  {
    name: "라스베가스 컨트리클럽",
    address: "3000 Joe W. Brown Drive, Las Vegas, NV 89109, USA",
    href: "/family-cc#lvcc",
    site: officialSites.lvcc.href,
  },
  {
    name: "팜밸리 컨트리클럽",
    address: "39205 Palm Valley Drive, Palm Desert, CA 92211, USA",
    href: "/family-cc#pvcc",
    site: officialSites.pvcc.href,
  },
];

export default function ReservationPage() {
  return (
    <>
      <PageTop
        title="예약과 오시는 길"
        lead="라운드와 숙박 예약, 이용에 관한 문의는 골프장별로 아래 방법을 이용해 주세요."
        image={heroImage}
        alt="해가 떠오르는 혼치바 컨트리클럽 페어웨이"
      />

      <Section title="예약 방법">
        <div className="border-t-2 border-pine">
          <div className="border-b border-rule pt-7 pb-10">
            <h3 className="title-3 text-pine">혼치바 컨트리클럽</h3>
            <p className="font-sans text-base text-body">{contact.clubAddress}</p>
            <div className="mt-7 grid gap-x-10 gap-y-9 md:grid-cols-2">
              <div>
                <h4 className="font-sans font-bold">공식 홈페이지에서 직접 예약</h4>
                <p className="mt-1 font-sans text-base text-body">
                  혼치바 컨트리클럽 공식 홈페이지의 온라인 예약을 이용합니다. 웹회원 등록이
                  필요합니다.
                </p>
                <SiteLink href={officialSites.honchiba.href} className="btn btn-pine mt-5 px-5">
                  {officialSites.honchiba.label}
                </SiteLink>
              </div>
              <div>
                <h4 className="font-sans font-bold">전화로 예약</h4>
                <p className="mt-1 font-sans text-base text-body">한국어 회원전용 고객센터</p>
                <a
                  href={contact.honchiba.href}
                  className="phone mt-2 inline-block text-[2.25rem] leading-tight text-pine hover:text-fairway"
                >
                  {contact.honchiba.tel}
                </a>
              </div>
            </div>
          </div>

          {usClubs.map((c) => (
            <div
              key={c.name}
              className="grid gap-x-10 gap-y-5 border-b border-rule py-7 md:grid-cols-2"
            >
              <div>
                <h3 className="title-3 text-pine">{c.name}</h3>
                <p className="font-sans text-base text-body">{c.address}</p>
                <p className="mt-2 flex flex-wrap gap-x-7 gap-y-1">
                  <Link href={c.href} className="link">
                    클럽 안내
                  </Link>
                  <SiteLink href={c.site} className="link">
                    공식 홈페이지
                  </SiteLink>
                </p>
              </div>
              <div>
                <h4 className="font-sans font-bold">전화로 예약</h4>
                <p className="mt-1 font-sans text-base text-body">한국어 상담 고객센터</p>
                <a
                  href={contact.usClubs.href}
                  className="phone mt-2 inline-block text-[2.25rem] leading-tight text-pine hover:text-fairway"
                >
                  {contact.usClubs.tel}
                </a>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="예약 전에 확인하세요" tone="mist">
        <ul className="border-t-2 border-pine">
          {checks.map((c) => (
            <li key={c} className="border-b border-rule py-4">
              {c}
            </li>
          ))}
        </ul>
        <Link href="/membership#benefits" className="link mt-6 inline-block">
          회원 혜택과 요금 보기
        </Link>
      </Section>

      <Section
        id="access"
        title="공항에서 골프장까지 약 50분"
        lead="이동 시간은 출발 지점과 교통 상황에 따라 달라집니다."
      >
        <table className="card-table">
          <tbody>
            <tr>
              <th scope="row">나리타·하네다 공항</th>
              <td>차량 약 50분</td>
            </tr>
            <tr>
              <th scope="row">도쿄 도심</th>
              <td>약 50~60분</td>
            </tr>
            <tr>
              <th scope="row">주소</th>
              <td>{contact.clubAddress}</td>
            </tr>
          </tbody>
        </table>
        <div className="relative mt-10 aspect-[861/666] overflow-hidden bg-mist">
          <Image
            src={accessMap}
            alt="치바현 내 혼치바 컨트리클럽과 코티지 위치 약도"
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 66vw, 100vw"
            className="object-cover"
          />
        </div>
      </Section>
    </>
  );
}
