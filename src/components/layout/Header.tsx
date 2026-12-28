"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { SITE } from "@/content/site";

export default function Header() {
  const pathname = usePathname();

  const navItems = SITE.nav.map((item) => {
    const { key, label, href } = item;
    const external = "external" in item && item.external;
    const active = !external && (pathname === href || pathname.startsWith(href + "/"));

    return {
      key,
      label,
      active,
      linkProps: {
        href,
        "aria-current": active ? ("page" as const) : undefined,
        target: external ? "_blank" : undefined,
        rel: external ? "noopener noreferrer" : undefined,
      },
    };
  });

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-white">
      {/* 상단 로고 영역 */}
      <div className="mx-auto flex max-w-6xl items-center px-5 py-2 md:px-8 md:py-5">
        <Link href="/" className="inline-flex w-fit items-center gap-3">
          <Image
            src="/images/brand/logo.png"
            alt="PCNY INC."
            width={260}
            height={100}
            priority
            quality={75}
            className="h-11 w-auto shrink-0 object-contain md:h-12"
          />

          <span className="whitespace-nowrap text-lg font-semibold leading-none tracking-tight text-[#374151] md:text-xl">
            {SITE.brand.name}
          </span>
        </Link>
      </div>

      {/* 메뉴 영역 */}
      <div className="md:border-t md:border-black/5">
        {/* Desktop Nav */}
        <nav className="mx-auto hidden max-w-6xl items-center gap-10 px-8 py-3 md:flex">
          {navItems.map(({ key, label, active, linkProps }) => {
            return (
              <Link
                key={key}
                {...linkProps}
                className={[
                  "text-[17px] font-semibold transition-colors duration-200",
                  active ? "text-blue-700" : "text-[#111827] hover:text-blue-700",
                ].join(" ")}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Nav */}
        <nav className="md:hidden">
          <div className="overflow-x-auto px-4 py-2">
            <div className="flex min-w-max items-center gap-2 whitespace-nowrap pr-6">
              {navItems.map(({ key, label, active, linkProps }) => {
                return (
                  <Link
                    key={key}
                    {...linkProps}
                    className={[
                      "shrink-0 rounded-lg border px-4 py-2 text-sm font-semibold transition-all duration-200",
                      active
                        ? "border-[#2563EB] bg-white text-[#2563EB]"
                        : "border-[#D1D5DB] bg-white text-[#374151] hover:border-[#D1D5DB] hover:text-[#9CA3AF]",
                    ].join(" ")}
                  >
                    {label}
                  </Link>
                );
              })}
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
