import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Circle,
  Eye,
  Lightbulb,
  PanelLeftClose,
  PanelLeftOpen,
  PanelRightClose,
  PanelRightOpen,
  Search,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { TOPICS } from '../../data/topicsData';
import { MathText } from '../MathText';

const TOPIC_PANEL_KEY = 'gt3_learn_topics_open';

export const LearnView: React.FC = () => {
  const { state, setCurrentTopic, toggleTopicDone, markQuizCorrect, setActiveTab } = useApp();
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
                  title={showTopicList ? 'Thu gọn danh sách dạng bài' : 'Mở danh sách dạng bài'}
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
                  title={showPractice ? 'Thu gọn cột câu hỏi để đọc lý thuyết rộng hơn' : 'Mở cột câu hỏi ôn tập'}
                >
                  {showPractice ? (
                    <PanelRightClose className="w-3.5 h-3.5" />
                  ) : (
                    <PanelRightOpen className="w-3.5 h-3.5" />
                  )}
                  <span>{showPractice ? 'Ẩn bài tập bên cạnh' : 'Hiện bài tập bên cạnh'}</span>
                </button>
              </div>
              <span className="text-[11px] font-mono text-[var(--text-muted)]">
                {topicIndex + 1}/{TOPICS.length}
              </span>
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

            <section className="space-y-1.5">
              <h3 className="text-sm font-medium text-[var(--text-primary)]">Dấu hiệu nhận diện</h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                <MathText text={topic.signs} />
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="text-sm font-medium text-[var(--text-primary)]">Công thức cốt lõi</h3>
              <div className="ui-raised rounded-xl p-4 text-sm text-[var(--text-primary)] leading-7 border-l-2 border-l-[var(--accent)]">
                <MathText text={topic.formula} />
              </div>
            </section>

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

            <div className="rounded-xl bg-[var(--warning-soft)] p-3.5 text-xs sm:text-sm text-[var(--warning)] flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <span className="font-medium">Lưu ý dễ mất điểm: </span>
                <MathText text={topic.traps} />
              </div>
            </div>

            <section className="space-y-2">
              <h3 className="text-sm font-medium text-[var(--text-primary)]">Ví dụ mẫu có lời giải</h3>
              <div className="rounded-xl bg-[var(--accent-soft)]/50 border border-[var(--border-hairline)] p-4 text-sm text-[var(--text-primary)] leading-relaxed">
                <MathText text={topic.example} />
              </div>
            </section>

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
          <aside className="ui-card rounded-xl p-5 space-y-5 xl:sticky xl:top-6 ui-fade-in">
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
                          className={`rounded-lg p-2.5 text-xs leading-relaxed ${
                            picked === q.ans
                              ? 'bg-[var(--positive-soft)] text-[var(--positive)]'
                              : 'bg-[var(--negative-soft)] text-[var(--negative)]'
                          }`}
                        >
                          <span className="font-medium">
                            {picked === q.ans ? 'Chính xác. ' : 'Chưa đúng. '}
                          </span>
                          <MathText text={q.exp} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--border-hairline)]">
              <h3 className="text-sm font-medium text-[var(--text-primary)] mb-3">
                Tự luyện ra giấy (đề cương &amp; đề thi)
              </h3>
              <div className="space-y-2.5">
                {topic.exercises.map((ex, ei) => {
                  const key = `${topic.id}-${ei}`;
                  const hintOpen = !!openHints[key];
                  const solOpen = !!openSols[key];

                  return (
                    <div key={key} className="ui-raised rounded-xl p-3.5 space-y-2.5">
                      <div className="text-xs font-medium text-[var(--accent)]">{ex.title}</div>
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
                      {hintOpen && (
                        <div className="rounded-lg bg-[var(--warning-soft)] p-2.5 text-xs text-[var(--warning)] leading-relaxed">
                          <MathText text={ex.hint} />
                        </div>
                      )}
                      {solOpen && (
                        <div className="rounded-lg bg-[var(--bg-card)] border border-[var(--border-hairline)] p-2.5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                          <MathText text={ex.sol} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </aside>
          )}
        </div>
      </div>
    </div>
  );
};
