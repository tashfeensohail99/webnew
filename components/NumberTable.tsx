import type { ReactNode } from 'react';

/**
 * A compact table for short values, mostly numbers. It stays a table on phones,
 * because five narrow columns fit and comparing down a column is the point. For
 * sentences use CompareTable, which stacks.
 */
export function NumberTable({ caption, columns, rows }: { caption: string; columns: string[]; rows: { label: ReactNode; cells: ReactNode[] }[] }) {
  return (
    <div className="not-prose mt-8 max-w-3xl overflow-x-auto rounded-2xl border border-rule bg-paper">
      <table className="w-full text-left text-xs sm:text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="border-b border-rule text-ink-500">
          <tr>
            {columns.map((c) => (
              <th key={c} scope="col" className="px-2 py-3 align-bottom font-semibold sm:px-4">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-rule">
          {rows.map((r, i) => (
            <tr key={i}>
              <th scope="row" className="px-2 py-2.5 font-semibold text-ink-900 sm:px-4">
                {r.label}
              </th>
              {r.cells.map((c, j) => (
                <td key={j} className="px-2 py-2.5 tabular-nums text-ink-600 sm:px-4">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
