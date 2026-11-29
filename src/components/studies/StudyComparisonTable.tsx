import { useMemo, useState } from 'react';
import type { StudyToolRow } from '../../data/studies/types';

type SortKey =
  | 'name'
  | 'freeTier'
  | 'signupRequired'
  | 'eSign'
  | 'pdfExport'
  | 'cheapestPaidUsdMonthly';

type SortDir = 'asc' | 'desc';

const TERNARY_RANK: Record<string, number> = {
  yes: 0,
  limited: 1,
  no: 2,
  unknown: 3,
};

function labelTernary(v: string): string {
  if (v === 'yes') return 'Yes';
  if (v === 'no') return 'No';
  if (v === 'limited') return 'Limited';
  return 'Unknown';
}

function compareRows(a: StudyToolRow, b: StudyToolRow, key: SortKey, dir: SortDir): number {
  const mul = dir === 'asc' ? 1 : -1;
  if (key === 'name') return mul * a.name.localeCompare(b.name);
  if (key === 'cheapestPaidUsdMonthly') {
    const av = a.cheapestPaidUsdMonthly;
    const bv = b.cheapestPaidUsdMonthly;
    if (av == null && bv == null) return mul * a.name.localeCompare(b.name);
    if (av == null) return 1;
    if (bv == null) return -1;
    if (av === bv) return mul * a.name.localeCompare(b.name);
    return mul * (av - bv);
  }
  const ar = TERNARY_RANK[a[key]] ?? 9;
  const br = TERNARY_RANK[b[key]] ?? 9;
  if (ar === br) return mul * a.name.localeCompare(b.name);
  return mul * (ar - br);
}

export default function StudyComparisonTable({ tools }: { tools: StudyToolRow[] }) {
  const [sortKey, setSortKey] = useState<SortKey>('name');
  const [sortDir, setSortDir] = useState<SortDir>('asc');

  const sorted = useMemo(
    () => [...tools].sort((a, b) => compareRows(a, b, sortKey, sortDir)),
    [tools, sortKey, sortDir],
  );

  function onSort(key: SortKey) {
    if (key === sortKey) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir(key === 'cheapestPaidUsdMonthly' ? 'asc' : 'asc');
    }
  }

  function ariaSort(key: SortKey): 'ascending' | 'descending' | 'none' {
    if (key !== sortKey) return 'none';
    return sortDir === 'asc' ? 'ascending' : 'descending';
  }

  function sortHint(key: SortKey): string {
    if (key !== sortKey) return '';
    return sortDir === 'asc' ? ' ▲' : ' ▼';
  }

  return (
    <div className="table-scroll study-table-wrap">
      <table className="study-comparison">
        <caption className="visually-hidden">
          Comparison of free and paid invoice, estimate, and contract tools. Column headers are sortable.
        </caption>
        <thead>
          <tr>
            <th scope="col" aria-sort={ariaSort('name')}>
              <button type="button" className="sort-btn" onClick={() => onSort('name')}>
                Tool{sortHint('name')}
              </button>
            </th>
            <th scope="col" aria-sort={ariaSort('freeTier')}>
              <button type="button" className="sort-btn" onClick={() => onSort('freeTier')}>
                Free tier{sortHint('freeTier')}
              </button>
            </th>
            <th scope="col" aria-sort={ariaSort('signupRequired')}>
              <button type="button" className="sort-btn" onClick={() => onSort('signupRequired')}>
                Signup{sortHint('signupRequired')}
              </button>
            </th>
            <th scope="col">Document limits (free / entry)</th>
            <th scope="col">Branding on free docs</th>
            <th scope="col" aria-sort={ariaSort('eSign')}>
              <button type="button" className="sort-btn" onClick={() => onSort('eSign')}>
                E-sign{sortHint('eSign')}
              </button>
            </th>
            <th scope="col" aria-sort={ariaSort('pdfExport')}>
              <button type="button" className="sort-btn" onClick={() => onSort('pdfExport')}>
                PDF{sortHint('pdfExport')}
              </button>
            </th>
            <th scope="col">Contracts free vs paid</th>
            <th scope="col" aria-sort={ariaSort('cheapestPaidUsdMonthly')}>
              <button type="button" className="sort-btn" onClick={() => onSort('cheapestPaidUsdMonthly')}>
                Cheapest paid{sortHint('cheapestPaidUsdMonthly')}
              </button>
            </th>
            <th scope="col">Source / checked</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((row) => (
            <tr key={row.name}>
              <th scope="row">{row.name}</th>
              <td>
                <strong>{labelTernary(row.freeTier)}</strong>
                <div className="cell-note">{row.freeTierNote}</div>
              </td>
              <td>{labelTernary(row.signupRequired)}</td>
              <td>{row.documentLimits}</td>
              <td>{row.freeBrandingOrWatermark}</td>
              <td>
                {labelTernary(row.eSign)}
                <div className="cell-note">{row.eSignNote}</div>
              </td>
              <td>{labelTernary(row.pdfExport)}</td>
              <td>{row.contractsFreeVsPaid}</td>
              <td>{row.cheapestPaid}</td>
              <td>
                <a
                  href={row.sourceUrl}
                  {...(row.sourceUrl.startsWith('http')
                    ? { rel: 'noopener noreferrer' as const }
                    : {})}
                >
                  Source
                </a>
                <div className="cell-note">
                  <time dateTime={row.checkedAt}>{row.checkedAt}</time>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <style>{`
        .study-comparison {
          width: 100%;
          border-collapse: collapse;
          font-size: 0.92rem;
        }
        .study-comparison th,
        .study-comparison td {
          border: 1px solid var(--border, #d5ddd9);
          padding: 0.55rem 0.65rem;
          vertical-align: top;
          text-align: left;
        }
        .study-comparison thead th {
          background: var(--surface, #f4f7f6);
          position: sticky;
          top: 0;
          z-index: 1;
        }
        .sort-btn {
          background: none;
          border: 0;
          padding: 0;
          font: inherit;
          font-weight: 650;
          color: inherit;
          cursor: pointer;
          text-align: left;
          text-decoration: underline;
          text-underline-offset: 2px;
        }
        .sort-btn:focus-visible {
          outline: 2px solid var(--focus-ring, #0f6b5c);
          outline-offset: 2px;
        }
        .cell-note {
          margin-top: 0.25rem;
          color: var(--muted, #4b5c56);
          font-size: 0.82rem;
          line-height: 1.35;
        }
        .visually-hidden {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border: 0;
        }
      `}</style>
    </div>
  );
}
