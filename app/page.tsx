import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import HoleChart from "@/components/HoleChart";
import MembershipTypes from "@/components/MembershipTypes";
import SiteLink from "@/components/SiteLink";
import { courses } from "@/lib/course";
import { contact, officialSites } from "@/lib/site";
import accessMap from "@/public/images/access-map.webp";
import cottage from "@/public/images/cottage-dusk.webp";
import clubhouse from "@/public/images/hero.webp";
import mainLarge from "@/public/images/main-2880.webp";
import mainMedium from "@/public/images/main-1920.webp";
import mainMobile from "@/public/images/main-mobile.webp";
import lvLake from "@/public/images/lv-lake.webp";
import pvAerial from "@/public/images/pv-aerial.webp";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const benefits = [
  {
    title: "패밀리 골프장 그린피 50% 할인",
    text: "라스베가스 컨트리클럽과 팜밸리 컨트리클럽. 회원 비동반 게스트 요금 기준입니다.",
  },
  { title: "골프와 숙박 정회원가", text: "비회원은 정상가가 적용됩니다." },
  { title: "예약 횟수 제한 없음", text: "정회원 동반이 필수입니다." },
  { title: "성수기에도 최대 3박 연박", text: "3~5월과 9~11월에도 모든 회원이 이용할 수 있습니다." },
  { title: "2인 라운드 가능", text: "회원에게만 제공됩니다." },
];

