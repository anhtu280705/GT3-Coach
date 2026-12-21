import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckSquare,
  EyeOff,
  Pause,
  Play,
  RotateCcw,
  Timer,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { EXAMS } from '../../data/examsData';
import { MathText } from '../MathText';

function getLetterGrade(score: number): string {
  if (score >= 9.5) return 'A+';
  if (score >= 8.5) return 'A';
  if (score >= 8.0) return 'B+';
  if (score >= 7.0) return 'B';
  if (score >= 6.5) return 'C+';
  if (score >= 5.5) return 'C';
  if (score >= 5.0) return 'D+';
  if (score >= 4.0) return 'D';
  return 'F';
}

export const ExamView: React.FC = () => {
  const { state, setCurrentExam, setExamNote, setExamQuestionScore, showToast } = useApp();

  const exam = useMemo(
    () => EXAMS.find((e) => e.id === state.currentExam) ?? EXAMS[0],
    [state.currentExam]
  );

  const [secondsLeft, setSecondsLeft] = useState(exam.durationMin * 60);
  const [running, setRunning] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [onlyCore, setOnlyCore] = useState(false);

  // Reset timer when switching exam
  useEffect(() => {
    setRunning(false);
    setSubmitted(false);
    setSecondsLeft(exam.durationMin * 60);
  }, [exam.id, exam.durationMin]);

  // Countdown tick
  useEffect(() => {
    if (!running) return undefined;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          setSubmitted(true);
          showToast('Hết 90 phút. Đã mở đáp án để tự chấm.');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, showToast]);

  const savedScores = state.examScores[exam.id] ?? {};
  const totalScore = useMemo(() => {
    return exam.questions.reduce((sum, q, i) => {
      const val = Number(savedScores[i] ?? 0);
      return sum + Math.min(q.pts, Math.max(0, Number.isFinite(val) ? val : 0));
    }, 0);
  }, [exam.questions, savedScores]);

  const letterGrade = getLetterGrade(totalScore);
  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');
  const timeColor =
    secondsLeft <= 300
      ? 'text-[var(--negative)]'
      : secondsLeft <= 900
      ? 'text-[var(--warning)]'
      : 'text-[var(--accent)]';

  const visibleQuestions = onlyCore
    ? exam.questions.filter((q) => !q.hard)
    : exam.questions;

  const handleScoreChange = (qIdx: number, maxPts: number, raw: string) => {
    let val = parseFloat(raw);
    if (!Number.isFinite(val)) val = 0;
    val = Math.min(maxPts, Math.max(0, val));

    const nextTotal = exam.questions.reduce((sum, q, i) => {
      if (i === qIdx) return sum + val;
      const cur = Number(savedScores[i] ?? 0);
      return sum + Math.min(q.pts, Math.max(0, Number.isFinite(cur) ? cur : 0));
    }, 0);

    setExamQuestionScore(exam.id, qIdx, val, nextTotal);
  };

  return (
    <div className="space-y-5 ui-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--text-primary)] tracking-tight">
            Phòng thi thử (90 phút)
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            6 đề thi thật &amp; đề thi thử Nhóm ngành 1 (MI1131) trích từ bộ tài liệu CLB HTHT (2021–2024).
          </p>
        </div>

        <label className="inline-flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)] ui-card px-3 py-2 rounded-lg cursor-pointer self-start">
          <input
            type="checkbox"
            checked={onlyCore}
            onChange={(e) => setOnlyCore(e.target.checked)}
            className="accent-[var(--accent)]"
          />
          Chỉ hiện câu ăn chắc điểm B
        </label>
      </div>

      {/* 6-Exam Selector Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {EXAMS.map((item) => {
          const active = item.id === exam.id;
          const best = state.doneExams[item.id];
          return (
            <button
              key={item.id}
              onClick={() => setCurrentExam(item.id)}
              className={`text-left rounded-xl p-4 border transition-colors cursor-pointer ${
                active
                  ? 'bg-[var(--accent-soft)] border-[var(--accent)]'
                  : 'ui-card hover:border-[var(--border-strong)]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-sm font-medium text-[var(--text-primary)]">
                  {item.name}
                </span>
                {best !== undefined ? (
                  <span className="ui-chip hue-green font-mono tabular-nums">
                    {best.toFixed(1)}đ
                  </span>
                ) : (
                  <span className="text-[11px] font-mono text-[var(--text-muted)]">
                    {item.recommendedDay}
                  </span>
                )}
              </div>
              <div className="text-xs text-[var(--text-muted)]">{item.sub}</div>
            </button>
          );
        })}
      </div>

      {/* Sticky Timer Bar */}
      <div
        className="sticky top-2 lg:top-4 z-20 ui-card rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3"
        style={{ boxShadow: 'var(--shadow-float)' }}
      >
        <div className="flex items-center gap-3">
          <Timer className={`w-5 h-5 ${timeColor}`} />
          <div>
            <div className="text-xs text-[var(--text-muted)]">{exam.name}</div>
            <div className={`text-2xl font-semibold font-mono tabular-nums leading-none ${timeColor}`}>
              {mm}:{ss}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setRunning((r) => !r)}
            className="ui-btn-primary h-9 px-3.5 rounded-lg text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 cursor-pointer"
          >
            {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {running ? 'Tạm dừng' : secondsLeft === exam.durationMin * 60 ? 'Bắt đầu' : 'Tiếp tục'}
          </button>

          <button
            onClick={() => {
              setRunning(false);
              setSecondsLeft(exam.durationMin * 60);
            }}
            className="ui-btn-secondary h-9 px-3 rounded-lg text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>

          <button
            onClick={() => {
              setRunning(false);
              setSubmitted((s) => !s);
              if (!submitted) showToast('Đã mở đáp án. Nhập điểm tự chấm từng câu bên dưới.');
            }}
            className="ui-btn-secondary h-9 px-3.5 rounded-lg text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 cursor-pointer"
          >
            {submitted ? <EyeOff className="w-4 h-4" /> : <CheckSquare className="w-4 h-4" />}
            {submitted ? 'Ẩn đáp án' : 'Nộp bài & Chấm điểm'}
          </button>
        </div>
      </div>

      {/* Result Banner */}
      {submitted && (
        <div
          className={`rounded-xl p-4 border flex flex-wrap items-center justify-between gap-4 ${
            totalScore >= 7.0
              ? 'bg-[var(--positive-soft)] border-[color-mix(in_srgb,var(--positive)_35%,transparent)]'
              : 'bg-[var(--warning-soft)] border-[color-mix(in_srgb,var(--warning)_35%,transparent)]'
          }`}
        >
          <div className="flex items-center gap-3.5">
            <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center font-semibold text-lg font-mono ${
                totalScore >= 7.0
                  ? 'bg-[var(--positive)] text-white'
                  : 'bg-[var(--warning)] text-white'
              }`}
            >
              {letterGrade}
            </div>
            <div>
              <div className="text-base font-semibold text-[var(--text-primary)] font-mono tabular-nums">
                Tổng điểm tự chấm: {totalScore.toFixed(2)} / 10.00
              </div>
              <div className="text-xs sm:text-sm text-[var(--text-secondary)]">
                {totalScore >= 7.0
                  ? `Đạt mục tiêu điểm ${letterGrade}. Tiếp tục giữ nhịp không sai dấu.`
                  : 'Chưa chạm mốc 7.0đ (B). Hãy xem lại lời giải các câu bị trừ điểm.'}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Questions List */}
      <div className="space-y-3">
        {visibleQuestions.map((q) => {
          const realIdx = exam.questions.indexOf(q);
          const noteKey = `${exam.id}-${realIdx}`;
          return (
            <div
              key={noteKey}
              className={`ui-card rounded-xl p-5 space-y-3 ${
                q.hard ? 'border-l-2 border-l-[var(--warning)]' : ''
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-baseline gap-2">
                  <span className="text-base font-medium text-[var(--text-primary)]">{q.num}</span>
                  <span className="text-xs font-mono tabular-nums text-[var(--text-muted)]">
                    {q.pts.toFixed(1)} điểm
                  </span>
                </div>
                <span className={`ui-chip ${q.hard ? 'hue-orange' : 'hue-green'}`}>
                  {q.hard ? 'Phân loại (9–10đ)' : 'Ăn chắc điểm B'}
                </span>
              </div>

              <div className="text-sm text-[var(--text-primary)] leading-7">
                <MathText text={q.prompt} />
              </div>

              <textarea
                value={state.examNotes[noteKey] ?? ''}
                onChange={(e) => setExamNote(noteKey, e.target.value)}
                placeholder={`Ghi nháp / đáp số ngắn cho ${q.num} (tự động lưu & đồng bộ Supabase)...`}
                rows={2}
                className="ui-input w-full px-3 py-2 text-xs sm:text-sm resize-y bg-[var(--bg-raised)]"
              />

              {submitted && (
                <div className="ui-raised rounded-xl p-4 space-y-3 text-sm text-[var(--text-secondary)] leading-relaxed">
                  <div>
                    <div className="text-xs font-medium text-[var(--accent)] mb-1">
                      Hướng dẫn chấm &amp; đáp án
                    </div>
                    <MathText text={q.sol} />
                  </div>
                  <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center gap-2.5 text-xs font-medium text-[var(--text-primary)]">
                    <span>Điểm tự chấm {q.num}:</span>
                    <input
                      type="number"
                      min={0}
                      max={q.pts}
                      step={0.25}
                      value={savedScores[realIdx] ?? 0}
                      onChange={(e) => handleScoreChange(realIdx, q.pts, e.target.value)}
                      className="ui-input w-20 h-8 px-2 text-center font-mono tabular-nums"
                    />
                    <span className="text-[var(--text-muted)] font-mono">/ {q.pts.toFixed(1)}đ</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
