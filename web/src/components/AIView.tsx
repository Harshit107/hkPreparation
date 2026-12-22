import { useState } from 'react';
import { Check, Clock, Target } from 'lucide-react';
import {
  AI_BONUS_TOPICS,
  AI_TARGET_STATEMENT,
  AI_WEEKS,
  ALL_AI_DAYS,
  FINAL_SKILL_CHECKLIST,
} from '../data/aiEngineeringData';

interface AIViewProps {
  activeDay: number;
  onSelectDay: (day: number) => void;
  completedAiDays: Record<string, boolean>;
  onToggleAiDay: (dayId: string) => void;
  completedAiTasks: Record<string, boolean>;
  onToggleAiTask: (taskId: string) => void;
}

export function AIView({
  onSelectDay,
  completedAiDays,
  onToggleAiDay,
  completedAiTasks,
  onToggleAiTask,
}: AIViewProps) {
  const [selectedWeek, setSelectedWeek] = useState<number | 'all'>('all');

  const totalDays = ALL_AI_DAYS.length;
  const completedCount = ALL_AI_DAYS.filter((d) => completedAiDays[d.id]).length;
  const progressPct = Math.round((completedCount / totalDays) * 100);
  const skillsDone = FINAL_SKILL_CHECKLIST.filter((_, i) => completedAiTasks[`ai-skill-${i}`]).length;

  const visibleWeeks =
    selectedWeek === 'all' ? AI_WEEKS : AI_WEEKS.filter((w) => w.week === selectedWeek);

  return (
    <div className="space-y-6 animate-enter">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1
            className="text-[28px] font-medium tracking-[-0.02em]"
            style={{ color: 'var(--text-primary)', lineHeight: 1.15 }}
          >
            AI Engineering + MCP Roadmap
          </h1>
          <p className="text-[14px] mt-1.5" style={{ color: 'var(--text-secondary)' }}>
            60 Days · 1 Hour / Day · Topics and subtopics
          </p>
        </div>

        <div className="flex items-center gap-2 font-mono text-[12px] tabular-nums">
          <span
            className="h-8 px-3 rounded-[8px] border inline-flex items-center gap-2"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-primary)',
            }}
          >
            <Clock size={14} strokeWidth={1.5} style={{ color: 'var(--text-muted)' }} />
            <span>
              {completedCount} / {totalDays} days ({progressPct}%)
            </span>
          </span>
          <span
            className="h-8 px-3 rounded-[8px] border inline-flex items-center gap-2"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-secondary)',
            }}
          >
            <Target size={14} strokeWidth={1.5} style={{ color: 'var(--accent)' }} />
            <span>₹25 LPA target</span>
          </span>
        </div>
      </div>

      {/* Slim progress bar */}
      <div
        className="h-1.5 w-full rounded-full overflow-hidden"
        style={{ backgroundColor: 'var(--bg-raised)' }}
        role="progressbar"
        aria-valuenow={progressPct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded-full transition-colors ease-unslop duration-150"
          style={{
            width: `${progressPct}%`,
            backgroundColor: completedCount === totalDays ? 'var(--positive)' : 'var(--accent)',
          }}
        />
      </div>

      {/* Week Filter Pills */}
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          onClick={() => setSelectedWeek('all')}
          className="h-9 px-3 rounded-[8px] border text-[12px] font-medium transition-colors ease-unslop duration-150"
          style={{
            backgroundColor: selectedWeek === 'all' ? 'var(--bg-raised)' : 'var(--bg-card)',
            borderColor: selectedWeek === 'all' ? 'var(--accent)' : 'var(--border-hairline)',
            color: selectedWeek === 'all' ? 'var(--text-primary)' : 'var(--text-secondary)',
            boxShadow: selectedWeek === 'all' ? 'var(--highlight-top)' : undefined,
          }}
        >
          All 8 weeks
        </button>

        {AI_WEEKS.map((w) => {
          const active = selectedWeek === w.week;
          const doneInWeek = w.days.filter((d) => completedAiDays[d.id]).length;
          const allDone = doneInWeek === w.days.length;
          return (
            <button
              key={w.code}
              onClick={() => setSelectedWeek(w.week)}
              className="h-9 px-3 rounded-[8px] border font-mono text-[12px] tabular-nums inline-flex items-center gap-2 transition-colors ease-unslop duration-150"
              style={{
                backgroundColor: active ? 'var(--bg-raised)' : 'var(--bg-card)',
                borderColor: active ? 'var(--accent)' : 'var(--border-hairline)',
                color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                boxShadow: active ? 'var(--highlight-top)' : undefined,
              }}
            >
              <span>{w.code}</span>
              {allDone ? (
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: 'var(--positive)' }} />
              ) : (
                <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  {doneInWeek}/{w.days.length}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Week Topic Tables */}
      <div className="space-y-6">
        {visibleWeeks.map((week) => {
          const weekDone = week.days.filter((d) => completedAiDays[d.id]).length;
          return (
            <div
              key={week.code}
              className="rounded-[16px] border overflow-hidden"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-hairline)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <div
                className="px-5 py-4 border-b flex flex-wrap items-center justify-between gap-2"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <div className="flex flex-wrap items-baseline gap-2.5">
                  <span className="font-mono text-[12px]" style={{ color: 'var(--accent)' }}>
                    Week {week.week}
                  </span>
                  <h2 className="text-[15px] font-medium" style={{ color: 'var(--text-primary)' }}>
                    {week.title}
                  </h2>
                  <span className="font-mono text-[12px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
                    Days {week.startDay}–{week.endDay}
                  </span>
                </div>
                <span className="font-mono text-[12px] tabular-nums" style={{ color: 'var(--text-secondary)' }}>
                  {weekDone} / {week.days.length} done
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr
                      className="border-b text-[12px]"
                      style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}
                    >
                      <th className="py-2.5 pl-5 pr-3 font-medium w-[92px]">Day</th>
                      <th className="py-2.5 px-3 font-medium w-[220px]">Topic</th>
                      <th className="py-2.5 pl-3 pr-5 font-medium">Subtopics</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
                    {week.days.map((day) => {
                      const done = Boolean(completedAiDays[day.id]);
                      return (
                        <tr
                          key={day.id}
                          style={{
                            borderColor: 'var(--border-hairline)',
                            opacity: done ? 0.7 : 1,
                          }}
                        >
                          <td className="py-3 pl-5 pr-3 align-top whitespace-nowrap">
                            <button
                              onClick={() => {
                                onSelectDay(day.day);
                                onToggleAiDay(day.id);
                              }}
                              className="inline-flex items-center gap-2.5 text-left"
                              aria-label={`Mark Day ${day.day} complete`}
                            >
                              <span
                                className="w-4 h-4 rounded-[5px] border flex items-center justify-center shrink-0 transition-colors ease-unslop duration-150"
                                style={{
                                  backgroundColor: done ? 'var(--positive)' : 'transparent',
                                  borderColor: done ? 'var(--positive)' : 'var(--border-strong)',
                                  color: '#141415',
                                }}
                              >
                                {done && <Check size={11} strokeWidth={2.5} />}
                              </span>
                              <span
                                className="font-mono text-[12px] tabular-nums font-medium"
                                style={{ color: 'var(--text-primary)' }}
                              >
                                {String(day.day).padStart(2, '0')}
                              </span>
                            </button>
                          </td>

                          <td className="py-3 px-3 align-top">
                            <span
                              className="text-[13px] font-medium"
                              style={{
                                color: 'var(--text-primary)',
                                textDecoration: done ? 'line-through' : 'none',
                              }}
                            >
                              {day.title}
                            </span>
                          </td>

                          <td className="py-3 pl-3 pr-5 align-top">
                            <div className="flex flex-wrap gap-1.5">
                              {day.subtopics.map((sub, idx) => {
                                const taskId = `${day.id}-s${idx}`;
                                const checked = Boolean(completedAiTasks[taskId]);
                                return (
                                  <button
                                    key={taskId}
                                    onClick={() => onToggleAiTask(taskId)}
                                    className="px-2.5 py-1 rounded-[6px] border text-[12px] inline-flex items-center gap-1.5 transition-colors ease-unslop duration-150 hover:bg-[var(--bg-raised)]"
                                    style={{
                                      backgroundColor: checked ? 'var(--positive-soft)' : 'var(--bg-page)',
                                      borderColor: checked ? 'var(--positive)' : 'var(--border-hairline)',
                                      color: checked ? 'var(--positive)' : 'var(--text-secondary)',
                                    }}
                                  >
                                    {checked && <Check size={11} strokeWidth={2.25} />}
                                    <span>{sub}</span>
                                  </button>
                                );
                              })}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bonus Production AI & Interview Topics (Days 61–84) */}
      <div
        className="rounded-[16px] border overflow-hidden"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-hairline)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div
          className="px-5 py-4 border-b flex flex-wrap items-center justify-between gap-2"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <div className="flex flex-wrap items-baseline gap-2.5">
            <span className="font-mono text-[12px]" style={{ color: 'var(--accent)' }}>
              Bonus
            </span>
            <h2 className="text-[15px] font-medium" style={{ color: 'var(--text-primary)' }}>
              Production AI &amp; Interview Readiness
            </h2>
            <span className="font-mono text-[12px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
              Days 61–84 (Weeks 9–12)
            </span>
          </div>
          <span className="font-mono text-[12px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
            Synced with 12-week schedule
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr
                className="border-b text-[12px]"
                style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}
              >
                <th className="py-2.5 pl-5 pr-3 font-medium w-[92px]">Day</th>
                <th className="py-2.5 px-3 font-medium w-[220px]">Topic</th>
                <th className="py-2.5 pl-3 pr-5 font-medium">Subtopics</th>
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
              {AI_BONUS_TOPICS.map((item) => {
                const dayId = `ai-day-${item.day}`;
                const done = Boolean(completedAiDays[dayId]);
                return (
                  <tr
                    key={dayId}
                    style={{
                      borderColor: 'var(--border-hairline)',
                      opacity: done ? 0.7 : 1,
                    }}
                  >
                    <td className="py-3 pl-5 pr-3 align-top whitespace-nowrap">
                      <button
                        onClick={() => onToggleAiDay(dayId)}
                        className="inline-flex items-center gap-2.5 text-left"
                        aria-label={`Mark Day ${item.day} complete`}
                      >
                        <span
                          className="w-4 h-4 rounded-[5px] border flex items-center justify-center shrink-0 transition-colors ease-unslop duration-150"
                          style={{
                            backgroundColor: done ? 'var(--positive)' : 'transparent',
                            borderColor: done ? 'var(--positive)' : 'var(--border-strong)',
                            color: '#141415',
                          }}
                        >
                          {done && <Check size={11} strokeWidth={2.5} />}
                        </span>
                        <span
                          className="font-mono text-[12px] tabular-nums font-medium"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {item.day}
                        </span>
                      </button>
                    </td>
                    <td className="py-3 px-3 align-top">
                      <span
                        className="text-[13px] font-medium"
                        style={{
                          color: 'var(--text-primary)',
                          textDecoration: done ? 'line-through' : 'none',
                        }}
                      >
                        {item.title}
                      </span>
                    </td>
                    <td className="py-3 pl-3 pr-5 align-top">
                      <div className="flex flex-wrap gap-1.5">
                        {item.subtopics.map((sub, idx) => {
                          const taskId = `${dayId}-s${idx}`;
                          const checked = Boolean(completedAiTasks[taskId]);
                          return (
                            <button
                              key={taskId}
                              onClick={() => onToggleAiTask(taskId)}
                              className="px-2.5 py-1 rounded-[6px] border text-[12px] inline-flex items-center gap-1.5 transition-colors ease-unslop duration-150 hover:bg-[var(--bg-raised)]"
                              style={{
                                backgroundColor: checked ? 'var(--positive-soft)' : 'var(--bg-page)',
                                borderColor: checked ? 'var(--positive)' : 'var(--border-hairline)',
                                color: checked ? 'var(--positive)' : 'var(--text-secondary)',
                              }}
                            >
                              {checked && <Check size={11} strokeWidth={2.25} />}
                              <span>{sub}</span>
                            </button>
                          );
                        })}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Final Skill Checklist */}
      <div
        className="rounded-[16px] p-5 border space-y-4"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-hairline)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-[15px] font-medium" style={{ color: 'var(--text-primary)' }}>
            Final skill checklist
          </h2>
          <span className="font-mono text-[12px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
            {skillsDone} / {FINAL_SKILL_CHECKLIST.length} checked
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2">
          {FINAL_SKILL_CHECKLIST.map((skill, idx) => {
            const id = `ai-skill-${idx}`;
            const checked = Boolean(completedAiTasks[id]);
            return (
              <button
                key={id}
                onClick={() => onToggleAiTask(id)}
                className="px-3 py-2 rounded-[8px] border flex items-center gap-2.5 text-left text-[13px] transition-colors ease-unslop duration-150 hover:bg-[var(--bg-raised)]"
                style={{
                  backgroundColor: checked ? 'var(--positive-soft)' : 'var(--bg-page)',
                  borderColor: checked ? 'var(--positive)' : 'var(--border-hairline)',
                  color: checked ? 'var(--positive)' : 'var(--text-secondary)',
                }}
              >
                <span
                  className="w-4 h-4 rounded-[5px] border flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: checked ? 'var(--positive)' : 'transparent',
                    borderColor: checked ? 'var(--positive)' : 'var(--border-strong)',
                    color: '#141415',
                  }}
                >
                  {checked && <Check size={11} strokeWidth={2.5} />}
                </span>
                <span className="truncate">{skill}</span>
              </button>
            );
          })}
        </div>

        <div className="pt-3 border-t text-[13px]" style={{ borderColor: 'var(--border-hairline)' }}>
          <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
            Target:{' '}
          </span>
          <span style={{ color: 'var(--text-secondary)' }}>{AI_TARGET_STATEMENT}</span>
        </div>
      </div>
    </div>
  );
}

export default AIView;
