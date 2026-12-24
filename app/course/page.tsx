import Image from "next/image";
import HoleChart from "@/components/HoleChart";
import PageTop from "@/components/PageTop";
import { courses, teeNames } from "@/lib/course";
import { pageMeta } from "@/lib/site";
import central from "@/public/images/course-central.webp";
import east from "@/public/images/course-east.webp";
import courseMap from "@/public/images/course-map.webp";
import west from "@/public/images/course-west.webp";
import heroImage from "@/public/images/course-pond.webp";

export const metadata = pageMeta(
  "코스",
  "1970년 홋치 아키라의 설계로 개장한 혼치바 컨트리클럽 27홀. 동코스, 중코스, 서코스의 특징과 홀별 거리, 전체 코스 지도.",
  "/course/",
);

const photos = { east, central, west };
const holes = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "합계"];

export default function CoursePage() {
  return (
    <>
      <PageTop
        tabs
        title={
          <>
            27홀, 각기 다른
            <br />세 가지 라운드
          </>
        }
        lead="사계절의 자연미와 경치로 둘러싸인 혼치바 컨트리클럽은 1970년 홋치 아키라(Akira Hocchi)의 설계로 개장했습니다. 전략적으로 배치된 연못과 벙커가 조화를 이루어 플레이어의 지성과 감성을 자극합니다."
        image={heroImage}
        alt="연못 너머 숲 사이로 보이는 중코스 3번 홀 그린"
        position="center 68%"
      />

      <section className="on-dark bg-pine text-white">
        <div className="container-x py-16 lg:py-24">
          <h2 className="title-2">홀별 거리</h2>
          <p className="mt-3 max-w-2xl font-sans text-white/80">
            막대에 마우스를 올리거나 누르면 홀별 PAR와 거리를 볼 수 있습니다. 티를 바꾸면 막대
            길이도 함께 바뀝니다.
          </p>
          <div className="mt-10">
            <HoleChart tees />
          </div>
        </div>
      </section>

      <section className="container-x py-16 lg:py-24">
        <h2 className="title-2 text-pine">티별 코스 전장</h2>
        <div className="mt-8">
          <table className="card-table max-sm:text-[0.9375rem] max-sm:[&_td]:pr-2 max-sm:[&_th]:pr-2 max-sm:[&_thead_th]:text-xs">
            <thead>
              <tr>
                <th scope="col">코스</th>
                {teeNames.map((t) => (
                  <th key={t} scope="col">
                    {t}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {courses.map((c) => (
                <tr key={c.id}>
                  <th scope="row">{c.ko}</th>
                  {c.tees.map((t) => (
                    <td key={t.name} className="font-serif text-base font-semibold text-pine sm:text-xl">
                      {t.yards[9][0].toLocaleString("ko-KR")}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 font-sans text-base text-body">
          각 코스 PAR 36. 단위는 야드, BG 그린 기준입니다. 두 그린(BG·CY) 모두 벤트그린입니다.
        </p>
      </section>

      {courses.map((c, idx) => (
        <section key={c.id} id={c.id} className={idx % 2 === 0 ? "bg-mist" : ""}>
          <div className="container-x py-16 lg:py-24">
            <div className="grid items-center gap-x-10 gap-y-8 lg:grid-cols-12">
              <div className="relative aspect-[3/2] overflow-hidden bg-mist lg:col-span-6">
                <Image
                  src={photos[c.id]}
                  alt={`${c.ko} 전경`}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="lg:col-span-6">
                <h2 className="title-2 text-pine">{c.ko}</h2>
                <p className="mt-4 max-w-lg text-body">{c.text}</p>
                <p className="mt-4 font-sans font-bold text-pine">
                  9홀, PAR {c.par[9]}, BACK {c.tees[0].yards[9][0].toLocaleString("ko-KR")}야드
                </p>
              </div>
            </div>

            <details className="group mt-10 border-t-2 border-pine">
              <summary className="flex cursor-pointer list-none items-center justify-between border-b border-rule py-4 font-sans font-bold text-pine [&::-webkit-details-marker]:hidden">
                {c.ko} 스코어카드
                <span className="text-base font-medium text-fairway">
                  <span className="group-open:hidden">펼치기</span>
                  <span className="hidden group-open:inline">접기</span>
                </span>
              </summary>
              <div className="overflow-x-auto">
                <table className="card-table min-w-[760px] border-t-0 text-center text-base [&_td]:px-1 [&_td]:text-center [&_thead_th:not(:first-child)]:px-1 [&_thead_th:not(:first-child)]:text-center [&_tr>:first-child]:w-28 [&_tr>:first-child]:text-left">
                  <thead>
                    <tr>
                      <th scope="col">홀</th>
                      {holes.map((h) => (
                        <th key={h} scope="col">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row" className="text-left">
                        PAR
                      </th>
                      {c.par.map((p, i) => (
                        <td key={i} className="font-semibold text-pine">
                          {p}
                        </td>
                      ))}
                    </tr>
                    {c.tees.map((t, ti) => (
                      <tr key={t.name}>
                        <th scope="row" className="text-left">
                          {teeNames[ti]}
                        </th>
                        {t.yards.map(([bg, cy], i) => (
                          <td key={i} className={i === 9 ? "font-semibold" : ""}>
                            {bg}
                            <span className="block text-sm font-normal text-body">{cy}</span>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 font-sans text-base text-body">
                각 칸의 위는 BG 그린, 아래는 CY 그린 기준 거리(야드)입니다.
              </p>
            </details>
          </div>
        </section>
      ))}

      <section id="map" className="container-x py-16 lg:py-24">
        <h2 className="title-2 text-pine">전체 코스 지도</h2>
        <p className="mt-3 font-sans text-body">
          EAST는 동코스, CENTRAL은 중코스, WEST는 서코스입니다.
        </p>
        <Image
          src={courseMap}
          alt="동코스·중코스·서코스 27홀 전체 배치도"
          placeholder="blur"
          sizes="(min-width: 1240px) 1000px, 100vw"
          className="mx-auto mt-8 h-auto w-full max-w-[1000px]"
        />
      </section>
    </>
  );
}
