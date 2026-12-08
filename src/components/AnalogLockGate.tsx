import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Lock, ShieldCheck, Eye, EyeOff, KeyRound, Loader2, X, AlertCircle } from 'lucide-react';
import { useStudy } from '../context/StudyContext';

interface AnalogLockCardProps {
  title?: string;
  subtitle?: string;
  compact?: boolean;
  onUnlocked?: () => void;
}

export const AnalogLockCard: React.FC<AnalogLockCardProps> = ({
  title = 'Analog 专区 & 全部真题/作业解析 · 加密保护',
  subtitle = 'VLSI Part II (Analog CMOS) 全部内容以及 VLSI / DIP 所有卷子与作业题的思路提示、详细解析和最终答案均已使用 AES-256-GCM 密文存储，输入正确密码后将在本地实时解密。',
  compact = false,
  onUnlocked,
}) => {
  const { unlockAnalog } = useStudy();
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [remember, setRemember] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim() || busy) return;
    setError('');
    setBusy(true);
    const ok = await unlockAnalog(password, remember);
    setBusy(false);
    if (ok) {
      setPassword('');
      onUnlocked?.();
    } else {
      setError('密码错误或密文校验失败，请检查后重试。');
    }
  };

  return (
    <div
      className={`studio-card rounded-3xl border border-[var(--accent-indigo)]/35 bg-gradient-to-br from-[var(--bg-surface)] to-[var(--accent-indigo-soft)]/35 ${
        compact ? 'p-5' : 'p-6 sm:p-8'
      }`}
    >
      <div className="max-w-lg mx-auto text-center space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-[var(--accent-indigo-soft)] text-[var(--accent-indigo)] border border-[var(--accent-indigo)]/30 flex items-center justify-center mx-auto shadow-xs">
          <Lock className="w-5.5 h-5.5" />
        </div>

        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[var(--accent-indigo-soft)] text-[var(--accent-indigo)] text-[10.5px] font-mono-tech font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3 h-3" />
            AES-256-GCM · PBKDF2-SHA256
          </div>
          <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)] m-0">
            {title}
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed m-0">
            {subtitle}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 pt-1">
          <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-strong)] focus-within:border-[var(--accent-indigo)] transition-colors">
            <KeyRound className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
            <input
              type={showPwd ? 'text' : 'password'}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError('');
              }}
              placeholder="请输入 Analog 解锁密码..."
              autoComplete="off"
              className="flex-1 bg-transparent outline-none text-sm font-mono-tech text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
            />
            <button
              type="button"
              onClick={() => setShowPwd((v) => !v)}
              aria-label={showPwd ? '隐藏密码' : '显示密码'}
              className="p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <label className="inline-flex items-center gap-2 text-xs text-[var(--text-secondary)] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="accent-[var(--accent-indigo)] rounded cursor-pointer"
              />
              <span>记住本设备解锁状态（可随时一键重新上锁）</span>
            </label>
          </div>

          {error && (
            <div className="flex items-center justify-center gap-1.5 text-xs font-medium text-rose-600 dark:text-rose-400 bg-rose-500/10 border border-rose-500/25 rounded-xl py-2 px-3">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={busy || !password.trim()}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-5 rounded-2xl bg-[var(--accent-indigo)] text-white text-sm font-semibold hover:opacity-92 disabled:opacity-55 transition-all cursor-pointer shadow-sm"
          >
            {busy ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                正在本地解密密文...
              </>
            ) : (
              <>
                <KeyRound className="w-4 h-4" />
                验证密码并解密 Analog 专区
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export const AnalogUnlockModal: React.FC = () => {
  const { unlockModalOpen, setUnlockModalOpen, isAnalogUnlocked } = useStudy();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isAnalogUnlocked && unlockModalOpen) {
      setUnlockModalOpen(false);
    }
  }, [isAnalogUnlocked, unlockModalOpen, setUnlockModalOpen]);

  return (
    <AnimatePresence>
      {unlockModalOpen && !isAnalogUnlocked && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setUnlockModalOpen(false)}
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <motion.div
            ref={containerRef}
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg"
          >
            <button
              type="button"
              onClick={() => setUnlockModalOpen(false)}
              aria-label="关闭解锁窗口"
              className="absolute right-4 top-4 z-10 p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <AnalogLockCard onUnlocked={() => setUnlockModalOpen(false)} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
