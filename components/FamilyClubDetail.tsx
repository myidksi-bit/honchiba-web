import Image from "next/image";
import type { FamilyClub } from "@/lib/familyClubs";

function InfoTable({ rows }: { rows: [string, string][] }) {
  return (
    <table className="card-table">
      <tbody>
        {rows.map(([k, v]) => (
          <tr key={k}>
            <th scope="row" className="w-28 sm:w-44">
              {k}
            </th>
            <td className="break-words [overflow-wrap:anywhere]">{v}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** 패밀리CC 소개자료 한 클럽 분량의 본문. */
export default function FamilyClubDetail({ club }: { club: FamilyClub }) {
  return (
    <div className="space-y-16">
      <dl className="grid grid-cols-2 gap-x-8 gap-y-6 border-t-2 border-pine pt-6 lg:grid-cols-4">
        {club.stats.map((s) => (
          <div key={s.value} className="flex flex-col-reverse justify-end">
            <dt className="font-sans text-base text-body">{s.label}</dt>
            <dd className="font-serif text-2xl font-semibold text-pine">{s.value}</dd>
          </div>
        ))}
      </dl>

      {club.courses && (
        <div>
          <h3 className="title-4 text-pine">서로 다른 매력의 2개 코스</h3>
          <div className="mt-5 grid gap-x-10 border-t-2 border-pine md:grid-cols-2">
            {club.courses.map((c) => (
              <div key={c.name} className="border-b border-rule py-6">
                <h4 className="font-sans text-lg font-bold text-pine">{c.name}</h4>
                <p className="font-sans text-body">{c.spec}</p>
                <p className="mt-3">{c.text}</p>
                <p className="mt-3 font-sans text-base text-body">{c.note}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid gap-x-10 gap-y-10 md:grid-cols-2">
        {club.sections.map((s) => (
          <div key={s.title} className={club.sections.length === 1 ? "md:col-span-2" : ""}>
            <h3 className="title-4 text-pine">{s.title}</h3>
            {s.text && <p className="mt-3 text-body">{s.text}</p>}
            {s.bullets && (
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-body marker:text-fairway">
                {s.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>

      <div className="grid gap-x-6 gap-y-6 sm:grid-cols-3">
        {club.photos.map((p) => (
          <div key={p.alt} className="relative aspect-[3/2] overflow-hidden bg-mist">
            <Image
              src={p.src}
              alt={p.alt}
              fill
              placeholder="blur"
              sizes="(min-width: 640px) 33vw, 100vw"
              className="object-cover"
              style={{ objectPosition: p.position ?? "center" }}
            />
          </div>
        ))}
      </div>

      <div>
        <h3 className="title-4 text-pine">클럽 기본 정보</h3>
        <div className="mt-5">
          <InfoTable rows={club.info} />
        </div>
      </div>

      <div>
        <h3 className="title-4 text-pine">클럽하우스 및 주요 부대시설</h3>
        <div className="mt-5">
          <InfoTable rows={club.facilities} />
        </div>
      </div>

      <div>
        <h3 className="title-4 text-pine">위치</h3>
        <div className="mt-5 grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_220px]">
          <Image
            src={club.map.image}
            alt={club.map.alt}
            placeholder="blur"
            sizes="(min-width: 768px) 66vw, 100vw"
            className="h-auto w-full border border-rule"
          />
          <div>
            <Image
              src={club.map.qr}
              alt={`${club.ko} 구글지도로 연결되는 QR코드`}
              sizes="160px"
              className="hidden h-auto w-40 border border-rule bg-white p-2 md:block"
            />
            <p className="hidden font-sans text-base text-body md:mt-3 md:block">
              휴대폰 카메라로 스캔하면 구글지도로 연결됩니다.
            </p>
            <a
              href={club.map.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-line w-full px-4 md:mt-4"
            >
              구글지도 열기
              <span className="sr-only"> (새 창)</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
