import { useState } from 'react';
import { Check, Database, FolderTree, Layers } from 'lucide-react';
import {
  ARCH_NODES,
  CAPSTONE_BUILD_PLAN,
  SCHEMA_TABLES,
  VAULTFLOW_SUMMARY,
} from '../data/designCapstoneData';

interface CapstoneViewProps {
  completedMilestones: Record<number, boolean>;
  onToggleMilestone: (week: number) => void;
}

const MONOREPO_TREE = `vaultflow/
├── apps/
│   ├── web/        # Next.js 15 App Router (SSG, SSR, RSC, TanStack Query, Virtual Table)
│   ├── api/        # Express + TS (Auth/RBAC, Rate Limit, Idempotency, Socket.IO)
│   └── worker/     # Outbox Relay (SKIP LOCKED), Streams + Worker Threads, HMAC Webhooks
├── packages/
│   └── shared/     # Shared Zod schemas, state machine transitions, TS contracts
├── infra/
│   ├── docker/     # Multi-stage non-root Dockerfiles (<200MB)
│   ├── nginx/      # Reverse proxy + TLS + WebSocket upgrade config
│   └── migrations/ # Versioned raw SQL migrations
└── docker-compose.yml`;

export function CapstoneView({
  completedMilestones,
  onToggleMilestone,
}: CapstoneViewProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('api');
  const activeNode = ARCH_NODES.find((n) => n.id === selectedNodeId) ?? ARCH_NODES[0];
  const doneCount = Object.values(completedMilestones).filter(Boolean).length;

  return (
    <div className="space-y-6 sm:space-y-8 animate-enter min-w-0">
      <div className="min-w-0">
        <div className="text-[12px] font-mono" style={{ color: 'var(--accent)' }}>
          Production capstone system
        </div>
        <h1
          className="text-[22px] sm:text-[28px] font-medium tracking-[-0.02em] mt-1 text-balance"
          style={{ color: 'var(--text-primary)', lineHeight: 1.15 }}
        >
          {VAULTFLOW_SUMMARY.name}
        </h1>
        <p
          className="text-[13px] sm:text-[14px] mt-1.5 max-w-[78ch] leading-relaxed"
          style={{ color: 'var(--text-secondary)' }}
        >
          {VAULTFLOW_SUMMARY.problem}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 items-start">
        <div
          className="lg:col-span-2 min-w-0 rounded-[16px] p-4 sm:p-5 md:p-6 border"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-hairline)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-3 mb-4">
            <div className="flex items-center gap-2 min-w-0">
              <Layers size={16} strokeWidth={1.5} className="shrink-0" style={{ color: 'var(--text-muted)' }} />
              <h2 className="text-[15px] font-medium" style={{ color: 'var(--text-primary)' }}>
                Interactive system topology
              </h2>
            </div>
            <span className="text-[12px] sm:text-right" style={{ color: 'var(--text-muted)' }}>
              Select any component to inspect trade-offs
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {ARCH_NODES.map((node) => {
              const selected = node.id === activeNode.id;
              return (
                <button
                  key={node.id}
                  onClick={() => setSelectedNodeId(node.id)}
                  className="min-w-0 min-h-[44px] text-left rounded-[12px] p-3.5 sm:p-4 border transition-[background-color,border-color,box-shadow,transform] ease-unslop duration-150 active:scale-[0.98]"
                  style={{
                    backgroundColor: selected ? 'var(--bg-raised)' : 'var(--bg-page)',
                    borderColor: selected ? 'var(--accent)' : 'var(--border-hairline)',
                    boxShadow: selected ? 'var(--highlight-top)' : undefined,
                  }}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono mb-1">
                    <span className="truncate" style={{ color: selected ? 'var(--accent)' : 'var(--text-muted)' }}>
                      {node.layer}
                    </span>
                    {selected && (
                      <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: 'var(--accent)' }} />
                    )}
                  </div>
                  <div className="text-[14px] font-medium break-words" style={{ color: 'var(--text-primary)' }}>
                    {node.name}
                  </div>
                  <div className="text-[12px] font-mono mt-1 truncate" style={{ color: 'var(--text-muted)' }}>
                    {node.tech}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div
          className="min-w-0 rounded-[16px] p-4 sm:p-5 md:p-6 border space-y-4"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-hairline)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <div className="min-w-0">
            <div className="text-[11px] font-mono" style={{ color: 'var(--accent)' }}>
              {activeNode.layer}
            </div>
            <h3 className="text-[16px] font-medium mt-0.5 text-balance" style={{ color: 'var(--text-primary)' }}>
              {activeNode.name}
            </h3>
            <div className="text-[12px] font-mono mt-1 break-words" style={{ color: 'var(--text-muted)' }}>
              {activeNode.tech}
            </div>
          </div>

          <div className="space-y-3 pt-3 border-t text-[13px]" style={{ borderColor: 'var(--border-hairline)' }}>
            <div>
              <div className="text-[12px] font-medium mb-0.5" style={{ color: 'var(--text-primary)' }}>
                Responsibility
              </div>
              <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {activeNode.role}
              </p>
            </div>
            <div>
              <div className="text-[12px] font-medium mb-0.5" style={{ color: 'var(--text-primary)' }}>
                Why chosen
              </div>
              <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {activeNode.whyChosen}
              </p>
            </div>
            <div>
              <div className="text-[12px] font-medium mb-0.5" style={{ color: 'var(--text-primary)' }}>
                Alternatives
              </div>
              <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {activeNode.alternatives}
              </p>
            </div>
            <div className="rounded-[8px] p-3 border" style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-hairline)' }}>
              <div className="text-[11px] font-mono mb-0.5" style={{ color: 'var(--negative)' }}>
                Production pitfall to avoid
              </div>
              <p className="text-[12px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {activeNode.pitfall}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        <div
          className="lg:col-span-2 min-w-0 rounded-[16px] p-4 sm:p-5 md:p-6 border"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-hairline)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <div className="flex items-center gap-2 mb-4">
            <Database size={16} strokeWidth={1.5} className="shrink-0" style={{ color: 'var(--text-muted)' }} />
            <h2 className="text-[15px] font-medium text-balance" style={{ color: 'var(--text-primary)' }}>
              Core PostgreSQL schema &amp; concurrency primitives
            </h2>
          </div>

          <div className="space-y-3">
            {SCHEMA_TABLES.map((tbl) => (
              <div
                key={tbl.name}
                className="min-w-0 rounded-[10px] p-3 sm:p-3.5 border"
                style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-hairline)' }}
              >
                <div className="text-[13px] font-medium break-words" style={{ color: 'var(--text-primary)' }}>
                  {tbl.name}
                </div>
                <div className="text-[11px] sm:text-[12px] font-mono mt-1 break-words leading-relaxed" style={{ color: 'var(--accent)' }}>
                  {tbl.columns}
                </div>
                <p className="text-[12px] mt-1.5 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {tbl.engineeringNote}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div
          className="min-w-0 rounded-[16px] p-4 sm:p-5 md:p-6 border"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-hairline)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <div className="flex items-center gap-2 mb-4">
            <FolderTree size={16} strokeWidth={1.5} className="shrink-0" style={{ color: 'var(--text-muted)' }} />
            <h2 className="text-[15px] font-medium" style={{ color: 'var(--text-primary)' }}>
              Monorepo structure
            </h2>
          </div>
          <pre
            className="text-[11px] sm:text-[12px] font-mono leading-relaxed overflow-x-auto max-w-full p-3 sm:p-3.5 rounded-[10px] border"
            style={{
              backgroundColor: 'var(--bg-page)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-secondary)',
            }}
          >
            {MONOREPO_TREE}
          </pre>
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
        <div
          className="px-4 sm:px-5 md:px-6 py-4 border-b flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <div className="min-w-0">
            <h2 className="text-[15px] font-medium" style={{ color: 'var(--text-primary)' }}>
              12-week incremental build plan
            </h2>
            <p className="text-[13px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
              Track each engineering milestone as you ship VaultFlow
            </p>
          </div>
          <span
            className="font-mono text-[12px] tabular-nums shrink-0 self-start sm:self-center px-2.5 py-1 rounded-[6px] border"
            style={{
              color: 'var(--text-secondary)',
              backgroundColor: 'var(--bg-page)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            {doneCount} / 12 shipped
          </span>
        </div>

        <div className="divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
          {CAPSTONE_BUILD_PLAN.map((item) => {
            const done = Boolean(completedMilestones[item.week]);
            return (
              <button
                key={item.week}
                onClick={() => onToggleMilestone(item.week)}
                className="w-full min-h-[44px] px-4 sm:px-5 md:px-6 py-3 flex items-start sm:items-center gap-3 text-left transition-[background-color,transform] ease-unslop duration-150 active:scale-[0.99] hover:bg-[var(--bg-raised)]"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <span
                  className="w-5 h-5 mt-0.5 sm:mt-0 rounded-[6px] border flex items-center justify-center shrink-0 transition-[background-color,border-color] ease-unslop duration-150"
                  style={{
                    backgroundColor: done ? 'var(--positive)' : 'transparent',
                    borderColor: done ? 'var(--positive)' : 'var(--border-strong)',
                    color: '#141415',
                  }}
                >
                  {done && <Check size={13} strokeWidth={2} />}
                </span>
                <span
                  className="font-mono text-[12px] mt-0.5 sm:mt-0 tabular-nums shrink-0"
                  style={{ color: 'var(--accent)' }}
                >
                  W{String(item.week).padStart(2, '0')}
                </span>
                <span
                  className="min-w-0 flex-1 text-[13px] leading-snug break-words"
                  style={{
                    color: done ? 'var(--text-muted)' : 'var(--text-primary)',
                    textDecoration: done ? 'line-through' : 'none',
                  }}
                >
                  {item.milestone}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
