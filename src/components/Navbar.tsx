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
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';

export const Navbar: React.FC = () => {
  const { theme, toggleTheme, clozeMode, toggleClozeMode, setSearchOpen } = useStudy();
  const location = useLocation();
  const inVlsi = location.pathname.startsWith('/vlsi');

  const navItems = [
    { to: '/vlsi', label: '总览', icon: BookOpen, exact: true },
    { to: '/vlsi/labs', label: '交互仿真', icon: FlaskConical },
    { to: '/vlsi/formulas', label: '公式墙', icon: Sigma },
    { to: '/vlsi/flashcards', label: '记忆卡片', icon: Layers },
    { to: '/vlsi/exam', label: '真题演练', icon: FileCheck2 },
  ];

  const isActive = (to: string, exact?: boolean) => {
    if (exact) return location.pathname === to || location.pathname.startsWith('/vlsi/chapter');
    return location.pathname === to;
  };

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-[var(--bg-canvas)]/82 border-b border-[var(--border-subtle)]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-15 flex items-center justify-between gap-3">
        {/* Brand */}
        <div className="flex items-center gap-3 min-w-0">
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

          {inVlsi && (
            <div className="hidden md:flex items-center gap-1 ml-2 pl-3 border-l border-[var(--border-subtle)]">
              {navItems.map((item) => {
                const active = isActive(item.to, item.exact);
                const Icon = item.icon;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`relative px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors ${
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
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">搜索知识点 / 公式 / 题型</span>
            <kbd className="hidden sm:inline-block font-mono-tech text-[10px] px-1.5 py-0.5 rounded bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
              Ctrl K
            </kbd>
          </button>

          {inVlsi && (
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
              <span className="hidden lg:inline">{clozeMode ? '背诵遮罩: 开' : '背诵遮罩'}</span>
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

      {/* Mobile secondary nav when inside VLSI */}
      {inVlsi && (
        <div className="md:hidden border-t border-[var(--border-subtle)] px-3 py-1.5 flex items-center gap-1 overflow-x-auto">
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
