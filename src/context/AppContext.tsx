import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { StudyState, TabId } from '../types';
import { ROADMAP_DAYS } from '../data/roadmapData';
import { createDefaultState, loadLocalState, saveLocalState } from '../utils/storage';
import { triggerCelebration } from '../components/CelebrationBurst';

export type ToastTone = 'positive' | 'accent' | 'info';

export interface ToastItem {
  id: number;
  message: string;
  tone?: ToastTone;
}

interface AppContextValue {
  state: StudyState;
  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;
  toggleTheme: () => void;
  toggleDayTask: (key: string, checked: boolean) => void;
  toggleWholeDay: (dayNum: number) => void;
  toggleTopicDone: (topicId: string) => void;
  toggleExerciseDone: (exKey: string) => void;
  markQuizCorrect: (quizKey: string) => void;
  setCurrentTopic: (topicId: string) => void;
  setCurrentExam: (examId: string) => void;
  setExamNote: (noteKey: string, text: string) => void;
  setExamQuestionScore: (examId: string, qIdx: number, score: number, total: number) => void;
  resetAllProgress: () => void;
  replaceState: (next: StudyState) => void;
  showToast: (message: string, tone?: ToastTone) => void;
  toasts: ToastItem[];
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<StudyState>(() => loadLocalState());
  const [activeTab, setActiveTab] = useState<TabId>('roadmap');
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const showToast = useCallback((message: string, tone: ToastTone = 'accent') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2600);
  }, []);

  // Scroll smoothly to top when changing main tab
  const handleSetActiveTab = useCallback((tab: TabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Apply theme class to document root
  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
  }, [state.theme]);

  // Persist locally on every state change
  useEffect(() => {
    saveLocalState(state);
  }, [state]);

  const updateState = useCallback((updater: (prev: StudyState) => StudyState) => {
    setState((prev) => ({
      ...updater(prev),
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const toggleTheme = useCallback(() => {
    updateState((prev) => ({ ...prev, theme: prev.theme === 'dark' ? 'light' : 'dark' }));
  }, [updateState]);

  const toggleDayTask = useCallback(
    (key: string, checked: boolean) => {
      updateState((prev) => {
        const nextChecks = { ...prev.dayChecks, [key]: checked };
        const dayNum = Number(key.split('-')[0]);
        const day = ROADMAP_DAYS.find((d) => d.day === dayNum);
        const justFinishedDay =
          checked &&
          !prev.dayChecks[key] &&
          !!day &&
          day.tasks.every((_, i) => nextChecks[`${dayNum}-${i}`]);

        if (justFinishedDay) {
          triggerCelebration();
          showToast(`+10 XP · Tuyệt vời! Hoàn thành Ngày ${dayNum}`, 'positive');
        } else if (checked && !prev.dayChecks[key]) {
          showToast('+10 XP · Đã hoàn thành nhiệm vụ', 'accent');
        }

        return {
          ...prev,
          xp: checked && !prev.dayChecks[key] ? prev.xp + 10 : prev.xp,
          dayChecks: nextChecks,
        };
      });
    },
    [updateState, showToast]
  );

  const toggleWholeDay = useCallback(
    (dayNum: number) => {
      const day = ROADMAP_DAYS.find((d) => d.day === dayNum);
      if (!day) return;
      updateState((prev) => {
        const allDone = day.tasks.every((_, i) => prev.dayChecks[`${dayNum}-${i}`]);
        const nextChecks = { ...prev.dayChecks };
        day.tasks.forEach((_, i) => {
          nextChecks[`${dayNum}-${i}`] = !allDone;
        });
        if (!allDone) {
          triggerCelebration();
          showToast(`+30 XP · Hoàn thành trọn Ngày ${dayNum}`, 'positive');
        }
        return {
          ...prev,
          xp: !allDone ? prev.xp + 30 : prev.xp,
          dayChecks: nextChecks,
        };
      });
    },
    [updateState, showToast]
  );

  const toggleTopicDone = useCallback(
    (topicId: string) => {
      updateState((prev) => {
        const wasDone = !!prev.doneTopics[topicId];
        if (!wasDone) {
          triggerCelebration();
          showToast('+50 XP · Đã nắm vững dạng bài', 'positive');
        }
        return {
          ...prev,
          xp: !wasDone ? prev.xp + 50 : prev.xp,
          doneTopics: { ...prev.doneTopics, [topicId]: !wasDone },
        };
      });
    },
    [updateState, showToast]
  );

  const toggleExerciseDone = useCallback(
    (exKey: string) => {
      updateState((prev) => {
        const map = prev.doneExercises ?? {};
        const wasDone = !!map[exKey];
        if (!wasDone) showToast('+15 XP · Đã xong bài tự luyện', 'positive');
        return {
          ...prev,
          xp: !wasDone ? prev.xp + 15 : prev.xp,
          doneExercises: { ...map, [exKey]: !wasDone },
        };
      });
    },
    [updateState, showToast]
  );

  const markQuizCorrect = useCallback(
    (quizKey: string) => {
      updateState((prev) => {
        if (prev.answeredQuiz[quizKey]) return prev;
        showToast('+20 XP · Chính xác', 'positive');
        return {
          ...prev,
          xp: prev.xp + 20,
          answeredQuiz: { ...prev.answeredQuiz, [quizKey]: true },
        };
      });
    },
    [updateState, showToast]
  );

  const setCurrentTopic = useCallback(
    (topicId: string) => {
      updateState((prev) => ({ ...prev, currentTopic: topicId }));
      setActiveTab('learn');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [updateState]
  );

  const setCurrentExam = useCallback(
    (examId: string) => {
      updateState((prev) => ({ ...prev, currentExam: examId }));
    },
    [updateState]
  );

  const setExamNote = useCallback(
    (noteKey: string, text: string) => {
      updateState((prev) => ({
        ...prev,
        examNotes: { ...prev.examNotes, [noteKey]: text },
      }));
    },
    [updateState]
  );

  const setExamQuestionScore = useCallback(
    (examId: string, qIdx: number, score: number, total: number) => {
      updateState((prev) => ({
        ...prev,
        examScores: {
          ...prev.examScores,
          [examId]: { ...(prev.examScores[examId] ?? {}), [qIdx]: score },
        },
        doneExams: { ...prev.doneExams, [examId]: total },
      }));
    },
    [updateState]
  );

  const resetAllProgress = useCallback(() => {
    setState((prev) => ({
      ...createDefaultState(),
      theme: prev.theme,
      updatedAt: new Date().toISOString(),
    }));
    showToast('Đã đặt lại toàn bộ tiến độ');
  }, [showToast]);

  const replaceState = useCallback((next: StudyState) => {
    setState(next);
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      state,
      activeTab,
      setActiveTab: handleSetActiveTab,
      toggleTheme,
      toggleDayTask,
      toggleWholeDay,
      toggleTopicDone,
      toggleExerciseDone,
      markQuizCorrect,
      setCurrentTopic,
      setCurrentExam,
      setExamNote,
      setExamQuestionScore,
      resetAllProgress,
      replaceState,
      showToast,
      toasts,
    }),
    [
      state,
      activeTab,
      handleSetActiveTab,
      toggleTheme,
      toggleDayTask,
      toggleWholeDay,
      toggleTopicDone,
      toggleExerciseDone,
      markQuizCorrect,
      setCurrentTopic,
      setCurrentExam,
      setExamNote,
      setExamQuestionScore,
      resetAllProgress,
      replaceState,
      showToast,
      toasts,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
