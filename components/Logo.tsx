import { SITE_BASE } from "@/lib/site";

/** 혼치바CC 로고. 하늘과 짙은 녹색 위에서는 나무와 글자를 모두 흰색으로 바꾼 버전을 쓴다. */
export default function Logo({ white = false, className = "" }: { white?: boolean; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`${SITE_BASE}/honchiba-cc${white ? "-white" : ""}.svg`}
      alt="혼치바 컨트리클럽"
      width={597}
      height={586}
      className={className}
    />
  );
}
