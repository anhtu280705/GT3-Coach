import React, { useState } from 'react';
import {
  BookOpen,
  CalendarCheck,
  Cloud,
  FileText,
  LogIn,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Sun,
  Timer,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { EXAMS } from '../../data/examsData';
import { ROADMAP_DAYS } from '../../data/roadmapData';
import { TOPICS } from '../../data/topicsData';
import { getLevelInfo } from '../../utils/level';
import { TabId } from '../../types';

const COLLAPSE_KEY = 'gt3_sidebar_collapsed';

const NAV_ITEMS: { id: TabId; label: string; shortLabel: string; icon: React.ReactNode }[] = [
  {
    id: 'roadmap',
    label: 'Lộ trình 10 ngày',
    shortLabel: 'Lộ trình',
    icon: <CalendarCheck className="w-4 h-4 shrink-0" />,
  },
  {
    id: 'learn',
    label: 'Học & Ôn từng dạng',
    shortLabel: 'Ôn dạng',
    icon: <BookOpen className="w-4 h-4 shrink-0" />,
  },
  {
    id: 'exam',
    label: 'Thi thử (90 phút)',
    shortLabel: 'Thi thử',
    icon: <Timer className="w-4 h-4 shrink-0" />,
  },
  {
    id: 'cheatsheet',
    label: 'Bảng công thức',
    shortLabel: 'Công thức',
    icon: <FileText className="w-4 h-4 shrink-0" />,
  },
];

export const Sidebar: React.FC = () => {
  const { state, activeTab, setActiveTab, toggleTheme } = useApp();
  const { user, syncStatus, setAuthModalOpen } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState<boolean>(() => {
    try {
      return localStorage.getItem(COLLAPSE_KEY) === '1';
    } catch {
      return false;
    }
  });

  const toggleCollapsed = () => {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(COLLAPSE_KEY, next ? '1' : '0');
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const isDark = state.theme === 'dark';
  const doneTopicsCount = TOPICS.filter((t) => state.doneTopics[t.id]).length;
  const doneDaysCount = ROADMAP_DAYS.filter((d) =>
    d.tasks.every((_, i) => state.dayChecks[`${d.day}-${i}`])
  ).length;
  const totalExercises = TOPICS.reduce((sum, t) => sum + t.exercises.length, 0);
  const doneExercisesCount = TOPICS.reduce(
    (sum, t) =>
      sum + t.exercises.filter((_, ei) => !!state.doneExercises?.[`${t.id}-ex-${ei}`]).length,
    0
  );
  const progressPct = Math.round((doneTopicsCount / TOPICS.length) * 100);
  const levelInfo = getLevelInfo(state.xp);

  const handleSelect = (id: TabId) => {
    setActiveTab(id);
    setMobileOpen(false);
  };

  const renderSidebarBody = (isCollapsed: boolean, showCollapseBtn: boolean) => (
    <div
      className={`flex flex-col h-full justify-between transition-[padding] duration-200 ease-[var(--ease-out)] ${
        isCollapsed ? 'p-2.5 items-center' : 'p-4'
      }`}
    >
      <div className={`space-y-5 ${isCollapsed ? 'w-full flex flex-col items-center' : ''}`}>
        {/* Brand + Collapse Toggle */}
        {isCollapsed ? (
          <div className="flex flex-col items-center gap-2 pt-1">
            <div
              title="GT3 Coach · HUST MI1131"
              className="w-9 h-9 rounded-lg bg-[var(--accent)] text-[var(--accent-text)] flex items-center justify-center font-serif text-lg shrink-0"
            >
              ∫
            </div>
            {showCollapseBtn && (
              <button
                onClick={toggleCollapsed}
                title="Mở rộng thanh bên"
                aria-label="Mở rộng thanh bên"
                className="w-9 h-8 rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-raised)] hover:text-[var(--text-primary)] inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <PanelLeftOpen className="w-4 h-4" />
              </button>
            )}
          </div>
        ) : (
          <div className="flex items-center justify-between gap-2 px-1 pt-1">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-[var(--accent)] text-[var(--accent-text)] flex items-center justify-center font-serif text-lg shrink-0">
                ∫
              </div>
              <div className="min-w-0">
                <div className="font-semibold text-[var(--text-primary)] leading-tight text-base truncate">
                  GT3 Coach
                </div>
                <div className="text-[11px] text-[var(--text-muted)] leading-tight truncate">
                  HUST MI1131 · Mục tiêu 7.0+
                </div>
              </div>
            </div>
            {showCollapseBtn && (
              <button
                onClick={toggleCollapsed}
                title="Thu gọn thanh bên"
                aria-label="Thu gọn thanh bên"
                className="w-8 h-8 rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-raised)] hover:text-[var(--text-primary)] inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                <PanelLeftClose className="w-4 h-4" />
              </button>
            )}
          </div>
        )}

        {/* Grade B Progress Hero (hidden when collapsed) */}
        {!isCollapsed && (
          <div className="ui-hero hue-accent rounded-xl p-3 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-medium text-[var(--accent)] truncate">
                Lv.{levelInfo.level} · {levelInfo.title}
              </span>
              <span className="text-xs font-mono tabular-nums hue-amber hue-text font-medium shrink-0">
                {state.xp} XP
              </span>
            </div>

            <div className="flex items-baseline justify-between gap-2">
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl font-semibold font-mono tabular-nums text-[var(--text-primary)] leading-none">
                  {doneTopicsCount}
                </span>
                <span className="text-xs text-[var(--text-secondary)]">
                  / {TOPICS.length} dạng
                </span>
              </div>
              <span className="text-xs font-mono tabular-nums text-[var(--text-muted)]">
                {progressPct}%
              </span>
            </div>

            <div className="w-full h-1.5 rounded-full bg-[var(--bg-raised)] overflow-hidden">
              <div
                className="h-full w-full rounded-full bg-[var(--accent)] transition-transform duration-500 ease-[var(--ease-out)] origin-left"
                style={{ transform: `scaleX(${Math.max(progressPct / 100, doneTopicsCount > 0 ? 0.03 : 0)})` }}
              />
            </div>

            <div className="flex items-center justify-between text-[11px] text-[var(--text-secondary)] pt-0.5 font-mono tabular-nums">
              <span>{doneDaysCount}/10 ngày</span>
              <span>{doneExercisesCount}/{totalExercises} bài</span>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className={`space-y-1 ${isCollapsed ? 'w-full flex flex-col items-center' : ''}`}>
          {NAV_ITEMS.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelect(item.id)}
                title={isCollapsed ? item.label : undefined}
                aria-label={item.label}
                className={`relative h-9 flex items-center rounded-lg text-sm font-medium transition-colors active:scale-[0.98] cursor-pointer ${
                  isCollapsed
                    ? 'w-10 justify-center px-0'
                    : 'w-full justify-between gap-3 px-3'
                } ${
                  active
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)] border border-transparent'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-raised)] hover:text-[var(--text-primary)] border border-transparent'
                }`}
              >
                {active && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r bg-[var(--accent)]" />
                )}
                <span className="flex items-center gap-2.5 min-w-0">
                  <span className={active ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'}>
                    {item.icon}
                  </span>
                  {!isCollapsed && <span className="truncate">{item.label}</span>}
                </span>
                {!isCollapsed && item.id === 'exam' && (
                  <span className="text-[11px] font-mono tabular-nums text-[var(--text-muted)]">
                    {EXAMS.length} đề
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom utility toggles */}
      <div
        className={`pt-3 border-t border-[var(--border-hairline)] space-y-1 ${
          isCollapsed ? 'w-full flex flex-col items-center' : ''
        }`}
      >
        <button
          onClick={() => {
            setAuthModalOpen(true);
            setMobileOpen(false);
          }}
          title={user ? user.email ?? 'Đồng bộ Cloud' : 'Đăng nhập / Đồng bộ'}
          aria-label="Tài khoản và đồng bộ"
          className={`relative h-9 flex items-center rounded-lg text-sm text-[var(--text-secondary)] hover:bg-[var(--bg-raised)] hover:text-[var(--text-primary)] transition-colors cursor-pointer ${
            isCollapsed ? 'w-10 justify-center px-0' : 'w-full justify-between px-3'
          }`}
        >
          <span className="flex items-center gap-2.5 min-w-0">
            {user ? (
              <Cloud className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
            ) : (
              <LogIn className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
            )}
            {!isCollapsed && (
              <span className="truncate">
                {user ? user.email?.split('@')[0] : 'Đăng nhập / Đồng bộ'}
              </span>
            )}
          </span>
          {user && isCollapsed && (
            <span
              className={`absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full ${
                syncStatus === 'error'
                  ? 'bg-[var(--negative)]'
                  : syncStatus === 'syncing'
                  ? 'bg-[var(--warning)]'
                  : 'bg-[var(--positive)]'
              }`}
            />
          )}
          {!isCollapsed && (
            <span className="flex items-center gap-1.5 text-xs font-mono text-[var(--text-muted)] shrink-0">
              {user && (
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    syncStatus === 'error'
                      ? 'bg-[var(--negative)]'
                      : syncStatus === 'syncing'
                      ? 'bg-[var(--warning)]'
                      : 'bg-[var(--positive)]'
                  }`}
                />
              )}
              <span>{user ? (syncStatus === 'syncing' ? 'Sync' : 'Cloud') : 'Mở'}</span>
            </span>
          )}
        </button>

        <button
          onClick={toggleTheme}
          title={isDark ? 'Chuyển giao diện Sáng' : 'Chuyển giao diện Tối'}
          aria-label="Đổi giao diện Sáng/Tối"
          className={`h-9 flex items-center rounded-lg text-sm text-[var(--text-secondary)] hover:bg-[var(--bg-raised)] hover:text-[var(--text-primary)] transition-colors cursor-pointer ${
            isCollapsed ? 'w-10 justify-center px-0' : 'w-full justify-between px-3'
          }`}
        >
          <span className="flex items-center gap-2.5">
            {isDark ? (
              <Sun className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
            ) : (
              <Moon className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
            )}
            {!isCollapsed && <span>Giao diện</span>}
          </span>
          {!isCollapsed && (
            <span className="text-xs font-mono text-[var(--text-muted)]">
              {isDark ? 'Tối' : 'Sáng'}
            </span>
          )}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:block relative z-20 shrink-0 border-r border-[var(--border-hairline)] bg-[var(--bg-sidebar)] sticky top-0 h-screen transition-[width] duration-200 ease-[var(--ease-out)] ${
          collapsed ? 'w-[64px]' : 'w-64'
        }`}
      >
        {renderSidebarBody(collapsed, true)}
      </aside>

      {/* Mobile Top Header */}
      <header className="lg:hidden sticky top-0 z-30 bg-[var(--bg-sidebar)] border-b border-[var(--border-hairline)] px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-[var(--accent)] text-[var(--accent-text)] flex items-center justify-center font-serif text-base">
            ∫
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-[var(--text-primary)] text-sm">GT3 Coach</span>
            <span className="ui-chip hue-blue font-mono tabular-nums">
              {doneTopicsCount}/{TOPICS.length}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setAuthModalOpen(true)}
            aria-label="Tài khoản và đồng bộ"
            className="p-2 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-raised)] cursor-pointer"
          >
            {user ? (
              <Cloud className="w-4 h-4 text-[var(--positive)]" />
            ) : (
              <LogIn className="w-4 h-4" />
            )}
          </button>
          <button
            onClick={toggleTheme}
            aria-label="Đổi giao diện Sáng/Tối"
            className="p-2 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-raised)] cursor-pointer"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Mở menu"
            className="p-2 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-raised)] cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          <div
            className="fixed inset-0 bg-black/50 ui-backdrop-in"
            onClick={() => setMobileOpen(false)}
          />
          <div
            className="relative w-64 max-w-[85vw] bg-[var(--bg-sidebar)] border-r border-[var(--border-hairline)] h-full z-50 ui-drawer-in"
            style={{ boxShadow: 'var(--shadow-float)' }}
          >
            {renderSidebarBody(false, false)}
          </div>
        </div>
      )}

      {/* Mobile Bottom Nav */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-[var(--bg-sidebar)] border-t border-[var(--border-hairline)] grid grid-cols-4 px-1 py-1.5">
        {NAV_ITEMS.map((item) => {
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleSelect(item.id)}
              className={`relative flex flex-col items-center justify-center py-1 rounded-lg text-[11px] font-medium cursor-pointer ${
                active ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'
              }`}
            >
              {item.icon}
              <span className="mt-0.5 truncate max-w-full px-1">{item.shortLabel}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
};
