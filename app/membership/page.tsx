import Image from "next/image";
import Link from "next/link";
import MembershipTypes from "@/components/MembershipTypes";
import PageTop from "@/components/PageTop";
import Section from "@/components/Section";
import { familyDiscount } from "@/lib/familyClubs";
import { contact, pageMeta } from "@/lib/site";
import lvLake from "@/public/images/lv-lake.webp";
import pvAerial from "@/public/images/pv-aerial.webp";

export const metadata = pageMeta(
  "회원권",
  "혼치바 & 아메리칸 마스터스 평생 회원권. 골드 990만원(정회원 1명), 블랙 1,980만원(정회원 1명, 무기명 3명). 라스베가스·팜밸리 컨트리클럽 그린피 50% 할인 포함. 혜택, 요금, 가입절차 안내.",
  "/membership/",
);

const basics = [
  "양도, 상속, 증여는 최초 가입·명의 이전일로부터 1년 후부터 가능",
  "명의개서료는 1촌이내 직계존비속 110만원",
  "법인회원 명의개서료는 대표이사 제외한 기명인 변경은 110만원",
  "예약 횟수 제한 없음 (정회원 동반 필수)",
  "모든 회원 성수기(3~5월, 9~11월)에도 최대 3박 연박 가능",
];

const perks: [string, string, string][] = [
  ["고객센터", "전용번호", "일반번호"],
  ["골프&숙박", "정회원가", "정상가"],
  ["2인 라운드", "가능", "불가능"],
  ["렌터카", "포함", "포함"],
];

const steps = [
  { title: "구입 신청", text: "상품 확인 후 회원권 구입을 신청합니다." },
  { title: "전자계약", text: "전자계약서를 검토하고 날인합니다." },
  { title: "연회비 납부", text: "골드 회원은 연회비를 납부합니다. 블랙은 연회비가 없습니다." },
  { title: "회원번호 발급", text: "회원번호와 전용 아이디를 발급받습니다." },
  {
    title: "예약",
    text: "혼치바CC 공식 홈페이지에서 온라인으로 예약하거나 고객센터에 전화로 예약합니다.",
  },
];

const notices = [
  "본 내용은 혼치바컨트리클럽 운영 규정안에 따라 변경될 수 있음",
  "회원권은 무단으로 타인에게 양도 또는 대여할 수 없으며, 그에 따라 발생하는 모든 문제에 대한 책임은 본인에게 있음",
  "재판매가 가능한 여행사 등의 업체는 구매 불가함",
];

const anchors = [
  { href: "#types", label: "골드와 블랙" },
  { href: "#family", label: "패밀리CC 할인" },
  { href: "#benefits", label: "회원 혜택" },
  { href: "#fees", label: "요금" },
  { href: "#steps", label: "가입절차" },
];

const familyPhotos = [
  {
    href: "/family-cc#lvcc",
    image: lvLake,
    alt: "라스베가스 컨트리클럽의 호수와 클럽하우스",
    name: "라스베가스 컨트리클럽",
    place: "미국 네바다",
  },
  {
    href: "/family-cc#pvcc",
    image: pvAerial,
    alt: "야자수가 늘어선 팜밸리 컨트리클럽 페어웨이",
    name: "팜밸리 컨트리클럽",
    place: "미국 캘리포니아",
  },
];

