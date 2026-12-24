import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "페이지를 찾을 수 없습니다" };

export default function NotFound() {
  return (
    <section className="container-x py-24 lg:py-36">
      <h1 className="title-1 text-pine">페이지를 찾을 수 없습니다</h1>
      <p className="mt-6 max-w-xl font-sans text-body">
        주소가 바뀌었거나 삭제된 페이지입니다. 첫 화면이나 회원권 안내에서 원하는 내용을
        찾아보세요.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-pine">
          첫 화면으로
        </Link>
        <Link href="/membership" className="btn btn-line">
          회원권 안내
        </Link>
      </div>
    </section>
  );
}
