export type TabId = 'roadmap' | 'learn' | 'exam' | 'cheatsheet';

export type ThemeMode = 'light' | 'dark';

export interface StudyState {
  xp: number;
  theme: ThemeMode;
  dayChecks: Record<string, boolean>;
  doneTopics: Record<string, boolean>;
  doneExercises: Record<string, boolean>;
  answeredQuiz: Record<string, boolean>;
  doneExams: Record<string, number>;
  examNotes: Record<string, string>;
  examScores: Record<string, Record<number, number>>;
  currentTopic: string;
  currentExam: string;
  updatedAt: string;
}

export interface RoadmapDay {
  day: number;
  time: string;
  phase: string;
  title: string;
  topics: string[];
  note: string;
  tasks: string[];
}

export interface QuizItem {
  q: string;
  opts: string[];
  ans: number;
  exp: string;
}

export interface ExerciseItem {
  title: string;
  body: string;
  hint: string;
  sol: string;
}

export interface TopicFormulaItem {
  label: string;
  content: string;
}

export interface TopicDecisionItem {
  cue: string;
  action: string;
}

export interface TopicQuickRef {
  title: string;
  rows: [string, string][];
}

export interface TopicExampleItem {
  title: string;
  problem: string;
  steps: string[];
  conclusion: string;
}

export interface Topic {
  id: string;
  chapter: string;
  short: string;
  title: string;
  priority: 'core' | 'medium' | 'advanced';
  tag: string;
  intuition: string;
  signs: string;
  decisionGuide?: TopicDecisionItem[];
  formulaItems: TopicFormulaItem[];
  quickRef?: TopicQuickRef;
  steps: string[];
  traps: string;
  examples: TopicExampleItem[];
  skippedNote?: string;
  quizzes: QuizItem[];
  exercises: ExerciseItem[];
}

export interface ExamQuestion {
  num: string;
  pts: number;
  hard: boolean;
  prompt: string;
  sol: string;
}

export interface ExamPaper {
  id: string;
  name: string;
  sub: string;
  durationMin: number;
  recommendedDay: string;
  questions: ExamQuestion[];
}
