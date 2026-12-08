import { CourseBundle } from '../types/course';
import { getCourseById } from './courses';
import {
  VLSI_PARTS,
  VLSI_CHAPTERS,
  VLSI_LAB_META,
  VLSI_FORMULAS,
  VLSI_FLASHCARDS,
  VLSI_EXAM_QUESTIONS,
  VLSI_EXAM_ANALYTICS,
} from './vlsi';
import {
  DIP_PARTS,
  DIP_CHAPTERS,
  DIP_LAB_META,
  DIP_FORMULAS,
  DIP_FLASHCARDS,
  DIP_EXAM_QUESTIONS,
} from './dip';

export const COURSE_BUNDLES: Record<string, CourseBundle> = {
  vlsi: {
    meta: getCourseById('vlsi')!,
    parts: VLSI_PARTS,
    chapters: VLSI_CHAPTERS,
    labs: VLSI_LAB_META,
    formulas: VLSI_FORMULAS,
    flashcards: VLSI_FLASHCARDS,
    examQuestions: VLSI_EXAM_QUESTIONS,
    examAnalytics: VLSI_EXAM_ANALYTICS,
  },
  dip: {
    meta: getCourseById('dip')!,
    parts: DIP_PARTS,
    chapters: DIP_CHAPTERS,
    labs: DIP_LAB_META,
    formulas: DIP_FORMULAS,
    flashcards: DIP_FLASHCARDS,
    examQuestions: DIP_EXAM_QUESTIONS,
  },
};

export const ACTIVE_COURSE_BUNDLES: CourseBundle[] = Object.values(COURSE_BUNDLES);

export function getCourseBundle(courseId?: string): CourseBundle | undefined {
  if (!courseId) return undefined;
  return COURSE_BUNDLES[courseId.toLowerCase()];
}
