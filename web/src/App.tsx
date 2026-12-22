import { useEffect, useState } from 'react';
import {
  Brain,
  CalendarDays,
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
import { OverviewView } from './components/OverviewView';
import { PeopleView } from './components/PeopleView';
import { RoadmapView } from './components/RoadmapView';
import { StrategyView } from './components/StrategyView';
import { ALL_AI_DAYS } from './data/aiEngineeringData';
import { DSA_PROBLEMS } from './data/dsaPlaybookData';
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

  const handleNavigate = (nextSection: NavSection, week?: number) => {
    setSection(nextSection);
    if (week) setActiveWeek(week);
    setMobileNavOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const solvedCount = DSA_PROBLEMS.filter((p) => state.dsaStatus[p.id] === 'solved').length;
  const milestonesDone = Object.values(state.completedMilestones).filter(Boolean).length;
  const aiDaysDone = ALL_AI_DAYS.filter((d) => state.completedAiDays[d.id]).length;

  const renderSidebarContent = () => (
    <div className="flex flex-col h-full p-4">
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
          className="lg:hidden p-1 rounded-[6px]"
          style={{ color: 'var(--text-muted)' }}
          aria-label="Close navigation"
        >
          <X size={16} strokeWidth={1.5} />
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
        className="hidden lg:block w-[260px] shrink-0 border-r sticky top-0 h-screen"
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
            className="w-[260px] h-full border-r"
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
        {/* Top Bar (56px) */}
        <header
          className="h-14 border-b px-4 md:px-8 flex items-center justify-between sticky top-0 z-30"
          style={{
            backgroundColor: 'var(--bg-page)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileNavOpen(true)}
              className="lg:hidden h-8 w-8 rounded-[8px] border flex items-center justify-center"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-primary)',
              }}
              aria-label="Open navigation"
            >
              <Menu size={16} strokeWidth={1.5} />
            </button>
            <div className="flex items-center gap-2 text-[13px]">
              <span className="font-mono text-[12px]" style={{ color: 'var(--accent)' }}>
                W{String(state.activeWeek).padStart(2, '0')}
              </span>
              <span style={{ color: 'var(--text-muted)' }}>/</span>
              <span style={{ color: 'var(--text-secondary)' }}>
                Full-Stack Engineering &amp; Interview Command Center
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              className="hidden sm:inline-flex items-center gap-2 h-8 px-3 rounded-[8px] border text-[12px] transition-colors ease-unslop duration-150 hover:bg-[var(--bg-raised)]"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-secondary)',
              }}
            >
              <Search size={14} strokeWidth={1.5} />
              <span>Quick jump</span>
              <kbd className="font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>⌘K</kbd>
            </button>

            <button
              onClick={toggleTheme}
              className="h-8 px-3 rounded-[8px] border inline-flex items-center gap-2 text-[12px] transition-colors ease-unslop duration-150 hover:bg-[var(--bg-raised)]"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-primary)',
              }}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              {theme === 'dark' ? (
                <>
                  <Sun size={14} strokeWidth={1.5} style={{ color: 'var(--text-secondary)' }} />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon size={14} strokeWidth={1.5} style={{ color: 'var(--text-secondary)' }} />
                  <span>Dark</span>
                </>
              )}
            </button>
          </div>
        </header>

        {/* Main Content Area capped at 1440px */}
        <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 py-6 md:py-8">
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
        </main>

        <footer
          className="border-t px-6 md:px-8 py-4 text-[12px] flex flex-wrap items-center justify-between gap-2"
          style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}
        >
          <span>Progress synced via Firebase Realtime Database</span>
          <span>Design system adapted from unslop by @heydamir (CC BY 4.0)</span>
        </footer>
      </div>

      <CommandSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={handleNavigate}
      />
    </div>
  );
}

export default App;
