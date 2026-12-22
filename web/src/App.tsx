import { useEffect, useState } from 'react';
import {
  BookOpen,
  Brain,
  CalendarDays,
  ChevronDown,
  ChevronRight,
  Code2,
  Compass,
  Layers,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Network,
  RotateCcw,
  Search,
  Sun,
  Users,
  X,
} from 'lucide-react';
import { AIView } from './components/AIView';
import { CapstoneView } from './components/CapstoneView';
import { CommandSearchModal } from './components/CommandSearchModal';
import { DesignView } from './components/DesignView';
import { DsaView } from './components/DsaView';
import { JsFundamentalsView } from './components/JsFundamentalsView';
import { OverviewView } from './components/OverviewView';
import { PeopleView } from './components/PeopleView';
import { RoadmapView } from './components/RoadmapView';
import { StrategyView } from './components/StrategyView';
import { ALL_AI_DAYS } from './data/aiEngineeringData';
import { DSA_PROBLEMS } from './data/dsaPlaybookData';
import { ALL_JS_SUBTOPICS, JS_TOPICS } from './data/jsFundamentalsData';
import type { NavSection } from './data/types';
import { useAuth } from './hooks/useAuth';
import { usePrepStore } from './hooks/usePrepStore';

const NAV_PRIMARY: { id: NavSection; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'roadmap', label: '12-week roadmap', icon: CalendarDays },
  { id: 'capstone', label: 'VaultFlow capstone', icon: Layers },
  { id: 'ai', label: 'AI Engineering + MCP', icon: Brain },
];

const NAV_PRACTICE: { id: NavSection; label: string; icon: typeof Code2 }[] = [
  { id: 'dsa', label: 'DSA playbook', icon: Code2 },
  { id: 'design', label: 'LLD, HLD & UI drills', icon: Network },
  { id: 'strategy', label: 'Gates & job strategy', icon: Compass },
  { id: 'people', label: 'People', icon: Users },
];

const SECTION_TITLES: Record<NavSection, string> = {
  overview: 'Overview',
  roadmap: '12-week roadmap',
  capstone: 'VaultFlow capstone',
  ai: 'AI Engineering + MCP',
  'js-fundamentals': 'JS Fundamentals',
  dsa: 'DSA playbook',
  design: 'LLD, HLD & UI drills',
  strategy: 'Gates & job strategy',
  people: 'People',
};

const MOBILE_TABS: { id: NavSection | 'more'; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Home', icon: LayoutDashboard },
  { id: 'roadmap', label: 'Roadmap', icon: CalendarDays },
  { id: 'js-fundamentals', label: 'JS', icon: BookOpen },
  { id: 'ai', label: 'AI', icon: Brain },
  { id: 'more', label: 'More', icon: Menu },
];

