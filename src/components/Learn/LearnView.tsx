import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Circle,
  Compass,
  Eye,
  Info,
  Lightbulb,
  PanelLeftClose,
  PanelLeftOpen,
  PanelRightClose,
  PanelRightOpen,
  RotateCcw,
  Search,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { TOPICS } from '../../data/topicsData';
import { MathText } from '../MathText';
import { Ode2QuickGuide } from '../Ode2QuickGuide';

const TOPIC_PANEL_KEY = 'gt3_learn_topics_open';
const ODE2_TOPIC_IDS = new Set(['c2-red2', 'c2-const', 'c2-var']);

export const LearnView: React.FC = () => {
  const { state, setCurrentTopic, toggleTopicDone, toggleExerciseDone, markQuizCorrect, setActiveTab } = useApp();
  const [search, setSearch] = useState('');
  const [showTopicList, setShowTopicList] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(TOPIC_PANEL_KEY);
      return saved === null ? true : saved === '1';
    } catch {
      return true;
    }
  });
  const [showPractice, setShowPractice] = useState(true);
  const [exFilter, setExFilter] = useState<'all' | 'todo' | 'done'>('all');
  const [exSource, setExSource] = useState<'all' | 'workbook' | 'exam'>('all');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});
  const [openSols, setOpenSols] = useState<Record<string, boolean>>({});

  const toggleTopicList = () => {
    setShowTopicList((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(TOPIC_PANEL_KEY, next ? '1' : '0');
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const topic = useMemo(
    () => TOPICS.find((t) => t.id === state.currentTopic) ?? TOPICS[0],
    [state.currentTopic]
  );
  const topicIndex = TOPICS.findIndex((t) => t.id === topic.id);
  const prevTopic = topicIndex > 0 ? TOPICS[topicIndex - 1] : null;
  const nextTopic = topicIndex < TOPICS.length - 1 ? TOPICS[topicIndex + 1] : null;
  const isDone = !!state.doneTopics[topic.id];

  // Keyboard shortcuts: Alt+Left/Right switch topic, [ toggles topic list, ] toggles practice panel
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || target?.isContentEditable) return;

      if (e.altKey && e.key === 'ArrowLeft' && prevTopic) {
        e.preventDefault();
        setCurrentTopic(prevTopic.id);
      } else if (e.altKey && e.key === 'ArrowRight' && nextTopic) {
        e.preventDefault();
        setCurrentTopic(nextTopic.id);
      } else if (!e.altKey && !e.ctrlKey && !e.metaKey && e.key === '[') {
        e.preventDefault();
        toggleTopicList();
      } else if (!e.altKey && !e.ctrlKey && !e.metaKey && e.key === ']') {
        e.preventDefault();
        setShowPractice((p) => !p);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [prevTopic, nextTopic, setCurrentTopic]);

  const handleRetryQuiz = (quizKey: string) => {
    setSelectedAnswers((prev) => {
      const next = { ...prev };
      delete next[quizKey];
      return next;
    });
  };

  const groupedTopics = useMemo(() => {
    const q = search.trim().toLowerCase();
    const filtered = q
      ? TOPICS.filter(
          (t) =>
            t.short.toLowerCase().includes(q) ||
            t.title.toLowerCase().includes(q) ||
            t.chapter.toLowerCase().includes(q)
        )
      : TOPICS;
    const map = new Map<string, typeof TOPICS>();
    for (const item of filtered) {
      const list = map.get(item.chapter) ?? [];
      list.push(item);
      map.set(item.chapter, list);
    }
    return Array.from(map.entries());
  }, [search]);

  const handleSelectOption = (quizKey: string, optIdx: number, correctIdx: number) => {
    if (selectedAnswers[quizKey] !== undefined) return;
    setSelectedAnswers((prev) => ({ ...prev, [quizKey]: optIdx }));
    if (optIdx === correctIdx) {
      markQuizCorrect(quizKey);
    }
  };

  const letters = ['A', 'B', 'C', 'D'];

  return (
    <div className="space-y-4 ui-fade-in">
      <div
        className={`grid grid-cols-1 gap-4 items-start ${
          showTopicList ? 'xl:grid-cols-[248px_1fr]' : 'xl:grid-cols-1'
        }`}
      >
        {/* Topic Selector */}
        {showTopicList && (
          <aside className="ui-card rounded-xl p-3 xl:sticky xl:top-6 xl:max-h-[calc(100vh-48px)] xl:overflow-y-auto ui-fade-in">
            <div className="relative mb-3">
              <Search className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Tìm dạng bài..."
                className="ui-input w-full h-8 pl-8 pr-2.5 text-xs"
              />
            </div>

            <div className="space-y-4">
              {groupedTopics.map(([chapter, items]) => (
                <div key={chapter} className="space-y-0.5">
                  <div className="px-2 pb-1 text-[11px] font-medium text-[var(--text-muted)]">
                    {chapter}
                  </div>
                  {items.map((t) => {
                    const active = t.id === topic.id;
                    const done = !!state.doneTopics[t.id];
                    return (
                      <button
                        key={t.id}
                        onClick={() => setCurrentTopic(t.id)}
                        className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-left text-xs transition-colors cursor-pointer ${
                          active
                            ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-medium'
                            : 'text-[var(--text-secondary)] hover:bg-[var(--bg-raised)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        <span className="truncate">{t.short}</span>
                        {done ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-[var(--positive)] shrink-0" />
                        ) : (
                          <Circle className="w-3.5 h-3.5 text-[var(--border-strong)] shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </aside>
        )}

        {/* Split-Screen: Theory Left + Practice Right */}
        <div
          key={topic.id}
          className={`grid grid-cols-1 gap-4 items-start ui-fade-in ${
            showPractice
              ? 'xl:grid-cols-[1.1fr_0.9fr] 2xl:grid-cols-[1.18fr_0.82fr]'
              : 'grid-cols-1'
          }`}
        >
          {/* LEFT: Theory */}
          <article className="ui-card rounded-xl p-5 sm:p-6 space-y-5">
            {/* Panel visibility toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-hairline)]">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={toggleTopicList}
                  className="ui-btn-secondary h-7 px-2.5 rounded-md text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                  title={`${showTopicList ? 'Thu gọn danh sách dạng bài' : 'Mở danh sách dạng bài'} (phím [)`}
                >
                  {showTopicList ? (
                    <PanelLeftClose className="w-3.5 h-3.5" />
                  ) : (
                    <PanelLeftOpen className="w-3.5 h-3.5" />
                  )}
                  <span>{showTopicList ? 'Ẩn danh sách dạng' : 'Hiện danh sách dạng'}</span>
                </button>
                <button
                  onClick={() => setShowPractice((p) => !p)}
                  className="ui-btn-secondary h-7 px-2.5 rounded-md text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                  title={`${showPractice ? 'Thu gọn cột câu hỏi để đọc lý thuyết rộng hơn' : 'Mở cột câu hỏi ôn tập'} (phím ])`}
                >
                  {showPractice ? (
                    <PanelRightClose className="w-3.5 h-3.5" />
                  ) : (
                    <PanelRightOpen className="w-3.5 h-3.5" />
                  )}
                  <span>{showPractice ? 'Ẩn bài tập bên cạnh' : 'Hiện bài tập bên cạnh'}</span>
                </button>
              </div>
              <div className="flex items-center gap-2 text-[11px] font-mono text-[var(--text-muted)]">
                <span className="hidden sm:inline-flex items-center gap-1">
                  <kbd className="ui-keycap">[</kbd>
                  <kbd className="ui-keycap">]</kbd>
                  <kbd className="ui-keycap">Alt+←/→</kbd>
                </span>
                <span>{topicIndex + 1}/{TOPICS.length}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-[var(--border-hairline)]">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`ui-chip ${
                      topic.priority === 'core' ? 'hue-green' : 'hue-amber'
                    }`}
                  >
                    {topic.tag}
                  </span>
                </div>
                <h2 className="text-xl font-semibold text-[var(--text-primary)] leading-snug">
                  <MathText text={topic.title} />
                </h2>
              </div>

              <button
                onClick={() => toggleTopicDone(topic.id)}
                className={`h-9 px-3.5 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 shrink-0 cursor-pointer ${
                  isDone ? 'ui-btn-secondary text-[var(--positive)]' : 'ui-btn-primary'
                }`}
              >
                <Check className="w-3.5 h-3.5" />
                {isDone ? 'Đã hoàn thành' : 'Đánh dấu xong (+50 XP)'}
              </button>
            </div>

            {/* 1. Intuition (1-sentence Why/How) */}
            <div className="rounded-xl bg-[var(--accent-soft)]/60 border border-[var(--border-hairline)] p-3.5 text-sm text-[var(--text-primary)] flex items-start gap-2.5 leading-relaxed">
              <Compass className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
              <div>
                <span className="font-medium text-[var(--accent)]">Hiểu bản chất: </span>
                <MathText text={topic.intuition} />
              </div>
            </div>

            {ODE2_TOPIC_IDS.has(topic.id) && (
              <Ode2QuickGuide collapsible defaultOpen activeTopicId={topic.id} />
            )}

            {/* 2. Signs */}
            <section className="space-y-1.5">
              <h3 className="text-sm font-medium text-[var(--text-primary)]">Dấu hiệu nhận diện</h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                <MathText text={topic.signs} />
              </p>
            </section>

            {/* 3. 10-second decision guide */}
            {topic.decisionGuide && topic.decisionGuide.length > 0 && (
              <section className="space-y-2">
                <h3 className="text-sm font-medium text-[var(--text-primary)]">
                  Chọn nhanh cách làm trong 10 giây
                </h3>
                <div className="overflow-x-auto rounded-xl border border-[var(--border-hairline)]">
                  <table className="w-full text-xs sm:text-sm border-collapse">
                    <thead>
                      <tr className="bg-[var(--bg-raised)] text-[var(--text-secondary)]">
                        <th className="border-b border-r border-[var(--border-hairline)] px-3 py-2 text-left font-medium w-[46%]">
                          Nhìn thấy trong đề
                        </th>
                        <th className="border-b border-[var(--border-hairline)] px-3 py-2 text-left font-medium">
                          Làm ngay
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {topic.decisionGuide.map((item, idx) => (
                        <tr key={idx} className="last:[&>td]:border-b-0">
                          <td className="border-b border-r border-[var(--border-hairline)] px-3 py-2 text-[var(--text-primary)] align-top">
                            <MathText text={item.cue} />
                          </td>
                          <td className="border-b border-[var(--border-hairline)] px-3 py-2 text-[var(--text-secondary)] align-top">
                            <MathText text={item.action} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* 4. Core formulas (split cards) */}
            <section className="space-y-2">
              <h3 className="text-sm font-medium text-[var(--text-primary)]">Công thức cốt lõi</h3>
              <div className="space-y-2.5">
                {topic.formulaItems.map((item, idx) => (
                  <div
                    key={idx}
                    className="ui-raised rounded-xl p-3.5 text-sm text-[var(--text-primary)] leading-7 border-l-2 border-l-[var(--accent)]"
                  >
                    <div className="text-xs font-medium text-[var(--accent)] mb-1">
                      <MathText text={item.label} />
                    </div>
                    <MathText text={item.content} />
                  </div>
                ))}
              </div>
            </section>

            {/* 5. Quick reference table (VCB, cover-up, Laplace, Y guessing) */}
            {topic.quickRef && (
              <section className="space-y-2">
                <h3 className="text-sm font-medium text-[var(--text-primary)]">
                  <MathText text={topic.quickRef.title} />
                </h3>
                <div className="overflow-x-auto rounded-xl border border-[var(--border-hairline)]">
                  <table className="w-full text-xs sm:text-sm border-collapse">
                    <tbody>
                      {topic.quickRef.rows.map(([left, right], idx) => (
                        <tr key={idx} className="last:[&>td]:border-b-0 bg-[var(--bg-card)]">
                          <td className="border-b border-r border-[var(--border-hairline)] px-3 py-2 text-[var(--text-primary)] w-1/2">
                            <MathText text={left} />
                          </td>
                          <td className="border-b border-[var(--border-hairline)] px-3 py-2 text-[var(--text-primary)]">
                            <MathText text={right} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* 6. Steps */}
            <section className="space-y-2">
              <h3 className="text-sm font-medium text-[var(--text-primary)]">Quy trình giải chuẩn</h3>
              <ol className="list-decimal pl-5 space-y-1.5 text-sm text-[var(--text-secondary)]">
                {topic.steps.map((step, i) => (
                  <li key={i} className="leading-relaxed">
                    <MathText text={step} />
                  </li>
                ))}
              </ol>
            </section>

            {/* 7. Traps */}
            <div className="rounded-xl bg-[var(--warning-soft)] p-3.5 text-xs sm:text-sm text-[var(--warning)] flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <span className="font-medium">Lưu ý dễ mất điểm: </span>
                <MathText text={topic.traps} />
              </div>
            </div>

            {/* 8. Step-by-step worked examples */}
            <section className="space-y-2.5">
              <h3 className="text-sm font-medium text-[var(--text-primary)]">
                Ví dụ mẫu từng bước
              </h3>
              <div className="space-y-3">
                {topic.examples.map((ex, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-[var(--bg-raised)] border border-[var(--border-hairline)] p-4 text-sm text-[var(--text-primary)] space-y-2.5"
                  >
                    <div className="text-xs font-medium text-[var(--accent)]">
                      <MathText text={ex.title} />
                    </div>
                    <div className="font-medium leading-relaxed">
                      <MathText text={ex.problem} />
                    </div>
                    <ol className="list-decimal pl-5 space-y-1.5 text-[var(--text-secondary)] text-xs sm:text-sm leading-relaxed">
                      {ex.steps.map((st, si) => (
                        <li key={si}>
                          <MathText text={st} />
                        </li>
                      ))}
                    </ol>
                    <div className="pt-2 border-t border-[var(--border-hairline)] text-xs sm:text-sm text-[var(--positive)] font-medium">
                      Kết luận: <MathText text={ex.conclusion} />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 9. Skipped advanced note */}
            {topic.skippedNote && (
              <div className="rounded-lg bg-[var(--bg-raised)]/60 border border-[var(--border-hairline)] px-3 py-2 text-xs text-[var(--text-muted)] flex items-start gap-2">
                <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <span>
                  <MathText text={topic.skippedNote} />
                </span>
              </div>
            )}

            {/* Prev / Next Navigation */}
            <div className="flex items-center justify-between gap-2 pt-4 border-t border-[var(--border-hairline)]">
              {prevTopic ? (
                <button
                  onClick={() => setCurrentTopic(prevTopic.id)}
                  className="ui-btn-secondary h-9 px-3 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  {prevTopic.short}
                </button>
              ) : (
                <span />
              )}
              {nextTopic ? (
                <button
                  onClick={() => setCurrentTopic(nextTopic.id)}
                  className="ui-btn-primary h-9 px-3.5 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {nextTopic.short}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  onClick={() => setActiveTab('exam')}
                  className="ui-btn-primary h-9 px-3.5 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                >
                  Sang phòng thi thử
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </article>

          {/* RIGHT: Quizzes & Exercises */}
          {showPractice && (
          <aside className="ui-card rounded-xl p-5 space-y-5 xl:sticky xl:top-6 xl:max-h-[calc(100vh-48px)] xl:overflow-y-auto ui-fade-in">
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium text-[var(--text-primary)]">
                  Câu hỏi ôn tập nhanh
                </h3>
                <span className="text-xs font-mono text-[var(--text-muted)]">+20 XP/câu</span>
              </div>

              <div className="space-y-3">
                {topic.quizzes.map((q, qi) => {
                  const quizKey = `${topic.id}-${qi}`;
                  const picked = selectedAnswers[quizKey];
                  const answered = picked !== undefined;
                  const alreadyMastered = !!state.answeredQuiz[quizKey];

                  return (
                    <div
                      key={quizKey}
                      className="ui-raised rounded-xl p-3.5 space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-2 text-xs sm:text-sm font-medium text-[var(--text-primary)]">
                        <span>
                          {qi + 1}. <MathText text={q.q} />
                        </span>
                        {alreadyMastered && (
                          <CheckCircle2 className="w-4 h-4 text-[var(--positive)] shrink-0 mt-0.5" />
                        )}
                      </div>

                      <div className="grid gap-1.5">
                        {q.opts.map((opt, oi) => {
                          let stateCls =
                            'bg-[var(--bg-card)] border-[var(--border-hairline)] hover:border-[var(--accent)] text-[var(--text-primary)]';
                          if (answered) {
                            if (oi === q.ans) {
                              stateCls =
                                'bg-[var(--positive-soft)] border-[var(--positive)] text-[var(--positive)]';
                            } else if (oi === picked) {
                              stateCls =
                                'bg-[var(--negative-soft)] border-[var(--negative)] text-[var(--negative)]';
                            } else {
                              stateCls =
                                'bg-[var(--bg-card)] border-[var(--border-hairline)] opacity-60';
                            }
                          }

                          return (
                            <button
                              key={oi}
                              disabled={answered}
                              onClick={() => handleSelectOption(quizKey, oi, q.ans)}
                              className={`w-full text-left border rounded-lg px-3 py-2 text-xs sm:text-sm flex items-center gap-2.5 transition-colors cursor-pointer disabled:cursor-default ${stateCls}`}
                            >
                              <span className="ui-keycap shrink-0">{letters[oi]}</span>
                              <span className="min-w-0">
                                <MathText text={opt} />
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {answered && (
                        <div
                          className={`rounded-lg p-2.5 text-xs leading-relaxed flex flex-col gap-2 ${
                            picked === q.ans
                              ? 'bg-[var(--positive-soft)] text-[var(--positive)] ui-pop'
                              : 'bg-[var(--negative-soft)] text-[var(--negative)] ui-shake'
                          }`}
                        >
                          <div>
                            <span className="font-medium">
                              {picked === q.ans ? 'Chính xác. ' : 'Chưa đúng. '}
                            </span>
                            <MathText text={q.exp} />
                          </div>
                          {picked !== q.ans && (
                            <button
                              onClick={() => handleRetryQuiz(quizKey)}
                              className="self-start h-6 px-2 rounded-md text-[11px] font-medium bg-[var(--bg-card)] border border-[var(--border-hairline)] text-[var(--text-primary)] hover:border-[var(--border-strong)] inline-flex items-center gap-1 cursor-pointer"
                            >
                              <RotateCcw className="w-3 h-3" />
                              Thử lại
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--border-hairline)] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-medium text-[var(--text-primary)]">
                  Tự luyện ra giấy (Đề cương &amp; Đề thi thật)
                </h3>
                <span className="text-xs font-mono tabular-nums text-[var(--text-muted)]">
                  {topic.exercises.filter((_, ei) => !!state.doneExercises?.[`${topic.id}-ex-${ei}`]).length}/{topic.exercises.length} bài
                </span>
              </div>

              {/* Filter pills */}
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center gap-1 p-0.5 rounded-lg bg-[var(--bg-raised)] border border-[var(--border-hairline)]">
                  {([
                    ['all', 'Tất cả'],
                    ['todo', 'Chưa làm'],
                    ['done', 'Đã làm'],
                  ] as const).map(([val, label]) => (
                    <button
                      key={val}
                      onClick={() => setExFilter(val)}
                      className={`h-6 px-2.5 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                        exFilter === val
                          ? 'bg-[var(--bg-card)] text-[var(--text-primary)] border border-[var(--border-hairline)]'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] border border-transparent'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <div className="inline-flex items-center gap-1 p-0.5 rounded-lg bg-[var(--bg-raised)] border border-[var(--border-hairline)]">
                  {([
                    ['all', 'Mọi nguồn'],
                    ['workbook', 'Đề cương'],
                    ['exam', 'Đề thi thật'],
                  ] as const).map(([val, label]) => (
                    <button
                      key={val}
                      onClick={() => setExSource(val)}
                      className={`h-6 px-2.5 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                        exSource === val
                          ? 'bg-[var(--bg-card)] text-[var(--accent)] border border-[var(--border-hairline)]'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] border border-transparent'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                {topic.exercises.map((ex, ei) => {
                  const key = `${topic.id}-ex-${ei}`;
                  const hintOpen = !!openHints[key];
                  const solOpen = !!openSols[key];
                  const exDone = !!state.doneExercises?.[key];
                  const isExamSource = ex.title.startsWith('Đề thi');

                  if (exFilter === 'todo' && exDone) return null;
                  if (exFilter === 'done' && !exDone) return null;
                  if (exSource === 'workbook' && isExamSource) return null;
                  if (exSource === 'exam' && !isExamSource) return null;

                  return (
                    <div
                      key={key}
                      className={`ui-raised rounded-xl p-3.5 space-y-2.5 border transition-colors ${
                        exDone
                          ? 'border-[color-mix(in_srgb,var(--positive)_45%,transparent)]'
                          : 'border-transparent hover:border-[var(--border-hairline)]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="text-xs font-medium text-[var(--accent)] leading-snug">
                          <MathText text={ex.title} />
                        </div>
                        <button
                          onClick={() => toggleExerciseDone(key)}
                          className={`h-6 px-2 rounded-md text-[11px] font-medium inline-flex items-center gap-1 shrink-0 transition-colors cursor-pointer ${
                            exDone
                              ? 'bg-[var(--positive-soft)] text-[var(--positive)] ui-pop'
                              : 'ui-btn-secondary'
                          }`}
                        >
                          <Check className="w-3 h-3" />
                          {exDone ? 'Đã làm' : 'Đánh dấu xong'}
                        </button>
                      </div>
                      <div className="text-sm text-[var(--text-primary)] leading-relaxed">
                        <MathText text={ex.body} />
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={() => setOpenHints((p) => ({ ...p, [key]: !p[key] }))}
                          className="ui-btn-secondary h-7 px-2.5 rounded-md text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Lightbulb className="w-3.5 h-3.5" />
                          {hintOpen ? 'Ẩn gợi ý' : 'Gợi ý'}
                        </button>
                        <button
                          onClick={() => setOpenSols((p) => ({ ...p, [key]: !p[key] }))}
                          className="ui-btn-secondary h-7 px-2.5 rounded-md text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          {solOpen ? 'Ẩn lời giải' : 'Lời giải'}
                        </button>
                      </div>
                      <div className="ui-collapse" data-open={hintOpen} aria-hidden={!hintOpen}>
                        <div className="ui-collapse-inner">
                          <div className="rounded-lg bg-[var(--warning-soft)] p-2.5 text-xs text-[var(--warning)] leading-relaxed">
                            <MathText text={ex.hint} />
                          </div>
                        </div>
                      </div>
                      <div className="ui-collapse" data-open={solOpen} aria-hidden={!solOpen}>
                        <div className="ui-collapse-inner">
                          <div className="rounded-lg bg-[var(--bg-card)] border border-[var(--border-hairline)] p-3 text-xs sm:text-sm text-[var(--text-secondary)] leading-7 space-y-1.5">
                            <div className="text-[11px] font-medium text-[var(--positive)]">
                              Lời giải mẫu (chuẩn trình bày thi HUST)
                            </div>
                            <div>
                              <MathText text={ex.sol} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
                {topic.exercises.filter((ex, ei) => {
                  const done = !!state.doneExercises?.[`${topic.id}-ex-${ei}`];
                  const isExamSource = ex.title.startsWith('Đề thi');
                  if (exFilter === 'todo' && done) return false;
                  if (exFilter === 'done' && !done) return false;
                  if (exSource === 'workbook' && isExamSource) return false;
                  if (exSource === 'exam' && !isExamSource) return false;
                  return true;
                }).length === 0 && (
                  <div className="text-center py-6 text-xs text-[var(--text-muted)] ui-raised rounded-xl">
                    {exSource === 'exam'
                      ? 'Không có bài đề thi thật khớp bộ lọc hiện tại.'
                      : exFilter === 'done'
                      ? 'Chưa có bài nào được đánh dấu xong ở dạng này.'
                      : 'Tuyệt vời! Bạn đã hoàn thành hết bài tập ở dạng này.'}
                  </div>
                )}
              </div>
            </div>
          </aside>
          )}
        </div>
      </div>
    </div>
  );
};
