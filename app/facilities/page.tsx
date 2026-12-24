import PageTop from "@/components/PageTop";
import Photo from "@/components/Photo";
import Section from "@/components/Section";
import { pageMeta } from "@/lib/site";
import cart from "@/public/images/cart.jpg";
import cart1 from "@/public/images/cart-1.jpg";
import compeRoom from "@/public/images/compe-room.jpg";
import drivingRange from "@/public/images/driving-range.webp";
import entrance from "@/public/images/entrance.jpg";
import food from "@/public/images/food.jpg";
import lobby from "@/public/images/lobby.jpg";
import locker from "@/public/images/locker.jpg";
import proshop from "@/public/images/proshop.jpg";
import restaurant from "@/public/images/restaurant.jpg";
import restaurant1 from "@/public/images/restaurant-1.webp";
import heroImage from "@/public/images/hero.webp";

export const metadata = pageMeta(
  "시설",
  "클럽하우스, 레스토랑, 라이딩 카트, 드라이빙 레인지 등 혼치바 컨트리클럽 시설 안내.",
  "/facilities/",
);

const half = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw";

export default function FacilitiesPage() {
  return (
    <>
      <PageTop
        tabs
        title={
          <>
            라운드 전후의 시간을
            <br />
            편안하게
          </>
        }
        lead="프런트 로비와 라커룸, 프로샵을 갖춘 클럽하우스에서 라운드를 준비하고, 자연을 바라보며 식사하는 레스토랑에서 여유롭게 머물러 보세요."
        image={heroImage}
        alt="연못 너머로 보이는 혼치바 컨트리클럽 클럽하우스와 코스"
        position="center 45%"
      />

      <Section title="클럽하우스">
        <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2">
          <Photo src={entrance} alt="클럽하우스 진입로와 현관" caption="입구" sizes={half} />
          <Photo src={lobby} alt="프런트가 있는 클럽하우스 로비" caption="로비" sizes={half} />
          <Photo src={locker} alt="목재로 마감한 라커룸 입구" caption="라커룸" sizes={half} />
          <Photo src={proshop} alt="의류와 용품이 진열된 프로샵" caption="프로샵" sizes={half} />
        </div>
      </Section>

      <Section
        title="레스토랑"
        lead="자연을 바라보며 식사하는 레스토랑과 모임을 위한 별실. 식사비는 그린피에 포함되지 않습니다."
        tone="mist"
      >
        <Photo
          src={restaurant1}
          alt="통창으로 코스가 보이는 레스토랑"
          caption="코스가 보이는 창가 좌석"
          ratio="aspect-[16/9]"
          sizes="(min-width: 1024px) 66vw, 100vw"
        />
        <div className="mt-8 grid gap-x-6 gap-y-8 sm:grid-cols-3">
          <Photo src={restaurant} alt="목조 트러스 천장의 레스토랑 홀" caption="레스토랑" />
          <Photo src={compeRoom} alt="단체 모임용 별실" caption="별실 (컴페룸)" />
          <Photo src={food} alt="참치회와 덮밥으로 구성된 일식 상차림" caption="식사" />
        </div>
      </Section>

      <Section
        title="라이딩 카트"
        lead="4인승 카트로 코스와 코티지를 편하게 이동합니다. 그린피에 카트피가 포함되어 있습니다."
      >
        <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2">
          <Photo src={cart} alt="골프백을 실은 카트" caption="4인승 카트" sizes={half} />
          <Photo
            src={cart1}
            alt="코티지 앞을 지나는 카트"
            caption="코티지와 코스를 잇는 이동"
            position="right center"
            sizes={half}
          />
        </div>
      </Section>

      <Section title="드라이빙 레인지" lead="라운드 전 스윙을 점검해 보세요." tone="mist">
        <div className="grid items-start gap-x-6 gap-y-8 sm:grid-cols-2">
          <Photo src={drivingRange} alt="그물망이 쳐진 드라이빙 레인지" sizes={half} />
          <table className="card-table">
            <tbody>
              <tr>
                <th scope="row">타석</th>
                <td>9타석, 30야드</td>
              </tr>
              <tr>
                <th scope="row">이용 요금</th>
                <td>30구 220엔</td>
              </tr>
              <tr>
                <th scope="row">기타</th>
                <td>벙커·어프로치 연습장</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>
    </>
  );
}
