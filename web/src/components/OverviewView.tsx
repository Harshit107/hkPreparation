import { ArrowRight } from 'lucide-react';
import { DSA_PROBLEMS } from '../data/dsaPlaybookData';
import { PHASE_DEFINITIONS, SKILL_GAPS, SKILL_MATRIX, WEEKLY_TIMETABLE } from '../data/overviewData';
import type { DsaStatus, NavSection } from '../data/types';
import { WEEKS_DATA } from '../data/weeksData';
import { AllocationChart } from './AllocationChart';

interface OverviewViewProps {
  activeWeek: number;
  dsaStatus: Record<string, DsaStatus>;
  completedDays: Record<string, boolean>;
  completedMilestones: Record<number, boolean>;
  completedLld: Record<string, boolean>;
  completedHld: Record<string, boolean>;
  completedMc: Record<string, boolean>;
  onSelectWeek: (week: number) => void;
  onNavigate: (section: NavSection, week?: number) => void;
}

export function OverviewView({
  activeWeek,
  dsaStatus,
  completedDays,
  completedMilestones,
  completedLld,
  completedHld,
  completedMc,
  onSelectWeek,
  onNavigate,
}: OverviewViewProps) {
  const solvedCount = DSA_PROBLEMS.filter((p) => dsaStatus[p.id] === 'solved').length;
  const milestonesDone = Object.values(completedMilestones).filter(Boolean).length;
  const designDone =
    Object.values(completedLld).filter(Boolean).length +
    Object.values(completedHld).filter(Boolean).length +
    Object.values(completedMc).filter(Boolean).length;

  const totalHoursLogged = WEEKS_DATA.reduce(
    (sum, w) =>
      sum +
      w.dailySchedule.reduce(
        (dSum, d) => (completedDays[d.id] ? dSum + d.hours : dSum),
        0,
      ),
    0,
  );

  const statCards = [
    {
      label: 'Hours logged',
      value: `${totalHoursLogged} / 420h`,
      meta: '35 hrs/week across 12 weeks',
      onClick: () => onNavigate('roadmap', activeWeek),
    },
    {
      label: 'DSA problems solved',
      value: `${solvedCount} / ${DSA_PROBLEMS.length}`,
      meta: '9 patterns · target <25m Medium',
      onClick: () => onNavigate('dsa'),
    },
    {
      label: 'VaultFlow milestones',
      value: `${milestonesDone} / 12`,
      meta: '1 production system on AWS',
      onClick: () => onNavigate('capstone'),
    },
    {
      label: 'LLD, HLD & UI drills',
      value: `${designDone} / 28`,
      meta: '12 LLD · 10 HLD · 6 Machine Coding',
      onClick: () => onNavigate('design'),
    },
  ];

  return (
    <div className="space-y-8 animate-enter">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-medium tracking-[-0.02em]" style={{ color: 'var(--text-primary)', lineHeight: 1.15 }}>
            12-week engineering &amp; ₹25 LPA+ roadmap
          </h1>
          <p className="text-[14px] mt-1.5" style={{ color: 'var(--text-secondary)' }}>
            Fundamentals-first runtime depth, one production capstone (VaultFlow), and timed interview readiness
          </p>
        </div>
        <button
          onClick={() => onNavigate('roadmap', activeWeek)}
          className="inline-flex items-center gap-2 h-9 px-4 rounded-[8px] text-[13px] font-medium transition-opacity ease-unslop duration-150 hover:opacity-90"
          style={{
            backgroundColor: 'var(--btn-primary-bg)',
            color: 'var(--btn-primary-fg)',
          }}
        >
          <span>Open Week {String(activeWeek).padStart(2, '0')}</span>
          <ArrowRight size={15} strokeWidth={1.5} />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statCards.map((card) => (
          <button
            key={card.label}
            onClick={card.onClick}
            className="text-left rounded-[12px] p-5 border transition-colors ease-unslop duration-150 hover:bg-[var(--bg-raised)]"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-hairline)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <div className="text-[13px]" style={{ color: 'var(--text-secondary)' }}>
              {card.label}
            </div>
            <div className="text-[28px] font-medium tabular-nums mt-2 leading-none" style={{ color: 'var(--text-primary)' }}>
              {card.value}
            </div>
            <div className="text-[12px] mt-2.5 font-mono" style={{ color: 'var(--text-muted)' }}>
              {card.meta}
            </div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-2">
          <AllocationChart
            activeWeek={activeWeek}
            completedDays={completedDays}
            onSelectWeek={(week) => {
              onSelectWeek(week);
              onNavigate('roadmap', week);
            }}
          />
        </div>

        <div
          className="rounded-[16px] p-5 border"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-hairline)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <h2 className="text-[15px] font-medium" style={{ color: 'var(--text-primary)' }}>
            7 critical ₹25 LPA+ skill gaps
          </h2>
          <p className="text-[13px] mt-0.5 mb-4" style={{ color: 'var(--text-muted)' }}>
            Where Indian product loops filter out basic CRUD devs
          </p>
          <div className="divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
            {SKILL_GAPS.map((gap, index) => (
              <div
                key={gap.id}
                className="py-2.5 first:pt-0 last:pb-0 flex items-start gap-3"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <span className="font-mono text-[12px] tabular-nums pt-0.5" style={{ color: 'var(--text-muted)' }}>
                  0{index + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13px] font-medium" style={{ color: 'var(--text-primary)' }}>
                      {gap.title}
                    </span>
                    <span
                      className="font-mono text-[11px]"
                      style={{ color: gap.impact === 'Critical' ? 'var(--accent)' : 'var(--text-muted)' }}
                    >
                      {gap.impact}
                    </span>
                  </div>
                  <p className="text-[12px] mt-0.5 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {gap.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-[16px] font-medium mb-3" style={{ color: 'var(--text-primary)' }}>
          Four-phase progression
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {PHASE_DEFINITIONS.map((p) => (
            <div
              key={p.phase}
              className="rounded-[12px] p-4 border"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-hairline)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <div className="flex items-center justify-between text-[12px] font-mono mb-1.5">
                <span style={{ color: 'var(--accent)' }}>Phase {p.phase}</span>
                <span style={{ color: 'var(--text-muted)' }}>{p.weeks}</span>
              </div>
              <div className="text-[14px] font-medium" style={{ color: 'var(--text-primary)' }}>
                {p.title}
              </div>
              <p className="text-[13px] mt-1.5 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {p.summary}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div
        className="rounded-[16px] border overflow-hidden"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-hairline)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div className="px-5 py-4 border-b flex flex-wrap items-baseline justify-between gap-2" style={{ borderColor: 'var(--border-hairline)' }}>
          <div>
            <h2 className="text-[15px] font-medium" style={{ color: 'var(--text-primary)' }}>
              Standard 35-hour weekly timetable
            </h2>
            <p className="text-[13px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
              20h weekdays (4h/day) + 15h weekends (7.5h/day) · Hard analytical work first
            </p>
          </div>
          <div className="font-mono text-[12px]" style={{ color: 'var(--text-secondary)' }}>
            25% Theory · 35% Capstone · 30% Practice · 10% Gate
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b text-[12px]" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-2.5 px-5 font-medium">Schedule block</th>
                <th className="py-2.5 px-4 font-medium">Duration</th>
                <th className="py-2.5 px-4 font-medium">Focus</th>
                <th className="py-2.5 px-5 font-medium">Execution protocol</th>
              </tr>
            </thead>
            <tbody className="divide-y text-[13px]" style={{ borderColor: 'var(--border-hairline)' }}>
              {WEEKLY_TIMETABLE.map((row) => (
                <tr key={row.slot} style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-3 px-5 font-mono text-[12px] whitespace-nowrap" style={{ color: 'var(--text-primary)' }}>
                    {row.slot}
                  </td>
                  <td className="py-3 px-4 font-mono text-[12px] tabular-nums whitespace-nowrap" style={{ color: 'var(--accent)' }}>
                    {row.duration}
                  </td>
                  <td className="py-3 px-4 font-medium whitespace-nowrap" style={{ color: 'var(--text-primary)' }}>
                    {row.focus}
                  </td>
                  <td className="py-3 px-5" style={{ color: 'var(--text-secondary)' }}>
                    {row.details}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div
        className="rounded-[16px] border overflow-hidden"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-hairline)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div className="px-5 py-4 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
          <h2 className="text-[15px] font-medium" style={{ color: 'var(--text-primary)' }}>
            Skills &amp; target proficiency matrix
          </h2>
          <p className="text-[13px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
            L1 Aware · L2 Tutorial fluent · L3 Production fluent · L4 Deep internals &amp; trade-off defense
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b text-[12px]" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-2.5 px-5 font-medium">Domain</th>
                <th className="py-2.5 px-4 font-medium">Core &amp; ₹25 LPA+ skills</th>
                <th className="py-2.5 px-4 font-medium">Now</th>
                <th className="py-2.5 px-4 font-medium">Target</th>
                <th className="py-2.5 px-5 font-medium">Verification bar</th>
              </tr>
            </thead>
            <tbody className="divide-y text-[13px]" style={{ borderColor: 'var(--border-hairline)' }}>
              {SKILL_MATRIX.map((row) => (
                <tr key={row.id} style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-3 px-5 font-medium whitespace-nowrap" style={{ color: 'var(--text-primary)' }}>
                    {row.domain}
                  </td>
                  <td className="py-3 px-4" style={{ color: 'var(--text-secondary)' }}>
                    {row.skills}
                  </td>
                  <td className="py-3 px-4 font-mono text-[12px] whitespace-nowrap" style={{ color: 'var(--text-muted)' }}>
                    {row.current}
                  </td>
                  <td className="py-3 px-4 font-mono text-[12px] font-medium whitespace-nowrap" style={{ color: 'var(--positive)' }}>
                    {row.target}
                  </td>
                  <td className="py-3 px-5" style={{ color: 'var(--text-secondary)' }}>
                    {row.verification}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