export function App() {
  const { signOut } = useAuth();
  const {
    theme,
    toggleTheme,
    state,
    setActiveWeek,
    setActiveAiDay,
    cycleDsaStatus,
    setDsaNote,
    toggleDay,
    toggleMilestone,
    toggleLld,
    toggleHld,
    toggleMc,
    toggleAiDay,
    toggleAiTask,
    setWeeklyScore,
    resetProgress,
  } = usePrepStore();

  const [section, setSection] = useState<NavSection>('overview');
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [jsNavExpanded, setJsNavExpanded] = useState(false);
  const [selectedJsSubtopic, setSelectedJsSubtopic] = useState<string>(
    ALL_JS_SUBTOPICS[0]?.subtopic.id ?? 'js-0-1'
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavigate = (nextSection: NavSection, week?: number, jsSubtopicId?: string) => {
    setSection(nextSection);
    if (week) setActiveWeek(week);
    if (jsSubtopicId) {
      setSelectedJsSubtopic(jsSubtopicId);
      setJsNavExpanded(true);
    } else if (nextSection === 'js-fundamentals') {
      setJsNavExpanded(true);
    }
    setMobileNavOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const solvedCount = DSA_PROBLEMS.filter((p) => state.dsaStatus[p.id] === 'solved').length;
  const milestonesDone = Object.values(state.completedMilestones).filter(Boolean).length;
  const aiDaysDone = ALL_AI_DAYS.filter((d) => state.completedAiDays[d.id]).length;

  const renderSidebarContent = () => (
    <div className="flex flex-col min-h-full p-4">
      {/* Brand Wordmark (Flat, quiet mark) */}
      <div className="flex items-center justify-between px-2 h-9">
        <button
          onClick={() => handleNavigate('overview')}
          className="flex items-center gap-2.5 text-left"
        >
          <span
            className="w-6 h-6 rounded-[6px] flex items-center justify-center font-mono text-[11px] font-bold tracking-tight bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-sm"
          >
            hk
          </span>
          <span className="text-[16px] font-semibold tracking-[-0.01em]" style={{ color: 'var(--text-primary)' }}>
            hkPreparation
          </span>
        </button>

        <button
          onClick={() => setMobileNavOpen(false)}
          className="lg:hidden h-10 w-10 rounded-[8px] flex items-center justify-center active:scale-[0.96] transition-transform duration-150"
          style={{ color: 'var(--text-muted)' }}
          aria-label="Close navigation"
        >
          <X size={18} strokeWidth={1.5} />
        </button>
      </div>

      {/* Quick Search Button */}
      <button
        onClick={() => setSearchOpen(true)}
        className="mt-4 h-9 px-3 rounded-[8px] border flex items-center justify-between text-[13px] transition-colors ease-unslop duration-150 hover:bg-[var(--bg-raised)]"
        style={{
          backgroundColor: 'var(--bg-page)',
          borderColor: 'var(--border-hairline)',
          color: 'var(--text-muted)',
        }}
      >
        <span className="inline-flex items-center gap-2">
          <Search size={14} strokeWidth={1.5} />
          <span>Search</span>
        </span>
        <kbd
          className="px-1.5 py-0.5 rounded-[4px] border font-mono text-[11px]"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-hairline)',
            color: 'var(--text-muted)',
          }}
        >
          ⌘K
        </kbd>
      </button>

      {/* Navigation Group 1 */}
      <div className="mt-6 mb-2 px-2 text-[12px]" style={{ color: 'var(--text-muted)' }}>
        Curriculum
      </div>
      <nav className="space-y-1">
        {NAV_PRIMARY.map((item) => {
          const Icon = item.icon;
          const active = section === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleNavigate(item.id)}
              className="w-full h-9 px-2.5 rounded-[8px] flex items-center justify-between text-[14px] transition-colors ease-unslop duration-150"
              style={{
                backgroundColor: active ? 'var(--bg-raised)' : 'transparent',
                color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                boxShadow: active ? 'var(--highlight-top)' : undefined,
              }}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <span className="w-4 flex items-center justify-center shrink-0">
                  <Icon
                    size={16}
                    strokeWidth={1.5}
                    style={{ color: active ? 'var(--accent)' : 'var(--text-muted)' }}
                  />
                </span>
                <span className="truncate">{item.label}</span>
              </span>
              {item.id === 'roadmap' && (
                <span className="font-mono text-[11px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
                  W{String(state.activeWeek).padStart(2, '0')}
                </span>
              )}
              {item.id === 'capstone' && (
                <span className="font-mono text-[11px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
                  {milestonesDone}/12
                </span>
              )}
              {item.id === 'ai' && (
                <span className="font-mono text-[11px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
                  {aiDaysDone}/{ALL_AI_DAYS.length}
                </span>
              )}
            </button>
          );
        })}

        {/* Sub-navigation: JS Fundamentals */}
        <div>
          <button
            onClick={() => handleNavigate('js-fundamentals')}
            className="w-full min-h-[42px] lg:min-h-0 lg:h-9 px-2.5 rounded-[8px] flex items-center justify-between text-[14px] transition-colors ease-unslop duration-150"
            style={{
              backgroundColor: section === 'js-fundamentals' ? 'var(--bg-raised)' : 'transparent',
              color: section === 'js-fundamentals' ? 'var(--text-primary)' : 'var(--text-secondary)',
              boxShadow: section === 'js-fundamentals' ? 'var(--highlight-top)' : undefined,
            }}
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <span className="w-4 flex items-center justify-center shrink-0">
                <BookOpen
                  size={16}
                  strokeWidth={1.5}
                  style={{ color: section === 'js-fundamentals' ? 'var(--accent)' : 'var(--text-muted)' }}
                />
              </span>
              <span className="truncate">JS Fundamentals</span>
            </span>
            <span className="inline-flex items-center gap-1 shrink-0">
              <span className="font-mono text-[11px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
                {JS_TOPICS.length}
              </span>
              <span
                className="hidden lg:inline-flex items-center justify-center p-0.5 rounded hover:bg-[var(--bg-card)]"
                onClick={(e) => {
                  e.stopPropagation();
                  setJsNavExpanded((prev) => !prev);
                }}
              >
                {jsNavExpanded ? (
                  <ChevronDown size={13} strokeWidth={1.5} style={{ color: 'var(--text-muted)' }} />
                ) : (
                  <ChevronRight size={13} strokeWidth={1.5} style={{ color: 'var(--text-muted)' }} />
                )}
              </span>
            </span>
          </button>

          {jsNavExpanded && (
            <div
              className="hidden lg:block mt-1 ml-4 pl-2.5 border-l space-y-0.5"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              {JS_TOPICS.map((topic) => {
                const firstSub = topic.subtopics[0];
                const isTopicActive =
                  section === 'js-fundamentals' &&
                  topic.subtopics.some((s) => s.id === selectedJsSubtopic);
                return (
                  <button
                    key={topic.id}
                    onClick={() => handleNavigate('js-fundamentals', undefined, firstSub?.id)}
                    className="w-full px-2 py-1.5 rounded-[6px] flex items-center justify-between gap-2 text-left text-[12px] transition-colors ease-unslop duration-150 hover:bg-[var(--bg-raised)]"
                    style={{
                      backgroundColor: isTopicActive ? 'var(--accent-soft)' : 'transparent',
                      color: isTopicActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                    }}
                  >
                    <span className="truncate">{topic.title}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </nav>

      {/* Navigation Group 2 */}
      <div className="mt-6 mb-2 px-2 text-[12px]" style={{ color: 'var(--text-muted)' }}>
        Interview practice
      </div>
      <nav className="space-y-1">
        {NAV_PRACTICE.map((item) => {
          const Icon = item.icon;
          const active = section === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleNavigate(item.id)}
              className="w-full h-9 px-2.5 rounded-[8px] flex items-center justify-between text-[14px] transition-colors ease-unslop duration-150"
              style={{
                backgroundColor: active ? 'var(--bg-raised)' : 'transparent',
                color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                boxShadow: active ? 'var(--highlight-top)' : undefined,
              }}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <span className="w-4 flex items-center justify-center shrink-0">
                  <Icon
                    size={16}
                    strokeWidth={1.5}
                    style={{ color: active ? 'var(--accent)' : 'var(--text-muted)' }}
                  />
                </span>
                <span className="truncate">{item.label}</span>
              </span>
              {item.id === 'dsa' && (
                <span className="font-mono text-[11px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
                  {solvedCount}/{DSA_PROBLEMS.length}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom Progress & Reset */}
      <div className="mt-auto pt-4 border-t space-y-3" style={{ borderColor: 'var(--border-hairline)' }}>
        <div
          className="rounded-[10px] p-3 border"
          style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-hairline)' }}
        >
          <div className="flex items-center justify-between text-[12px]">
            <span style={{ color: 'var(--text-secondary)' }}>Target bar</span>
            <span className="font-mono tabular-nums" style={{ color: 'var(--text-primary)' }}>₹25 LPA+</span>
          </div>
          <div className="flex items-center justify-between text-[12px] mt-1">
            <span style={{ color: 'var(--text-muted)' }}>Weekly pace</span>
            <span className="font-mono tabular-nums" style={{ color: 'var(--text-muted)' }}>35h + 7h AI</span>
          </div>
        </div>

        {!confirmReset ? (
          <button
            onClick={() => setConfirmReset(true)}
            className="w-full h-8 px-2.5 rounded-[8px] flex items-center gap-2 text-[12px] transition-colors ease-unslop duration-150 hover:bg-[var(--bg-raised)]"
            style={{ color: 'var(--text-muted)' }}
          >
            <RotateCcw size={13} strokeWidth={1.5} />
            <span>Reset progress</span>
          </button>
        ) : (
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => {
                resetProgress();
                setConfirmReset(false);
              }}
              className="flex-1 h-8 rounded-[6px] text-[12px] font-medium"
              style={{ backgroundColor: 'var(--negative-soft)', color: 'var(--negative)' }}
            >
              Confirm reset
            </button>
            <button
              onClick={() => setConfirmReset(false)}
              className="h-8 px-2.5 rounded-[6px] border text-[12px]"
              style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}
            >
              Cancel
            </button>
          </div>
        )}

        <button
          onClick={() => signOut()}
          className="w-full h-8 px-2.5 rounded-[8px] flex items-center gap-2 text-[12px] transition-colors ease-unslop duration-150 hover:bg-[var(--negative-soft)]"
          style={{ color: 'var(--text-muted)' }}
        >
          <LogOut size={13} strokeWidth={1.5} />
          <span>Sign out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: 'var(--bg-page)', color: 'var(--text-primary)' }}>
      {/* Desktop Sidebar (260px) */}
      <aside
        className="hidden lg:block w-[260px] shrink-0 border-r sticky top-0 h-screen overflow-y-auto overscroll-contain"
        style={{
          backgroundColor: 'var(--bg-sidebar)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        {renderSidebarContent()}
      </aside>

      {/* Mobile Drawer */}
      {mobileNavOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden flex"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
          onClick={() => setMobileNavOpen(false)}
        >
          <aside
            className="w-[272px] max-w-[85vw] h-full border-r overflow-y-auto overscroll-contain pb-safe"
            style={{
              backgroundColor: 'var(--bg-sidebar)',
              borderColor: 'var(--border-hairline)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {renderSidebarContent()}
          </aside>
        </div>
      )}

      {/* Main Content Shell */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar (56px, safe-area aware on notched phones) */}
        <header
          className="h-14 pt-safe border-b px-3 sm:px-6 md:px-8 flex items-center justify-between gap-2 sticky top-0 z-30 backdrop-blur-md"
          style={{
            backgroundColor: 'var(--bg-page)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              onClick={() => setMobileNavOpen(true)}
              className="lg:hidden h-10 w-10 shrink-0 rounded-[10px] border flex items-center justify-center active:scale-[0.96] transition-transform duration-150"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-primary)',
              }}
              aria-label="Open navigation"
            >
              <Menu size={18} strokeWidth={1.5} />
            </button>

            <div className="flex items-center gap-2 text-[13px] min-w-0">
              <span className="font-mono text-[11px] sm:text-[12px] shrink-0 px-1.5 py-0.5 rounded-[5px]" style={{ color: 'var(--accent)', backgroundColor: 'var(--accent-soft)' }}>
                W{String(state.activeWeek).padStart(2, '0')}
              </span>
              <span className="lg:hidden font-medium text-[15px] truncate" style={{ color: 'var(--text-primary)' }}>
                {SECTION_TITLES[section]}
              </span>
              <span className="hidden lg:inline" style={{ color: 'var(--text-muted)' }}>/</span>
              <span className="hidden lg:inline truncate" style={{ color: 'var(--text-secondary)' }}>
                Full-Stack Engineering &amp; Interview Command Center
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setSearchOpen(true)}
              className="h-10 w-10 sm:w-auto sm:h-9 sm:px-3 rounded-[10px] sm:rounded-[8px] border inline-flex items-center justify-center gap-2 text-[12px] transition-colors ease-unslop duration-150 hover:bg-[var(--bg-raised)] active:scale-[0.96]"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-secondary)',
              }}
              aria-label="Quick search"
            >
              <Search size={16} strokeWidth={1.5} />
              <span className="hidden sm:inline">Quick jump</span>
              <kbd className="hidden sm:inline font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>⌘K</kbd>
            </button>

            <button
              onClick={toggleTheme}
              className="h-10 w-10 sm:w-auto sm:h-9 sm:px-3 rounded-[10px] sm:rounded-[8px] border inline-flex items-center justify-center gap-2 text-[12px] transition-colors ease-unslop duration-150 hover:bg-[var(--bg-raised)] active:scale-[0.96]"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-primary)',
              }}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              {theme === 'dark' ? (
                <>
                  <Sun size={16} strokeWidth={1.5} style={{ color: 'var(--text-secondary)' }} />
                  <span className="hidden sm:inline">Light</span>
                </>
              ) : (
                <>
                  <Moon size={16} strokeWidth={1.5} style={{ color: 'var(--text-secondary)' }} />
                  <span className="hidden sm:inline">Dark</span>
                </>
              )}
            </button>
          </div>
        </header>

        {/* Main Content Area capped at 1440px; extra bottom padding on mobile for bottom nav bar */}
        <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 pt-5 pb-24 lg:py-8">
          {section === 'overview' && (
            <OverviewView
              activeWeek={state.activeWeek}
              dsaStatus={state.dsaStatus}
              completedDays={state.completedDays}
              completedMilestones={state.completedMilestones}
              completedLld={state.completedLld}
              completedHld={state.completedHld}
              completedMc={state.completedMc}
              completedAiDays={state.completedAiDays}
              onSelectWeek={setActiveWeek}
              onNavigate={handleNavigate}
            />
          )}

          {section === 'roadmap' && (
            <RoadmapView
              activeWeek={state.activeWeek}
              onSelectWeek={setActiveWeek}
              completedDays={state.completedDays}
              onToggleDay={toggleDay}
              completedMilestones={state.completedMilestones}
              onToggleMilestone={toggleMilestone}
              dsaStatus={state.dsaStatus}
              onCycleDsa={cycleDsaStatus}
            />
          )}

          {section === 'capstone' && (
            <CapstoneView
              completedMilestones={state.completedMilestones}
              onToggleMilestone={toggleMilestone}
            />
          )}

          {section === 'dsa' && (
            <DsaView
              dsaStatus={state.dsaStatus}
              dsaNotes={state.dsaNotes}
              onCycleStatus={cycleDsaStatus}
              onSaveNote={setDsaNote}
            />
          )}

          {section === 'design' && (
            <DesignView
              completedLld={state.completedLld}
              completedHld={state.completedHld}
              completedMc={state.completedMc}
              onToggleLld={toggleLld}
              onToggleHld={toggleHld}
              onToggleMc={toggleMc}
            />
          )}

          {section === 'strategy' && (
            <StrategyView
              activeWeek={state.activeWeek}
              weeklyScores={state.weeklyScores}
              onUpdateScore={setWeeklyScore}
            />
          )}

          {section === 'people' && <PeopleView />}

          {section === 'ai' && (
            <AIView
              activeDay={state.activeAiDay}
              onSelectDay={setActiveAiDay}
              completedAiDays={state.completedAiDays}
              onToggleAiDay={toggleAiDay}
              completedAiTasks={state.completedAiTasks}
              onToggleAiTask={toggleAiTask}
            />
          )}

          {section === 'js-fundamentals' && (
            <JsFundamentalsView
              selectedSubtopicId={selectedJsSubtopic}
              onSelectSubtopic={setSelectedJsSubtopic}
            />
          )}
        </main>

        <footer
          className="hidden lg:flex border-t px-6 md:px-8 py-4 text-[12px] flex-wrap items-center justify-between gap-2"
          style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}
        >
          <span>Progress synced via Firebase Realtime Database</span>
          <span>Design system adapted from unslop by @heydamir (CC BY 4.0)</span>
        </footer>
      </div>

      {/* Fixed Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Mobile navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 border-t pb-safe"
        style={{
          backgroundColor: 'var(--bg-sidebar)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div className="grid grid-cols-5 h-[60px] px-1">
          {MOBILE_TABS.map((tab) => {
            const Icon = tab.icon;
            const isMore = tab.id === 'more';
            const isSecondarySection =
              section === 'capstone' ||
              section === 'dsa' ||
              section === 'design' ||
              section === 'strategy' ||
              section === 'people';
            const active = isMore ? mobileNavOpen || isSecondarySection : section === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  if (isMore) {
                    setMobileNavOpen(true);
                  } else {
                    handleNavigate(tab.id as NavSection);
                  }
                }}
                className="flex flex-col items-center justify-center gap-0.5 rounded-[10px] my-1 mx-0.5 active:scale-[0.94] transition-transform duration-150"
                style={{
                  color: active ? 'var(--accent)' : 'var(--text-muted)',
                  backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                }}
              >
                <Icon size={18} strokeWidth={active ? 2 : 1.6} />
                <span className="text-[10.5px] font-medium leading-none">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      <CommandSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={handleNavigate}
      />
    </div>
  );
}

export default App;
