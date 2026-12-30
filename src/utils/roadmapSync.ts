import { ROADMAP_DAYS } from '../data/roadmapData';
import { TOPICS } from '../data/topicsData';
import { StudyState } from '../types';

export interface TaskAutoProgress {
  done: boolean;
  label?: string;
}

const C2_TOPIC_IDS = ['c2-sep', 'c2-hom', 'c2-lin', 'c2-exact', 'c2-red2', 'c2-const', 'c2-var'];

function countTopicEx(state: StudyState, topicId: string): number {
  const topic = TOPICS.find((t) => t.id === topicId);
  if (!topic) return 0;
  const map = state.doneExercises ?? {};
  return topic.exercises.reduce((sum, _, ei) => sum + (map[`${topicId}-ex-${ei}`] ? 1 : 0), 0);
}

function countIndicesDone(state: StudyState, topicId: string, indices: number[]): number {
  const map = state.doneExercises ?? {};
  return indices.reduce((sum, ei) => sum + (map[`${topicId}-ex-${ei}`] ? 1 : 0), 0);
}

function isTopicDone(state: StudyState, topicId: string): boolean {
  return !!state.doneTopics[topicId];
}

function areTopicQuizzesDone(state: StudyState, topicId: string): boolean {
  const topic = TOPICS.find((t) => t.id === topicId);
  if (!topic || topic.quizzes.length === 0) return false;
  return topic.quizzes.every((_, qi) => !!state.answeredQuiz[`${topicId}-${qi}`]);
}

function countTopicsDone(state: StudyState, ids: string[]): number {
  return ids.filter((id) => isTopicDone(state, id)).length;
}

function topicGoal(state: StudyState, ids: string[], suffix = 'dạng'): TaskAutoProgress {
  const doneCount = countTopicsDone(state, ids);
  return {
    done: doneCount >= ids.length,
    label: `${doneCount}/${ids.length} ${suffix}`,
  };
}

function exGoal(state: StudyState, topicId: string, target: number): TaskAutoProgress {
  const doneCount = countTopicEx(state, topicId);
  return {
    done: doneCount >= target,
    label: `${Math.min(doneCount, target)}/${target} bài`,
  };
}

function exSliceGoal(
  state: StudyState,
  topicId: string,
  indices: number[],
  fallbackTotal: number
): TaskAutoProgress {
  const byIdx = countIndicesDone(state, topicId, indices);
  const byTotal = countTopicEx(state, topicId);
  const done = byIdx >= indices.length || byTotal >= fallbackTotal;
  const display = done ? indices.length : Math.min(byIdx, indices.length);
  return {
    done,
    label: `${display}/${indices.length} bài`,
  };
}

function examGoal(state: StudyState, target: number): TaskAutoProgress {
  const doneCount = Object.keys(state.doneExams ?? {}).length;
  return {
    done: doneCount >= target,
    label: `${Math.min(doneCount, target)}/${target} đề`,
  };
}

