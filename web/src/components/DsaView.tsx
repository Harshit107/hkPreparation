import { useMemo, useState } from 'react';
import { MessageSquare, Search } from 'lucide-react';
import { DSA_PATTERNS, DSA_PROBLEMS } from '../data/dsaPlaybookData';
import type { DsaDifficulty, DsaStatus } from '../data/types';

interface DsaViewProps {
  dsaStatus: Record<string, DsaStatus>;
  dsaNotes: Record<string, string>;
  onCycleStatus: (id: string) => void;
  onSaveNote: (id: string, note: string) => void;
}

export function DsaView({
  dsaStatus,
  dsaNotes,
  onCycleStatus,
  onSaveNote,
}: DsaViewProps) {
  const [search, setSearch] = useState('');
  const [patternFilter, setPatternFilter] = useState<string>('All');
  const [diffFilter, setDiffFilter] = useState<DsaDifficulty | 'All'>('All');
  const [statusFilter, setStatusFilter] = useState<DsaStatus | 'All'>('All');
  const [openNoteId, setOpenNoteId] = useState<string | null>(null);

  const solvedTotal = DSA_PROBLEMS.filter((p) => dsaStatus[p.id] === 'solved').length;
  const reviewTotal = DSA_PROBLEMS.filter((p) => dsaStatus[p.id] === 'review').length;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return DSA_PROBLEMS.filter((p) => {
      if (patternFilter !== 'All' && p.pattern !== patternFilter) return false;
      if (diffFilter !== 'All' && p.difficulty !== diffFilter) return false;
      const st = dsaStatus[p.id] ?? 'todo';
      if (statusFilter !== 'All' && st !== statusFilter) return false;
      if (q && !p.title.toLowerCase().includes(q) && !p.keyConcept.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [search, patternFilter, diffFilter, statusFilter, dsaStatus]);

  return (
    <div className="space-y-6 animate-enter">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-medium tracking-[-0.02em]" style={{ color: 'var(--text-primary)', lineHeight: 1.15 }}>
            Curated DSA playbook ({DSA_PROBLEMS.length} problems)
          </h1>
          <p className="text-[14px] mt-1.5" style={{ color: 'var(--text-secondary)' }}>
            9 high-yield patterns · 25-minute cap before hints · log mistakes for +3d and +14d re-solves
          </p>
        </div>

        <div className="flex items-center gap-4 font-mono text-[13px] tabular-nums">
          <span style={{ color: 'var(--positive)' }}>{solvedTotal} solved</span>
          <span style={{ color: 'var(--warning)' }}>{reviewTotal} review</span>
          <span style={{ color: 'var(--text-muted)' }}>{DSA_PROBLEMS.length - solvedTotal - reviewTotal} todo</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {DSA_PATTERNS.map((pattern) => {
          const list = DSA_PROBLEMS.filter((p) => p.pattern === pattern);
          const done = list.filter((p) => dsaStatus[p.id] === 'solved').length;
          const pct = Math.round((done / list.length) * 100);
          const active = patternFilter === pattern;
          return (
            <button
              key={pattern}
              onClick={() => setPatternFilter(active ? 'All' : pattern)}
              className="text-left rounded-[12px] p-3.5 border transition-colors ease-unslop duration-150"
              style={{
                backgroundColor: active ? 'var(--bg-raised)' : 'var(--bg-card)',
                borderColor: active ? 'var(--accent)' : 'var(--border-hairline)',
              }}
            >
              <div className="flex items-center justify-between gap-2 text-[13px]">
                <span className="font-medium truncate" style={{ color: 'var(--text-primary)' }}>
                  {pattern}
                </span>
                <span className="font-mono text-[12px] tabular-nums shrink-0" style={{ color: 'var(--text-muted)' }}>
                  {done}/{list.length}
                </span>
              </div>
              <div className="h-1.5 rounded-full mt-2.5 overflow-hidden" style={{ backgroundColor: 'var(--bg-page)' }}>
                <div
                  className="h-full rounded-full transition-[width] ease-unslop duration-200"
                  style={{
                    width: `${pct}%`,
                    backgroundColor: done === list.length ? 'var(--positive)' : 'var(--accent)',
                  }}
                />
              </div>
            </button>
          );
        })}
      </div>

      <div
        className="rounded-[12px] p-3 border flex flex-wrap items-center gap-3"
        style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-hairline)' }}
      >
        <div
          className="flex items-center gap-2 flex-1 min-w-[200px] h-9 px-3 rounded-[8px] border"
          style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-hairline)' }}
        >
          <Search size={15} strokeWidth={1.5} style={{ color: 'var(--text-muted)' }} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search problem or key concept"
            className="flex-1 bg-transparent text-[13px] outline-none"
            style={{ color: 'var(--text-primary)' }}
          />
        </div>

        <select
          value={diffFilter}
          onChange={(e) => setDiffFilter(e.target.value as DsaDifficulty | 'All')}
          className="h-9 px-3 rounded-[8px] border text-[13px] outline-none"
          style={{
            backgroundColor: 'var(--bg-page)',
            borderColor: 'var(--border-hairline)',
            color: 'var(--text-primary)',
          }}
          aria-label="Filter by difficulty"
        >
          <option value="All">All difficulties</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as DsaStatus | 'All')}
          className="h-9 px-3 rounded-[8px] border text-[13px] outline-none"
          style={{
            backgroundColor: 'var(--bg-page)',
            borderColor: 'var(--border-hairline)',
            color: 'var(--text-primary)',
          }}
          aria-label="Filter by status"
        >
          <option value="All">All statuses</option>
          <option value="todo">Todo</option>
          <option value="solved">Solved</option>
          <option value="review">Needs review</option>
        </select>

        {patternFilter !== 'All' && (
          <button
            onClick={() => setPatternFilter('All')}
            className="h-9 px-3 rounded-[8px] border text-[12px]"
            style={{
              backgroundColor: 'var(--bg-raised)',
              borderColor: 'var(--border-strong)',
              color: 'var(--text-primary)',
            }}
          >
            Clear pattern
          </button>
        )}
      </div>

      <div
        className="rounded-[16px] border overflow-hidden"
        style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-hairline)' }}
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b text-[12px]" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-2.5 px-4 font-medium w-[56px]">#</th>
                <th className="py-2.5 px-4 font-medium">Problem</th>
                <th className="py-2.5 px-4 font-medium">Pattern</th>
                <th className="py-2.5 px-4 font-medium">Week</th>
                <th className="py-2.5 px-4 font-medium">Diff</th>
                <th className="py-2.5 px-4 font-medium">Target</th>
                <th className="py-2.5 px-4 font-medium">Status</th>
                <th className="py-2.5 px-4 font-medium text-right">Note</th>
              </tr>
            </thead>
            <tbody className="divide-y text-[13px]" style={{ borderColor: 'var(--border-hairline)' }}>
              {filtered.map((p) => {
                const status = dsaStatus[p.id] ?? 'todo';
                const hasNote = Boolean(dsaNotes[p.id]?.trim());
                const noteOpen = openNoteId === p.id;
                const statusStyles =
                  status === 'solved'
                    ? { bg: 'var(--positive-soft)', fg: 'var(--positive)', border: 'var(--positive)' }
                    : status === 'review'
                      ? { bg: 'var(--warning-soft)', fg: 'var(--warning)', border: 'var(--warning)' }
                      : { bg: 'var(--bg-page)', fg: 'var(--text-muted)', border: 'var(--border-hairline)' };

                const diffColor =
                  p.difficulty === 'Hard'
                    ? 'var(--negative)'
                    : p.difficulty === 'Medium'
                      ? 'var(--warning)'
                      : 'var(--positive)';

                return (
                  <tr key={p.id} style={{ borderColor: 'var(--border-hairline)' }}>
                    <td className="py-3 px-4 font-mono text-[12px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
                      {String(p.number).padStart(2, '0')}
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-medium" style={{ color: 'var(--text-primary)' }}>
                        {p.title}
                      </div>
                      <div className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
                        {p.keyConcept}
                      </div>
                      {noteOpen && (
                        <div className="mt-2">
                          <textarea
                            rows={2}
                            value={dsaNotes[p.id] ?? ''}
                            onChange={(e) => onSaveNote(p.id, e.target.value)}
                            placeholder="Write missed edge case, invariant, or re-solve reminder"
                            className="w-full rounded-[8px] p-2.5 border text-[12px] outline-none"
                            style={{
                              backgroundColor: 'var(--bg-page)',
                              borderColor: 'var(--border-strong)',
                              color: 'var(--text-primary)',
                            }}
                          />
                        </div>
                      )}
                    </td>
                    <td className="py-3 px-4 text-[12px] whitespace-nowrap" style={{ color: 'var(--text-secondary)' }}>
                      {p.pattern}
                    </td>
                    <td className="py-3 px-4 font-mono text-[12px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
                      W{String(p.week).padStart(2, '0')}
                    </td>
                    <td className="py-3 px-4 font-mono text-[12px]" style={{ color: diffColor }}>
                      {p.difficulty}
                    </td>
                    <td className="py-3 px-4 font-mono text-[12px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
                      {p.targetMinutes}m
                    </td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => onCycleStatus(p.id)}
                        className="h-7 px-2.5 rounded-[6px] border font-mono text-[11px] capitalize transition-colors ease-unslop duration-150"
                        style={{
                          backgroundColor: statusStyles.bg,
                          color: statusStyles.fg,
                          borderColor: statusStyles.border,
                        }}
                      >
                        {status}
                      </button>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => setOpenNoteId(noteOpen ? null : p.id)}
                        className="p-1.5 rounded-[6px] border inline-flex items-center justify-center"
                        style={{
                          backgroundColor: hasNote ? 'var(--accent-soft)' : 'transparent',
                          borderColor: hasNote ? 'var(--accent)' : 'var(--border-hairline)',
                          color: hasNote ? 'var(--accent)' : 'var(--text-muted)',
                        }}
                        aria-label={`Toggle note for ${p.title}`}
                      >
                        <MessageSquare size={14} strokeWidth={1.5} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
