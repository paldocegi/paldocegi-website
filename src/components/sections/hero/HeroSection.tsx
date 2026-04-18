import CtaButton from "@/components/ui/CtaButton";
import { SITE } from "@/content/site";

export default function HeroSection() {
  const { hero } = SITE;

  return (
    <section className="w-full bg-white px-6 pt-16 pb-12 md:pt-32 md:pb-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start">
          {/* Main Title */}
          <h1
            className="
              max-w-5xl
              text-3xl md:text-5xl
              font-extrabold
              leading-[1.25] md:leading-[1.16]
              tracking-tight
              text-[color:var(--color-black)]
              whitespace-pre-line
              break-keep
              "
          >
            {hero.title}
          </h1>

          {/* Description */}
          <p
            className="
              mt-6 md:mt-8
              max-w-4xl
              text-[15px] md:text-lg
              font-medium 
              leading-[1.7]
              tracking-[-0.01em]
              text-[#4B5563]
              whitespace-pre-line
              break-keep
              "
          >
            {hero.description}
          </p>

          {/* CTA */}
          <div className="mt-7 flex flex-wrap items-center gap-3 md:mt-10">
            <CtaButton cta={hero.cta} variant="secondary" />
            {hero.secondaryCta && <CtaButton cta={hero.secondaryCta} variant="primary" />}
          </div>
        </div>
      </div>
    </section>
  );
}
