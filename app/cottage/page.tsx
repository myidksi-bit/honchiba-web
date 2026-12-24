import PageTop from "@/components/PageTop";
import Photo from "@/components/Photo";
import Section from "@/components/Section";
import { pageMeta } from "@/lib/site";
import bbq from "@/public/images/bbq.jpg";
import bbq2 from "@/public/images/bbq-2.jpg";
import bbq3 from "@/public/images/bbq-3.jpg";
import bbq4 from "@/public/images/bbq-4.jpg";
import heroImage from "@/public/images/cottage-10.jpg";
import cottage2 from "@/public/images/cottage-2.jpg";
import cottage3 from "@/public/images/cottage-3.jpg";
import cottage4 from "@/public/images/cottage-4.jpg";
import cottage5 from "@/public/images/cottage-5.jpg";
import cottage6 from "@/public/images/cottage-6.jpg";
import cottage7 from "@/public/images/cottage-7.jpg";
import cottage8 from "@/public/images/cottage-8.jpg";
import cottage9 from "@/public/images/cottage-9.jpg";
import green1 from "@/public/images/green-1.jpg";

export const metadata = pageMeta(
  "코티지",
  "골프장 바로 곁의 삼나무 통나무집 7동. 동당 전용 27평, 4인 기준 최대 6인. 주방과 테라스 BBQ를 갖춘 혼치바 코티지 안내.",
  "/cottage/",
);

const facts: [string, string][] = [
  ["규모", "7동, 동당 전용 27평"],
  ["구조", "삼나무 통나무집, 주방·거실"],
  ["정원", "4인 기준, 최대 6인"],
  ["체크인", "15:00"],
  ["체크아웃", "11:00"],
];

const half = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw";

export default function CottagePage() {
  return (
    <>
      <PageTop
        tabs
        title={
          <>
            라운드가 끝나면,
            <br />
            나만의 코티지로
          </>
        }
        lead="피톤치드 나무 향이 진한 삼나무 통나무집 7동이 골프장 바로 곁에 있습니다. 주방을 갖춘 독립형 콘도미니엄 숙소에서 동반자와 편안하게 쉬어가세요."
        image={heroImage}
        alt="해 질 무렵 불이 켜진 코티지 단지"
      />

      <Section title="이용 안내">
        <table className="card-table">
          <tbody>
            {facts.map(([k, v]) => (
              <tr key={k}>
                <th scope="row" className="w-1/3">
                  {k}
                </th>
                <td>{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      <section className="bg-mist">
        <div className="container-x py-16 lg:py-24">
          <h2 className="title-2 text-pine">거실과 주방, 아늑한 침실</h2>
          <div className="mt-10 grid gap-x-6 gap-y-8 md:grid-cols-2">
            <Photo src={cottage3} alt="가죽 소파와 난로가 있는 거실" caption="거실" sizes={half} />
            <Photo src={cottage2} alt="높은 천장의 거실과 식탁" caption="거실과 식탁" sizes={half} />
          </div>
          <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
            <Photo src={cottage5} alt="원형 식탁과 주방" caption="주방" />
            <Photo src={cottage6} alt="인덕션과 조리도구가 갖춰진 주방 수납" caption="조리도구" />
            <Photo src={cottage8} alt="침대 두 개가 놓인 침실" caption="침실" />
            <Photo src={cottage7} alt="수건과 비품이 놓인 선반" caption="어메니티" />
          </div>
        </div>
      </section>

      <Section title="코스가 내려다보이는 자리" lead="카트를 타고 코티지에서 코스까지 바로 이동합니다.">
        <Photo
          src={green1}
          alt="그린 뒤 언덕 위에 늘어선 코티지"
          caption="그린 위 언덕의 코티지"
          ratio="aspect-[16/9]"
          position="center 70%"
          sizes="(min-width: 1024px) 66vw, 100vw"
        />
        <div className="mt-8 grid gap-x-6 gap-y-8 sm:grid-cols-2">
          <Photo src={cottage9} alt="코티지 아래 카트 도로" caption="카트로 코스까지 이동" sizes={half} />
          <Photo src={cottage4} alt="꽃나무 너머로 보이는 코티지 외관" caption="외관" sizes={half} />
        </div>
      </Section>

      <Section
        title="코티지 테라스에서 즐기는 BBQ"
        lead={
          <>
            <p>동반자와 함께하는 저녁 바비큐.</p>
            <p className="mt-4 font-semibold text-pine">2인 세트 10,000엔 (별도)</p>
            <p>돼지고기·쌈채소·숯불이 포함됩니다.</p>
          </>
        }
        tone="mist"
      >
        <Photo
          src={bbq4}
          alt="코티지 테라스에서 바비큐를 즐기는 일행"
          ratio="aspect-[2/1]"
          sizes="(min-width: 1024px) 66vw, 100vw"
        />
        <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-6">
          <Photo src={bbq} alt="야외 테이블에서 고기를 굽는 모습" ratio="aspect-[3/2]" />
          <Photo src={bbq2} alt="바비큐용 고기와 채소 세트" ratio="aspect-[3/2]" />
          <Photo src={bbq3} alt="그릴 위에서 익어가는 고기와 채소" ratio="aspect-[3/2]" />
        </div>
      </Section>
    </>
  );
}
