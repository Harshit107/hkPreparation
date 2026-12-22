import { ExternalLink } from 'lucide-react';
import {
  ANSWER_CALIBRATION,
  HIDDEN_ROUNDS,
  JOB_STRATEGY,
  MOCK_LOOP_WEEK12,
  RESOURCE_GROUPS,
} from '../data/strategyData';
import type { WeeklyGateScore } from '../hooks/usePrepStore';

interface StrategyViewProps {
  activeWeek: number;
  weeklyScores: Record<number, WeeklyGateScore>;
  onUpdateScore: (week: number, score: WeeklyGateScore) => void;
}

export function StrategyView({
  activeWeek,
  weeklyScores,
  onUpdateScore,
}: StrategyViewProps) {
  const currentScore = weeklyScores[activeWeek] ?? {
    dsa: 0,
    capstone: 0,
    design: 0,
    oral: 0,
  };
  const total =
    currentScore.dsa +
    currentScore.capstone +
    currentScore.design +
    currentScore.oral;
  const passed = total >= 75;

  const updateField = (field: keyof WeeklyGateScore, max: number, raw: string) => {
    const val = Math.max(0, Math.min(max, Number(raw) || 0));
    onUpdateScore(activeWeek, { ...currentScore, [field]: val });
  };

  return (
    <div className="space-y-6 sm:space-y-8 animate-enter min-w-0">
      <div className="min-w-0">
        <h1
          className="text-[22px] sm:text-[28px] font-medium tracking-[-0.02em] text-balance"
          style={{ color: 'var(--text-primary)', lineHeight: 1.15 }}
        >
          Evaluation, resources &amp; ₹25 LPA+ job strategy
        </h1>
        <p className="text-[13px] sm:text-[14px] mt-1.5 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          Weekly gatekeeping rubric, answer calibration, curated docs, and India referral playbook
        </p>
      </div>

      <div
        className="min-w-0 rounded-[16px] p-4 sm:p-5 md:p-6 border"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-hairline)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 mb-4">
          <div className="min-w-0">
            <h2 className="text-[15px] font-medium tabular-nums" style={{ color: 'var(--text-primary)' }}>
              Week {String(activeWeek).padStart(2, '0')} Sunday gate scorecard
            </h2>
            <p className="text-[13px] mt-0.5 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              Score ≥ 75 required before advancing; 60–74 triggers a Mon–Tue repair sprint
            </p>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
            <span
              className="text-[24px] sm:text-[28px] font-medium font-mono tabular-nums"
              style={{ color: passed ? 'var(--positive)' : 'var(--text-primary)' }}
            >
              {total}/100
            </span>
            <span
              className="font-mono text-[12px] px-2.5 py-1 rounded-[6px] border whitespace-nowrap"
              style={{
                backgroundColor: passed ? 'var(--positive-soft)' : 'var(--bg-raised)',
                borderColor: passed ? 'var(--positive)' : 'var(--border-strong)',
                color: passed ? 'var(--positive)' : 'var(--text-secondary)',
              }}
            >
              {total === 0 ? 'Unscored' : passed ? 'Gate passed' : 'Repair needed'}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {[
            { key: 'dsa' as const, label: 'Timed DSA (2 Mediums / 45m)', max: 30 },
            { key: 'capstone' as const, label: 'VaultFlow build & tests', max: 30 },
            { key: 'design' as const, label: 'LLD / HLD whiteboard', max: 25 },
            { key: 'oral' as const, label: 'Internals oral defense', max: 15 },
          ].map((pillar) => (
            <label
              key={pillar.key}
              className="block rounded-[10px] p-3.5 border"
              style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-hairline)' }}
            >
              <div className="flex items-start justify-between gap-2 text-[12px] mb-2">
                <span className="leading-snug" style={{ color: 'var(--text-secondary)' }}>
                  {pillar.label}
                </span>
                <span className="font-mono tabular-nums shrink-0" style={{ color: 'var(--text-muted)' }}>
                  /{pillar.max}
                </span>
              </div>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                max={pillar.max}
                value={currentScore[pillar.key]}
                onChange={(e) => updateField(pillar.key, pillar.max, e.target.value)}
                className="w-full h-11 sm:h-10 px-3 rounded-[8px] border font-mono text-[14px] tabular-nums outline-none transition-[border-color,background-color] ease-unslop duration-150 focus:border-[var(--accent)]"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              />
            </label>
          ))}
        </div>
      </div>

      <div
        className="min-w-0 rounded-[16px] border overflow-hidden"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-hairline)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div className="px-4 sm:px-5 md:px-6 py-4 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
          <h2 className="text-[15px] font-medium text-balance" style={{ color: 'var(--text-primary)' }}>
            Fresher vs ₹25 LPA+ interview answer calibration
          </h2>
        </div>

        {/* Mobile stacked cards */}
        <div className="md:hidden divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
          {ANSWER_CALIBRATION.map((row) => (
            <div key={row.dimension} className="p-4 space-y-2.5" style={{ borderColor: 'var(--border-hairline)' }}>
              <div className="text-[14px] font-medium" style={{ color: 'var(--text-primary)' }}>
                {row.dimension}
              </div>
              <div className="rounded-[8px] p-2.5 border" style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-hairline)' }}>
                <div className="text-[11px] font-mono mb-0.5" style={{ color: 'var(--text-muted)' }}>
                  Fresher / ₹6–10 LPA
                </div>
                <p className="text-[12px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {row.fresher}
                </p>
              </div>
              <div className="rounded-[8px] p-2.5 border" style={{ backgroundColor: 'var(--bg-raised)', borderColor: 'var(--border-hairline)' }}>
                <div className="text-[11px] font-mono mb-0.5" style={{ color: 'var(--accent)' }}>
                  Target ₹25 LPA+ engineer
                </div>
                <p className="text-[13px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {row.target25L}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b text-[12px]" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-2.5 px-5 font-medium">Dimension</th>
                <th className="py-2.5 px-4 font-medium">Fresher / ₹6–10 LPA</th>
                <th className="py-2.5 px-5 font-medium">Target ₹25 LPA+ engineer</th>
              </tr>
            </thead>
            <tbody className="divide-y text-[13px]" style={{ borderColor: 'var(--border-hairline)' }}>
              {ANSWER_CALIBRATION.map((row) => (
                <tr key={row.dimension} style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-3.5 px-5 font-medium whitespace-nowrap align-top" style={{ color: 'var(--text-primary)' }}>
                    {row.dimension}
                  </td>
                  <td className="py-3.5 px-4 align-top" style={{ color: 'var(--text-muted)' }}>
                    {row.fresher}
                  </td>
                  <td className="py-3.5 px-5 align-top leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {row.target25L}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        <div
          className="min-w-0 rounded-[16px] p-4 sm:p-5 md:p-6 border space-y-3"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-hairline)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <h2 className="text-[15px] font-medium" style={{ color: 'var(--text-primary)' }}>
            Hidden ₹25 LPA+ filter rounds
          </h2>
          {HIDDEN_ROUNDS.map((r) => (
            <div
              key={r.title}
              className="rounded-[10px] p-3 sm:p-3.5 border"
              style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-hairline)' }}
            >
              <div className="text-[13px] font-medium" style={{ color: 'var(--text-primary)' }}>
                {r.title}
              </div>
              <div className="text-[12px] font-mono mt-0.5 break-words" style={{ color: 'var(--accent)' }}>
                {r.companies}
              </div>
              <p className="text-[13px] mt-1 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {r.whatMatters}
              </p>
            </div>
          ))}
        </div>

        <div
          className="min-w-0 rounded-[16px] p-4 sm:p-5 md:p-6 border space-y-3"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-hairline)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <h2 className="text-[15px] font-medium" style={{ color: 'var(--text-primary)' }}>
            Week 12 full-loop mock schedule
          </h2>
          {MOCK_LOOP_WEEK12.map((m) => (
            <div
              key={m.round}
              className="rounded-[10px] p-3 sm:p-3.5 border"
              style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-hairline)' }}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                <span className="text-[13px] font-medium" style={{ color: 'var(--text-primary)' }}>
                  {m.round}: {m.title}
                </span>
                <span className="font-mono text-[11px] tabular-nums shrink-0" style={{ color: 'var(--text-muted)' }}>
                  {m.duration}
                </span>
              </div>
              <p className="text-[12px] mt-1 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {m.criteria}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="min-w-0">
        <h2 className="text-[16px] font-medium mb-3" style={{ color: 'var(--text-primary)' }}>
          High-signal official docs &amp; engineering blogs
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {RESOURCE_GROUPS.map((group) => (
            <div
              key={group.domain}
              className="min-w-0 rounded-[14px] p-4 sm:p-5 border"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-hairline)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <div className="text-[14px] font-medium mb-3" style={{ color: 'var(--text-primary)' }}>
                {group.domain}
              </div>
              <div className="space-y-2.5">
                {group.items.map((item) => (
                  <a
                    key={item.title}
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="min-h-[44px] flex flex-col justify-center rounded-[8px] px-3 py-2.5 border transition-[background-color,border-color,transform] ease-unslop duration-150 active:scale-[0.98] hover:bg-[var(--bg-raised)]"
                    style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-hairline)' }}
                  >
                    <div className="flex items-center justify-between gap-2 text-[13px] font-medium" style={{ color: 'var(--accent)' }}>
                      <span className="min-w-0 break-words">{item.title}</span>
                      <ExternalLink size={13} strokeWidth={1.5} className="shrink-0" />
                    </div>
                    <div className="text-[12px] mt-0.5 leading-snug" style={{ color: 'var(--text-secondary)' }}>
                      {item.note}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        className="min-w-0 rounded-[16px] p-4 sm:p-5 md:p-6 border space-y-5"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-hairline)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <h2 className="text-[15px] font-medium text-balance" style={{ color: 'var(--text-primary)' }}>
          India ₹25 LPA+ target companies &amp; resume bullets
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="min-w-0">
            <div className="text-[12px] font-mono mb-2" style={{ color: 'var(--accent)' }}>
              Tier A (₹28–45+ LPA TC)
            </div>
            <div className="flex flex-nowrap overflow-x-auto pb-1 md:flex-wrap md:overflow-visible md:pb-0 gap-1.5 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
              {JOB_STRATEGY.tierA.map((c) => (
                <span
                  key={c}
                  className="shrink-0 whitespace-nowrap px-2.5 py-1.5 rounded-[6px] text-[12px] border"
                  style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-hairline)', color: 'var(--text-primary)' }}
                >
                  {c}
                </span>
              ))}
            </div>
          </div>

          <div className="min-w-0">
            <div className="text-[12px] font-mono mb-2" style={{ color: 'var(--text-muted)' }}>
              Tier B (₹22–32 LPA Base / Global Remote)
            </div>
            <div className="flex flex-nowrap overflow-x-auto pb-1 md:flex-wrap md:overflow-visible md:pb-0 gap-1.5 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
              {JOB_STRATEGY.tierB.map((c) => (
                <span
                  key={c}
                  className="shrink-0 whitespace-nowrap px-2.5 py-1.5 rounded-[6px] text-[12px] border"
                  style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-4 border-t space-y-2" style={{ borderColor: 'var(--border-hairline)' }}>
          <div className="text-[13px] font-medium" style={{ color: 'var(--text-primary)' }}>
            Metrics-backed resume bullets (VaultFlow)
          </div>
          {JOB_STRATEGY.resumeBullets.map((b, i) => (
            <div
              key={i}
              className="rounded-[8px] px-3 py-2.5 sm:px-3.5 border text-[13px] leading-relaxed break-words"
              style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}
            >
              {b}
            </div>
          ))}
        </div>

        <div className="pt-2 space-y-1.5 text-[13px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          {JOB_STRATEGY.outreachRules.map((r, i) => (
            <div key={i} className="break-words">• {r}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
