import React, { useState } from 'react';
import { ChevronDown, GitBranch, Sparkles } from 'lucide-react';
import { MathText } from './MathText';

interface Ode2QuickGuideProps {
  collapsible?: boolean;
  defaultOpen?: boolean;
  activeTopicId?: string;
}

interface LinearRow {
  topicId: string;
  type: string;
  cue: string;
  step1: string;
  step2: string;
}

const LINEAR_ROWS: LinearRow[] = [
  {
    topicId: 'c2-const',
    type: 'Hệ số hằng (VP đặc biệt)',
    cue: '$a, b, c$ là số; $f(x)$ chỉ gồm đa thức, $e^{\\alpha x}, \\sin\\beta x, \\cos\\beta x$',
    step1: 'PT đặc trưng $ak^2 + bk + c = 0$',
    step2: 'Hệ số bất định (nhớ nhân $x^s$ nếu cộng hưởng)',
  },
  {
    topicId: 'c2-var',
    type: 'Hệ số hằng (VP bất kỳ)',
    cue: '$a, b, c$ là số; $f(x)$ là hàm lạ ($\\tan x, \\frac{1}{\\cos x}, \\frac{e^x}{x} \\dots$)',
    step1: 'PT đặc trưng $ak^2 + bk + c = 0$',
    step2: 'Biến thiên hằng số Lagrange',
  },
  {
    topicId: 'c2-var',
    type: 'PT Euler',
    cue: "$x^2 y'' + axy' + by = f(x)$ (bậc $x$ khớp cấp đạo hàm)",
    step1: 'Đặt $|x| = e^t$ đưa về hệ số hằng theo $t$',
    step2: 'Giải theo $t$ giống hệ số hằng',
  },
  {
    topicId: 'c2-var',
    type: 'Hệ số biến thiên',
    cue: '$p(x), q(x)$ chứa $x$ và không phải Euler',
    step1: 'Biết/nhẩm $y_1$, dùng Liouville (hoặc $y = uy_1$) tìm $y_2$',
    step2: 'Biến thiên hằng số Lagrange',
  },
];

