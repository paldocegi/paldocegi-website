type LegalTableProps = {
  table: {
    columns: readonly [string, string, string] | readonly string[];
    rows: readonly {
      law: string;
      license: string;
      desc: string;
    }[];
  };
};

export default function AboutLegalTable({ table }: LegalTableProps) {
  return (
    <div className="mt-14 md:mt-12">
      {/* Mobile */}
      <div className="space-y-5 md:hidden">
        {table.rows.map((row, idx) => (
          <div key={idx} className="overflow-hidden rounded-2xl border border-[#D1D5DB] bg-white">
            <div className="grid grid-cols-1 divide-y divide-[#D1D5DB]">
              {/* 적용 법령 */}
              <div className="px-5 py-4">
                <p className="text-[12px] font-semibold tracking-tight text-[#111827]">
                  {table.columns[0]}
                </p>
                <p className="mt-1.5 text-[14px] leading-[1.8] text-[#4B5563]">{row.law}</p>
              </div>

              {/* 필수 면허 */}
              <div className="px-5 py-4">
                <p className="text-[12px] font-semibold tracking-tight text-[#111827]">
                  {table.columns[1]}
                </p>
                <p className="mt-1.5 text-[14px] leading-[1.8] text-[#4B5563]">{row.license}</p>
              </div>

              {/* 적용 대상 */}
              <div className="px-5 py-4">
                <p className="text-[12px] font-semibold tracking-tight text-[#111827]">
                  {table.columns[2]}
                </p>
                <p className="mt-1.5 text-[14px] leading-[1.85] text-[#4B5563]">{row.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop */}
      <div className="hidden overflow-hidden rounded-2xl border border-black/15 bg-white shadow-[0_2px_6px_rgba(17,24,39,0.04)] md:block">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-[#F3F4F6]">
              {table.columns.map((column, idx) => (
                <th
                  key={idx}
                  className="border-b border-r border-black/10 px-5 py-4 text-left text-[14px] font-semibold tracking-tight text-[#111827] last:border-r-0"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {table.rows.map((row, idx) => {
              const isLast = idx === table.rows.length - 1;

              return (
                <tr key={idx} className="align-top">
                  <td
                    className={[
                      "border-r border-black/10 px-5 py-5 text-[17px] font-semibold leading-[1.7] text-[#111827]",
                      !isLast ? "border-b border-black/10" : "",
                    ].join(" ")}
                  >
                    {row.law}
                  </td>

                  <td
                    className={[
                      "border-r border-black/10 px-5 py-5 text-[17px] font-semibold leading-[1.7] text-[#111827]",
                      !isLast ? "border-b border-black/10" : "",
                    ].join(" ")}
                  >
                    {row.license}
                  </td>

                  <td
                    className={[
                      "px-5 py-5 text-[15px] leading-[1.8] tracking-[-0.01em] text-[#374151]",
                      !isLast ? "border-b border-black/10" : "",
                    ].join(" ")}
                  >
                    {row.desc}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
