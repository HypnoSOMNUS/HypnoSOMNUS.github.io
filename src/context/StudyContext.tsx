import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';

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
}

const STORAGE_KEY = 'somnus-study-state-v1';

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
