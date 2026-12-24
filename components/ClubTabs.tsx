"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clubPages } from "@/lib/site";

export default function ClubTabs() {
  const pathname = usePathname();
  return (
    <nav aria-label="혼치바CC 안내" className="border-b border-rule bg-mist">
      <ul className="container-x flex gap-7 overflow-x-auto whitespace-nowrap">
        {clubPages.map((p) => {
          const active = pathname.startsWith(p.href);
          return (
            <li key={p.href}>
              <Link
                href={p.href}
                aria-current={active ? "page" : undefined}
                className={`block py-3.5 text-base ${
                  active
                    ? "font-semibold text-pine shadow-[inset_0_-2px_0_var(--color-pine)]"
                    : "text-body hover:text-pine"
                }`}
              >
                {p.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
