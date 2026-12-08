import { useMemo } from 'react';
import { CourseBundle, ExamQuestion } from '../types/course';
import { ACTIVE_COURSE_BUNDLES, getCourseBundle } from '../data/registry';
import { useStudy } from '../context/StudyContext';
import { AnalogVaultPayload, EncryptedExamSolution } from '../utils/analogCrypto';

const YEAR_ORDER: Record<string, number> = {
  '2025': 1,
  '2024': 2,
  '2023': 3,
  '2022': 4,
  '2018': 5,
  Review: 6,
};

function hydrateQuestions(
  questions: ExamQuestion[],
  solutionsById?: Record<string, EncryptedExamSolution>,
): ExamQuestion[] {
  if (!solutionsById) return questions;
  return questions.map((q) => {
    const sol = solutionsById[q.id];
    if (!sol) return q;
    return {
      ...q,
      hint: sol.hint,
      steps: sol.steps,
      finalAnswer: sol.finalAnswer,
      ...(sol.finalLatex ? { finalLatex: sol.finalLatex } : {}),
    };
  });
}

function mergeCourseBundle(base: CourseBundle, vault: AnalogVaultPayload | null): CourseBundle {
  if (!vault) return base;

  const hydratedBaseExams = hydrateQuestions(base.examQuestions, vault.solutionsById);

  if (base.meta.id !== 'vlsi') {
    return {
      ...base,
      examQuestions: hydratedBaseExams,
    };
  }

  const mergedExams = [...hydratedBaseExams, ...vault.examQuestions].sort((a, b) => {
    const ya = YEAR_ORDER[a.year ?? 'Review'] ?? 99;
    const yb = YEAR_ORDER[b.year ?? 'Review'] ?? 99;
    if (ya !== yb) return ya - yb;
    return a.id.localeCompare(b.id);
  });

  const mergedAnalytics = base.examAnalytics
    ? {
        ...base.examAnalytics,
        formatSummary:
          '自 2022 年起连续 4 年锁定为 4 大题 × 25 分 = 100 分（2 小时）：Q1–Q2 为 Digital（50 分），Q3–Q4 为 Analog（50 分），已完整解锁全部 12 项 5 年高频考点与超详细真题/作业精讲。',
        attachmentNote:
          '考卷附表仅提供 Digital 逻辑努力表 (g/p)、MOSFET I–V 方程，以及近年补充的 V_inv / R_n / R_p 公式；所有 Analog 核心公式均不在附表上，必须结合公式墙熟背！',
        topics: [...base.examAnalytics.topics, ...vault.analyticsTopics].sort(
          (a, b) => b.years.length - a.years.length,
        ),
      }
    : undefined;

  const mergedParts = base.parts.map((p) =>
    p.id === 'analog'
      ? {
          ...p,
          subtitle: 'Dr. Xicong Li / Behzad Razavi · Lectures 11–20 · 放大器、电流镜、差分对与运放',
        }
      : p,
  );

  return {
    ...base,
    parts: mergedParts,
    chapters: [...base.chapters, ...vault.chapters],
    labs: [...base.labs, ...vault.labs],
    formulas: [...base.formulas, ...vault.formulas],
    flashcards: [...base.flashcards, ...vault.flashcards],
    examQuestions: mergedExams,
    examAnalytics: mergedAnalytics,
  };
}

export function useCourseBundle(courseId?: string): CourseBundle | undefined {
  const { analogVault } = useStudy();
  return useMemo(() => {
    const base = getCourseBundle(courseId);
    if (!base) return undefined;
    return mergeCourseBundle(base, analogVault);
  }, [courseId, analogVault]);
}

export function useActiveCourseBundles(): CourseBundle[] {
  const { analogVault } = useStudy();
  return useMemo(
    () => ACTIVE_COURSE_BUNDLES.map((b) => mergeCourseBundle(b, analogVault)),
    [analogVault],
  );
}