export const Ode2QuickGuide: React.FC<Ode2QuickGuideProps> = ({
  collapsible = false,
  defaultOpen = true,
  activeTopicId,
}) => {
  const [open, setOpen] = useState(defaultOpen);
  const isOpen = collapsible ? open : true;

  const content = (
    <div className="space-y-4 text-xs sm:text-sm leading-relaxed">
      {/* Nhóm 1 */}
      <div
        className={`rounded-xl bg-[var(--bg-raised)] border border-[var(--border-hairline)] p-3.5 space-y-2 ${
          activeTopicId === 'c2-red2' ? 'border-l-2 border-l-[var(--accent)]' : ''
        }`}
      >
        <div className="font-semibold text-[var(--text-primary)]">
          Nhóm 1: PTVP cấp 2 khuyết (hạ cấp thẳng về cấp 1)
        </div>
        <p className="text-[var(--text-secondary)]">
          <MathText text="Gặp ngay khi phương trình **phi tuyến** (có $(y')^2, y^2, \sin y \dots$) hoặc thiếu hẳn một biến:" />
        </p>
        <ul className="list-disc pl-5 space-y-1 text-[var(--text-secondary)]">
          <li>
            <MathText text="**Khuyết $y$** – dạng $F(x, y', y'') = 0$: Đặt $z(x) = y' \Rightarrow y'' = z'$, giải PT cấp 1 theo $z(x)$." />
          </li>
          <li>
            <MathText text="**Khuyết $x$** – dạng $F(y, y', y'') = 0$: Đặt $p(y) = y' \Rightarrow y'' = p' \cdot p$, giải PT cấp 1 theo $p(y)$." />
          </li>
        </ul>
      </div>

      {/* Nhóm 2 */}
      <div className="space-y-2">
        <div>
          <div className="font-semibold text-[var(--text-primary)]">
            <MathText text="Nhóm 2: PTVP tuyến tính cấp 2 — $a(x)y'' + b(x)y' + c(x)y = f(x)$" />
          </div>
          <p className="text-[var(--text-secondary)] mt-1">
            <MathText text="Mọi bài thuộc nhóm này đều đi chung một khung: tìm nghiệm tổng quát thuần nhất $y_0$ (cho $f(x) = 0$), rồi tìm 1 nghiệm riêng $y^*$ (nếu $f(x) \ne 0$), cuối cùng cộng lại $y = y_0 + y^*$. Khác nhau chỉ ở chỗ chọn công cụ cho từng bước:" />
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[var(--border-hairline)]">
          <table className="w-full text-xs border-collapse min-w-[560px]">
            <thead>
              <tr className="bg-[var(--bg-raised)] text-[var(--text-secondary)]">
                <th className="border-b border-r border-[var(--border-hairline)] px-3 py-2 text-left font-medium w-[22%]">
                  Dạng bài
                </th>
                <th className="border-b border-r border-[var(--border-hairline)] px-3 py-2 text-left font-medium w-[30%]">
                  Dấu hiệu nhận diện
                </th>
                <th className="border-b border-r border-[var(--border-hairline)] px-3 py-2 text-left font-medium w-[25%]">
                  <MathText text="Bước 1: Tìm $y_0$" />
                </th>
                <th className="border-b border-[var(--border-hairline)] px-3 py-2 text-left font-medium w-[23%]">
                  <MathText text="Bước 2: Tìm $y^*$" />
                </th>
              </tr>
            </thead>
            <tbody>
              {LINEAR_ROWS.map((row) => {
                const highlighted = activeTopicId === row.topicId;
                return (
                  <tr
                    key={row.type}
                    className={`last:[&>td]:border-b-0 ${
                      highlighted ? 'bg-[var(--accent-soft)]/50' : 'bg-[var(--bg-card)]'
                    }`}
                  >
                    <td className="border-b border-r border-[var(--border-hairline)] px-3 py-2 font-medium text-[var(--text-primary)] align-top">
                      {row.type}
                    </td>
                    <td className="border-b border-r border-[var(--border-hairline)] px-3 py-2 text-[var(--text-secondary)] align-top">
                      <MathText text={row.cue} />
                    </td>
                    <td className="border-b border-r border-[var(--border-hairline)] px-3 py-2 text-[var(--text-primary)] align-top">
                      <MathText text={row.step1} />
                    </td>
                    <td className="border-b border-[var(--border-hairline)] px-3 py-2 text-[var(--text-secondary)] align-top">
                      <MathText text={row.step2} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mẹo 5 giây */}
      <div className="rounded-xl bg-[var(--accent-soft)]/60 border border-[var(--border-hairline)] p-3.5 space-y-1.5">
        <div className="font-semibold text-[var(--accent)] flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 shrink-0" />
          Mẹo chọn cách làm trong 5 giây
        </div>
        <ol className="list-decimal pl-5 space-y-1 text-[var(--text-primary)]">
          <li>
            <MathText text="**Nhìn bậc của $y, y'$:** Có bình phương hay hàm lồng như $y \cdot y'', (y')^2$ thì bỏ qua Nhóm 2, nhảy thẳng vào khuyết $x$ hoặc khuyết $y$." />
          </li>
          <li>
            <MathText text="**Nhìn hệ số trước $y'', y', y$:** Toàn hằng số $\to$ Hệ số hằng; đúng khuôn $x^2, x, 1 \to$ Euler; còn lại $\to$ Liouville." />
          </li>
          <li>
            <MathText text="**Nhìn vế phải $f(x)$:** Hệ số bất định chỉ dùng được khi đã về hệ số hằng " />
            <em className="italic font-medium">và</em>
            <MathText text=" $f(x)$ có dạng đặc biệt; còn lại (hệ số biến thiên hoặc $f(x)$ lạ) đều phải dùng Lagrange." />
          </li>
        </ol>
      </div>
    </div>
  );

  if (!collapsible) {
    return (
      <div className="pt-4 mt-4 border-t border-[var(--border-hairline)] space-y-3">
        <div className="flex items-center gap-2 text-sm font-medium text-[var(--text-primary)]">
          <GitBranch className="w-4 h-4 text-[var(--accent)] shrink-0" />
          <span>Phân biệt nhanh PTVP cấp 2 (5 giây — chống nhầm dạng)</span>
        </div>
        {content}
      </div>
    );
  }

  return (
    <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-left bg-[var(--bg-raised)]/70 hover:bg-[var(--bg-raised)] transition-colors cursor-pointer"
        aria-expanded={isOpen}
      >
        <span className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[var(--text-primary)]">
          <GitBranch className="w-4 h-4 text-[var(--accent)] shrink-0" />
          <span>Phân biệt nhanh PTVP cấp 2 (5 giây — chống nhầm dạng)</span>
        </span>
        <ChevronDown
          className={`w-4 h-4 text-[var(--text-muted)] shrink-0 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      <div className="ui-collapse" data-open={isOpen} aria-hidden={!isOpen}>
        <div className="ui-collapse-inner">
          <div className="p-3.5 border-t border-[var(--border-hairline)]">{content}</div>
        </div>
      </div>
    </section>
  );
};
