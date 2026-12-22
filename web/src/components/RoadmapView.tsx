import { useState } from 'react';
import { Check, ChevronDown, ChevronRight, Code2, Cpu, ShieldCheck, Target } from 'lucide-react';
import { getAiBlockForRoadmapDay } from '../data/aiEngineeringData';
import { DSA_PROBLEMS } from '../data/dsaPlaybookData';
import type { DsaStatus } from '../data/types';
import { WEEKS_DATA } from '../data/weeksData';

interface RoadmapViewProps {
  activeWeek: number;
  onSelectWeek: (week: number) => void;
  completedDays: Record<string, boolean>;
  onToggleDay: (dayId: string) => void;
  completedMilestones: Record<number, boolean>;
  onToggleMilestone: (week: number) => void;
  dsaStatus: Record<string, DsaStatus>;
  onCycleDsa: (id: string) => void;
}

export function RoadmapView({
  activeWeek,
  onSelectWeek,
  completedDays,
  onToggleDay,
  completedMilestones,
  onToggleMilestone,
  dsaStatus,
  onCycleDsa,
}: RoadmapViewProps) {
  const [openAnswers, setOpenAnswers] = useState<Record<number, boolean>>({});
  const week = WEEKS_DATA.find((w) => w.week === activeWeek) ?? WEEKS_DATA[0];

  const daysCompleted = week.dailySchedule.filter((d) => completedDays[d.id]).length;
  const weekDsaObjects = week.dsaTitles.map((title) => {
    const match = DSA_PROBLEMS.find((p) => p.title.toLowerCase() === title.toLowerCase());
    return match ?? null;
  });

  const toggleAnswer = (idx: number) =>
    setOpenAnswers((prev) => ({ ...prev, [idx]: !prev[idx] }));

  return (
    <div className="space-y-5 sm:space-y-6 animate-enter">
      <div className="flex flex-nowrap overflow-x-auto touch-pan-x [-webkit-overflow-scrolling:touch] pb-1.5 -mx-1 px-1 snap-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:flex-wrap md:overflow-visible md:pb-0 md:mx-0 md:px-0 items-center gap-1.5">
        {WEEKS_DATA.map((w) => {
          const selected = w.week === week.week;
          const doneCount = w.dailySchedule.filter((d) => completedDays[d.id]).length;
          return (
            <button
              key={w.code}
              onClick={() => {
                onSelectWeek(w.week);
                setOpenAnswers({});
              }}
              className="shrink-0 snap-start min-h-[40px] md:min-h-0 md:h-9 px-3 rounded-[8px] border font-mono text-[12px] tabular-nums inline-flex items-center gap-2 transition-[background-color,border-color,color,transform] ease-unslop duration-150 active:scale-[0.98]"
              style={{
                backgroundColor: selected ? 'var(--bg-raised)' : 'var(--bg-card)',
                borderColor: selected ? 'var(--accent)' : 'var(--border-hairline)',
                color: selected ? 'var(--text-primary)' : 'var(--text-secondary)',
                boxShadow: selected ? 'var(--highlight-top)' : undefined,
              }}
            >
              <span>{w.code}</span>
              {doneCount === 7 && (
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: 'var(--positive)' }} />
              )}
            </button>
          );
        })}
      </div>

      <div
        className="rounded-[14px] sm:rounded-[16px] p-4 sm:p-5 md:p-6 border"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-hairline)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-start justify-between gap-3 sm:gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] font-mono">
              <span style={{ color: 'var(--accent)' }}>{week.code}</span>
              <span style={{ color: 'var(--text-muted)' }}>·</span>
              <span style={{ color: 'var(--text-secondary)' }}>
                Phase {week.phase}: {week.phaseTitle}
              </span>
              <span style={{ color: 'var(--text-muted)' }}>·</span>
              <span className="tabular-nums" style={{ color: 'var(--text-muted)' }}>
                {daysCompleted}/7 days logged
              </span>
            </div>
            <h1
              className="text-[20px] sm:text-[24px] font-medium tracking-[-0.02em] mt-2 text-balance"
              style={{ color: 'var(--text-primary)', lineHeight: 1.2 }}
            >
              {week.title}
            </h1>
          </div>

          <button
            onClick={() => onToggleMilestone(week.week)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] md:min-h-0 md:h-9 px-3.5 rounded-[8px] border text-[13px] font-medium transition-[background-color,border-color,color,transform] ease-unslop duration-150 active:scale-[0.98] shrink-0"
            style={{
              backgroundColor: completedMilestones[week.week] ? 'var(--positive-soft)' : 'var(--bg-raised)',
              borderColor: completedMilestones[week.week] ? 'var(--positive)' : 'var(--border-strong)',
              color: completedMilestones[week.week] ? 'var(--positive)' : 'var(--text-primary)',
            }}
          >
            <Check size={15} strokeWidth={1.5} />
            <span>{completedMilestones[week.week] ? 'Milestone complete' : 'Mark milestone done'}</span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 sm:gap-3 mt-4 sm:mt-5 pt-3.5 sm:pt-4 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
          <div className="text-[12px]">
            <span style={{ color: 'var(--text-muted)' }}>Fundamentals </span>
            <span className="font-mono tabular-nums" style={{ color: 'var(--text-primary)' }}>{week.focusHours.fundamentals}h</span>
          </div>
          <div className="text-[12px]">
            <span style={{ color: 'var(--text-muted)' }}>Capstone </span>
            <span className="font-mono tabular-nums" style={{ color: 'var(--text-primary)' }}>{week.focusHours.capstone}h</span>
          </div>
          <div className="text-[12px]">
            <span style={{ color: 'var(--text-muted)' }}>DSA &amp; Design </span>
            <span className="font-mono tabular-nums" style={{ color: 'var(--text-primary)' }}>{week.focusHours.practice}h</span>
          </div>
          <div className="text-[12px]">
            <span style={{ color: 'var(--text-muted)' }}>Assessment </span>
            <span className="font-mono tabular-nums" style={{ color: 'var(--text-primary)' }}>{week.focusHours.assessment}h</span>
          </div>
          <div className="text-[12px]">
            <span style={{ color: 'var(--text-muted)' }}>AI + MCP </span>
            <span className="font-mono tabular-nums" style={{ color: 'var(--accent)' }}>7h</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        <div
          className="rounded-[14px] sm:rounded-[16px] p-4 sm:p-5 border"
          style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-hairline)' }}
        >
          <div className="flex items-center gap-2 mb-3">
            <Target size={16} strokeWidth={1.5} style={{ color: 'var(--text-muted)' }} />
            <h2 className="text-[15px] font-medium" style={{ color: 'var(--text-primary)' }}>
              Learning objectives
            </h2>
          </div>
          <ul className="space-y-2.5 text-[13px]" style={{ color: 'var(--text-secondary)' }}>
            {week.learningObjectives.map((obj, idx) => (
              <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                <span className="font-mono text-[11px] pt-0.5 tabular-nums shrink-0" style={{ color: 'var(--accent)' }}>
                  0{idx + 1}
                </span>
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>

        <div
          className="rounded-[14px] sm:rounded-[16px] p-4 sm:p-5 border"
          style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-hairline)' }}
        >
          <div className="flex items-center gap-2 mb-3">
            <Cpu size={16} strokeWidth={1.5} style={{ color: 'var(--text-muted)' }} />
            <h2 className="text-[15px] font-medium" style={{ color: 'var(--text-primary)' }}>
              Topics to master
            </h2>
          </div>
          <div className="space-y-3">
            {week.topics.map((group) => (
              <div key={group.area}>
                <div className="text-[12px] font-medium mb-1.5" style={{ color: 'var(--text-primary)' }}>
                  {group.area}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-[6px] text-[12px] border"
                      style={{
                        backgroundColor: 'var(--bg-raised)',
                        borderColor: 'var(--border-hairline)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        className="rounded-[14px] sm:rounded-[16px] border overflow-hidden"
        style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-hairline)' }}
      >
        <div className="px-4 sm:px-5 py-3.5 sm:py-4 border-b flex flex-wrap items-start sm:items-center justify-between gap-2" style={{ borderColor: 'var(--border-hairline)' }}>
          <div>
            <h2 className="text-[15px] font-medium" style={{ color: 'var(--text-primary)' }}>
              Daily execution schedule (42 hours)
            </h2>
            <p className="text-[12px] sm:text-[13px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
              35h core + 7h AI + MCP · Tap any day row to log completion
            </p>
          </div>
          <span className="font-mono text-[12px] tabular-nums shrink-0" style={{ color: 'var(--text-secondary)' }}>
            {daysCompleted} / 7 completed
          </span>
        </div>

        <div className="divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
          {week.dailySchedule.map((day, dIdx) => {
            const done = Boolean(completedDays[day.id]);
            const aiBlock = getAiBlockForRoadmapDay(week.week, dIdx);
            return (
              <button
                key={day.id}
                onClick={() => onToggleDay(day.id)}
                className="w-full text-left px-4 sm:px-5 py-3.5 min-h-[44px] flex flex-col md:flex-row md:items-center gap-3 transition-[background-color,transform] ease-unslop duration-150 hover:bg-[var(--bg-raised)] active:scale-[0.995]"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <div className="flex items-center gap-3 md:w-[116px] shrink-0">
                  <span
                    className="w-5 h-5 rounded-[6px] border flex items-center justify-center shrink-0 transition-[background-color,border-color] ease-unslop duration-150"
                    style={{
                      backgroundColor: done ? 'var(--positive)' : 'transparent',
                      borderColor: done ? 'var(--positive)' : 'var(--border-strong)',
                      color: '#141415',
                    }}
                  >
                    {done && <Check size={13} strokeWidth={2} />}
                  </span>
                  <span className="font-mono text-[13px] font-medium" style={{ color: 'var(--text-primary)' }}>
                    {day.day}
                  </span>
                  <span className="font-mono text-[12px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
                    {day.hours + 1}h
                  </span>
                </div>

                <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2 sm:gap-2.5">
                  {day.blocks.map((block, bIdx) => (
                    <div
                      key={bIdx}
                      className="rounded-[8px] px-3 py-2 border"
                      style={{
                        backgroundColor: 'var(--bg-page)',
                        borderColor: 'var(--border-hairline)',
                        opacity: done ? 0.65 : 1,
                      }}
                    >
                      <div className="flex items-center justify-between text-[11px] font-mono mb-0.5">
                        <span style={{ color: 'var(--accent)' }}>{block.label}</span>
                        <span className="tabular-nums" style={{ color: 'var(--text-muted)' }}>{block.duration}</span>
                      </div>
                      <div className="text-[12px] leading-snug" style={{ color: 'var(--text-secondary)' }}>
                        {block.detail}
                      </div>
                    </div>
                  ))}
                  <div
                    className="rounded-[8px] px-3 py-2 border"
                    style={{
                      backgroundColor: 'var(--bg-page)',
                      borderColor: 'var(--border-hairline)',
                      opacity: done ? 0.65 : 1,
                    }}
                  >
                    <div className="flex items-center justify-between text-[11px] font-mono mb-0.5">
                      <span style={{ color: 'var(--accent)' }}>
                        {aiBlock.isBonus ? `AI Bonus · D${aiBlock.day}` : `AI + MCP · D${aiBlock.day}`}
                      </span>
                      <span className="tabular-nums" style={{ color: 'var(--text-muted)' }}>1.0h</span>
                    </div>
                    <div className="text-[12px] font-medium leading-snug" style={{ color: 'var(--text-primary)' }}>
                      {aiBlock.title}
                    </div>
                    <div className="text-[11px] leading-snug mt-0.5" style={{ color: 'var(--text-muted)' }}>
                      {aiBlock.subtopics.join(', ')}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        <div
          className="rounded-[14px] sm:rounded-[16px] p-4 sm:p-5 border"
          style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-hairline)' }}
        >
          <div className="text-[12px] font-mono mb-1.5" style={{ color: 'var(--accent)' }}>
            VaultFlow milestone
          </div>
          <p className="text-[13px] leading-relaxed" style={{ color: 'var(--text-primary)' }}>
            {week.capstoneMilestone}
          </p>
        </div>

        <div
          className="rounded-[14px] sm:rounded-[16px] p-4 sm:p-5 border"
          style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-hairline)' }}
        >
          <div className="text-[12px] font-mono mb-1.5" style={{ color: 'var(--text-muted)' }}>
            Practical coding assignments
          </div>
          <ul className="space-y-2 text-[13px]" style={{ color: 'var(--text-secondary)' }}>
            {week.assignments.map((a, i) => (
              <li key={i} className="leading-relaxed">
                • {a}
              </li>
            ))}
          </ul>
        </div>

        <div
          className="rounded-[14px] sm:rounded-[16px] p-4 sm:p-5 border"
          style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-hairline)' }}
        >
          <div className="text-[12px] font-mono mb-1.5" style={{ color: 'var(--text-muted)' }}>
            {week.designExercise.kind} workshop
          </div>
          <p className="text-[13px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {week.designExercise.summary}
          </p>
        </div>
      </div>

      <div
        className="rounded-[14px] sm:rounded-[16px] p-4 sm:p-5 border"
        style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-hairline)' }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-3 mb-3">
          <div className="flex items-center gap-2">
            <Code2 size={16} strokeWidth={1.5} style={{ color: 'var(--text-muted)' }} />
            <h2 className="text-[15px] font-medium" style={{ color: 'var(--text-primary)' }}>
              Week {week.week} DSA problem set
            </h2>
          </div>
          <span className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
            Tap to cycle status (Todo · Solved · Review)
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {week.dsaTitles.map((title, idx) => {
            const p = weekDsaObjects[idx];
            const id = p?.id ?? `w${week.week}-dsa-${idx}`;
            const status = dsaStatus[id] ?? 'todo';
            const statusColor =
              status === 'solved'
                ? 'var(--positive)'
                : status === 'review'
                  ? 'var(--warning)'
                  : 'var(--text-muted)';

            return (
              <button
                key={id}
                onClick={() => onCycleDsa(id)}
                className="min-h-[48px] md:min-h-[44px] flex items-center justify-between gap-2 px-3 py-2.5 rounded-[8px] border text-left transition-[background-color,border-color,transform] ease-unslop duration-150 hover:bg-[var(--bg-raised)] active:scale-[0.98]"
                style={{
                  backgroundColor: 'var(--bg-page)',
                  borderColor: status === 'solved' ? 'var(--positive)' : 'var(--border-hairline)',
                }}
              >
                <div className="min-w-0">
                  <div className="text-[13px] truncate" style={{ color: 'var(--text-primary)' }}>
                    {title}
                  </div>
                  {p && (
                    <div className="text-[11px] font-mono tabular-nums" style={{ color: 'var(--text-muted)' }}>
                      {p.difficulty} · {p.targetMinutes}m
                    </div>
                  )}
                </div>
                <span className="font-mono text-[11px] shrink-0 capitalize" style={{ color: statusColor }}>
                  {status}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        <div
          className="lg:col-span-2 rounded-[14px] sm:rounded-[16px] p-4 sm:p-5 border"
          style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-hairline)' }}
        >
          <h2 className="text-[15px] font-medium mb-3" style={{ color: 'var(--text-primary)' }}>
            Interview oral defense questions
          </h2>
          <div className="space-y-2.5">
            {week.interviewQuestions.map((iq, idx) => {
              const isOpen = Boolean(openAnswers[idx]);
              return (
                <div
                  key={idx}
                  className="rounded-[10px] border overflow-hidden"
                  style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-hairline)' }}
                >
                  <button
                    onClick={() => toggleAnswer(idx)}
                    className="w-full px-3.5 py-3 min-h-[44px] flex items-start justify-between gap-3 text-left transition-[background-color,transform] ease-unslop duration-150 hover:bg-[var(--bg-raised)] active:scale-[0.99]"
                  >
                    <span className="text-[13px] font-medium" style={{ color: 'var(--text-primary)' }}>
                      {iq.question}
                    </span>
                    {isOpen ? (
                      <ChevronDown size={16} strokeWidth={1.5} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                    ) : (
                      <ChevronRight size={16} strokeWidth={1.5} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-3.5 pb-3 pt-2 text-[13px] border-t leading-relaxed" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}>
                      {iq.seniorGuidance}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div
          className="rounded-[14px] sm:rounded-[16px] p-4 sm:p-5 border space-y-4"
          style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-hairline)' }}
        >
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <ShieldCheck size={16} strokeWidth={1.5} style={{ color: 'var(--accent)' }} />
              <h3 className="text-[14px] font-medium" style={{ color: 'var(--text-primary)' }}>
                Sunday gate pass criteria
              </h3>
            </div>
            <p className="text-[13px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {week.weeklyAssessment}
            </p>
          </div>
          <div className="pt-3 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
            <div className="text-[12px] font-mono mb-1" style={{ color: 'var(--positive)' }}>
              Expected outcome
            </div>
            <p className="text-[13px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {week.expectedOutcome}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
