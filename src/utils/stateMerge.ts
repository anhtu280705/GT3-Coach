import { StudyState } from '../types';

export function hasMeaningfulProgress(s: StudyState): boolean {
  return (
    s.xp > 0 ||
    Object.values(s.dayChecks).some(Boolean) ||
    Object.values(s.doneTopics).some(Boolean) ||
    Object.values(s.doneExercises ?? {}).some(Boolean) ||
    Object.values(s.answeredQuiz).some(Boolean) ||
    Object.keys(s.doneExams).length > 0 ||
    Object.values(s.examNotes).some((v) => v.trim().length > 0)
  );
}

export function mergeStudyStates(local: StudyState, cloud: StudyState): StudyState {
  const localTime = Date.parse(local.updatedAt || '') || 0;
  const cloudTime = Date.parse(cloud.updatedAt || '') || 0;
  const preferLocal = localTime >= cloudTime;

  const dayChecks: Record<string, boolean> = { ...cloud.dayChecks };
  for (const [k, v] of Object.entries(local.dayChecks)) {
    if (v) dayChecks[k] = true;
  }

  const doneTopics: Record<string, boolean> = { ...cloud.doneTopics };
  for (const [k, v] of Object.entries(local.doneTopics)) {
    if (v) doneTopics[k] = true;
  }

  const doneExercises: Record<string, boolean> = { ...(cloud.doneExercises ?? {}) };
  for (const [k, v] of Object.entries(local.doneExercises ?? {})) {
    if (v) doneExercises[k] = true;
  }

  const answeredQuiz: Record<string, boolean> = { ...cloud.answeredQuiz };
  for (const [k, v] of Object.entries(local.answeredQuiz)) {
    if (v) answeredQuiz[k] = true;
  }

  const doneExams: Record<string, number> = { ...cloud.doneExams };
  for (const [k, v] of Object.entries(local.doneExams)) {
    if (typeof v === 'number') {
      doneExams[k] = Math.max(doneExams[k] ?? 0, v);
    }
  }

  const examNotes: Record<string, string> = { ...cloud.examNotes };
  for (const [k, v] of Object.entries(local.examNotes)) {
    if (v && v.trim().length > 0 && (preferLocal || !examNotes[k]?.trim())) {
      examNotes[k] = v;
    }
  }

  const examScores: Record<string, Record<number, number>> = { ...cloud.examScores };
  for (const [examId, qMap] of Object.entries(local.examScores)) {
    if (!examScores[examId] || preferLocal) {
      examScores[examId] = { ...(examScores[examId] ?? {}), ...qMap };
    }
  }

  return {
    xp: Math.max(local.xp, cloud.xp),
    theme: preferLocal ? local.theme : cloud.theme,
    dayChecks,
    doneTopics,
    doneExercises,
    answeredQuiz,
    doneExams,
    examNotes,
    examScores,
    currentTopic: preferLocal ? local.currentTopic : cloud.currentTopic,
    currentExam: preferLocal ? local.currentExam : cloud.currentExam,
    updatedAt: new Date(Math.max(localTime, cloudTime, Date.now())).toISOString(),
  };
}
