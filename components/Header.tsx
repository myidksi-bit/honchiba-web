"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Logo from "@/components/Logo";
import SiteLink from "@/components/SiteLink";
import { brand, clubPages, contact, nav, officialSites } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [clubOpen, setClubOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const clubRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
    setClubOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open && !clubOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      setClubOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, clubOpen]);

  // 첫 화면에서는 사진의 금빛 하늘에 맞춰 머리 부분을 아이보리로 둔다.
  const onHome = pathname === "/" && !scrolled && !open;
  const isActive = (href: string) => pathname.startsWith(href);
  const inClub = clubPages.some((p) => isActive(p.href));
  const itemClass = (active: boolean) =>
    `py-2 text-[1.0625rem] transition-colors hover:text-fairway ${
      active ? "font-semibold text-pine shadow-[inset_0_-2px_0_var(--color-pine)]" : "font-medium text-ink"
    }`;

  return (
    <header
      className={`sticky top-0 z-40 transition-colors ${
        onHome ? "bg-[#fffaf0]" : "border-b border-rule bg-white"
      }`}
    >
      <nav aria-label="골프장 공식 홈페이지" className="on-dark bg-pine text-white">
        <div className="container-x flex h-10 items-center justify-between gap-4 text-[0.9375rem] sm:justify-end sm:gap-7">
          <span className="hidden text-white/70 sm:inline">골프장 공식 홈페이지</span>
          {Object.values(officialSites).map((s) => (
            <SiteLink
              key={s.href}
              href={s.href}
              className="py-1.5 whitespace-nowrap underline-offset-4 hover:underline"
            >
              {s.short}
            </SiteLink>
          ))}
        </div>
      </nav>
      <div className="container-x flex h-[60px] items-center justify-between lg:h-[72px]">
        {/* 로고는 본문 왼쪽 선과 화면 끝 사이의 가운데에 둔다. */}
        <Link
          href="/"
          aria-label={`${brand.ko} 첫 화면`}
          className="-ml-2.5 flex items-center gap-2.5 sm:ml-[calc((max(100vw-1240px,0px)/2+32px)/-2)] lg:gap-3"
        >
          <Logo className="h-9 w-auto lg:h-10" />
          <span className="font-sans text-[clamp(0.6875rem,3.1vw,0.9375rem)] leading-tight font-semibold tracking-[0.01em] whitespace-nowrap text-pine xl:text-[1.0625rem]">
            {brand.en}
          </span>
        </Link>

        <nav aria-label="주 메뉴" className="hidden items-center gap-6 lg:flex xl:gap-9">
          {nav.map((item) =>
            "children" in item ? (
              <div
                key={item.label}
                ref={clubRef}
                className="relative"
                onMouseEnter={() => setClubOpen(true)}
                onMouseLeave={() => setClubOpen(false)}
                onBlur={(e) => {
                  if (!clubRef.current?.contains(e.relatedTarget as Node)) setClubOpen(false);
                }}
              >
                <button
                  type="button"
                  aria-expanded={clubOpen}
                  aria-controls="club-menu"
                  onClick={() => setClubOpen(true)}
                  className={itemClass(inClub)}
                >
                  {item.label}
                </button>
                <div
                  id="club-menu"
                  hidden={!clubOpen}
                  className="absolute top-full left-1/2 -translate-x-1/2 pt-3"
                >
                  <ul className="min-w-52 border border-rule bg-white py-2">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link
                          href={c.href}
                          aria-current={isActive(c.href) ? "page" : undefined}
                          className={`block px-6 py-2.5 whitespace-nowrap hover:bg-mist ${
                            isActive(c.href) ? "font-semibold text-pine" : "text-ink"
                          }`}
                        >
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={itemClass(isActive(item.href))}
              >
                {item.label}
              </Link>
            ),
          )}
          <a
            href={contact.membership.href}
            className="btn btn-pine min-h-11 px-5"
            aria-label={`회원권 상담 전화 ${contact.membership.tel}`}
          >
            상담 {contact.membership.tel}
          </a>
        </nav>

        <button
          type="button"
          className="-mr-2 flex h-12 w-12 items-center justify-center lg:hidden"
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden className="relative block h-3 w-6">
            <span
              className={`absolute left-0 h-0.5 w-6 bg-pine transition-transform ${
                open ? "top-[5px] rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 h-0.5 w-6 bg-pine transition-transform ${
                open ? "top-[5px] -rotate-45" : "top-[10px]"
              }`}
            />
          </span>
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="전체 메뉴"
        hidden={!open}
        className="max-h-[calc(100dvh-100px)] overflow-y-auto border-t border-rule bg-white lg:hidden"
      >
        <ul className="container-x pt-4 pb-8">
          {nav.map((item) =>
            "children" in item ? (
              <li key={item.label} className="border-b border-rule py-4">
                <p className="font-serif text-xl font-semibold text-pine">{item.label}</p>
                <ul className="mt-1 grid grid-cols-2">
                  {item.children.map((c) => (
                    <li key={c.href}>
                      <Link
                        href={c.href}
                        aria-current={isActive(c.href) ? "page" : undefined}
                        className="block py-2.5 text-body aria-[current]:font-semibold aria-[current]:text-pine"
                      >
                        {c.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ) : (
              <li key={item.href} className="border-b border-rule">
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="block py-4 font-serif text-xl font-semibold text-pine"
                >
                  {item.label}
                </Link>
              </li>
            ),
          )}
          <li className="pt-6">
            <a href={contact.membership.href} className="btn btn-pine w-full">
              회원권 상담 {contact.membership.tel}
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
