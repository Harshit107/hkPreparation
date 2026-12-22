import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  FileCode2,
  Lightbulb,
  ListTree,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { ALL_JS_SUBTOPICS, JS_FUNDAMENTALS_META, JS_TOPICS } from '../data/jsFundamentalsData';

interface JsFundamentalsViewProps {
  selectedSubtopicId: string;
  onSelectSubtopic: (subtopicId: string) => void;
}

const CHECKLIST_STORAGE_KEY = 'hkprep_js_fundamentals_checklist_v1';

function renderInlineCode(text: string) {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      return (
        <code
          key={i}
          className="px-1.5 py-0.5 rounded-[4px] font-mono text-[12px] sm:text-[12.5px] border break-words"
          style={{
            backgroundColor: 'var(--bg-raised)',
            borderColor: 'var(--border-hairline)',
            color: 'var(--accent)',
          }}
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

function CodeCard({
  label,
  content,
}: {
  label?: string;
  content: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <div
      className="w-full max-w-full rounded-[10px] border overflow-hidden"
      style={{
        backgroundColor: 'var(--bg-sidebar)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div
        className="px-3 sm:px-3.5 min-h-[40px] border-b flex items-center justify-between gap-2 text-[12px]"
        style={{
          backgroundColor: 'var(--bg-raised)',
          borderColor: 'var(--border-hairline)',
          color: 'var(--text-muted)',
        }}
      >
        <span className="inline-flex items-center gap-1.5 font-mono min-w-0 truncate">
          <FileCode2 size={13} strokeWidth={1.5} className="shrink-0" />
          <span className="truncate">{label || 'JavaScript'}</span>
        </span>
        <button
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 min-h-[32px] px-2.5 py-1 rounded-[6px] shrink-0 transition-[background-color,color,transform] ease-unslop duration-150 hover:bg-[var(--bg-card)] active:scale-[0.98]"
          style={{ color: copied ? 'var(--positive)' : 'var(--text-secondary)' }}
        >
          {copied ? <Check size={12} strokeWidth={2} /> : <Copy size={12} strokeWidth={1.5} />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <pre
        className="w-full max-w-full p-3 sm:p-4 overflow-x-auto font-mono text-[12.5px] sm:text-[13px] leading-[1.6] m-0"
        style={{ color: 'var(--text-primary)' }}
      >
        <code>{content}</code>
      </pre>
    </div>
  );
}

export function JsFundamentalsView({
  selectedSubtopicId,
  onSelectSubtopic,
}: JsFundamentalsViewProps) {
  const [filter, setFilter] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [expandedTopics, setExpandedTopics] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const t of JS_TOPICS) {
      initial[t.id] = t.number <= 2;
    }
    return initial;
  });
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>(() => {
    try {
      const raw = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Record<number, boolean>) : {};
    } catch {
      return {};
    }
  });

  const currentIndex = useMemo(() => {
    const idx = ALL_JS_SUBTOPICS.findIndex((entry) => entry.subtopic.id === selectedSubtopicId);
    return idx >= 0 ? idx : 0;
  }, [selectedSubtopicId]);

  const currentEntry = ALL_JS_SUBTOPICS[currentIndex];
  const prevEntry = currentIndex > 0 ? ALL_JS_SUBTOPICS[currentIndex - 1] : null;
  const nextEntry =
    currentIndex < ALL_JS_SUBTOPICS.length - 1 ? ALL_JS_SUBTOPICS[currentIndex + 1] : null;

  // Keep the active subtopic's parent topic expanded when navigated externally (e.g. sidebar or search)
  useEffect(() => {
    if (currentEntry) {
      setExpandedTopics((prev) =>
        prev[currentEntry.topic.id] ? prev : { ...prev, [currentEntry.topic.id]: true }
      );
    }
  }, [currentEntry]);

  // Close mobile drawer on Escape and lock body scroll while open
  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  const toggleTopic = (topicId: string) => {
    setExpandedTopics((prev) => ({ ...prev, [topicId]: !prev[topicId] }));
  };

  const handleSelectSubtopic = (subtopicId: string, fromDrawer = false) => {
    onSelectSubtopic(subtopicId);
    if (fromDrawer) {
      setDrawerOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const toggleChecklistItem = (idx: number) => {
    setCheckedItems((prev) => {
      const next = { ...prev, [idx]: !prev[idx] };
      try {
        localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  const filteredTopics = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return JS_TOPICS;
    return JS_TOPICS.map((topic) => {
      const topicMatches =
        topic.title.toLowerCase().includes(q) || topic.summary.toLowerCase().includes(q);
      if (topicMatches) return topic;
      const matchingSubs = topic.subtopics.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.code.toLowerCase().includes(q) ||
          (s.answer && s.answer.toLowerCase().includes(q))
      );
      if (matchingSubs.length === 0) return null;
      return { ...topic, subtopics: matchingSubs };
    }).filter((t): t is (typeof JS_TOPICS)[number] => t !== null);
  }, [filter]);

  const { topic: activeTopic, subtopic: activeSubtopic } = currentEntry;
  const checklistCount = activeSubtopic.checklist?.length ?? 0;
  const checklistDone = activeSubtopic.checklist
    ? activeSubtopic.checklist.filter((_, idx) => checkedItems[idx]).length
    : 0;

  const renderTopicTree = (fromDrawer: boolean) => (
    <>
      {/* Search box */}
      <div className="p-3 border-b shrink-0" style={{ borderColor: 'var(--border-hairline)' }}>
        <div
          className="min-h-[42px] lg:min-h-[36px] px-3 rounded-[8px] border flex items-center gap-2"
          style={{
            backgroundColor: 'var(--bg-page)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <Search size={14} strokeWidth={1.5} className="shrink-0" style={{ color: 'var(--text-muted)' }} />
          <input
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Filter topics & subtopics..."
            className="flex-1 min-w-0 bg-transparent text-[14px] lg:text-[13px] outline-none"
            style={{ color: 'var(--text-primary)' }}
          />
          {filter && (
            <button
              onClick={() => setFilter('')}
              aria-label="Clear filter"
              className="p-1 rounded-[4px] shrink-0 transition-colors duration-150 hover:bg-[var(--bg-raised)]"
              style={{ color: 'var(--text-muted)' }}
            >
              <X size={13} strokeWidth={1.75} />
            </button>
          )}
        </div>
      </div>

      {/* Expandable Topics & Subtopics */}
      <div
        className={
          fromDrawer
            ? 'flex-1 overflow-y-auto overscroll-contain p-2.5 pb-6 space-y-1'
            : 'max-h-[calc(100vh-230px)] overflow-y-auto p-2 space-y-1'
        }
      >
        {filteredTopics.length === 0 ? (
          <div className="py-8 px-3 text-center text-[13px]" style={{ color: 'var(--text-muted)' }}>
            No matching topics found.
          </div>
        ) : (
          filteredTopics.map((topic) => {
            const isExpanded = Boolean(filter.trim()) || Boolean(expandedTopics[topic.id]);
            const hasActiveChild = topic.id === activeTopic.id;
            return (
              <div key={topic.id} className="rounded-[8px]">
                <button
                  onClick={() => toggleTopic(topic.id)}
                  className="w-full min-h-[44px] lg:min-h-0 px-2.5 py-2 rounded-[8px] flex items-center justify-between gap-2 text-left text-[13.5px] lg:text-[13px] font-medium transition-[background-color,color,transform] ease-unslop duration-150 hover:bg-[var(--bg-raised)] active:scale-[0.98]"
                  style={{
                    color: hasActiveChild ? 'var(--text-primary)' : 'var(--text-secondary)',
                    backgroundColor: hasActiveChild ? 'var(--accent-soft)' : 'transparent',
                  }}
                >
                  <span className="truncate">{topic.title}</span>
                  <span className="inline-flex items-center gap-1 shrink-0">
                    <span
                      className="font-mono text-[10px] tabular-nums"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {topic.subtopics.length}
                    </span>
                    {isExpanded ? (
                      <ChevronDown size={14} strokeWidth={1.5} style={{ color: 'var(--text-muted)' }} />
                    ) : (
                      <ChevronRight size={14} strokeWidth={1.5} style={{ color: 'var(--text-muted)' }} />
                    )}
                  </span>
                </button>

                {isExpanded && (
                  <div
                    className="mt-0.5 mb-1.5 ml-3 pl-2.5 border-l space-y-0.5"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    {topic.subtopics.map((sub) => {
                      const active = sub.id === activeSubtopic.id;
                      return (
                        <button
                          key={sub.id}
                          onClick={() => handleSelectSubtopic(sub.id, fromDrawer)}
                          className="w-full min-h-[42px] lg:min-h-0 px-2.5 py-2 lg:px-2 lg:py-1.5 rounded-[6px] flex items-start gap-2 text-left text-[13px] lg:text-[12.5px] transition-[background-color,color,transform] ease-unslop duration-150 hover:bg-[var(--bg-raised)] active:scale-[0.98]"
                          style={{
                            backgroundColor: active ? 'var(--bg-raised)' : 'transparent',
                            color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                            fontWeight: active ? 500 : 400,
                          }}
                        >
                          <span
                            className="font-mono text-[11px] tabular-nums shrink-0 mt-[2px] lg:mt-[1px]"
                            style={{ color: active ? 'var(--accent)' : 'var(--text-muted)' }}
                          >
                            {sub.code}
                          </span>
                          <span className="leading-[1.35]">{sub.title}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </>
  );

  return (
    <div className="space-y-4 sm:space-y-6 animate-enter min-w-0">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-3 sm:gap-4">
        <div className="min-w-0">
          <h1
            className="text-[22px] sm:text-[28px] font-medium tracking-[-0.02em] text-balance"
            style={{ color: 'var(--text-primary)', lineHeight: 1.15 }}
          >
            {JS_FUNDAMENTALS_META.title}
          </h1>
          <p className="text-[13px] sm:text-[14px] mt-1.5" style={{ color: 'var(--text-secondary)' }}>
            {JS_FUNDAMENTALS_META.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 font-mono text-[11.5px] sm:text-[12px] tabular-nums">
          <span
            className="h-8 px-3 rounded-[8px] border inline-flex items-center gap-2"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-primary)',
            }}
          >
            <BookOpen size={14} strokeWidth={1.5} style={{ color: 'var(--accent)' }} />
            <span>
              {JS_TOPICS.length} topics · {ALL_JS_SUBTOPICS.length} subtopics
            </span>
          </span>
        </div>
      </div>

      {/* Mobile Topics Drawer Toggle (< lg) */}
      <div className="lg:hidden">
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-expanded={drawerOpen}
          aria-controls="js-topics-drawer"
          className="w-full min-h-[50px] px-3.5 py-2.5 rounded-[12px] border flex items-center justify-between gap-3 text-left transition-[background-color,border-color,transform] ease-unslop duration-150 hover:bg-[var(--bg-raised)] active:scale-[0.98]"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-hairline)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <span className="inline-flex items-center gap-2.5 min-w-0">
            <span
              className="w-8 h-8 rounded-[8px] flex items-center justify-center shrink-0"
              style={{
                backgroundColor: 'var(--accent-soft)',
                color: 'var(--accent)',
              }}
            >
              <ListTree size={16} strokeWidth={1.75} />
            </span>
            <span className="min-w-0">
              <span
                className="block text-[13px] font-medium leading-tight"
                style={{ color: 'var(--text-primary)' }}
              >
                Topics &amp; Subtopics
              </span>
              <span
                className="block text-[11.5px] truncate mt-0.5"
                style={{ color: 'var(--text-muted)' }}
              >
                {activeTopic.title}
              </span>
            </span>
          </span>

          <span className="inline-flex items-center gap-1.5 shrink-0">
            <span
              className="px-2 py-1 rounded-[6px] font-mono text-[11px] font-medium tabular-nums"
              style={{
                backgroundColor: 'var(--bg-raised)',
                color: 'var(--accent)',
              }}
            >
              {activeSubtopic.code} / {ALL_JS_SUBTOPICS.length}
            </span>
            <ChevronDown size={16} strokeWidth={1.5} style={{ color: 'var(--text-muted)' }} />
          </span>
        </button>
      </div>

      {/* Mobile Bottom Sheet Drawer (< lg) */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex flex-col justify-end">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <div
            id="js-topics-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Topics and subtopics"
            className="relative z-10 w-full max-h-[82dvh] rounded-t-[20px] border-t flex flex-col overflow-hidden animate-enter"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-hairline)',
              boxShadow: 'var(--shadow-float)',
            }}
          >
            {/* Drag handle */}
            <div className="pt-2.5 pb-1 flex justify-center shrink-0">
              <div
                className="w-10 h-1 rounded-full"
                style={{ backgroundColor: 'var(--border-strong)' }}
              />
            </div>

            {/* Sheet Header */}
            <div
              className="px-4 py-2.5 border-b flex items-center justify-between gap-3 shrink-0"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <div className="min-w-0">
                <div
                  className="text-[15px] font-medium leading-tight"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Topics &amp; Subtopics
                </div>
                <div
                  className="text-[12px] font-mono tabular-nums mt-0.5"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Viewing {activeSubtopic.code} ({currentIndex + 1} / {ALL_JS_SUBTOPICS.length})
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close topics drawer"
                className="min-w-[40px] min-h-[40px] rounded-[10px] border flex items-center justify-center shrink-0 transition-[background-color,transform] ease-unslop duration-150 hover:bg-[var(--bg-raised)] active:scale-[0.98]"
                style={{
                  backgroundColor: 'var(--bg-page)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-secondary)',
                }}
              >
                <X size={18} strokeWidth={1.75} />
              </button>
            </div>

            {renderTopicTree(true)}
          </div>
        </div>
      )}

      {/* Main Split Layout: Sticky Desktop Tree + Content & Answer Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-[320px_minmax(0,1fr)] gap-4 sm:gap-5 items-start">
        {/* Left Navigation Tree (Desktop lg+) */}
        <aside
          className="hidden lg:block rounded-[12px] border overflow-hidden lg:sticky lg:top-[76px]"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-hairline)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          {renderTopicTree(false)}
        </aside>

        {/* Right Detail / Answer Panel */}
        <article
          className="min-w-0 rounded-[12px] border p-4 sm:p-6 lg:p-7 space-y-5 sm:space-y-6"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-hairline)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          {/* Breadcrumb */}
          <div className="flex flex-wrap items-center gap-1.5 text-[11.5px] sm:text-[12px]" style={{ color: 'var(--text-muted)' }}>
            <span>JS Fundamentals</span>
            <ChevronRight size={12} strokeWidth={1.5} className="shrink-0" />
            <span className="break-words">{activeTopic.title}</span>
            <ChevronRight size={12} strokeWidth={1.5} className="shrink-0" />
            <span className="font-mono tabular-nums" style={{ color: 'var(--accent)' }}>
              {activeSubtopic.code}
            </span>
          </div>

          {/* Subtopic Title */}
          <div className="border-b pb-4" style={{ borderColor: 'var(--border-hairline)' }}>
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              <span
                className="px-2 py-0.5 rounded-[6px] font-mono text-[11px] font-medium tabular-nums shrink-0"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  color: 'var(--accent)',
                }}
              >
                {activeSubtopic.code}
              </span>
              <h2
                className="text-[19px] sm:text-[22px] font-medium tracking-[-0.015em] text-balance"
                style={{ color: 'var(--text-primary)', lineHeight: 1.25 }}
              >
                {activeSubtopic.title}
              </h2>
            </div>
            <p className="text-[13px] mt-2" style={{ color: 'var(--text-muted)' }}>
              {activeTopic.summary}
            </p>
          </div>

          {/* Paragraphs */}
          {activeSubtopic.paragraphs && activeSubtopic.paragraphs.length > 0 && (
            <div className="space-y-3.5">
              {activeSubtopic.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className="text-[14px] sm:text-[14.5px] leading-[1.7] m-0"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {renderInlineCode(p)}
                </p>
              ))}
            </div>
          )}

          {/* Bullets */}
          {activeSubtopic.bullets && activeSubtopic.bullets.length > 0 && (
            <ul className="space-y-2 pl-5 list-disc m-0" style={{ color: 'var(--text-secondary)' }}>
              {activeSubtopic.bullets.map((b, i) => (
                <li key={i} className="text-[13.5px] sm:text-[14px] leading-[1.65]">
                  {renderInlineCode(b)}
                </li>
              ))}
            </ul>
          )}

          {/* Primary Code Block */}
          {activeSubtopic.codeBlock && (
            <CodeCard
              label={activeSubtopic.codeBlock.label}
              content={activeSubtopic.codeBlock.content}
            />
          )}

          {/* Extra Code Blocks */}
          {activeSubtopic.extraCodeBlocks && activeSubtopic.extraCodeBlocks.length > 0 && (
            <div className="space-y-4">
              {activeSubtopic.extraCodeBlocks.map((block, i) => (
                <CodeCard key={i} label={block.label} content={block.content} />
              ))}
            </div>
          )}

          {/* Table */}
          {activeSubtopic.table && (
            <div
              className="w-full max-w-full rounded-[10px] border overflow-x-auto"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <table className="w-full min-w-[420px] text-left border-collapse text-[13px] sm:text-[13.5px]">
                <thead>
                  <tr
                    style={{
                      backgroundColor: 'var(--bg-raised)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {activeSubtopic.table.headers.map((header, i) => (
                      <th
                        key={i}
                        className="px-3.5 sm:px-4 py-2.5 font-medium border-b whitespace-nowrap"
                        style={{ borderColor: 'var(--border-hairline)' }}
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {activeSubtopic.table.rows.map((row, rIdx) => (
                    <tr
                      key={rIdx}
                      className="border-b last:border-b-0"
                      style={{
                        borderColor: 'var(--border-hairline)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-3.5 sm:px-4 py-2.5 leading-[1.5] ${cIdx === 0 ? 'font-medium' : ''}`}
                          style={cIdx === 0 ? { color: 'var(--text-primary)' } : undefined}
                        >
                          {renderInlineCode(cell)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Answer / Explanation Box */}
          {activeSubtopic.answer && (
            <div
              className="rounded-[10px] border p-3.5 sm:p-4 space-y-1.5"
              style={{
                backgroundColor: 'var(--positive-soft)',
                borderColor: 'rgba(22, 163, 74, 0.28)',
              }}
            >
              <div
                className="flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wide"
                style={{ color: 'var(--positive)' }}
              >
                <Sparkles size={13} strokeWidth={2} />
                <span>Answer</span>
              </div>
              <p
                className="text-[13.5px] sm:text-[14px] leading-[1.65] m-0 whitespace-pre-line break-words"
                style={{ color: 'var(--text-primary)' }}
              >
                {renderInlineCode(activeSubtopic.answer)}
              </p>
            </div>
          )}

          {/* Callout Note */}
          {activeSubtopic.callout && (
            <div
              className="rounded-[10px] border p-3.5 sm:p-4 flex items-start gap-2.5"
              style={{
                backgroundColor: 'var(--accent-soft)',
                borderColor: 'rgba(91, 155, 255, 0.24)',
              }}
            >
              <Lightbulb
                size={16}
                strokeWidth={1.75}
                className="shrink-0 mt-0.5"
                style={{ color: 'var(--accent)' }}
              />
              <p
                className="text-[13px] sm:text-[13.5px] leading-[1.6] m-0 break-words"
                style={{ color: 'var(--text-primary)' }}
              >
                {renderInlineCode(activeSubtopic.callout)}
              </p>
            </div>
          )}

          {/* Interactive Mastery Checklist */}
          {activeSubtopic.checklist && activeSubtopic.checklist.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-[12px]">
                <span style={{ color: 'var(--text-secondary)' }}>Progress saved locally</span>
                <span className="font-mono tabular-nums" style={{ color: 'var(--accent)' }}>
                  {checklistDone} / {checklistCount} checked
                </span>
              </div>
              <div className="space-y-2">
                {activeSubtopic.checklist.map((item, idx) => {
                  const checked = Boolean(checkedItems[idx]);
                  return (
                    <button
                      key={idx}
                      onClick={() => toggleChecklistItem(idx)}
                      className="w-full min-h-[44px] p-3 rounded-[8px] border flex items-start gap-3 text-left transition-[background-color,border-color,transform] ease-unslop duration-150 hover:bg-[var(--bg-raised)] active:scale-[0.98]"
                      style={{
                        backgroundColor: checked ? 'var(--positive-soft)' : 'var(--bg-page)',
                        borderColor: checked ? 'rgba(22, 163, 74, 0.35)' : 'var(--border-hairline)',
                      }}
                    >
                      <span
                        className="w-4 h-4 rounded-[4px] border flex items-center justify-center shrink-0 mt-0.5"
                        style={{
                          backgroundColor: checked ? 'var(--positive)' : 'transparent',
                          borderColor: checked ? 'var(--positive)' : 'var(--border-strong)',
                          color: '#ffffff',
                        }}
                      >
                        {checked && <Check size={11} strokeWidth={2.5} />}
                      </span>
                      <span
                        className={`text-[13.5px] leading-[1.5] ${checked ? 'line-through opacity-80' : ''}`}
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {item}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Previous / Next Navigation */}
          <div
            className="pt-4 sm:pt-5 border-t grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            {prevEntry ? (
              <button
                onClick={() => handleSelectSubtopic(prevEntry.subtopic.id)}
                className="w-full min-h-[52px] sm:min-h-[48px] px-3.5 py-2.5 rounded-[10px] border flex items-center gap-2.5 text-left min-w-0 transition-[background-color,border-color,transform] ease-unslop duration-150 hover:bg-[var(--bg-raised)] active:scale-[0.98]"
                style={{
                  backgroundColor: 'var(--bg-page)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-secondary)',
                }}
              >
                <ChevronLeft size={16} strokeWidth={1.5} className="shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    Previous
                  </div>
                  <div className="text-[13px] font-medium truncate" style={{ color: 'var(--text-primary)' }}>
                    <span className="font-mono tabular-nums mr-1">{prevEntry.subtopic.code}</span>
                    {prevEntry.subtopic.title}
                  </div>
                </div>
              </button>
            ) : (
              <div className="hidden sm:block" />
            )}

            {nextEntry ? (
              <button
                onClick={() => handleSelectSubtopic(nextEntry.subtopic.id)}
                className="w-full min-h-[52px] sm:min-h-[48px] px-3.5 py-2.5 rounded-[10px] border flex items-center justify-end gap-2.5 text-right min-w-0 transition-[background-color,border-color,transform] ease-unslop duration-150 hover:bg-[var(--bg-raised)] active:scale-[0.98]"
                style={{
                  backgroundColor: 'var(--bg-page)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-secondary)',
                }}
              >
                <div className="min-w-0 flex-1">
                  <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    Next
                  </div>
                  <div className="text-[13px] font-medium truncate" style={{ color: 'var(--text-primary)' }}>
                    <span className="font-mono tabular-nums mr-1">{nextEntry.subtopic.code}</span>
                    {nextEntry.subtopic.title}
                  </div>
                </div>
                <ChevronRight size={16} strokeWidth={1.5} className="shrink-0" />
              </button>
            ) : (
              <div className="hidden sm:block" />
            )}
          </div>
        </article>
      </div>
    </div>
  );
}
