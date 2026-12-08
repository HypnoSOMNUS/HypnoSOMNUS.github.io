import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Cpu,
  Search,
  Sun,
  Moon,
  EyeOff,
  Eye,
  FlaskConical,
  Sigma,
  Layers,
  FileCheck2,
  BookOpen,
  Lock,
  LockOpen,
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import { ACTIVE_COURSE_BUNDLES } from '../data/registry';

export const Navbar: React.FC = () => {
  const {
    theme,
    toggleTheme,
    clozeMode,
    toggleClozeMode,
    setSearchOpen,
    isAnalogUnlocked,
    lockAnalog,
    setUnlockModalOpen,
  } = useStudy();
  const location = useLocation();

  const seg = location.pathname.split('/').filter(Boolean)[0]?.toLowerCase();
  const activeCourse = ACTIVE_COURSE_BUNDLES.find((b) => b.meta.id === seg);
  const cid = activeCourse?.meta.id;

  const navItems = cid
    ? [
        { to: `/${cid}`, label: '总览', icon: BookOpen, exact: true },
        { to: `/${cid}/labs`, label: '交互仿真', icon: FlaskConical },
        { to: `/${cid}/formulas`, label: '公式墙', icon: Sigma },
        { to: `/${cid}/flashcards`, label: '记忆卡片', icon: Layers },
        { to: `/${cid}/exam`, label: '真题演练', icon: FileCheck2 },
      ]
    : [];

  const isActive = (to: string, exact?: boolean) => {
    if (exact && cid) {
      return location.pathname === to || location.pathname.startsWith(`/${cid}/chapter`);
    }
    return location.pathname === to;
  };

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-[var(--bg-canvas)]/82 border-b border-[var(--border-subtle)]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-15 flex items-center justify-between gap-3">
        {/* Brand + Course Switcher + Sub-nav */}
        <div className="flex items-center gap-2.5 min-w-0">
          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-8 h-8 rounded-lg bg-[var(--accent-primary)] text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <Cpu className="w-4.5 h-4.5" />
            </div>
            <div className="leading-tight min-w-0">
              <div className="font-display font-bold text-sm tracking-tight text-[var(--text-primary)] truncate">
                SOMNUS <span className="text-[var(--accent-primary)]">STUDIO</span>
              </div>
              <div className="hidden sm:block text-[10px] font-mono-tech text-[var(--text-muted)] tracking-wider uppercase">
                Final Exam Interactive Lab
              </div>
            </div>
          </Link>

          {/* Quick Course Switcher Pill (VLSI | DIP) */}
          <div className="hidden sm:inline-flex items-center p-0.5 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-subtle)] ml-1 shrink-0">
            {ACTIVE_COURSE_BUNDLES.map((b) => {
              const isCurr = b.meta.id === cid;
              return (
                <Link
                  key={b.meta.id}
                  to={`/${b.meta.id}`}
                  className={`px-2 py-1 rounded-md text-[11px] font-mono-tech font-bold uppercase transition-colors ${
                    isCurr
                      ? 'bg-[var(--bg-surface)] text-[var(--accent-primary)] shadow-xs'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {b.meta.id}
                </Link>
              );
            })}
          </div>

          {cid && (
            <div className="hidden lg:flex items-center gap-1 ml-1 pl-2.5 border-l border-[var(--border-subtle)]">
              {navItems.map((item) => {
                const active = isActive(item.to, item.exact);
                const Icon = item.icon;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`relative px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors ${
                      active
                        ? 'text-[var(--accent-primary)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]/70'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{item.label}</span>
                    {active && (
                      <motion.div
                        layoutId="nav-active-pill"
                        className="absolute inset-0 rounded-lg bg-[var(--accent-primary-soft)] -z-10"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      />
                    )}
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden xl:inline">搜索 VLSI / DIP 知识点与公式</span>
            <kbd className="hidden sm:inline-block font-mono-tech text-[10px] px-1.5 py-0.5 rounded bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
              Ctrl K
            </kbd>
          </button>

          {cid && (
            <button
              type="button"
              onClick={() => (isAnalogUnlocked ? lockAnalog() : setUnlockModalOpen(true))}
              title={
                isAnalogUnlocked
                  ? '加密专区与全部题解已解锁，点击立即重新上锁并清除内存'
                  : 'VLSI Analog 专区与全部真题/作业答案解析已 AES-256-GCM 加密，点击输入密码解锁'
              }
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-all cursor-pointer ${
                isAnalogUnlocked
                  ? 'border-emerald-500/45 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20'
                  : 'border-[var(--accent-indigo)]/45 bg-[var(--accent-indigo-soft)] text-[var(--accent-indigo)] hover:opacity-90'
              }`}
            >
              {isAnalogUnlocked ? <LockOpen className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
              <span className="hidden xl:inline">{isAnalogUnlocked ? '已解锁 · 上锁' : '加密专区已锁'}</span>
            </button>
          )}

          {cid && (
            <button
              type="button"
              onClick={toggleClozeMode}
              title="开启背诵遮罩：公式右侧模糊，悬停或点击揭晓"
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-all cursor-pointer ${
                clozeMode
                  ? 'border-[var(--accent-copper)] bg-[var(--accent-copper-soft)] text-[var(--accent-copper)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
              }`}
            >
              {clozeMode ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span className="hidden xl:inline">{clozeMode ? '背诵遮罩: 开' : '背诵遮罩'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="切换明暗主题"
            className="w-8.5 h-8.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile/Tablet secondary nav when inside a course */}
      {cid && (
        <div className="lg:hidden border-t border-[var(--border-subtle)] px-3 py-1.5 flex items-center gap-1.5 overflow-x-auto">
          <div className="sm:hidden inline-flex items-center p-0.5 rounded-md bg-[var(--bg-subtle)] border border-[var(--border-subtle)] shrink-0 mr-1">
            {ACTIVE_COURSE_BUNDLES.map((b) => (
              <Link
                key={b.meta.id}
                to={`/${b.meta.id}`}
                className={`px-1.5 py-0.5 rounded text-[10px] font-mono-tech font-bold uppercase ${
                  b.meta.id === cid ? 'bg-[var(--bg-surface)] text-[var(--accent-primary)]' : 'text-[var(--text-muted)]'
                }`}
              >
                {b.meta.id}
              </Link>
            ))}
          </div>
          {navItems.map((item) => {
            const active = isActive(item.to, item.exact);
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`px-2.5 py-1 rounded-md text-xs font-medium flex items-center gap-1 shrink-0 ${
                  active
                    ? 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                    : 'text-[var(--text-secondary)]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {item.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
};
