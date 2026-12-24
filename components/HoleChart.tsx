"use client";

import { useRef, useState } from "react";
import { courses, teeNames } from "@/lib/course";

const MAX = 523; // 가장 긴 홀(동코스 1번, BACK)의 거리. 막대 높이의 기준.
const holes = courses.flatMap((c, ci) =>
  c.par.slice(0, 9).map((par, hi) => ({ ci, hi, ko: c.ko, par })),
);

/** 27홀의 길이를 티별로 그린 막대. 막대에 올리거나 누르면 그 홀의 PAR와 거리를 읽을 수 있다. */
export default function HoleChart({ tees = false }: { tees?: boolean }) {
  const [tee, setTee] = useState(0);
  const [active, setActive] = useState(0);
  const bars = useRef<(HTMLButtonElement | null)[]>([]);

  const yards = (ci: number, hi: number) => courses[ci].tees[tee].yards[hi][0];
  const now = holes[active];

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = Math.min(holes.length - 1, Math.max(0, active + step));
    setActive(next);
    bars.current[next]?.focus();
  };

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <p className="font-serif text-[clamp(1.375rem,2.4vw,1.875rem)] leading-snug font-semibold tracking-[-0.02em] text-white">
          {now.ko} {now.hi + 1}번 홀
          <span className="ml-4 whitespace-nowrap text-flag">
            PAR {now.par}, {yards(now.ci, now.hi)}야드
          </span>
        </p>
        {tees && (
          <div role="group" aria-label="티 선택" className="flex border border-white/35">
            {teeNames.map((t, i) => (
              <button
                key={t}
                type="button"
                aria-pressed={tee === i}
                onClick={() => setTee(i)}
                className={`min-h-11 px-3 text-sm font-semibold transition-colors sm:px-5 sm:text-base ${
                  tee === i ? "bg-white text-pine" : "text-white hover:bg-white/10"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        )}
      </div>

      <div
        role="group"
        aria-label={`27홀 거리, ${teeNames[tee]} 티 기준. 좌우 화살표 키로 홀을 옮길 수 있습니다.`}
        className="mt-8 grid grid-cols-3 gap-x-3 sm:gap-x-8"
        onKeyDown={onKeyDown}
      >
        {courses.map((c, ci) => (
          <div key={c.id}>
            <div className="flex h-44 items-stretch border-b border-white/40 sm:h-64">
              {c.par.slice(0, 9).map((par, hi) => {
                const i = ci * 9 + hi;
                const on = i === active;
                return (
                  <button
                    key={hi}
                    ref={(el) => {
                      bars.current[i] = el;
                    }}
                    type="button"
                    tabIndex={on ? 0 : -1}
                    aria-label={`${c.ko} ${hi + 1}번 홀, PAR ${par}, ${yards(ci, hi)}야드`}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className="flex flex-1 items-end px-px sm:px-[3px]"
                  >
                    <span
                      className={`block w-full rounded-t-[2px] transition-[height,background-color] duration-300 ${
                        on ? "bg-flag" : "bg-[#7fb495]"
                      }`}
                      style={{ height: `${(yards(ci, hi) / MAX) * 100}%` }}
                    />
                  </button>
                );
              })}
            </div>
            <div aria-hidden className="mt-2 hidden font-sans sm:flex">
              {c.par.slice(0, 9).map((_, hi) => (
                <span key={hi} className="flex-1 text-center text-sm text-white/65">
                  {hi + 1}
                </span>
              ))}
            </div>
            <p className="mt-3 font-serif text-lg font-semibold text-white sm:mt-5 sm:text-2xl">{c.ko}</p>
            <p className="font-sans text-sm text-white/75 tabular-nums sm:text-base">
              PAR {c.par[9]},{" "}
              <span className="whitespace-nowrap">
                {courses[ci].tees[tee].yards[9][0].toLocaleString("ko-KR")}야드
              </span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
