// src/app/portfolio/page.tsx

import PortfolioClientsSection from "@/components/portfolio/PortfolioClientsSection";
import { PORTFOLIO } from "@/content/portfolio";

export default function PortfolioPage() {
  return (
    <>
      <PortfolioClientsSection item={PORTFOLIO.clients} />

      {/* Hero */}
      <section className="w-full px-6 py-16 md:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold text-[color:var(--color-accent)]">
            {PORTFOLIO.hero.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-5xl">
            {PORTFOLIO.hero.title}
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-black/60 md:text-lg">
            {PORTFOLIO.hero.description}
          </p>
        </div>
      </section>

      {/* Projects */}
      <section className="w-full px-6 pb-20 md:pb-28">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PORTFOLIO.projects.map((p) => (
              <article
                key={p.key}
                className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-black/50">프로젝트</p>
                  <p className="text-sm font-semibold text-black/40">{p.year}</p>
                </div>

                <h2 className="mt-3 text-xl font-bold tracking-tight md:text-2xl">
                  {p.title}
                </h2>

                <p className="mt-3 text-sm leading-6 text-black/60 md:text-base">
                  {p.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-full bg-zinc-100/70 px-3 py-1 text-xs font-medium text-black/70"
                    >
                      {t}
                    </li>
                  ))}
                </ul>

                {/* ✅ 와꾸용 placeholder (나중에 썸네일/사진 들어갈 자리) */}
                <div className="mt-6 h-28 w-full rounded-2xl bg-zinc-100" />
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
