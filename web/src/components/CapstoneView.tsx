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
    <div className="space-y-8 animate-enter">
      <div>
        <div className="text-[12px] font-mono" style={{ color: 'var(--accent)' }}>
          Production capstone system
        </div>
        <h1 className="text-[28px] font-medium tracking-[-0.02em] mt-1" style={{ color: 'var(--text-primary)', lineHeight: 1.15 }}>
          {VAULTFLOW_SUMMARY.name}
        </h1>
        <p className="text-[14px] mt-1.5 max-w-[78ch]" style={{ color: 'var(--text-secondary)' }}>
          {VAULTFLOW_SUMMARY.problem}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div
          className="lg:col-span-2 rounded-[16px] p-5 border"
          style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-hairline)' }}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Layers size={16} strokeWidth={1.5} style={{ color: 'var(--text-muted)' }} />
              <h2 className="text-[15px] font-medium" style={{ color: 'var(--text-primary)' }}>
                Interactive system topology
              </h2>
            </div>
            <span className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
              Click any component to inspect trade-offs
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {ARCH_NODES.map((node) => {
              const selected = node.id === activeNode.id;
              return (
                <button
                  key={node.id}
                  onClick={() => setSelectedNodeId(node.id)}
                  className="text-left rounded-[12px] p-4 border transition-colors ease-unslop duration-150"
                  style={{
                    backgroundColor: selected ? 'var(--bg-raised)' : 'var(--bg-page)',
                    borderColor: selected ? 'var(--accent)' : 'var(--border-hairline)',
                    boxShadow: selected ? 'var(--highlight-top)' : undefined,
                  }}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono mb-1">
                    <span style={{ color: selected ? 'var(--accent)' : 'var(--text-muted)' }}>
                      {node.layer}
                    </span>
                    {selected && (
                      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: 'var(--accent)' }} />
                    )}
                  </div>
                  <div className="text-[14px] font-medium" style={{ color: 'var(--text-primary)' }}>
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
          className="rounded-[16px] p-5 border space-y-4"
          style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-hairline)' }}
        >
          <div>
            <div className="text-[11px] font-mono" style={{ color: 'var(--accent)' }}>
              {activeNode.layer}
            </div>
            <h3 className="text-[16px] font-medium mt-0.5" style={{ color: 'var(--text-primary)' }}>
              {activeNode.name}
            </h3>
            <div className="text-[12px] font-mono mt-1" style={{ color: 'var(--text-muted)' }}>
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div
          className="lg:col-span-2 rounded-[16px] p-5 border"
          style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-hairline)' }}
        >
          <div className="flex items-center gap-2 mb-4">
            <Database size={16} strokeWidth={1.5} style={{ color: 'var(--text-muted)' }} />
            <h2 className="text-[15px] font-medium" style={{ color: 'var(--text-primary)' }}>
              Core PostgreSQL schema &amp; concurrency primitives
            </h2>
          </div>

          <div className="space-y-3">
            {SCHEMA_TABLES.map((tbl) => (
              <div
                key={tbl.name}
                className="rounded-[10px] p-3.5 border"
                style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-hairline)' }}
              >
                <div className="text-[13px] font-medium" style={{ color: 'var(--text-primary)' }}>
                  {tbl.name}
                </div>
                <div className="text-[12px] font-mono mt-1 break-words" style={{ color: 'var(--accent)' }}>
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
          className="rounded-[16px] p-5 border"
          style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-hairline)' }}
        >
          <div className="flex items-center gap-2 mb-4">
            <FolderTree size={16} strokeWidth={1.5} style={{ color: 'var(--text-muted)' }} />
            <h2 className="text-[15px] font-medium" style={{ color: 'var(--text-primary)' }}>
              Monorepo structure
            </h2>
          </div>
          <pre
            className="text-[12px] font-mono leading-relaxed overflow-x-auto p-3.5 rounded-[10px] border"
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
        className="rounded-[16px] border overflow-hidden"
        style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-hairline)' }}
      >
        <div className="px-5 py-4 border-b flex items-center justify-between" style={{ borderColor: 'var(--border-hairline)' }}>
          <div>
            <h2 className="text-[15px] font-medium" style={{ color: 'var(--text-primary)' }}>
              12-week incremental build plan
            </h2>
            <p className="text-[13px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
              Track each engineering milestone as you ship VaultFlow
            </p>
          </div>
          <span className="font-mono text-[12px] tabular-nums" style={{ color: 'var(--text-secondary)' }}>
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
                className="w-full px-5 py-3 flex items-center gap-3.5 text-left transition-colors ease-unslop duration-150 hover:bg-[var(--bg-raised)]"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <span
                  className="w-5 h-5 rounded-[6px] border flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: done ? 'var(--positive)' : 'transparent',
                    borderColor: done ? 'var(--positive)' : 'var(--border-strong)',
                    color: '#141415',
                  }}
                >
                  {done && <Check size={13} strokeWidth={2} />}
                </span>
                <span className="font-mono text-[12px] tabular-nums shrink-0" style={{ color: 'var(--accent)' }}>
                  W{String(item.week).padStart(2, '0')}
                </span>
                <span
                  className="text-[13px]"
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
