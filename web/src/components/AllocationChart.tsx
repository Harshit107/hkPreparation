import { WEEKS_DATA } from '../data/weeksData';

interface AllocationChartProps {
  activeWeek: number;
  completedDays: Record<string, boolean>;
  onSelectWeek: (week: number) => void;
}

export function AllocationChart({
  activeWeek,
  completedDays,
  onSelectWeek,
}: AllocationChartProps) {
  const chartHeight = 220;
  const maxHours = 35;
  const barWidth = 36;
  const gap = 22;
  const leftPad = 36;
  const topPad = 14;
  const totalWidth = leftPad + WEEKS_DATA.length * (barWidth + gap) + 12;
  const yTicks = [0, 10, 20, 30, 35];

  return (
    <div
      className="rounded-[14px] sm:rounded-[16px] p-4 sm:p-5 border"
      style={{
        backgroundColor: 'var(--bg-card)',
        borderColor: 'var(--border-hairline)',
        boxShadow: 'var(--shadow-card)',
      }}
    >
      <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-baseline justify-between gap-2.5 sm:gap-3 mb-4">
        <div>
          <h2 className="text-[15px] font-medium" style={{ color: 'var(--text-primary)' }}>
            Weekly 35-hour effort distribution
          </h2>
          <p className="text-[12px] sm:text-[13px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
            Select any week bar to inspect its daily schedule and deliverables
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 sm:gap-4 text-[11px] sm:text-[12px]" style={{ color: 'var(--text-secondary)' }}>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-[3px]" style={{ backgroundColor: 'var(--accent)' }} />
            Selected week
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-[3px]" style={{ backgroundColor: 'var(--text-muted)', opacity: 0.45 }} />
            Capstone &amp; practice
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-[3px]" style={{ backgroundColor: 'var(--positive)' }} />
            Days logged
          </span>
        </div>
      </div>

      <div className="overflow-x-auto touch-pan-x [-webkit-overflow-scrolling:touch] -mx-1 px-1 pb-1">
        <svg
          viewBox={`0 0 ${totalWidth} ${chartHeight + 48}`}
          className="w-full min-w-[600px] sm:min-w-[620px] h-[250px] sm:h-[270px] select-none"
          role="img"
          aria-label="12-week 35-hour distribution chart"
        >
          {yTicks.map((tick) => {
            const y = topPad + chartHeight - (tick / maxHours) * chartHeight;
            return (
              <g key={tick}>
                <line
                  x1={leftPad}
                  x2={totalWidth - 8}
                  y1={y}
                  y2={y}
                  stroke="var(--border-hairline)"
                  strokeDasharray={tick === 0 ? undefined : '3 3'}
                />
                <text
                  x={leftPad - 8}
                  y={y + 4}
                  textAnchor="end"
                  className="font-mono text-[11px] tabular-nums"
                  fill="var(--text-muted)"
                >
                  {tick}h
                </text>
              </g>
            );
          })}

          {WEEKS_DATA.map((w, idx) => {
            const x = leftPad + idx * (barWidth + gap) + 8;
            const isActive = w.week === activeWeek;
            const daysDoneCount = w.dailySchedule.filter((d) => completedDays[d.id]).length;
            const loggedHours = w.dailySchedule.reduce(
              (acc, d) => (completedDays[d.id] ? acc + d.hours : acc),
              0,
            );

            const capH = (w.focusHours.capstone / maxHours) * chartHeight;
            const pracH = (w.focusHours.practice / maxHours) * chartHeight;
            const fundH = (w.focusHours.fundamentals / maxHours) * chartHeight;
            const assH = (w.focusHours.assessment / maxHours) * chartHeight;
            const totalH = capH + pracH + fundH + assH;
            const barTop = topPad + chartHeight - totalH;
            const loggedH = (loggedHours / maxHours) * chartHeight;

            return (
              <g
                key={w.code}
                onClick={() => onSelectWeek(w.week)}
                className="cursor-pointer transition-opacity ease-unslop duration-150 hover:opacity-90 active:opacity-75"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectWeek(w.week);
                  }
                }}
              >
                <rect
                  x={x}
                  y={barTop}
                  width={barWidth}
                  height={totalH}
                  rx={6}
                  fill={isActive ? 'var(--accent)' : 'var(--bg-raised)'}
                  opacity={isActive ? 0.92 : 1}
                  stroke={isActive ? 'var(--accent)' : 'var(--border-strong)'}
                  strokeWidth={1}
                />

                {!isActive && (
                  <>
                    <rect
                      x={x + 1}
                      y={topPad + chartHeight - capH}
                      width={barWidth - 2}
                      height={capH}
                      rx={4}
                      fill="var(--text-muted)"
                      opacity={0.22}
                    />
                    <rect
                      x={x + 1}
                      y={topPad + chartHeight - capH - pracH}
                      width={barWidth - 2}
                      height={pracH - 1}
                      fill="var(--text-secondary)"
                      opacity={0.18}
                    />
                  </>
                )}

                {loggedH > 0 && (
                  <rect
                    x={x}
                    y={topPad + chartHeight - loggedH}
                    width={6}
                    height={loggedH}
                    rx={3}
                    fill="var(--positive)"
                  />
                )}

                <text
                  x={x + barWidth / 2}
                  y={topPad + chartHeight + 18}
                  textAnchor="middle"
                  className="font-mono text-[11px] tabular-nums"
                  fill={isActive ? 'var(--text-primary)' : 'var(--text-muted)'}
                  fontWeight={isActive ? 600 : 400}
                >
                  {w.code}
                </text>

                <text
                  x={x + barWidth / 2}
                  y={topPad + chartHeight + 33}
                  textAnchor="middle"
                  className="font-mono text-[10px] tabular-nums"
                  fill={daysDoneCount === 7 ? 'var(--positive)' : 'var(--text-muted)'}
                >
                  {daysDoneCount}/7d
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
