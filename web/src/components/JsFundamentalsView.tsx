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
  Search,
  Sparkles,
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
          className="px-1.5 py-0.5 rounded-[4px] font-mono text-[12.5px] border"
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
      className="rounded-[10px] border overflow-hidden"
      style={{
        backgroundColor: 'var(--bg-sidebar)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div
        className="px-3.5 h-9 border-b flex items-center justify-between text-[12px]"
        style={{
          backgroundColor: 'var(--bg-raised)',
          borderColor: 'var(--border-hairline)',
          color: 'var(--text-muted)',
        }}
      >
        <span className="inline-flex items-center gap-1.5 font-mono">
          <FileCode2 size={13} strokeWidth={1.5} />
          <span>{label || 'JavaScript'}</span>
        </span>
        <button
          onClick={handleCopy}
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[5px] transition-colors ease-unslop duration-150 hover:bg-[var(--bg-card)]"
          style={{ color: copied ? 'var(--positive)' : 'var(--text-secondary)' }}
        >
          {copied ? <Check size={12} strokeWidth={2} /> : <Copy size={12} strokeWidth={1.5} />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <pre
        className="p-4 overflow-x-auto font-mono text-[13px] leading-[1.6] m-0"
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

  const toggleTopic = (topicId: string) => {
    setExpandedTopics((prev) => ({ ...prev, [topicId]: !prev[topicId] }));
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

  return (
    <div className="space-y-6 animate-enter">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1
            className="text-[28px] font-medium tracking-[-0.02em]"
            style={{ color: 'var(--text-primary)', lineHeight: 1.15 }}
          >
            {JS_FUNDAMENTALS_META.title}
          </h1>
          <p className="text-[14px] mt-1.5" style={{ color: 'var(--text-secondary)' }}>
            {JS_FUNDAMENTALS_META.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 font-mono text-[12px] tabular-nums">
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

      {/* Main Split Layout: Topic/Subtopic Tree + Content & Answer Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-[320px_minmax(0,1fr)] gap-5 items-start">
        {/* Left Navigation Tree */}
        <aside
          className="rounded-[12px] border overflow-hidden lg:sticky lg:top-[76px]"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-hairline)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          {/* Search box */}
          <div className="p-3 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
            <div
              className="h-9 px-2.5 rounded-[8px] border flex items-center gap-2"
              style={{
                backgroundColor: 'var(--bg-page)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <Search size={14} strokeWidth={1.5} style={{ color: 'var(--text-muted)' }} />
              <input
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                placeholder="Filter topics & subtopics..."
                className="flex-1 bg-transparent text-[13px] outline-none"
                style={{ color: 'var(--text-primary)' }}
              />
            </div>
          </div>

          {/* Expandable Topics & Subtopics */}
          <div className="max-h-[calc(100vh-230px)] overflow-y-auto p-2 space-y-1">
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
                      className="w-full px-2.5 py-2 rounded-[8px] flex items-center justify-between gap-2 text-left text-[13px] font-medium transition-colors ease-unslop duration-150 hover:bg-[var(--bg-raised)]"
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
                              onClick={() => onSelectSubtopic(sub.id)}
                              className="w-full px-2 py-1.5 rounded-[6px] flex items-start gap-2 text-left text-[12.5px] transition-colors ease-unslop duration-150 hover:bg-[var(--bg-raised)]"
                              style={{
                                backgroundColor: active ? 'var(--bg-raised)' : 'transparent',
                                color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                                fontWeight: active ? 500 : 400,
                              }}
                            >
                              <span
                                className="font-mono text-[11px] tabular-nums shrink-0 mt-[1px]"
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
        </aside>

        {/* Right Detail / Answer Panel */}
        <article
          className="rounded-[12px] border p-5 sm:p-7 space-y-6"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-hairline)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          {/* Breadcrumb */}
          <div className="flex flex-wrap items-center gap-1.5 text-[12px]" style={{ color: 'var(--text-muted)' }}>
            <span>JS Fundamentals</span>
            <ChevronRight size={12} strokeWidth={1.5} />
            <span>{activeTopic.title}</span>
            <ChevronRight size={12} strokeWidth={1.5} />
            <span className="font-mono" style={{ color: 'var(--accent)' }}>
              {activeSubtopic.code}
            </span>
          </div>

          {/* Subtopic Title */}
          <div className="border-b pb-4" style={{ borderColor: 'var(--border-hairline)' }}>
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className="px-2 py-0.5 rounded-[6px] font-mono text-[11px] font-medium"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  color: 'var(--accent)',
                }}
              >
                {activeSubtopic.code}
              </span>
              <h2
                className="text-[22px] font-medium tracking-[-0.015em]"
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
                  className="text-[14.5px] leading-[1.7] m-0"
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
                <li key={i} className="text-[14px] leading-[1.65]">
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
              className="rounded-[10px] border overflow-x-auto"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <table className="w-full text-left border-collapse text-[13.5px]">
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
                        className="px-4 py-2.5 font-medium border-b whitespace-nowrap"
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
                          className={`px-4 py-2.5 leading-[1.5] ${cIdx === 0 ? 'font-medium' : ''}`}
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
              className="rounded-[10px] border p-4 space-y-1.5"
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
                className="text-[14px] leading-[1.65] m-0 whitespace-pre-line"
                style={{ color: 'var(--text-primary)' }}
              >
                {renderInlineCode(activeSubtopic.answer)}
              </p>
            </div>
          )}

          {/* Callout Note */}
          {activeSubtopic.callout && (
            <div
              className="rounded-[10px] border p-4 flex items-start gap-2.5"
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
                className="text-[13.5px] leading-[1.6] m-0"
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
                      className="w-full p-3 rounded-[8px] border flex items-start gap-3 text-left transition-colors ease-unslop duration-150 hover:bg-[var(--bg-raised)]"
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
            className="pt-5 border-t flex flex-wrap items-center justify-between gap-3"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            {prevEntry ? (
              <button
                onClick={() => onSelectSubtopic(prevEntry.subtopic.id)}
                className="px-3 py-2 rounded-[8px] border flex items-center gap-2 text-left transition-colors ease-unslop duration-150 hover:bg-[var(--bg-raised)]"
                style={{
                  backgroundColor: 'var(--bg-page)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-secondary)',
                }}
              >
                <ChevronLeft size={15} strokeWidth={1.5} />
                <div>
                  <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    Previous
                  </div>
                  <div className="text-[13px] font-medium" style={{ color: 'var(--text-primary)' }}>
                    {prevEntry.subtopic.code} {prevEntry.subtopic.title}
                  </div>
                </div>
              </button>
            ) : (
              <div />
            )}

            {nextEntry ? (
              <button
                onClick={() => onSelectSubtopic(nextEntry.subtopic.id)}
                className="px-3 py-2 rounded-[8px] border flex items-center gap-2 text-right transition-colors ease-unslop duration-150 hover:bg-[var(--bg-raised)]"
                style={{
                  backgroundColor: 'var(--bg-page)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-secondary)',
                }}
              >
                <div>
                  <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    Next
                  </div>
                  <div className="text-[13px] font-medium" style={{ color: 'var(--text-primary)' }}>
                    {nextEntry.subtopic.code} {nextEntry.subtopic.title}
                  </div>
                </div>
                <ChevronRight size={15} strokeWidth={1.5} />
              </button>
            ) : (
              <div />
            )}
          </div>
        </article>
      </div>
    </div>
  );
}
