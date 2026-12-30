import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  Clock,
  RotateCcw,
  ShieldCheck,
  Target,
  Timer,
  AlertTriangle,
  XCircle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ROADMAP_DAYS } from '../../data/roadmapData';
import { TOPICS } from '../../data/topicsData';
import { EXAMS } from '../../data/examsData';
import { getTaskAutoProgress } from '../../utils/roadmapSync';

export const RoadmapView: React.FC = () => {
  const { state, toggleDayTask, toggleWholeDay, setCurrentTopic, setActiveTab, resetAllProgress } =
    useApp();

  const doneDays = ROADMAP_DAYS.filter((d) =>
    d.tasks.every((_, i) => state.dayChecks[`${d.day}-${i}`])
  ).length;
  const doneTopics = TOPICS.filter((t) => state.doneTopics[t.id]).length;
  const totalExercises = TOPICS.reduce((sum, t) => sum + t.exercises.length, 0);
  const doneExercises = TOPICS.reduce(
    (sum, t) =>
      sum + t.exercises.filter((_, ei) => !!state.doneExercises?.[`${t.id}-ex-${ei}`]).length,
    0
  );
  const doneExams = Object.keys(state.doneExams).length;
  const pct = Math.round((doneDays / ROADMAP_DAYS.length) * 100);

  // Ordered sequence of unique topic IDs following the 10-day roadmap
  const orderedTopicIds = ROADMAP_DAYS.flatMap((d) => d.topics);
  const nextTopicId =
    orderedTopicIds.find((id) => !state.doneTopics[id]) ??
    orderedTopicIds[0] ??
    TOPICS[0].id;
  const nextTopicObj = TOPICS.find((t) => t.id === nextTopicId) ?? TOPICS[0];

  const phases = [
    {
      label: 'Chặng 1 · Ngày 1–4',
      title: 'Trọn Chương 2 · PTVP',
      flow: '2.1 → 2.2 → 2.3 → 2.4 → 2.5 → 2.6 → 2.7',
      topicIds: ['c2-sep', 'c2-hom', 'c2-lin', 'c2-exact', 'c2-red2', 'c2-const', 'c2-var'],
    },
    {
      label: 'Chặng 2 · Ngày 5–7',
      title: 'Trọn Chương 3 · Laplace',
      flow: '3.1 → 3.2 → 3.3',
      topicIds: ['c3-fwd', 'c3-inv', 'c3-ode'],
    },
    {
      label: 'Chặng 3 · Ngày 8–10',
      title: 'Trọn Chương 1 · Chuỗi & Thi thử',
      flow: '1.1 → 1.2 → 1.3 → 1.4 → 1.5 → 3 đề thật',
      topicIds: ['c1-pos', 'c1-alt', 'c1-pow', 'c1-mac', 'c1-fourier'],
    },
  ];

  return (
    <div className="space-y-6 ui-fade-in">
      {/* Header + Stats */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--text-primary)] tracking-tight">
            Lộ trình 10 ngày mục tiêu 7.0+ (Điểm B)
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1 max-w-2xl">
            Bám sát đề cương Nhóm ngành 1 (MI1131) — toàn bộ {totalExercises} bài tập chọn lọc (đề cương &amp; đề thi thật) đã tích hợp sẵn trên web kèm gợi ý, lời giải &amp; tự động tick vào lộ trình khi học xong.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 self-start">
          <button
            onClick={() => setCurrentTopic(nextTopicId)}
            className="ui-btn-primary h-9 px-3.5 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span>Tiếp tục: {nextTopicObj.short}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => {
              if (window.confirm('Đặt lại toàn bộ tiến độ học, XP và checkbox?')) {
                resetAllProgress();
              }
            }}
            className="ui-btn-secondary h-9 px-3 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Đặt lại tiến độ
          </button>
        </div>
      </div>

      {/* Compact Metric Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="ui-card rounded-xl p-4">
          <div className="text-xs text-[var(--text-muted)]">Ngày hoàn thành</div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-semibold font-mono tabular-nums text-[var(--text-primary)]">
              {doneDays}/10
            </span>
            <span className="text-xs font-mono text-[var(--accent)]">{pct}%</span>
          </div>
          <div className="mt-2.5 h-1 rounded-full bg-[var(--bg-raised)] overflow-hidden">
            <div
              className="h-full w-full bg-[var(--accent)] transition-transform duration-300 ease-[var(--ease-out)] origin-left"
              style={{ transform: `scaleX(${pct / 100})` }}
            />
          </div>
        </div>

        <div className="ui-card rounded-xl p-4">
          <div className="text-xs text-[var(--text-muted)]">Dạng đã nắm vững</div>
          <div className="mt-1 text-2xl font-semibold font-mono tabular-nums text-[var(--text-primary)]">
            {doneTopics}/{TOPICS.length}
          </div>
          <div className="mt-1 text-xs font-mono text-[var(--text-secondary)]">
            {doneExercises}/{totalExercises} bài tự luyện
          </div>
        </div>

        <div className="ui-card rounded-xl p-4">
          <div className="text-xs text-[var(--text-muted)]">Đề thi thử đã chấm</div>
          <div className="mt-1 text-2xl font-semibold font-mono tabular-nums text-[var(--text-primary)]">
            {doneExams}/{EXAMS.length}
          </div>
          <div className="mt-1 text-xs text-[var(--text-secondary)]">Đề thật 2017–2024</div>
        </div>

        <div className="ui-card rounded-xl p-4">
          <div className="text-xs text-[var(--text-muted)]">Điểm kinh nghiệm</div>
          <div className="mt-1 text-2xl font-semibold font-mono tabular-nums hue-amber hue-text">
            {state.xp}
          </div>
          <div className="mt-1 text-xs text-[var(--text-secondary)]">Mục tiêu thi: 7.0+ (Điểm B)</div>
        </div>
      </div>

      {/* Strategy Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="ui-card rounded-xl p-4 space-y-1.5 border-l-2 border-l-[var(--positive)]">
          <div className="flex items-center gap-2 text-sm font-medium text-[var(--text-primary)]">
            <ShieldCheck className="w-4 h-4 text-[var(--positive)]" />
            Bắt buộc ăn trọn (6.0–6.5đ)
          </div>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            Chuỗi số dương (VCB) &amp; đan dấu, miền hội tụ, Maclaurin cơ bản, PTVP phân ly / tuyến tính / cấp 2 hệ số hằng, Laplace thuận/ngược (Che tay) &amp; giải PTVP cấp 2.
          </p>
        </div>

        <div className="ui-card rounded-xl p-4 space-y-1.5 border-l-2 border-l-[var(--warning)]">
          <div className="flex items-center gap-2 text-sm font-medium text-[var(--text-primary)]">
            <Target className="w-4 h-4 text-[var(--warning)]" />
            Ôn chắc để đạt 7.0+ vững vàng
          </div>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            PTVP toàn phần &amp; thừa số tích phân (NN1 hay thi), Liouville, Euler, Hệ PTVP cơ bản (2.7), Fourier chu kỳ 2π / 2l và hàm Heaviside đơn giản.
          </p>
        </div>

        <div className="ui-card rounded-xl p-4 space-y-1.5 border-l-2 border-l-[var(--negative)]">
          <div className="flex items-center gap-2 text-sm font-medium text-[var(--text-primary)]">
            <XCircle className="w-4 h-4 text-[var(--negative)]" />
            Đã bỏ qua phần 8.5–10đ
          </div>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            Chuỗi hàm/Hội tụ đều, Phép nhân chuỗi, Δ ≠ 0, F(x,y&apos;&apos;)=0, Lagrange phức tạp, Tích chập, Laplace hàm ln &amp; hệ số chứa t.
          </p>
        </div>
      </div>

      {/* 3-Phase Overview Map */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-medium text-[var(--text-primary)]">
            Bản đồ tổng quan 3 chặng (học liền mạch, dứt điểm từng chương)
          </h2>
          <span className="text-xs font-mono text-[var(--text-muted)]">
            {doneTopics}/{TOPICS.length} dạng
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {phases.map((p) => {
            const pDone = p.topicIds.filter((id) => state.doneTopics[id]).length;
            const pTotal = p.topicIds.length;
            const pPct = Math.round((pDone / pTotal) * 100);
            const firstPending = p.topicIds.find((id) => !state.doneTopics[id]) ?? p.topicIds[0];
            return (
              <button
                key={p.label}
                type="button"
                onClick={() => setCurrentTopic(firstPending)}
                className="text-left ui-card-interactive rounded-xl p-4 space-y-2 cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`ui-chip font-mono ${pDone === pTotal ? 'hue-green' : 'hue-blue'}`}>
                    {pDone === pTotal ? 'Hoàn thành' : p.label}
                  </span>
                  <span className="text-xs font-mono tabular-nums text-[var(--text-muted)]">
                    {pDone}/{pTotal} dạng
                  </span>
                </div>
                <div className="text-sm font-medium text-[var(--text-primary)]">{p.title}</div>
                <div className="text-xs font-mono text-[var(--text-muted)]">{p.flow}</div>
                <div className="h-1.5 rounded-full bg-[var(--bg-raised)] overflow-hidden">
                  <div
                    className={`h-full w-full rounded-full transition-transform duration-500 ease-[var(--ease-out)] origin-left ${
                      pDone === pTotal ? 'bg-[var(--positive)]' : 'bg-[var(--accent)]'
                    }`}
                    style={{ transform: `scaleX(${Math.max(pPct / 100, pDone > 0 ? 0.04 : 0)})` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 10 Day Grid */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-medium text-[var(--text-primary)]">
            Chi tiết từng ngày
          </h2>
          <span className="text-xs text-[var(--text-muted)]">
            Tự động tick nhiệm vụ khi bạn đánh dấu xong dạng bài, bài tập hoặc chấm đề thi.
          </span>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {ROADMAP_DAYS.map((d, idx) => {
          const allDone = d.tasks.every((_, i) => state.dayChecks[`${d.day}-${i}`]);
          const checkedCount = d.tasks.filter((_, i) => state.dayChecks[`${d.day}-${i}`]).length;
          return (
            <div
              key={d.day}
              style={{ ['--stagger-delay' as string]: `${Math.min(idx * 30, 240)}ms` }}
              className={`ui-stagger ui-card-interactive rounded-xl p-5 flex flex-col justify-between ${
                allDone ? 'border-[color-mix(in_srgb,var(--positive)_40%,transparent)]' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`ui-chip font-mono ${
                        allDone ? 'hue-green' : 'hue-blue'
                      }`}
                    >
                      {allDone ? 'Xong' : `Ngày ${d.day}`}
                    </span>
                    <span className="text-xs text-[var(--text-muted)]">{d.phase}</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-mono text-[var(--text-muted)]">
                    <Clock className="w-3.5 h-3.5" />
                    {d.time}
                  </span>
                </div>

                <h3 className="text-base font-medium text-[var(--text-primary)] mb-2.5">
                  {d.title}
                </h3>

                {d.topics.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {d.topics.map((tid) => {
                      const t = TOPICS.find((item) => item.id === tid);
                      if (!t) return null;
                      const tDone = !!state.doneTopics[tid];
                      return (
                        <button
                          key={tid}
                          onClick={() => setCurrentTopic(tid)}
                          className={`inline-flex items-center gap-1 h-6 px-2 rounded-md text-[11px] font-medium border transition-colors cursor-pointer ${
                            tDone
                              ? 'bg-[var(--positive-soft)] border-[color-mix(in_srgb,var(--positive)_40%,transparent)] text-[var(--positive)]'
                              : 'bg-[var(--bg-raised)] border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          {tDone ? (
                            <CheckCircle2 className="w-3 h-3 shrink-0" />
                          ) : (
                            <Circle className="w-3 h-3 shrink-0 text-[var(--text-muted)]" />
                          )}
                          <span>{t.short}</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                <ul className="space-y-2 mb-3">
                  {d.tasks.map((task, ti) => {
                    const key = `${d.day}-${ti}`;
                    const checked = !!state.dayChecks[key];
                    const auto = getTaskAutoProgress(state, key);
                    return (
                      <li key={key}>
                        <label className="flex items-start gap-2.5 text-sm cursor-pointer group">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={(e) => toggleDayTask(key, e.target.checked)}
                            className="sr-only"
                          />
                          <span className="mt-0.5 shrink-0">
                            {checked ? (
                              <CheckCircle2 className="w-4 h-4 text-[var(--positive)] ui-pop" />
                            ) : (
                              <Circle className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors" />
                            )}
                          </span>
                          <span className="flex-1 flex items-start justify-between gap-2 min-w-0">
                            <span
                              className={
                                checked
                                  ? 'text-[var(--text-muted)] line-through'
                                  : 'text-[var(--text-secondary)]'
                              }
                            >
                              {task}
                            </span>
                            {auto?.label && (
                              <span
                                className={`shrink-0 font-mono text-[10px] px-1.5 py-0.5 rounded border mt-0.5 tabular-nums ${
                                  auto.done || checked
                                    ? 'bg-[var(--positive-soft)] border-[color-mix(in_srgb,var(--positive)_35%,transparent)] text-[var(--positive)]'
                                    : 'bg-[var(--bg-raised)] border-[var(--border-hairline)] text-[var(--text-muted)]'
                                }`}
                              >
                                {auto.label}
                              </span>
                            )}
                          </span>
                        </label>
                      </li>
                    );
                  })}
                </ul>

                <div className="rounded-lg bg-[var(--warning-soft)] px-3 py-2 text-xs text-[var(--warning)] flex items-start gap-2 mb-4">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  <span>{d.note}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--border-hairline)]">
                <div className="flex items-center gap-2">
                  {d.day >= 9 ? (
                    <button
                      onClick={() => setActiveTab('exam')}
                      className="ui-btn-primary h-8 px-3 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Timer className="w-3.5 h-3.5" />
                      Mở phòng thi thử
                    </button>
                  ) : (
                    <button
                      onClick={() => setCurrentTopic(d.topics[0])}
                      className="ui-btn-primary h-8 px-3 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      Học ngay
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}

                  <button
                    onClick={() => toggleWholeDay(d.day)}
                    className="ui-btn-secondary h-8 px-3 rounded-lg text-xs font-medium cursor-pointer"
                  >
                    {allDone ? 'Bỏ đánh dấu' : 'Đánh dấu xong ngày'}
                  </button>
                </div>
                <span className="text-xs font-mono tabular-nums text-[var(--text-muted)]">
                  {checkedCount}/{d.tasks.length}
                </span>
              </div>
            </div>
          );
        })}
        </div>
      </div>
    </div>
  );
};
