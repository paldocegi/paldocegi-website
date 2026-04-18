import Image from "next/image";
import { CONTACT } from "@/content/contact";

export default function ContactLocationSection() {
  const data = CONTACT.sections.location;

  return (
    <section id="location" className="px-6 pt-10 pb-2 md:pt-16 md:pb-10">
      <div className="mx-auto max-w-6xl">
        <div className="border-t border-black/20" />
        <div className="pt-8 md:pt-14"></div>

        <p className="text-[15px] font-semibold tracking-tight text-[#2563EB] md:text-lg">
          {data.badge}
        </p>

        <div className="mt-8 space-y-10 md:mt-12 md:space-y-20">
          {data.offices.map((office) => (
            <div
              key={office.name}
              className="grid grid-cols-1 gap-4 md:grid-cols-[1fr_520px] md:items-center md:gap-12"
            >
              <div>
                <h3 className="text-[18px] font-extrabold leading-[1.35] tracking-tight text-[#111827] md:text-[28px]">
                  {office.name}
                </h3>

                <div className="mt-4 space-y-2 text-[15px] leading-[1.75] text-[#111827] md:mt-6 md:space-y-3 md:text-[18px] md:leading-[1.8]">
                  <p>주소 : {office.address}</p>
                  {office.tel && <p>대표전화 : {office.tel}</p>}
                  {office.fax && <p>팩스번호 : {office.fax}</p>}
                </div>
              </div>

              <a
                href={office.mapHref || "#"}
                target="_blank"
                rel="noreferrer"
                className="group mt-1 block md:mt-0"
              >
                <div className="overflow-hidden rounded-2xl border border-black/10 bg-white">
                  <div className="relative aspect-[16/9] w-full">
                    <Image
                      src={office.mapImage}
                      alt={office.name}
                      fill
                      className="object-cover transition duration-300 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
