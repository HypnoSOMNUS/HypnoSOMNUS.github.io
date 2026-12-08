import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { AnalogVaultPayload, decryptAnalogVault } from '../utils/analogCrypto';

export type ThemeMode = 'light' | 'dark';
export type CardMastery = 'unseen' | 'again' | 'good' | 'mastered';

interface StudyState {
  completedChapters: string[];
  flashcardMastery: Record<string, CardMastery>;
  solvedQuestions: string[];
}

interface StudyContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  clozeMode: boolean;
  toggleClozeMode: () => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  completedChapters: string[];
  toggleChapterComplete: (chapterId: string) => void;
  isChapterComplete: (chapterId: string) => boolean;
  flashcardMastery: Record<string, CardMastery>;
  rateFlashcard: (cardId: string, rating: CardMastery) => void;
  solvedQuestions: string[];
  markQuestionSolved: (questionId: string) => void;
  resetProgress: () => void;
  // AES-256-GCM Encrypted VLSI Analog Vault
  analogVault: AnalogVaultPayload | null;
  isAnalogUnlocked: boolean;
  unlockAnalog: (password: string, remember?: boolean) => Promise<boolean>;
  lockAnalog: () => void;
  unlockModalOpen: boolean;
  setUnlockModalOpen: (open: boolean) => void;
}

const STORAGE_KEY = 'somnus-study-state-v1';
const ANALOG_KEY_STORAGE = 'somnus-vlsi-analog-pass-v1';

const defaultState: StudyState = {
  completedChapters: [],
  flashcardMastery: {},
  solvedQuestions: [],
};

const StudyContext = createContext<StudyContextValue | null>(null);

export const StudyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = localStorage.getItem('somnus-theme') as ThemeMode | null;
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  const [clozeMode, setClozeMode] = useState<boolean>(false);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [analogVault, setAnalogVault] = useState<AnalogVaultPayload | null>(null);
  const [unlockModalOpen, setUnlockModalOpen] = useState<boolean>(false);

  const [state, setState] = useState<StudyState>(() => {
    if (typeof window === 'undefined') return defaultState;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          completedChapters: Array.isArray(parsed.completedChapters) ? parsed.completedChapters : [],
          flashcardMastery:
            parsed.flashcardMastery && typeof parsed.flashcardMastery === 'object'
              ? parsed.flashcardMastery
              : {},
          solvedQuestions: Array.isArray(parsed.solvedQuestions) ? parsed.solvedQuestions : [],
        };
      }
    } catch {
      // ignore corrupted storage
    }
    return defaultState;
  });

  // Auto-decrypt if user previously unlocked in this session or opted to remember on device
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const savedPass =
      sessionStorage.getItem(ANALOG_KEY_STORAGE) || localStorage.getItem(ANALOG_KEY_STORAGE);
    if (!savedPass) return;

    let cancelled = false;
    decryptAnalogVault(savedPass)
      .then((payload) => {
        if (!cancelled) setAnalogVault(payload);
      })
      .catch(() => {
        sessionStorage.removeItem(ANALOG_KEY_STORAGE);
        localStorage.removeItem(ANALOG_KEY_STORAGE);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('somnus-theme', theme);
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setUnlockModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const toggleClozeMode = useCallback(() => {
    setClozeMode((prev) => !prev);
  }, []);

  const toggleChapterComplete = useCallback((chapterId: string) => {
    setState((prev) => {
      const exists = prev.completedChapters.includes(chapterId);
      return {
        ...prev,
        completedChapters: exists
          ? prev.completedChapters.filter((id) => id !== chapterId)
          : [...prev.completedChapters, chapterId],
      };
    });
  }, []);

  const isChapterComplete = useCallback(
    (chapterId: string) => state.completedChapters.includes(chapterId),
    [state.completedChapters],
  );

  const rateFlashcard = useCallback((cardId: string, rating: CardMastery) => {
    setState((prev) => ({
      ...prev,
      flashcardMastery: {
        ...prev.flashcardMastery,
        [cardId]: rating,
      },
    }));
  }, []);

  const markQuestionSolved = useCallback((questionId: string) => {
    setState((prev) => {
      if (prev.solvedQuestions.includes(questionId)) return prev;
      return {
        ...prev,
        solvedQuestions: [...prev.solvedQuestions, questionId],
      };
    });
  }, []);

  const resetProgress = useCallback(() => {
    setState(defaultState);
  }, []);

  const unlockAnalog = useCallback(async (password: string, remember = false): Promise<boolean> => {
    try {
      const payload = await decryptAnalogVault(password);
      setAnalogVault(payload);
      try {
        const clean = password.trim();
        sessionStorage.setItem(ANALOG_KEY_STORAGE, clean);
        if (remember) {
          localStorage.setItem(ANALOG_KEY_STORAGE, clean);
        } else {
          localStorage.removeItem(ANALOG_KEY_STORAGE);
        }
      } catch {
        // ignore storage restrictions
      }
      return true;
    } catch {
      return false;
    }
  }, []);

  const lockAnalog = useCallback(() => {
    setAnalogVault(null);
    try {
      sessionStorage.removeItem(ANALOG_KEY_STORAGE);
      localStorage.removeItem(ANALOG_KEY_STORAGE);
    } catch {
      // ignore
    }
  }, []);

  return (
    <StudyContext.Provider
      value={{
        theme,
        toggleTheme,
        clozeMode,
        toggleClozeMode,
        searchOpen,
        setSearchOpen,
        completedChapters: state.completedChapters,
        toggleChapterComplete,
        isChapterComplete,
        flashcardMastery: state.flashcardMastery,
        rateFlashcard,
        solvedQuestions: state.solvedQuestions,
        markQuestionSolved,
        resetProgress,
        analogVault,
        isAnalogUnlocked: analogVault !== null,
        unlockAnalog,
        lockAnalog,
        unlockModalOpen,
        setUnlockModalOpen,
      }}
    >
      {children}
    </StudyContext.Provider>
  );
};

export function useStudy() {
  const ctx = useContext(StudyContext);
  if (!ctx) throw new Error('useStudy must be used within StudyProvider');
  return ctx;
}
