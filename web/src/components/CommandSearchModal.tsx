import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { ALL_AI_DAYS } from '../data/aiEngineeringData';
import { ARCH_NODES, HLD_PROBLEMS, LLD_PROBLEMS } from '../data/designCapstoneData';
import { DSA_PROBLEMS } from '../data/dsaPlaybookData';
import { ALL_JS_SUBTOPICS } from '../data/jsFundamentalsData';
import type { NavSection } from '../data/types';
import { WEEKS_DATA } from '../data/weeksData';

interface CommandSearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (section: NavSection, week?: number, jsSubtopicId?: string) => void;
}

interface SearchItem {
  id: string;
  label: string;
  meta: string;
  section: NavSection;
  week?: number;
  jsSubtopicId?: string;
}

export function CommandSearchModal({
  open,
  onClose,
  onNavigate,
}: CommandSearchModalProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const items = useMemo<SearchItem[]>(() => {
    const weekItems: SearchItem[] = WEEKS_DATA.map((w) => ({
      id: `w-${w.week}`,
      label: `${w.code}: ${w.title}`,
      meta: `Week ${w.week} · Phase ${w.phase}`,
      section: 'roadmap',
      week: w.week,
    }));
    const dsaItems: SearchItem[] = DSA_PROBLEMS.map((p) => ({
      id: p.id,
      label: p.title,
      meta: `DSA · ${p.pattern} · ${p.difficulty} · W${String(p.week).padStart(2, '0')}`,
      section: 'dsa',
    }));
    const lldItems: SearchItem[] = LLD_PROBLEMS.map((l) => ({
      id: l.id,
      label: l.title,
      meta: `LLD · ${l.patterns}`,
      section: 'design',
    }));
    const hldItems: SearchItem[] = HLD_PROBLEMS.map((h) => ({
      id: h.id,
      label: h.title,
      meta: `HLD · ${h.coreFocus}`,
      section: 'design',
    }));
    const archItems: SearchItem[] = ARCH_NODES.map((n) => ({
      id: n.id,
      label: `VaultFlow: ${n.name}`,
      meta: `Architecture · ${n.layer}`,
      section: 'capstone',
    }));
    const aiItems: SearchItem[] = ALL_AI_DAYS.map((d) => ({
      id: d.id,
      label: `AI Day ${d.day}: ${d.title}`,
      meta: `AI + MCP · ${d.weekCode} · ${d.subtopics.join(', ')}`,
      section: 'ai',
    }));
    const jsItems: SearchItem[] = ALL_JS_SUBTOPICS.map(({ topic, subtopic }) => ({
      id: subtopic.id,
      label: `${subtopic.code} ${subtopic.title}`,
      meta: `JS Fundamentals · ${topic.title}`,
      section: 'js-fundamentals',
      jsSubtopicId: subtopic.id,
    }));
    return [...weekItems, ...jsItems, ...aiItems, ...archItems, ...lldItems, ...hldItems, ...dsaItems];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 12);
    return items
      .filter((item) => item.label.toLowerCase().includes(q) || item.meta.toLowerCase().includes(q))
      .slice(0, 14);
  }, [items, query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[6vh] sm:pt-[12vh] px-3 sm:px-4"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.55)' }}
      onClick={() => {
        setQuery('');
        onClose();
      }}
    >
      <div
        className="w-full max-w-[600px] rounded-[16px] border overflow-hidden"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-strong)',
          boxShadow: 'var(--shadow-float)',
        }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Quick search"
      >
        <div className="flex items-center gap-2.5 px-3.5 sm:px-4 h-13 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
          <Search size={17} strokeWidth={1.5} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search weeks, JS, DSA, LLD, HLD..."
            className="flex-1 bg-transparent text-[16px] sm:text-[14px] outline-none min-w-0"
            style={{ color: 'var(--text-primary)' }}
          />
          <button
            onClick={() => {
              setQuery('');
              onClose();
            }}
            className="h-9 w-9 flex items-center justify-center rounded-[8px] active:scale-[0.95] transition-transform duration-150"
            style={{ color: 'var(--text-muted)' }}
            aria-label="Close search"
          >
            <X size={18} strokeWidth={1.5} />
          </button>
        </div>

        <div className="max-h-[60vh] sm:max-h-[380px] overflow-y-auto p-2 overscroll-contain">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-[13px]" style={{ color: 'var(--text-muted)' }}>
              No matching weeks, problems, or systems
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setQuery('');
                  onNavigate(item.section, item.week, item.jsSubtopicId);
                  onClose();
                }}
                className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-[8px] text-left transition-colors ease-unslop duration-150 hover:bg-[var(--bg-raised)]"
              >
                <div className="min-w-0">
                  <div className="text-[14px] truncate" style={{ color: 'var(--text-primary)' }}>
                    {item.label}
                  </div>
                  <div className="text-[12px] truncate" style={{ color: 'var(--text-muted)' }}>
                    {item.meta}
                  </div>
                </div>
                <ArrowRight size={15} strokeWidth={1.5} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