export default function MembershipPage() {
  return (
    <>
      <PageTop
        title={
          <>
            혼치바 & 아메리칸 마스터스
            <br />
            평생 회원권
          </>
        }
        lead="평생 혼치바를 내 골프장처럼, 미국의 명문 골프장 라스베가스 컨트리클럽과 팜밸리 컨트리클럽을 50% 특별 할인 조건으로 이용하는 회원권입니다."
      />

      <section id="types" className="container-x">
        <h2 className="sr-only">회원권 종류와 가격</h2>
        <MembershipTypes />
      </section>

      <nav aria-label="회원권 안내 바로가기" className="container-x mt-12">
        <ul className="flex flex-wrap gap-x-7 gap-y-2 border-y border-rule py-4">
          {anchors.slice(1).map((a) => (
            <li key={a.href}>
              <a href={a.href} className="text-body hover:text-pine hover:underline hover:underline-offset-4">
                {a.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <Section
        id="family"
        title={familyDiscount.title}
        lead={`${familyDiscount.basis}입니다.`}
      >
        <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2">
          {familyPhotos.map((c) => (
            <div key={c.href}>
              <div className="relative aspect-[4/3] overflow-hidden bg-mist">
                <Image
                  src={c.image}
                  alt={c.alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
              <h3 className="title-3 mt-4 text-pine">{c.name}</h3>
              <p className="font-sans text-base text-body">{c.place}</p>
              <Link href={c.href} className="link mt-1 inline-block">
                코스와 시설 보기
              </Link>
            </div>
          ))}
        </div>
      </Section>

      <Section id="benefits" title="회원 혜택" tone="mist">
        <h3 className="title-4 text-pine">회원전용특전</h3>
        <table className="card-table mt-5">
          <thead>
            <tr>
              <th scope="col">항목</th>
              <th scope="col">회원</th>
              <th scope="col">비회원</th>
            </tr>
          </thead>
          <tbody>
            {perks.map(([item, member, guest]) => (
              <tr key={item}>
                <th scope="row">{item}</th>
                <td className="font-semibold text-pine">{member}</td>
                <td className="text-body">{guest}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h3 className="title-4 mt-14 text-pine">기본혜택</h3>
        <ul className="mt-5 border-t-2 border-pine">
          {basics.map((b) => (
            <li key={b} className="border-b border-rule py-4">
              {b}
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="fees"
        title="요금 안내"
        lead="2027년 1월 1일 기준 금액이며, 골프장 운영기준에 따라 변동됩니다."
      >
        <h3 className="title-4 text-pine">1일 요금</h3>
        <table className="card-table mt-5">
          <thead>
            <tr>
              <th scope="col">구분</th>
              <th scope="col">회원</th>
              <th scope="col">비회원</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">주중</th>
              <td className="font-serif text-2xl font-bold text-pine">8,100엔</td>
              <td className="text-lg text-body">13,000엔</td>
            </tr>
            <tr>
              <th scope="row">주말·공휴일</th>
              <td className="font-serif text-2xl font-bold text-pine">10,200엔</td>
              <td className="text-lg text-body">19,000엔</td>
            </tr>
          </tbody>
        </table>
        <p className="mt-3 font-sans text-base text-body">그린피 18홀과 카트피(4인승)가 포함된 금액입니다.</p>

        <h3 className="title-4 mt-14 text-pine">왕복 픽업 서비스</h3>
        <table className="card-table mt-5">
          <thead>
            <tr>
              <th scope="col">구간</th>
              <th scope="col">회원</th>
              <th scope="col">비회원</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">나리타 ↔ 혼치바</th>
              <td className="font-serif text-2xl font-bold text-pine">11,000엔</td>
              <td className="text-lg text-body">서비스 없음</td>
            </tr>
          </tbody>
        </table>

        <h3 className="title-4 mt-14 text-pine">불포함사항</h3>
        <p className="mt-3 text-body">
          왕복 항공권, 주류 및 음료, 여행자 보험, 개인 교통비용, 단독 픽업비용
        </p>
      </Section>

      <Section id="steps" title="가입절차" tone="mist">
        <ol className="border-t-2 border-pine">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="grid grid-cols-[2.5rem_1fr] gap-x-4 border-b border-rule py-5 sm:grid-cols-[3rem_11rem_1fr]"
            >
              <span aria-hidden className="font-serif text-2xl leading-8 font-bold text-fairway">
                {i + 1}
              </span>
              <h3 className="font-sans text-lg font-bold text-pine">{s.title}</h3>
              <p className="col-start-2 text-body sm:col-start-3">{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={contact.membership.href} className="btn btn-pine">
            회원권 상담 {contact.membership.tel}
          </a>
          <Link href="/reservation" className="btn btn-line">
            예약 방법 보기
          </Link>
        </div>
      </Section>

      <Section title="유의사항">
        <ul className="list-disc space-y-2 pl-5 text-body marker:text-fairway">
          {notices.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </Section>
    </>
  );
}
