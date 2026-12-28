import Image from "next/image";
import type { Policy } from "@/content/policies";
import { SITE } from "@/content/site";

export default function PolicyDocument({ policy }: { policy: Policy }) {
  return (
    <main className="mx-auto max-w-5xl break-keep px-6 pb-16 pt-8 text-[15px] leading-[1.85] tracking-[-0.01em] text-[#4B5563] [overflow-wrap:anywhere] md:px-8 md:pb-20 md:pt-12 md:text-lg">
      <Image
        src="/images/brand/logo.png"
        alt={SITE.brand.name}
        width={441}
        height={486}
        className="mb-6 h-11 w-auto md:mb-8 md:h-12"
      />
      <h1 className="border-b-2 border-[#0D2540] pb-6 text-[32px] font-extrabold leading-tight tracking-tight text-[#111827] md:pb-8 md:text-5xl">
        {policy.title}
      </h1>
      {policy.introduction && <p className="mt-8 md:mt-10">{policy.introduction}</p>}

      {policy.sections.map(({ heading, blocks }) => (
        <section key={heading} className="mt-10 md:mt-12">
          <h2 className="mb-3 text-xl font-bold leading-snug tracking-tight text-[#111827] md:mb-4 md:text-2xl">
            {heading}
          </h2>
          <div className="space-y-2">
            {blocks.map((block, index) => {
              if (typeof block === "string") return <p key={index}>{block}</p>;

              if ("items" in block) {
                return (
                  <ul key={index} className="list-disc space-y-1 pl-6 marker:text-[#2563EB]">
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                );
              }

              return (
                <table key={index} className="my-5 w-full text-left text-sm md:text-base">
                  <thead className="bg-[#E8F3FB] text-[#0D2540]">
                    <tr>
                      {block.headers.map((label) => (
                        <th key={label} scope="col" className="px-4 py-3 first:whitespace-nowrap">
                          {label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row) => (
                      <tr key={row[0]} className="border-b border-black/10">
                        {row.map((cell, column) => (
                          <td key={block.headers[column]} className="px-4 py-3 first:whitespace-nowrap">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              );
            })}
          </div>
        </section>
      ))}
    </main>
  );
}
