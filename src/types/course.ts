export type CourseStatus = 'active' | 'coming-soon';

export type VlsiLabId =
  | 'fabrication-mask'
  | 'mosfet-physics'
  | 'pass-and-gate'
  | 'euler-stick'
  | 'inverter-vtc'
  | 'logical-effort'
  | 'power-scaling'
  | 'analog-amplifier'
  | 'diff-pair'
  | 'frequency-opamp';

export interface CourseMeta {
  id: string;
  code: string;
  titleEn: string;
  titleZh: string;
  term: string;
  status: CourseStatus;
  accent: 'teal' | 'copper' | 'indigo';
  tagline: string;
  textbooks: string[];
  tags: string[];
  moduleCount: number;
  labCount: number;
}

export interface MicroCheck {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ContentTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface CalloutBlock {
  variant: 'exam' | 'pitfall' | 'intuition' | 'derivation';
  title: string;
  body: string;
  formula?: string;
  collapsible?: boolean;
}

export interface KeyFormulaBox {
  label: string;
  latex: string;
  note?: string;
}

export interface ChapterSection {
  id: string;
  title: string;
  subtitle?: string;
  paragraphs?: string[];
  bullets?: string[];
  formulas?: KeyFormulaBox[];
  table?: ContentTable;
  callouts?: CalloutBlock[];
  labId?: VlsiLabId;
  labCaption?: string;
  microCheck?: MicroCheck;
}

export interface ChapterData {
  id: string;
  courseId: string;
  part: 'digital' | 'analog';
  partLabel: string;
  number: string;
  titleZh: string;
  titleEn: string;
  lectures: string;
  examWeight: 'High' | 'Core' | 'Medium';
  estimatedMinutes: number;
  summary: string;
  objectives: string[];
  sections: ChapterSection[];
}

export interface FormulaCard {
  id: string;
  courseId: string;
  part: 'digital' | 'analog';
  category: string;
  name: string;
  lhs: string;
  rhs: string;
  condition?: string;
  memoryTip: string;
  examFreq: 1 | 2 | 3;
}

export interface FlashcardItem {
  id: string;
  courseId: string;
  part: 'digital' | 'analog';
  topic: string;
  front: string;
  frontLatex?: string;
  back: string;
  backLatex?: string;
  mnemonic?: string;
  difficulty: 'Core' | 'Trap' | 'Calc';
}

export interface ExamStep {
  title: string;
  detail: string;
  latex?: string;
}

export interface ExamQuestion {
  id: string;
  courseId: string;
  source: string;
  part: 'digital' | 'analog';
  topic: string;
  priority: 'A' | 'B';
  title: string;
  prompt: string;
  promptLatex?: string;
  hint: string;
  steps: ExamStep[];
  finalAnswer: string;
  finalLatex?: string;
  quickCheck?: MicroCheck;
  relatedChapterId: string;
  relatedLabId?: VlsiLabId;
}
