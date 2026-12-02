export function ResponsiveDataTable({
  caption,
  headers,
  rows,
}: {
  caption: string;
  headers: string[];
  rows: string[][];
}) {
  return (
    <div className="w-full max-w-full overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="border-b border-slate-200 bg-slate-50 px-3.5 py-3 text-xs font-semibold text-slate-600 sm:px-4">
        {caption}
      </div>

      {/* Mobile-friendly stacked card summary (prevents horizontal table overflow on small screens) */}
      <div className="divide-y divide-slate-100 sm:hidden">
        {rows.map((row) => (
          <div key={row.join('-')} className="space-y-2 p-3.5">
            <p className="break-words text-sm font-semibold text-[#2F3432]">{row[0]}</p>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
              {headers.slice(1).map((header, hIdx) => (
                <div key={header} className="min-w-0 flex flex-col">
                  <dt className="break-words text-slate-500">{header}</dt>
                  <dd className="break-words font-mono font-semibold tabular-nums text-[#2F3432]">
                    {row[hIdx + 1] ?? '—'}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>

      {/* Tablet & desktop multi-column table */}
      <div
        className="hidden overflow-x-auto sm:block"
        tabIndex={0}
        role="region"
        aria-label={caption}
      >
        <table className="w-full text-left text-xs sm:text-sm">
          <caption className="sr-only">{caption}</caption>
          <thead className="border-b border-slate-200 bg-white text-slate-600">
            <tr>
              {headers.map((h) => (
                <th key={h} scope="col" className="px-4 py-3 font-semibold whitespace-nowrap">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row) => (
              <tr key={row.join('-')}>
                {row.map((cell, cIdx) => (
                  <td
                    key={`${cell}-${cIdx}`}
                    className={`px-4 py-3 whitespace-nowrap ${
                      cIdx === 0
                        ? 'font-semibold text-[#2F3432]'
                        : 'font-mono tabular-nums text-slate-700'
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
