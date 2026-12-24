import Image from "next/image";
import Link from "next/link";
import FamilyClubDetail from "@/components/FamilyClubDetail";
import PageTop from "@/components/PageTop";
import SiteLink from "@/components/SiteLink";
import { familyClubs, familyDiscount } from "@/lib/familyClubs";
import { contact, pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "패밀리CC",
  "라스베가스 컨트리클럽과 팜밸리 컨트리클럽 안내. 혼치바 & 아메리칸 마스터스 회원은 그린피 50% 할인(회원 비동반 게스트 요금 기준).",
  "/family-cc/",
);

export default function FamilyCcPage() {
  return (
    <>
      <PageTop
        title={
          <>
            미국의 두 골프장도
            <br />
            그린피 50% 할인
          </>
        }
        lead={`회원은 라스베가스 컨트리클럽과 팜밸리 컨트리클럽을 그린피 50% 할인으로 이용합니다. ${familyDiscount.basis}입니다.`}
      />

      {familyClubs.map((c) => (
        <section key={c.id} id={c.id} className="pb-20 lg:pb-28">
          <div className="relative mx-auto h-[clamp(230px,44vw,680px)] w-full max-w-[1680px] overflow-hidden bg-mist">
            <Image
              src={c.cover.src}
              alt={c.cover.alt}
              fill
              priority={c.id === "lvcc"}
              placeholder="blur"
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <div className="container-x">
            <div className="grid gap-x-10 gap-y-5 py-12 lg:grid-cols-12 lg:py-16">
              <div className="lg:col-span-5">
                <h2 className="title-2 text-pine">{c.ko}</h2>
                <p className="font-sans text-body">{c.location}</p>
              </div>
              <div className="lg:col-span-7">
                <p>{c.intro}</p>
                <p className="mt-4">
                  <SiteLink href={c.site} className="link">
                    {c.ko} 공식 홈페이지
                  </SiteLink>
                </p>
              </div>
            </div>
            <FamilyClubDetail club={c} />
          </div>
        </section>
      ))}

      <section className="bg-mist">
        <div className="container-x py-14">
          <h2 className="title-3 text-pine">두 골프장 예약은 한국어 상담 고객센터로</h2>
          <a
            href={contact.usClubs.href}
            className="phone mt-2 inline-block text-[2.25rem] leading-tight text-pine hover:text-fairway"
          >
            {contact.usClubs.tel}
          </a>
          <p className="mt-5">
            <Link href="/membership" className="btn btn-pine">
              회원권과 가격 보기
            </Link>
          </p>
          <p className="mt-8 font-sans text-base text-body">
            클럽 정보는 각 클럽 공식 소개 자료 기준이며, 시설 운영과 이용 조건은 현지 사정에 따라
            달라질 수 있습니다.
          </p>
        </div>
      </section>
    </>
  );
}
