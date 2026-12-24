// 출처: 카탈로그 26.12.21 7쪽. 블랙 연회비 없음은 26.12.24 확인.
const types = [
  {
    name: "골드",
    price: "990만원",
    lines: ["정회원 1명", "연회비 50만원"],
    className: "bg-gold text-ink",
    rule: "border-ink/25",
  },
  {
    name: "블랙",
    price: "2,980만원",
    lines: ["정회원 1명, 무기명 3명", "연회비 없음", "정회원 동반 필수"],
    className: "bg-coal text-white",
    rule: "border-white/25",
  },
];

export default function MembershipTypes({ level = "h3" }: { level?: "h2" | "h3" }) {
  const Name = level;
  return (
    <div>
      <div className="grid md:grid-cols-2">
        {types.map((t) => (
          <div key={t.name} className={`px-7 py-9 sm:px-10 sm:py-12 ${t.className}`}>
            <Name className="title-2">{t.name}</Name>
            <p className="mt-10 font-serif text-[clamp(2.625rem,5.2vw,4rem)] leading-none font-bold tracking-[-0.035em] sm:mt-16">
              {t.price}
            </p>
            <ul className={`mt-8 border-t pt-5 font-sans text-lg ${t.rule}`}>
              {t.lines.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-5 font-sans text-base text-body">
        두 회원권 모두 평생 회원권입니다. 판매가격에 입회비가 포함되며, 명의개서료 110만원은
        별도입니다.
      </p>
    </div>
  );
}