export function getTaskAutoProgress(state: StudyState, taskKey: string): TaskAutoProgress | null {
  switch (taskKey) {
    // Ngày 1: c2-sep, c2-hom
    case '1-0':
      return topicGoal(state, ['c2-sep', 'c2-hom']);
    case '1-1':
      return exGoal(state, 'c2-sep', 6);
    case '1-2':
      return exGoal(state, 'c2-hom', 5);
    case '1-3': {
      const done =
        topicGoal(state, ['c2-sep', 'c2-hom']).done &&
        exGoal(state, 'c2-sep', 6).done &&
        exGoal(state, 'c2-hom', 5).done;
      return { done };
    }

    // Ngày 2: c2-lin, c2-exact
    case '2-0':
      return topicGoal(state, ['c2-lin', 'c2-exact']);
    case '2-1':
      return exGoal(state, 'c2-lin', 7);
    case '2-2':
      return exGoal(state, 'c2-exact', 7);
    case '2-3': {
      const done =
        topicGoal(state, ['c2-lin', 'c2-exact']).done &&
        exGoal(state, 'c2-lin', 7).done &&
        exGoal(state, 'c2-exact', 7).done;
      return { done };
    }

    // Ngày 3: c2-red2, c2-const
    case '3-0':
      return topicGoal(state, ['c2-red2', 'c2-const']);
    case '3-1':
      return exGoal(state, 'c2-red2', 6);
    case '3-2':
      return exGoal(state, 'c2-const', 9);
    case '3-3': {
      const done =
        topicGoal(state, ['c2-red2', 'c2-const']).done &&
        exGoal(state, 'c2-red2', 6).done &&
        exGoal(state, 'c2-const', 9).done;
      return { done };
    }

    // Ngày 4: c2-var (Hoàn tất C2)
    case '4-0':
      return topicGoal(state, ['c2-var']);
    case '4-1':
      return exGoal(state, 'c2-var', 6);
    case '4-2':
      return topicGoal(state, C2_TOPIC_IDS, 'dạng C2');
    case '4-3': {
      const done =
        topicGoal(state, ['c2-var']).done &&
        exGoal(state, 'c2-var', 6).done &&
        topicGoal(state, C2_TOPIC_IDS, 'dạng C2').done;
      return { done };
    }

    // Ngày 5: c3-fwd
    case '5-0':
      return topicGoal(state, ['c3-fwd']);
    case '5-1':
      return exSliceGoal(state, 'c3-fwd', [0, 1, 2, 3], 4);
    case '5-2':
      return exSliceGoal(state, 'c3-fwd', [4, 5], 6);
    case '5-3':
      return exSliceGoal(state, 'c3-fwd', [6], 7);

    // Ngày 6: c3-inv
    case '6-0':
      return topicGoal(state, ['c3-inv']);
    case '6-1':
      return exSliceGoal(state, 'c3-inv', [0, 1, 2, 3], 4);
    case '6-2':
      return exSliceGoal(state, 'c3-inv', [4, 5, 6], 7);
    case '6-3':
      return exSliceGoal(state, 'c3-inv', [7], 8);

    // Ngày 7: c3-ode
    case '7-0':
      return topicGoal(state, ['c3-ode']);
    case '7-1':
      return exSliceGoal(state, 'c3-ode', [0, 1, 2, 3], 4);
    case '7-2':
      return exSliceGoal(state, 'c3-ode', [4, 5], 6);
    case '7-3':
      return exSliceGoal(state, 'c3-ode', [6], 7);

    // Ngày 8: c1-pos, c1-alt, c1-pow
    case '8-0':
      return exGoal(state, 'c1-pos', 8);
    case '8-1':
      return exGoal(state, 'c1-alt', 6);
    case '8-2':
      return exGoal(state, 'c1-pow', 6);
    case '8-3': {
      const ids = ['c1-pos', 'c1-alt', 'c1-pow'];
      const doneCount = ids.filter((id) => isTopicDone(state, id) || areTopicQuizzesDone(state, id)).length;
      return {
        done: doneCount >= ids.length,
        label: `${doneCount}/${ids.length} dạng`,
      };
    }

    // Ngày 9: c1-mac, c1-fourier + Đề 1
    case '9-0':
      return exGoal(state, 'c1-mac', 7);
    case '9-1':
      return exGoal(state, 'c1-fourier', 4);
    case '9-2': {
      const ids = ['c1-mac', 'c1-fourier'];
      const doneCount = ids.filter((id) => isTopicDone(state, id) || areTopicQuizzesDone(state, id)).length;
      return {
        done: doneCount >= ids.length,
        label: `${doneCount}/${ids.length} dạng`,
      };
    }
    case '9-3':
      return examGoal(state, 1);

    // Ngày 10: Tổng duyệt & Thi thử
    case '10-2':
      return examGoal(state, 2);
    case '10-3':
      return examGoal(state, 3);

    default:
      return null;
  }
}

export interface AutoSyncResult {
  dayChecks: Record<string, boolean>;
  newlyCheckedKeys: string[];
  newlyCompletedDays: number[];
}

export function applyAutoRoadmapChecks(state: StudyState): AutoSyncResult {
  const prevChecks = state.dayChecks ?? {};
  const nextChecks: Record<string, boolean> = { ...prevChecks };
  const newlyCheckedKeys: string[] = [];
  const newlyCompletedDays: number[] = [];

  for (const d of ROADMAP_DAYS) {
    const wasDayDone = d.tasks.every((_, ti) => !!prevChecks[`${d.day}-${ti}`]);

    d.tasks.forEach((_, ti) => {
      const key = `${d.day}-${ti}`;
      if (nextChecks[key]) return; // Never uncheck manually checked tasks
      const progress = getTaskAutoProgress(state, key);
      if (progress?.done) {
        nextChecks[key] = true;
        newlyCheckedKeys.push(key);
      }
    });

    const isDayDone = d.tasks.every((_, ti) => !!nextChecks[`${d.day}-${ti}`]);
    if (!wasDayDone && isDayDone) {
      newlyCompletedDays.push(d.day);
    }
  }

  return { dayChecks: nextChecks, newlyCheckedKeys, newlyCompletedDays };
}
