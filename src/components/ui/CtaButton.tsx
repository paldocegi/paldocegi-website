import Link from "next/link";
import type { Cta } from "@/content/site";

function ArrowIcon() {
  return (
    <svg
      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 10H16M16 10L11 5M16 10L11 15"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type Variant = "primary" | "secondary";

export default function CtaButton({ cta, variant = "secondary" }: { cta: Cta; variant?: Variant }) {
  const variantStyle =
    variant === "primary"
      ? `
        bg-[color:var(--color-accent)]
        text-white
        border-[color:var(--color-accent)]
        hover:scale-[1.03]
        active:scale-[0.97]
      `
      : `
        border-[color:var(--color-accent)]
        text-[color:var(--color-accent)]
        hover:scale-[1.03]
        active:scale-[0.97]
      `;

  return (
    <Link
      href={cta.href}
      className={`
        group inline-flex items-center gap-2
        rounded-xl border
        px-8 py-3.5 md:px-10 md:py-4
        text-sm md:text-base font-semibold
        transition
        duration-200
        ease-out
        ${variantStyle}
      `}
    >
      {cta.label}
      {cta.icon === "arrow" && <ArrowIcon />}
    </Link>
  );
}