function FamilyClub({
  image,
  alt,
  name,
  place,
  text,
  href,
  site,
}: {
  image: typeof lvLake;
  alt: string;
  name: string;
  place: string;
  text: string;
  href: string;
  site: string;
}) {
  return (
    <div>
      <div className="relative aspect-[3/2] overflow-hidden bg-mist">
        <Image
          src={image}
          alt={alt}
          fill
          placeholder="blur"
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <h3 className="title-3 mt-6 text-pine">{name}</h3>
      <p className="font-sans text-base text-body">{place}</p>
      <p className="mt-3 max-w-md">{text}</p>
      <p className="mt-3 font-sans font-bold text-pine">그린피 50% 할인</p>
      <p className="mt-3 flex flex-wrap gap-x-7 gap-y-2">
        <Link href={href} className="link">
          클럽 자세히 보기
        </Link>
        <SiteLink href={site} className="link">
          공식 홈페이지
        </SiteLink>
      </p>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <section className="relative min-h-[max(620px,calc(100svh-100px))] overflow-hidden bg-[#1d2110] lg:min-h-[max(620px,calc(100svh-112px))]">
        <picture className="absolute inset-0">
          <source media="(max-width: 767px)" srcSet={mainMobile.src} />
          <source
            media="(min-width: 768px)"
            srcSet={`${mainMedium.src} 1920w, ${mainLarge.src} 2880w`}
            sizes="100vw"
          />
          <img
            src={mainLarge.src}
            alt="금빛 하늘 아래 솔숲에 둘러싸인 혼치바 컨트리클럽 중코스 3번 홀"
            fetchPriority="high"
            className="h-full w-full object-cover object-[center_35%]"
          />
        </picture>

        {/* 글자는 사진 높이의 39% 지점, 하늘 아래 어두운 숲에 맞춘다. 화면이 옆으로 길어 사진의
            위아래가 잘릴 때도(object-position 35%) 같은 지점을 따라간다. */}
        <div className="absolute inset-x-0 top-[max(calc(2.67vw+35%),39%)] px-5 text-center text-[#fff3d9] [text-shadow:0_1px_20px_rgb(14_20_6/0.55)]">
          <h1 className="font-serif text-[clamp(2.125rem,4.5vw,4.25rem)] leading-[1.22] font-bold tracking-[-0.015em]">
            혼치바 & <br className="md:hidden" />
            아메리칸 마스터스
          </h1>
          <p className="mt-2 font-sans text-[clamp(1.375rem,2.5vw,2.25rem)] leading-snug font-normal tracking-[-0.02em] text-[#f3d9a0] md:mt-3">
            세 개의 골프장, 하나의 회원권
          </p>
          <p className="mt-2 font-sans text-[0.9375rem] leading-relaxed font-medium md:mt-3 md:text-[1.0625rem]">
            혼치바 컨트리클럽을 평생 내 골프장처럼, <br className="md:hidden" />
            라스베가스와 팜밸리까지 함께 누리세요
          </p>
        </div>

        <div className="on-dark absolute inset-x-0 bottom-8 flex flex-col justify-center gap-3 px-5 sm:flex-row md:bottom-12">
          <Link href="/membership" className="btn bg-[#fff3d9] text-pine hover:bg-white">
            회원권과 가격 보기
          </Link>
          <a
            href={contact.membership.href}
            className="btn border border-[#fff3d9]/70 bg-[#12210f]/60 text-[#fff3d9] hover:bg-[#12210f]"
          >
            상담 {contact.membership.tel}
          </a>
        </div>
      </section>

      <section className="container-x py-20 lg:py-32">
        <p className="title-2 max-w-4xl text-pine">
          평생 혼치바를 내 골프장처럼, 미국의 명문 골프장 라스베가스 컨트리클럽과 팜밸리
          컨트리클럽을 50% 특별 할인 조건으로 이용하는 회원권입니다.
        </p>

        <div className="mt-14 lg:mt-20">
          <div className="relative aspect-[4/3] overflow-hidden bg-mist sm:aspect-[21/9]">
            <Image
              src={clubhouse}
              alt="연못 너머로 보이는 혼치바 컨트리클럽 클럽하우스와 코스"
              fill
              placeholder="blur"
              sizes="(min-width: 1240px) 1176px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="mt-6 grid gap-x-10 gap-y-3 md:grid-cols-2">
            <div>
              <h2 className="title-2 text-pine">혼치바 컨트리클럽</h2>
              <p className="font-sans text-base text-body">일본 치바</p>
            </div>
            <div>
              <p className="max-w-xl">
                1970년 개장한 27홀 골프장과 삼나무 코티지 7동. 나리타·하네다 공항에서 차량으로 약
                50분 걸립니다.
              </p>
              <p className="mt-3 font-sans font-bold text-pine">회원 요금, 예약 횟수 제한 없음</p>
              <p className="mt-3 flex flex-wrap gap-x-7 gap-y-2">
                <Link href="/course" className="link">
                  코스 자세히 보기
                </Link>
                <SiteLink href={officialSites.honchiba.href} className="link">
                  공식 홈페이지
                </SiteLink>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:mt-24">
          <FamilyClub
            image={lvLake}
            alt="호수와 나무 사이로 클럽하우스가 보이는 라스베가스 컨트리클럽"
            name="라스베가스 컨트리클럽"
            place="미국 네바다"
            text="1967년 개장. 스트립 인근의 18홀 PAR 72 프라이빗 파크랜드 코스입니다."
            href="/family-cc#lvcc"
            site={officialSites.lvcc.href}
          />
          <FamilyClub
            image={pvAerial}
            alt="산맥을 배경으로 야자수가 늘어선 팜밸리 컨트리클럽 페어웨이"
            name="팜밸리 컨트리클럽"
            place="미국 캘리포니아"
            text="코첼라밸리 팜데저트의 36홀. 챔피언십 코스와 쇼트 코스를 한곳에서 즐깁니다."
            href="/family-cc#pvcc"
            site={officialSites.pvcc.href}
          />
        </div>
        <p className="mt-8 font-sans text-base text-body">
          패밀리CC 할인은 회원 비동반 게스트 요금 기준입니다.
        </p>
      </section>

      <section className="on-dark bg-pine text-white">
        <div className="container-x py-20 lg:py-28">
          <h2 className="title-2 max-w-3xl">27홀, 각기 다른 세 가지 라운드</h2>
          <p className="mt-5 max-w-2xl font-sans text-white/80">
            1970년 홋치 아키라(Akira Hocchi)의 설계로 개장했습니다. 막대는 각 홀의 길이입니다.
          </p>
          <div className="mt-12 lg:mt-16">
            <HoleChart />
          </div>
          <div className="mt-8 hidden grid-cols-3 gap-x-8 md:grid">
            {courses.map((c) => (
              <p key={c.id} className="text-base leading-[1.75] text-white/80">
                {c.text}
              </p>
            ))}
          </div>
          <Link
            href="/course"
            className="mt-10 inline-block font-sans font-semibold underline decoration-white/40 underline-offset-[6px] hover:decoration-white"
          >
            홀별 스코어카드와 코스 지도 보기
          </Link>
        </div>
      </section>

      <section className="container-x py-20 lg:py-32">
        <h2 className="title-2 text-pine">평생 회원권, 두 가지</h2>
        <div className="mt-10">
          <MembershipTypes />
        </div>
        <dl className="mt-14 border-t-2 border-pine">
          {benefits.map((b) => (
            <div
              key={b.title}
              className="grid gap-x-10 gap-y-1 border-b border-rule py-5 md:grid-cols-12"
            >
              <dt className="font-serif text-lg font-bold text-pine md:col-span-5">{b.title}</dt>
              <dd className="font-sans text-body md:col-span-7">{b.text}</dd>
            </div>
          ))}
        </dl>
        <Link href="/membership" className="btn btn-pine mt-10">
          요금과 가입절차 보기
        </Link>
      </section>

      <section className="bg-mist">
        <div className="container-x py-20 lg:py-28">
          <div className="relative aspect-[3/2] overflow-hidden sm:aspect-[13/4]">
            <Image
              src={cottage}
              alt="해 질 무렵 불이 켜진 혼치바 코티지 단지"
              fill
              placeholder="blur"
              sizes="(min-width: 1240px) 1176px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="mt-8 grid gap-x-10 gap-y-5 md:grid-cols-2">
            <h2 className="title-2 text-pine">
              라운드가 끝나면,
              <br />
              나만의 코티지로
            </h2>
            <div>
              <p className="max-w-xl text-body">
                피톤치드 나무 향이 진한 삼나무 통나무집 7동이 골프장 바로 곁에 있습니다. 주방을 갖춘
                독립형 콘도미니엄 숙소에서 동반자와 편안하게 쉬어가세요.
              </p>
              <Link href="/cottage" className="link mt-4 inline-block">
                코티지 둘러보기
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x grid items-center gap-x-10 gap-y-10 py-20 lg:grid-cols-12 lg:py-32">
        <div className="lg:col-span-6">
          <h2 className="title-2 text-pine">공항에서 골프장까지 약 50분</h2>
          <p className="mt-5 max-w-lg text-body">
            나리타·하네다 공항에서 차량으로 약 50분, 도쿄 도심에서 약 50~60분 걸립니다. 이동 시간은
            출발 지점과 교통 상황에 따라 달라집니다.
          </p>
          <p className="mt-4 text-body">{contact.clubAddress}</p>
          <Link href="/reservation" className="btn btn-line mt-8">
            예약 방법과 오시는 길
          </Link>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden bg-mist lg:col-span-6">
          <Image
            src={accessMap}
            alt="치바현 내 혼치바 컨트리클럽과 코티지 위치 약도"
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </section>
    </>
  );
}
