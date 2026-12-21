import { StudyState } from '../types';

export const STORAGE_KEY = 'gt3_coach_state_v2';

export function createDefaultState(): StudyState {
  const prefersDark =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-color-scheme: dark)').matches;

  return {
    xp: 0,
    theme: prefersDark ? 'dark' : 'light',
    dayChecks: {},
    doneTopics: {},
    doneExercises: {},
    answeredQuiz: {},
    doneExams: {},
    examNotes: {},
    examScores: {},
    currentTopic: 'c2-sep',
    currentExam: 'ck232-k1',
    updatedAt: new Date(0).toISOString(),
  };
}

export function normalizeStudyState(raw?: Partial<StudyState> | null): StudyState {
  const base = createDefaultState();
  if (!raw || typeof raw !== 'object') return base;

  return {
    xp: typeof raw.xp === 'number' && Number.isFinite(raw.xp) ? Math.max(0, raw.xp) : 0,
    theme: raw.theme === 'dark' || raw.theme === 'light' ? raw.theme : base.theme,
    dayChecks: raw.dayChecks && typeof raw.dayChecks === 'object' ? { ...raw.dayChecks } : {},
    doneTopics: raw.doneTopics && typeof raw.doneTopics === 'object' ? { ...raw.doneTopics } : {},
    doneExercises:
      raw.doneExercises && typeof raw.doneExercises === 'object' ? { ...raw.doneExercises } : {},
    answeredQuiz:
      raw.answeredQuiz && typeof raw.answeredQuiz === 'object' ? { ...raw.answeredQuiz } : {},
    doneExams: raw.doneExams && typeof raw.doneExams === 'object' ? { ...raw.doneExams } : {},
    examNotes: raw.examNotes && typeof raw.examNotes === 'object' ? { ...raw.examNotes } : {},
    examScores: raw.examScores && typeof raw.examScores === 'object' ? { ...raw.examScores } : {},
    currentTopic: typeof raw.currentTopic === 'string' && raw.currentTopic ? raw.currentTopic : 'c2-sep',
    currentExam: typeof raw.currentExam === 'string' && raw.currentExam ? raw.currentExam : 'ck232-k1',
    updatedAt: typeof raw.updatedAt === 'string' ? raw.updatedAt : base.updatedAt,
  };
}

export function loadLocalState(): StudyState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return normalizeStudyState(JSON.parse(raw) as Partial<StudyState>);
    }
    // Migrate from v1 standalone HTML if present
    const legacy = localStorage.getItem('gt3_coach_state_v1');
    if (legacy) {
      return normalizeStudyState(JSON.parse(legacy) as Partial<StudyState>);
    }
  } catch {
    // Ignore parse errors
  }
  return createDefaultState();
}

export function saveLocalState(state: StudyState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors
  }
}
