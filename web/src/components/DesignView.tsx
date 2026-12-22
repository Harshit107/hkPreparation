import { useState } from 'react';
import { Check } from 'lucide-react';
import {
  HLD_FRAMEWORK_STEPS,
  HLD_PROBLEMS,
  LLD_PROBLEMS,
  MACHINE_CODING_DRILLS,
} from '../data/designCapstoneData';

interface DesignViewProps {
  completedLld: Record<string, boolean>;
  completedHld: Record<string, boolean>;
  completedMc: Record<string, boolean>;
  onToggleLld: (id: string) => void;
  onToggleHld: (id: string) => void;
  onToggleMc: (id: string) => void;
}

type DesignTab = 'lld' | 'hld' | 'mc';

export function DesignView({
  completedLld,
  completedHld,
  completedMc,
  onToggleLld,
  onToggleHld,
  onToggleMc,
}: DesignViewProps) {
  const [tab, setTab] = useState<DesignTab>('lld');

  const lldDone = Object.values(completedLld).filter(Boolean).length;
  const hldDone = Object.values(completedHld).filter(Boolean).length;
  const mcDone = Object.values(completedMc).filter(Boolean).length;

  return (
    <div className="space-y-4 sm:space-y-6 animate-enter min-w-0">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 sm:gap-4">
        <div className="min-w-0">
          <h1
            className="text-[22px] sm:text-[28px] font-medium tracking-[-0.02em] text-balance"
            style={{ color: 'var(--text-primary)', lineHeight: 1.15 }}
          >
            LLD, Machine Coding &amp; HLD playbooks
          </h1>
          <p className="text-[13px] sm:text-[14px] mt-1.5" style={{ color: 'var(--text-secondary)' }}>
            12 TypeScript LLD systems, 6 timed React UI drills, and 10 end-to-end scalable HLD architectures
          </p>
        </div>

        {/* Full-width scrollable segmented control on mobile, compact inline on desktop */}
        <div
          role="tablist"
          aria-label="Design playbook sections"
          className="w-full lg:w-auto flex flex-nowrap overflow-x-auto p-1 rounded-[10px] border gap-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-hairline)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          {[
            { id: 'lld' as const, label: `LLD (${lldDone}/12)` },
            { id: 'mc' as const, label: `Machine Coding (${mcDone}/6)` },
            { id: 'hld' as const, label: `HLD (${hldDone}/10)` },
          ].map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                role="tab"
                aria-selected={active}
                onClick={() => setTab(item.id)}
                className="shrink-0 flex-1 lg:flex-none whitespace-nowrap min-h-[40px] px-3.5 rounded-[7px] text-[13px] font-medium tabular-nums transition-[background-color,color,transform] ease-unslop duration-150 active:scale-[0.98]"
                style={{
                  backgroundColor: active ? 'var(--bg-raised)' : 'transparent',
                  color: active ? 'var(--text-primary)' : 'var(--text-muted)',
                }}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {tab === 'lld' && (
        <div className="space-y-4">
          <div
            className="rounded-[12px] p-4 sm:p-5 border text-[13px] leading-relaxed"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-secondary)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
              5-Step LLD &amp; Machine Coding Method:
            </span>{' '}
            1) Clarify scope &amp; concurrency (5m) → 2) Identify Entities &amp; Interfaces (5m) → 3) Apply patterns deliberately (10m) → 4) Write runnable TypeScript + tests (25–60m) → 5) Explain extensibility (5m).
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
            {LLD_PROBLEMS.map((item) => {
              const done = Boolean(completedLld[item.id]);
              return (
                <button
                  key={item.id}
                  onClick={() => onToggleLld(item.id)}
                  className="w-full min-h-[48px] text-left rounded-[14px] p-4 sm:p-5 border flex items-start gap-3.5 transition-[background-color,border-color,transform] ease-unslop duration-150 hover:bg-[var(--bg-raised)] active:scale-[0.98]"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderColor: done ? 'var(--positive)' : 'var(--border-hairline)',
                    boxShadow: 'var(--shadow-card)',
                  }}
                >
                  <span
                    className="w-6 h-6 mt-0.5 rounded-[7px] border flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: done ? 'var(--positive)' : 'transparent',
                      borderColor: done ? 'var(--positive)' : 'var(--border-strong)',
                      color: '#141415',
                    }}
                  >
                    {done && <Check size={14} strokeWidth={2.25} />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[14px] font-medium leading-snug" style={{ color: 'var(--text-primary)' }}>
                        <span className="tabular-nums">{String(item.number).padStart(2, '0')}.</span> {item.title}
                      </span>
                      <span className="font-mono text-[11px] tabular-nums shrink-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
                        W{String(item.week).padStart(2, '0')}
                      </span>
                    </div>
                    <div className="text-[12px] font-mono mt-1 break-words" style={{ color: 'var(--accent)' }}>
                      {item.patterns}
                    </div>
                    <p className="text-[13px] mt-1.5 leading-relaxed m-0" style={{ color: 'var(--text-secondary)' }}>
                      {item.scope}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'mc' && (
        <div className="space-y-4">
          <div
            className="rounded-[12px] p-4 sm:p-5 border text-[13px] leading-relaxed"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-secondary)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
              Frontend Machine Coding Rules:
            </span>{' '}
            90-minute strict timer, React + TypeScript only (no MUI/Chakra/AntD), handle keyboard accessibility, edge states (loading/empty/error), and race conditions cleanly.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
            {MACHINE_CODING_DRILLS.map((drill) => {
              const done = Boolean(completedMc[drill.id]);
              return (
                <button
                  key={drill.id}
                  onClick={() => onToggleMc(drill.id)}
                  className="w-full min-h-[48px] text-left rounded-[14px] p-4 sm:p-5 border flex items-start gap-3.5 transition-[background-color,border-color,transform] ease-unslop duration-150 hover:bg-[var(--bg-raised)] active:scale-[0.98]"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderColor: done ? 'var(--positive)' : 'var(--border-hairline)',
                    boxShadow: 'var(--shadow-card)',
                  }}
                >
                  <span
                    className="w-6 h-6 mt-0.5 rounded-[7px] border flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: done ? 'var(--positive)' : 'transparent',
                      borderColor: done ? 'var(--positive)' : 'var(--border-strong)',
                      color: '#141415',
                    }}
                  >
                    {done && <Check size={14} strokeWidth={2.25} />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[14px] font-medium leading-snug" style={{ color: 'var(--text-primary)' }}>
                        <span className="tabular-nums">0{drill.number}.</span> {drill.title}
                      </span>
                      <span className="font-mono text-[11px] tabular-nums shrink-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
                        W{String(drill.week).padStart(2, '0')} · 90m
                      </span>
                    </div>
                    <p className="text-[13px] mt-1.5 leading-relaxed m-0" style={{ color: 'var(--text-secondary)' }}>
                      {drill.requirements}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'hld' && (
        <div className="space-y-4 sm:space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {HLD_FRAMEWORK_STEPS.map((s) => (
              <div
                key={s.step}
                className="rounded-[12px] p-4 border"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-hairline)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                <div className="flex items-center justify-between font-mono text-[11px] mb-1 tabular-nums">
                  <span style={{ color: 'var(--accent)' }}>Step {s.step}</span>
                  <span style={{ color: 'var(--text-muted)' }}>{s.time}</span>
                </div>
                <div className="text-[14px] font-medium" style={{ color: 'var(--text-primary)' }}>
                  {s.title}
                </div>
                <p className="text-[12.5px] mt-1 leading-relaxed m-0" style={{ color: 'var(--text-secondary)' }}>
                  {s.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
            {HLD_PROBLEMS.map((item) => {
              const done = Boolean(completedHld[item.id]);
              return (
                <button
                  key={item.id}
                  onClick={() => onToggleHld(item.id)}
                  className="w-full min-h-[48px] text-left rounded-[14px] p-4 sm:p-5 border flex items-start gap-3.5 transition-[background-color,border-color,transform] ease-unslop duration-150 hover:bg-[var(--bg-raised)] active:scale-[0.98]"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderColor: done ? 'var(--positive)' : 'var(--border-hairline)',
                    boxShadow: 'var(--shadow-card)',
                  }}
                >
                  <span
                    className="w-6 h-6 mt-0.5 rounded-[7px] border flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: done ? 'var(--positive)' : 'transparent',
                      borderColor: done ? 'var(--positive)' : 'var(--border-strong)',
                      color: '#141415',
                    }}
                  >
                    {done && <Check size={14} strokeWidth={2.25} />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[14px] font-medium leading-snug" style={{ color: 'var(--text-primary)' }}>
                        <span className="tabular-nums">{String(item.number).padStart(2, '0')}.</span> {item.title}
                      </span>
                      <span className="font-mono text-[11px] tabular-nums shrink-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
                        W{String(item.week).padStart(2, '0')}
                      </span>
                    </div>
                    <p className="text-[13px] mt-1.5 leading-relaxed m-0" style={{ color: 'var(--text-secondary)' }}>
                      {item.coreFocus}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
