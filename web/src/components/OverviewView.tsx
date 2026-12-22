import { ArrowRight } from 'lucide-react';
import { ALL_AI_DAYS } from '../data/aiEngineeringData';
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
  completedAiDays: Record<string, boolean>;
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
  completedAiDays,
  onSelectWeek,
  onNavigate,
}: OverviewViewProps) {
  const solvedCount = DSA_PROBLEMS.filter((p) => dsaStatus[p.id] === 'solved').length;
  const milestonesDone = Object.values(completedMilestones).filter(Boolean).length;
  const aiDaysDone = ALL_AI_DAYS.filter((d) => completedAiDays[d.id]).length;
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
    <div className="space-y-6 sm:space-y-8 animate-enter">
      <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-end justify-between gap-3 sm:gap-4">
        <div className="min-w-0">
          <h1
            className="text-[22px] sm:text-[28px] font-medium tracking-[-0.02em] text-balance"
            style={{ color: 'var(--text-primary)', lineHeight: 1.15 }}
          >
            12-week engineering &amp; ₹25 LPA+ roadmap
          </h1>
          <p className="text-[13px] sm:text-[14px] mt-1.5" style={{ color: 'var(--text-secondary)' }}>
            Fundamentals-first runtime depth, one production capstone (VaultFlow), and timed interview readiness
          </p>
        </div>
        <button
          onClick={() => onNavigate('roadmap', activeWeek)}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] md:min-h-0 md:h-9 px-4 rounded-[8px] text-[13px] font-medium transition-[opacity,transform] ease-unslop duration-150 hover:opacity-90 active:scale-[0.98] shrink-0"
          style={{
            backgroundColor: 'var(--btn-primary-bg)',
            color: 'var(--btn-primary-fg)',
          }}
        >
          <span>Open Week {String(activeWeek).padStart(2, '0')}</span>
          <ArrowRight size={15} strokeWidth={1.5} />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
        {statCards.map((card) => (
          <button
            key={card.label}
            onClick={card.onClick}
            className="text-left rounded-[12px] p-4 sm:p-5 border transition-[background-color,transform] ease-unslop duration-150 hover:bg-[var(--bg-raised)] active:scale-[0.98]"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-hairline)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <div className="text-[13px]" style={{ color: 'var(--text-secondary)' }}>
              {card.label}
            </div>
            <div className="text-[24px] sm:text-[28px] font-medium tabular-nums mt-1.5 sm:mt-2 leading-none" style={{ color: 'var(--text-primary)' }}>
              {card.value}
            </div>
            <div className="text-[12px] mt-2 sm:mt-2.5 font-mono" style={{ color: 'var(--text-muted)' }}>
              {card.meta}
            </div>
          </button>
        ))}
      </div>

      {/* Extra +1h/day AI Engineering Track Banner */}
      <button
        onClick={() => onNavigate('ai')}
        className="w-full text-left rounded-[12px] p-4 sm:px-5 sm:py-4 border flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 transition-[background-color,transform] ease-unslop duration-150 hover:bg-[var(--bg-raised)] active:scale-[0.98]"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-hairline)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-[12px] font-mono">
            <span style={{ color: 'var(--accent)' }}>+1 hour / day</span>
            <span style={{ color: 'var(--text-muted)' }}>·</span>
            <span style={{ color: 'var(--text-secondary)' }}>60-day track</span>
          </div>
          <div className="text-[15px] font-medium mt-1" style={{ color: 'var(--text-primary)' }}>
            AI Engineering + MCP Roadmap
          </div>
          <p className="text-[13px] mt-0.5 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            LLMs, embeddings, pgvector, RAG, agents, LangGraph, MCP servers, AI coding tools &amp; 2 production projects
          </p>
        </div>
        <div
          className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto pt-2.5 sm:pt-0 border-t sm:border-t-0 shrink-0"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <div className="text-left sm:text-right">
            <div className="text-[20px] font-medium tabular-nums leading-none" style={{ color: 'var(--text-primary)' }}>
              {aiDaysDone} / {ALL_AI_DAYS.length}
            </div>
            <div className="text-[11px] font-mono mt-1" style={{ color: 'var(--text-muted)' }}>
              days completed
            </div>
          </div>
          <ArrowRight size={16} strokeWidth={1.5} style={{ color: 'var(--text-muted)' }} />
        </div>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 items-start">
        <div className="lg:col-span-2 min-w-0">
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
          className="rounded-[14px] sm:rounded-[16px] p-4 sm:p-5 border min-w-0"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-hairline)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <h2 className="text-[15px] font-medium" style={{ color: 'var(--text-primary)' }}>
            7 critical ₹25 LPA+ skill gaps
          </h2>
          <p className="text-[12px] sm:text-[13px] mt-0.5 mb-4" style={{ color: 'var(--text-muted)' }}>
            Where Indian product loops filter out basic CRUD devs
          </p>
          <div className="divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
            {SKILL_GAPS.map((gap, index) => (
              <div
                key={gap.id}
                className="py-2.5 first:pt-0 last:pb-0 flex items-start gap-3"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <span className="font-mono text-[12px] tabular-nums pt-0.5 shrink-0" style={{ color: 'var(--text-muted)' }}>
                  0{index + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[13px] font-medium" style={{ color: 'var(--text-primary)' }}>
                      {gap.title}
                    </span>
                    <span
                      className="font-mono text-[11px] shrink-0"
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
        <h2 className="text-[15px] sm:text-[16px] font-medium mb-3" style={{ color: 'var(--text-primary)' }}>
          Four-phase progression
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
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
        className="rounded-[14px] sm:rounded-[16px] border overflow-hidden"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-hairline)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div className="px-4 sm:px-5 py-3.5 sm:py-4 border-b flex flex-wrap items-baseline justify-between gap-2" style={{ borderColor: 'var(--border-hairline)' }}>
          <div>
            <h2 className="text-[15px] font-medium" style={{ color: 'var(--text-primary)' }}>
              Standard 35h + 7h AI weekly timetable
            </h2>
            <p className="text-[12px] sm:text-[13px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
              20h weekdays + 15h weekends core prep · +1h/day AI Engineering &amp; MCP (60-day track)
            </p>
          </div>
          <div className="font-mono text-[11px] sm:text-[12px]" style={{ color: 'var(--text-secondary)' }}>
            25% Theory · 35% Capstone · 30% Practice · 10% Gate
          </div>
        </div>
        <div className="overflow-x-auto touch-pan-x [-webkit-overflow-scrolling:touch]">
          <table className="w-full min-w-[600px] text-left border-collapse">
            <thead>
              <tr className="border-b text-[12px]" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-2.5 px-4 sm:px-5 font-medium">Schedule block</th>
                <th className="py-2.5 px-3 sm:px-4 font-medium">Duration</th>
                <th className="py-2.5 px-3 sm:px-4 font-medium">Focus</th>
                <th className="py-2.5 px-4 sm:px-5 font-medium">Execution protocol</th>
              </tr>
            </thead>
            <tbody className="divide-y text-[13px]" style={{ borderColor: 'var(--border-hairline)' }}>
              {WEEKLY_TIMETABLE.map((row) => (
                <tr key={row.slot} style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-3 px-4 sm:px-5 font-mono text-[12px] whitespace-nowrap" style={{ color: 'var(--text-primary)' }}>
                    {row.slot}
                  </td>
                  <td className="py-3 px-3 sm:px-4 font-mono text-[12px] tabular-nums whitespace-nowrap" style={{ color: 'var(--accent)' }}>
                    {row.duration}
                  </td>
                  <td className="py-3 px-3 sm:px-4 font-medium whitespace-nowrap" style={{ color: 'var(--text-primary)' }}>
                    {row.focus}
                  </td>
                  <td className="py-3 px-4 sm:px-5" style={{ color: 'var(--text-secondary)' }}>
                    {row.details}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div
        className="rounded-[14px] sm:rounded-[16px] border overflow-hidden"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-hairline)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div className="px-4 sm:px-5 py-3.5 sm:py-4 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
          <h2 className="text-[15px] font-medium" style={{ color: 'var(--text-primary)' }}>
            Skills &amp; target proficiency matrix
          </h2>
          <p className="text-[12px] sm:text-[13px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
            L1 Aware · L2 Tutorial fluent · L3 Production fluent · L4 Deep internals &amp; trade-off defense
          </p>
        </div>
        <div className="overflow-x-auto touch-pan-x [-webkit-overflow-scrolling:touch]">
          <table className="w-full min-w-[680px] text-left border-collapse">
            <thead>
              <tr className="border-b text-[12px]" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-2.5 px-4 sm:px-5 font-medium">Domain</th>
                <th className="py-2.5 px-3 sm:px-4 font-medium">Core &amp; ₹25 LPA+ skills</th>
                <th className="py-2.5 px-3 sm:px-4 font-medium">Now</th>
                <th className="py-2.5 px-3 sm:px-4 font-medium">Target</th>
                <th className="py-2.5 px-4 sm:px-5 font-medium">Verification bar</th>
              </tr>
            </thead>
            <tbody className="divide-y text-[13px]" style={{ borderColor: 'var(--border-hairline)' }}>
              {SKILL_MATRIX.map((row) => (
                <tr key={row.id} style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-3 px-4 sm:px-5 font-medium whitespace-nowrap" style={{ color: 'var(--text-primary)' }}>
                    {row.domain}
                  </td>
                  <td className="py-3 px-3 sm:px-4" style={{ color: 'var(--text-secondary)' }}>
                    {row.skills}
                  </td>
                  <td className="py-3 px-3 sm:px-4 font-mono text-[12px] whitespace-nowrap" style={{ color: 'var(--text-muted)' }}>
                    {row.current}
                  </td>
                  <td className="py-3 px-3 sm:px-4 font-mono text-[12px] font-medium whitespace-nowrap" style={{ color: 'var(--positive)' }}>
                    {row.target}
                  </td>
                  <td className="py-3 px-4 sm:px-5" style={{ color: 'var(--text-secondary)' }}>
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
