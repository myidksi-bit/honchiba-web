type Props = { href: string; className?: string; children: React.ReactNode };

/** 외부 사이트로 나가는 링크. 새 창으로 열리고, 화살표 아이콘으로 표시한다. */
export default function SiteLink({ href, className = "", children }: Props) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <svg
        aria-hidden
        viewBox="0 0 12 12"
        className="ml-1.5 inline-block h-[0.65em] w-[0.65em] align-baseline"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <path d="M3 1.5h7.5V9M10.5 1.5 1.5 10.5" />
      </svg>
      <span className="sr-only"> (새 창)</span>
    </a>
  );
}
