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

export type DipLabId =
  | 'dip-color-sampling'
  | 'dip-histogram'
  | 'dip-spatial-filter'
  | 'dip-frequency-filter'
  | 'dip-restoration'
  | 'dip-morphology'
  | 'dip-compression'
  | 'dip-segmentation';

export type AnyLabId = VlsiLabId | DipLabId;

export interface CoursePartConfig {
  id: string;
  label: string;
  titleZh: string;
  subtitle: string;
  accent: 'primary' | 'indigo' | 'copper';
}

export interface CourseMeta {
  id: string;
  code: string;
  titleEn: string;
  titleZh: string;
  term: string;
  status: CourseStatus;
  accent: 'teal' | 'copper' | 'indigo';
  tagline: string;
  overviewSubtitle: string;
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

export interface ChapterDiagram {
  title: string;
  caption?: string;
  svg: string;
}

export interface ChapterSection {
  id: string;
  title: string;
  subtitle?: string;
  paragraphs?: string[];
  bullets?: string[];
  formulas?: KeyFormulaBox[];
  diagrams?: ChapterDiagram[];
  table?: ContentTable;
  callouts?: CalloutBlock[];
  labId?: AnyLabId;
  labCaption?: string;
  microCheck?: MicroCheck;
}

export interface ChapterData {
  id: string;
  courseId: string;
  part: string;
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

export interface LabMetaItem {
  id: AnyLabId;
  courseId: string;
  part: string;
  titleZh: string;
  titleEn: string;
  subtitle: string;
  chapterId: string;
  tags: string[];
}

export interface FormulaCard {
  id: string;
  courseId: string;
  part: string;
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
  part: string;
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
  diagrams?: ChapterDiagram[];
}

export interface ExamQuestion {
  id: string;
  courseId: string;
  source: string;
  year?: string;
  marks?: number;
  alsoAppeared?: string[];
  part: string;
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
  relatedLabId?: AnyLabId;
}

export interface ExamTopicFrequency {
  id: string;
  part: string;
  topic: string;
  years: string[];
  avgMarks: string;
  priority: 'A' | 'B';
  keyPattern: string;
  relatedChapterId: string;
}

export interface ExamAnalyticsData {
  yearsCovered: string[];
  formatSummary: string;
  attachmentNote: string;
  topics: ExamTopicFrequency[];
}

export interface CourseBundle {
  meta: CourseMeta;
  parts: CoursePartConfig[];
  chapters: ChapterData[];
  labs: LabMetaItem[];
  formulas: FormulaCard[];
  flashcards: FlashcardItem[];
  examQuestions: ExamQuestion[];
  examAnalytics?: ExamAnalyticsData;
}
