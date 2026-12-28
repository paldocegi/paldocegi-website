import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/content/site";

export default function Footer() {
  const { brand, footer } = SITE;

  return (
    <footer className="mt-16 md:mt-20 border-t border-black/10 bg-white text-black/60">
      <div className="mx-auto max-w-7xl px-6 pt-7 pb-10 md:px-12 md:pt-8 md:pb-12">
        {/* TOP ROW */}
        <div className="flex items-center justify-between gap-6 text-black/70">
          <div className="flex items-center gap-3">
            <div className="relative h-10 w-10 shrink-0 md:h-12 md:w-12">
              <Image
                src="/images/brand/logo.png"
                alt={brand.name}
                fill
                className="object-contain"
              />
            </div>

            <span className="text-sm font-semibold md:text-base">{footer.brandName}</span>
          </div>

          <div className="flex shrink-0 flex-wrap items-center justify-end gap-x-6 gap-y-2 text-sm font-semibold md:text-sm">
            {footer.policyLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                title="새 탭에서 열기"
                className="transition-colors duration-200 hover:text-[#111827]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* CONTENT ROW */}
        <div className="mt-4 flex items-start justify-between gap-8">
          {/* LEFT */}
          <div className="min-w-0 max-w-3xl flex-1">
            <p className="text-lg font-medium text-[#111827]">{footer.companyName}</p>

            <div className="mt-3 flex flex-col gap-1 text-xs md:flex-row md:flex-wrap md:gap-x-6">
              {footer.companyInfo.map((item, idx) => (
                <div key={idx} className="flex items-center gap-1">
                  <span>{item.label}</span>
                  <span>{item.value}</span>
                </div>
              ))}
            </div>

            <div className="mt-1 text-xs leading-snug">
              {footer.addresses.map((item, idx) => (
                <p key={idx}>
                  {item.label}: {item.value}
                </p>
              ))}
            </div>

            <div className="mt-3 flex flex-col gap-1 text-xs text-[#111827] md:flex-row md:flex-wrap md:gap-x-6">
              {footer.contacts.map((item, idx) => (
                <div key={idx} className="flex items-center gap-1">
                  <span>{item.label}:</span>
                  <span>{item.value}</span>
                </div>
              ))}
            </div>

            <p className="mt-2 text-[11px] text-black/40">{footer.copyright}</p>
          </div>

          {/* RIGHT ICON (건드리지 말라 했으니 유지) */}
          <div className="shrink-0 self-start">
            {footer.socialLinks.map((social) => (
              <Link
                key={social.key}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className="relative block h-10 w-10 transition-transform duration-200 hover:scale-105 md:h-12 md:w-12"
              >
                <Image src={social.icon} alt={social.label} fill className="object-contain" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
