import React, { useState } from 'react';
import { Search, X } from 'lucide-react';
import { MathText } from '../MathText';
import { Ode2QuickGuide } from '../Ode2QuickGuide';

interface AntiderivativeRow {
  fn: string;
  res: string;
  note?: string;
  hot?: boolean;
}

const ANTIDERIVATIVE_GROUPS: { title: string; rows: AntiderivativeRow[] }[] = [
  {
    title: 'A. Cơ bản',
    rows: [
      { fn: '$x^\\alpha$', res: '$\\frac{x^{\\alpha+1}}{\\alpha+1}+C\\ (\\alpha\\ne-1)$', hot: true },
      { fn: '$\\frac{1}{x}$', res: '$\\ln|x|+C$', note: 'PTVP: $e^{\\ln|x|}=|x|$', hot: true },
      { fn: '$e^{ax}$', res: '$\\frac{e^{ax}}{a}+C$', hot: true },
      { fn: '$a^x$', res: '$\\frac{a^x}{\\ln a}+C$' },
      { fn: '$\\sin ax$', res: '$-\\frac{\\cos ax}{a}+C$', note: 'Fourier', hot: true },
      { fn: '$\\cos ax$', res: '$\\frac{\\sin ax}{a}+C$', note: 'Fourier', hot: true },
      { fn: '$\\frac{1}{\\cos^2 x}$', res: '$\\tan x + C$' },
      { fn: '$\\frac{1}{\\sin^2 x}$', res: '$-\\cot x + C$' },
      { fn: '$\\tan x$', res: '$-\\ln|\\cos x|+C$' },
    ],
  },
  {
    title: 'B. Phân thức & căn',
    rows: [
      { fn: '$\\frac{1}{ax+b}$', res: '$\\frac{1}{a}\\ln|ax+b|+C$', note: 'Tách biến, Liouville', hot: true },
      { fn: '$\\frac{1}{x^2+a^2}$', res: '$\\frac{1}{a}\\arctan\\frac{x}{a}+C$', note: 'Đẳng cấp', hot: true },
      { fn: '$\\frac{1}{x^2-a^2}$', res: '$\\frac{1}{2a}\\ln\\left|\\frac{x-a}{x+a}\\right|+C$', note: "Phân ly $y'=(y-a)(y+a)$", hot: true },
      { fn: '$\\frac{x}{x^2+a}$', res: '$\\frac{1}{2}\\ln|x^2+a|+C$', note: "dạng $\\frac{f'}{f}$", hot: true },
      { fn: "$\\frac{f'(x)}{f(x)}$", res: '$\\ln|f(x)|+C$', note: 'μ(x), Bernoulli', hot: true },
      { fn: '$\\frac{1}{\\sqrt{a^2-x^2}}$', res: '$\\arcsin\\frac{x}{a}+C$' },
      { fn: '$\\frac{1}{\\sqrt{x^2+a}}$', res: '$\\ln|x+\\sqrt{x^2+a}|+C$' },
      { fn: '$\\frac{x}{\\sqrt{x^2+a}}$', res: '$\\sqrt{x^2+a}+C$', note: 'II.2.1j' },
      { fn: '$\\frac{1}{x\\ln x}$', res: '$\\ln|\\ln x|+C$', note: 'Tiêu chuẩn tích phân, II.2.1a' },
      { fn: '$\\frac{1}{x\\ln^2 x}$', res: '$-\\frac{1}{\\ln x}+C$', note: 'I.2e-a' },
    ],
  },
  {
    title: 'C. Từng phần & tích phân xác định hay gặp',
    rows: [
      {
        fn: '$\\int u\\,dv$',
        res: '$uv - \\int v\\,du$',
        note: 'Chọn $u$ theo thứ tự ưu tiên: **L**ogarit → **Đ**a thức → **L**ượng giác/**M**ũ',
        hot: true,
      },
      { fn: '$xe^{ax}$', res: '$\\frac{e^{ax}}{a^2}(ax-1)+C$', note: 'Tuyến tính cấp 1', hot: true },
      { fn: '$x\\cos ax$', res: '$\\frac{\\cos ax}{a^2}+\\frac{x\\sin ax}{a}+C$', note: 'Fourier', hot: true },
      { fn: '$x\\sin ax$', res: '$\\frac{\\sin ax}{a^2}-\\frac{x\\cos ax}{a}+C$', note: 'Fourier', hot: true },
      { fn: '$\\ln x$', res: '$x\\ln x - x + C$' },
      { fn: '$e^{ax}\\sin bx$', res: '$\\frac{e^{ax}(a\\sin bx - b\\cos bx)}{a^2+b^2}+C$' },
      { fn: '$e^{ax}\\cos bx$', res: '$\\frac{e^{ax}(a\\cos bx + b\\sin bx)}{a^2+b^2}+C$' },
      { fn: '$\\int_0^{\\infty} e^{-st}dt$', res: '$\\frac{1}{s}\\ (s>0)$', note: 'Laplace định nghĩa' },
      { fn: '$\\int_0^{\\pi}\\sin nx\\,dx$', res: '$\\frac{1-(-1)^n}{n}$', note: 'Fourier' },
      { fn: '$\\int_0^{\\pi}\\cos nx\\,dx$', res: '$0\\ (n\\ge1)$', note: 'Fourier' },
    ],
  },
];

const FREQUENT_FORMULA_NOTES =
  '• **Hạ bậc:** $\\sin^2 x = \\frac{1-\\cos 2x}{2}$, $\\cos^2 x = \\frac{1+\\cos 2x}{2}$, $\\sin x\\cos x = \\frac{1}{2}\\sin 2x$.\n' +
  '• **Tích → tổng (Fourier):** $\\sin a\\cos b = \\frac{1}{2}[\\sin(a+b)+\\sin(a-b)]$, $\\cos a\\cos b = \\frac{1}{2}[\\cos(a+b)+\\cos(a-b)]$, $\\sin a\\sin b = \\frac{1}{2}[\\cos(a-b)-\\cos(a+b)]$.\n' +
  '• **Giá trị tại $n\\pi$:** $\\sin n\\pi = 0$, $\\cos n\\pi = (-1)^n$, $\\sin\\frac{n\\pi}{2}, \\cos\\frac{n\\pi}{2}$ tuần hoàn $0, 1, 0, -1$.\n' +
  '• **Mũ – log trong PTVP:** $e^{\\ln|x|} = |x|$, $e^{k\\ln|x|} = |x|^k$, $e^{-\\ln|x|} = \\frac{1}{|x|}$; hằng số $\\ln|C|$ để khử $\\ln$.\n' +
  '• **Giới hạn dạng $1^\\infty$ (Chuỗi):** $\\lim\\left(1+\\frac{a}{n}\\right)^n = e^a$, $\\lim\\left(1+\\frac{a}{n}\\right)^{bn} = e^{ab}$; $\\lim\\sqrt[n]{n} = 1$, $\\lim\\sqrt[n]{a} = 1$.\n' +
  "• **Đạo hàm hay quên:** $(\\arctan x)' = \\frac{1}{1+x^2}$, $(\\arcsin x)' = \\frac{1}{\\sqrt{1-x^2}}$, $(\\tan x)' = \\frac{1}{\\cos^2 x}$, $(a^x)' = a^x\\ln a$.";

const SECTION_JUMP = [
  { id: 'cs-antideriv', label: 'Nguyên hàm', keywords: 'nguyên hàm tích phân từng phần hạ bậc đạo hàm vcb' },
  { id: 'cs-vcb', label: 'VCB', keywords: 'vcb vô cùng bé tương đương sin tan arcsin arctan ln' },
  { id: 'cs-mac', label: 'Maclaurin', keywords: 'maclaurin taylor khai triển chuỗi e cos sin ln' },
  { id: 'cs-ptvp', label: 'PTVP', keywords: 'ptvp phân ly đẳng cấp tuyến tính bernoulli toàn phần thừa số tích phân khuyết liouville euler lagrange biến thiên hệ số hằng phi tuyến cấp 2 phân biệt' },
  { id: 'cs-fourier', label: 'Fourier', keywords: 'fourier chu kỳ chẵn lẻ cos sin' },
  { id: 'cs-laplace', label: 'Laplace', keywords: 'laplace bảng 1 tính chất tịnh tiến heaviside đạo hàm che tay' },
];

export const CheatSheetView: React.FC = () => {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const matches = (id: string) => {
    if (!q) return true;
    const sec = SECTION_JUMP.find((s) => s.id === id);
    return !sec || sec.label.toLowerCase().includes(q) || sec.keywords.includes(q);
  };
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="space-y-5 ui-fade-in">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--text-primary)] tracking-tight">
            Bảng công thức tra nhanh (Mục tiêu 7.0+)
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Tổng hợp đúng các công thức cốt lõi cho mục tiêu 7.0+ (Điểm B): Bảng nguyên hàm &amp; công thức hay dùng, VCB tương đương, Maclaurin, Fourier 2π / 2l, PTVP cấp 1–2 (gồm Liouville &amp; Euler) và Laplace rút gọn.
          </p>
        </div>
        <div className="relative w-full md:w-64 shrink-0">
          <Search className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Lọc nhanh (vd: fourier, euler)..."
            className="ui-input w-full h-9 pl-8 pr-8 text-xs"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              aria-label="Xóa từ khóa"
              className="absolute right-2 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Quick jump pills */}
      <div className="flex flex-wrap gap-1.5">
        {SECTION_JUMP.map((sec) => (
          <button
            key={sec.id}
            onClick={() => {
              if (q && !matches(sec.id)) setQuery('');
              window.setTimeout(() => scrollToSection(sec.id), 30);
            }}
            className="ui-btn-secondary h-7 px-3 rounded-lg text-xs font-medium cursor-pointer"
          >
            {sec.label}
          </button>
        ))}
      </div>

      {/* Full-width Antiderivative Table */}
      {matches('cs-antideriv') && (
      <div id="cs-antideriv" className="ui-card rounded-xl p-5 space-y-3 scroll-mt-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-medium text-[var(--text-primary)]">
            0. Bảng nguyên hàm hay dùng trong GT3
          </h2>
          <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
            <span className="inline-block w-2.5 h-2.5 rounded-sm bg-[var(--accent-soft)] border border-[var(--border-hairline)]" />
            Tô nền: công thức hay dùng nhất
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start">
          {ANTIDERIVATIVE_GROUPS.map((group) => (
            <div key={group.title} className="space-y-2">
              <h3 className="text-xs font-medium text-[var(--text-secondary)]">
                {group.title}
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="bg-[var(--bg-raised)] text-[var(--text-secondary)]">
                      <th className="border border-[var(--border-hairline)] px-2.5 py-1.5 text-left font-medium">
                        Hàm f(x)
                      </th>
                      <th className="border border-[var(--border-hairline)] px-2.5 py-1.5 text-left font-medium">
                        Nguyên hàm
                      </th>
                      <th className="border border-[var(--border-hairline)] px-2.5 py-1.5 text-left font-medium">
                        Hay dùng ở
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-[var(--text-primary)]">
                    {group.rows.map((row, idx) => (
                      <tr key={idx} className={row.hot ? 'bg-[var(--accent-soft)]' : undefined}>
                        <td
                          className={`border border-[var(--border-hairline)] px-2.5 py-1.5 align-top ${
                            row.hot ? 'font-semibold' : ''
                          }`}
                        >
                          <MathText text={row.fn} />
                        </td>
                        <td className="border border-[var(--border-hairline)] px-2.5 py-1.5 align-top">
                          <MathText text={row.res} />
                        </td>
                        <td className="border border-[var(--border-hairline)] px-2.5 py-1.5 align-top text-xs text-[var(--text-muted)]">
                          {row.note ? <MathText text={row.note} /> : '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-xl bg-[var(--accent-soft)]/60 border border-[var(--border-hairline)] p-4 text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed space-y-1.5">
          <div className="font-medium text-[var(--accent)]">Note công thức hay dùng</div>
          <MathText text={FREQUENT_FORMULA_NOTES} />
        </div>
      </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 items-start">
        {/* Left Column */}
        <div className="space-y-4">
          {matches('cs-vcb') && (
          <div id="cs-vcb" className="ui-card rounded-xl p-5 space-y-3 scroll-mt-4">
            <h2 className="text-base font-medium text-[var(--text-primary)]">
              <MathText text="1. Bảng VCB tương đương hay dùng (khi $u \to 0$)" />
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-xs sm:text-sm border-collapse">
                <tbody>
                  {[
                    ['$\\sin u \\sim u$, $\\tan u \\sim u$', '$\\arcsin u \\sim u$, $\\arctan u \\sim u$'],
                    ['$e^u - 1 \\sim u$', '$\\ln(1 + u) \\sim u$'],
                    ['$1 - \\cos u \\sim \\frac{u^2}{2}$', '$\\sqrt[k]{1 + u} - 1 \\sim \\frac{u}{k}$'],
                    ['$(1 + u)^\\alpha - 1 \\sim \\alpha u$', '$a^u - 1 \\sim u\\ln a$'],
                  ].map(([a, b], i) => (
                    <tr key={i}>
                      <td className="border border-[var(--border-hairline)] px-3 py-2 w-1/2">
                        <MathText text={a} />
                      </td>
                      <td className="border border-[var(--border-hairline)] px-3 py-2">
                        <MathText text={b} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          )}

          {matches('cs-mac') && (
          <div id="cs-mac" className="ui-card rounded-xl p-5 space-y-3 scroll-mt-4">
            <h2 className="text-base font-medium text-[var(--text-primary)]">
              2. 6 khai triển Maclaurin bắt buộc thuộc
            </h2>
            <div className="ui-raised rounded-xl p-4 text-sm leading-8 text-[var(--text-primary)]">
              <MathText
                text={
                  '$e^u = \\sum_{n=0}^{\\infty} \\frac{u^n}{n!} \\ (u \\in \\mathbb{R})$\n' +
                  '$\\cos u = \\sum_{n=0}^{\\infty} \\frac{(-1)^n u^{2n}}{(2n)!} \\ (u \\in \\mathbb{R})$\n' +
                  '$\\sin u = \\sum_{n=0}^{\\infty} \\frac{(-1)^n u^{2n+1}}{(2n+1)!} \\ (u \\in \\mathbb{R})$\n' +
                  '$\\frac{1}{1-u} = \\sum_{n=0}^{\\infty} u^n \\ (|u|<1)$\n' +
                  '$\\ln(1+u) = \\sum_{n=1}^{\\infty} \\frac{(-1)^{n+1} u^n}{n} \\ (u \\in (-1;1])$\n' +
                  '$\\ln(1-u) = -\\sum_{n=1}^{\\infty} \\frac{u^n}{n} \\ (u \\in [-1;1))$'
                }
              />
            </div>
          </div>
          )}

          {matches('cs-ptvp') && (
          <div id="cs-ptvp" className="ui-card rounded-xl p-5 space-y-3 scroll-mt-4">
            <h2 className="text-base font-medium text-[var(--text-primary)]">
              3. Tổng hợp giải PTVP cấp 1 &amp; cấp 2 cơ bản
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="bg-[var(--bg-raised)] text-[var(--text-secondary)]">
                    <th className="border border-[var(--border-hairline)] px-3 py-2 text-left font-medium">
                      Dạng phương trình
                    </th>
                    <th className="border border-[var(--border-hairline)] px-3 py-2 text-left font-medium">
                      Cách giải nhanh
                    </th>
                  </tr>
                </thead>
                <tbody className="text-[var(--text-primary)]">
                  {[
                    ['Phân ly $f(y)dy = g(x)dx$', 'Xét nghiệm bị chia $=0$, tích phân 2 vế'],
                    ["Đưa về phân ly $y'=F(ax+by+c)$", "Đặt $u = ax+by+c$, $u' = a + by'$"],
                    ["Đẳng cấp $y' = F(y/x)$", "Đặt $u = y/x \\Rightarrow y' = u'x + u$"],
                    ["Tuyến tính $y' + p(x)y = q(x)$", '$y = e^{-\\int p}(\\int q e^{\\int p}dx + C)$'],
                    ["Bernoulli $y' + p(x)y = q(x)y^\\alpha$", 'Xét $y=0$, chia $y^\\alpha$, đặt $u = y^{1-\\alpha}$'],
                    ["Toàn phần $P'_y = Q'_x$", "$u'_x = P, u'_y = Q \\Rightarrow u(x,y) = C$"],
                    ['Thừa số tích phân', "$\\mu(x) = e^{\\int \\frac{P'_y-Q'_x}{Q}dx}$; $\\mu(y) = e^{\\int \\frac{Q'_x-P'_y}{P}dy}$"],
                    ['Cấp 2 khuyết $y$', "Đặt $u(x) = y' \\Rightarrow y'' = u'$"],
                    ['Cấp 2 khuyết $x$', "Đặt $u(y) = y' \\Rightarrow y'' = u\\frac{du}{dy}$"],
                    ['Cấp 2 hệ số hằng', '$y = \\bar{y} + Y$ (nhớ nhân $x^s$ khi trùng PTĐT)'],
                    ['Liouville (biết $y_1$)', '$y_2 = y_1\\int \\frac{e^{-\\int p(x)\\,dx}}{y_1^2}\\,dx$ (chia về $y\'\'$)'],
                    ['Euler $x^2y\'\'+axy\'+by=0$', "Đặt $|x| = e^t$: $xy' = y'_t$, $x^2y'' = y''_t - y'_t$"],
                  ].map(([k, v], i) => (
                    <tr key={i}>
                      <td className="border border-[var(--border-hairline)] px-3 py-2">
                        <MathText text={k} />
                      </td>
                      <td className="border border-[var(--border-hairline)] px-3 py-2">
                        <MathText text={v} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Ode2QuickGuide />
          </div>
          )}

          {matches('cs-fourier') && (
          <div id="cs-fourier" className="ui-card rounded-xl p-5 space-y-2 scroll-mt-4">
            <h2 className="text-base font-medium text-[var(--text-primary)]">
              <MathText text="4. Chuỗi Fourier chu kỳ $2\pi$ &amp; $2l$" />
            </h2>
            <div className="ui-raised rounded-xl p-4 text-sm leading-7">
              <MathText
                text={
                  '$f(x) = \\frac{a_0}{2} + \\sum_{n=1}^{\\infty}\\left(a_n\\cos\\frac{n\\pi x}{l} + b_n\\sin\\frac{n\\pi x}{l}\\right)$ (với chu kỳ $2\\pi$ thì $l = \\pi$)\n' +
                  '• Chẵn (chỉ $\\cos$): $b_n = 0$, $a_0 = \\frac{2}{l}\\int_0^l f(x)\\,dx$, $a_n = \\frac{2}{l}\\int_0^l f(x)\\cos\\frac{n\\pi x}{l}\\,dx$.\n' +
                  '• Lẻ (chỉ $\\sin$): $a_0 = a_n = 0$, $b_n = \\frac{2}{l}\\int_0^l f(x)\\sin\\frac{n\\pi x}{l}\\,dx$.'
                }
              />
            </div>
          </div>
          )}
        </div>

        {/* Right Column: Laplace */}
        {matches('cs-laplace') && (
        <div id="cs-laplace" className="space-y-4 scroll-mt-4">
          <div className="ui-card rounded-xl p-5 space-y-3">
            <h2 className="text-base font-medium text-[var(--text-primary)]">
              5. Bảng biến đổi Laplace cơ bản (Bảng 1 rút gọn)
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="bg-[var(--bg-raised)] text-[var(--text-secondary)]">
                    <th className="border border-[var(--border-hairline)] px-3 py-2 text-left font-medium">
                      <MathText text="$f(t)$" />
                    </th>
                    <th className="border border-[var(--border-hairline)] px-3 py-2 text-left font-medium">
                      <MathText text="$F(s)$" />
                    </th>
                    <th className="border border-[var(--border-hairline)] px-3 py-2 text-left font-medium">
                      Điều kiện
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['$1$', '$\\frac{1}{s}$', '$s > 0$'],
                    ['$t$', '$\\frac{1}{s^2}$', '$s > 0$'],
                    ['$t^n \\ (n \\in \\mathbb{N})$', '$\\frac{n!}{s^{n+1}}$', '$s > 0$'],
                    ['$e^{at}$', '$\\frac{1}{s-a}$', '$s > a$'],
                    ['$\\cos kt$', '$\\frac{s}{s^2+k^2}$', '$s > 0$'],
                    ['$\\sin kt$', '$\\frac{k}{s^2+k^2}$', '$s > 0$'],
                    ['$e^{at}\\cos kt$', '$\\frac{s-a}{(s-a)^2+k^2}$', '$s > a$'],
                    ['$e^{at}\\sin kt$', '$\\frac{k}{(s-a)^2+k^2}$', '$s > a$'],
                    ['$u(t-a)$', '$\\frac{e^{-as}}{s}$', '$s > 0, a > 0$'],
                  ].map(([f, F, cond], i) => (
                    <tr key={i}>
                      <td className="border border-[var(--border-hairline)] px-3 py-2"><MathText text={f} /></td>
                      <td className="border border-[var(--border-hairline)] px-3 py-2"><MathText text={F} /></td>
                      <td className="border border-[var(--border-hairline)] px-3 py-2 font-mono text-xs text-[var(--text-muted)]"><MathText text={cond} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="ui-card rounded-xl p-5 space-y-3">
            <h2 className="text-base font-medium text-[var(--text-primary)]">
              6. Tính chất Laplace hay dùng
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="bg-[var(--bg-raised)] text-[var(--text-secondary)]">
                    <th className="border border-[var(--border-hairline)] px-3 py-2 text-left font-medium">
                      <MathText text="Miền $t$" />
                    </th>
                    <th className="border border-[var(--border-hairline)] px-3 py-2 text-left font-medium">
                      <MathText text="Miền $s$" />
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['$e^{at} f(t)$ (tịnh tiến $s$)', '$F(s - a)$'],
                    ['$u(t-a)f(t-a)$ (tịnh tiến $t$)', '$e^{-as} F(s)$'],
                    ['$t^n f(t)$', '$(-1)^n F^{(n)}(s)$'],
                    ["$f'(t)$", '$sF(s) - f(0)$'],
                    ["$f''(t)$", "$s^2F(s) - sf(0) - f'(0)$"],
                    ["$f'''(t)$", "$s^3F(s) - s^2f(0) - sf'(0) - f''(0)$"],
                  ].map(([t, s], i) => (
                    <tr key={i}>
                      <td className="border border-[var(--border-hairline)] px-3 py-2"><MathText text={t} /></td>
                      <td className="border border-[var(--border-hairline)] px-3 py-2"><MathText text={s} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-xl bg-[var(--accent-soft)]/60 border border-[var(--border-hairline)] p-4 text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed space-y-1.5">
            <div className="font-medium text-[var(--accent)]">Mẹo nhanh khi tách phân thức Laplace ngược</div>
            <MathText
              text={
                'Với nghiệm đơn $\\frac{P(s)}{(s-a)Q_1(s)}$, **che $(s-a)$ ở mẫu** rồi thay $s = a$ vào phần còn lại để lấy ngay hệ số $A$. Với mẫu bậc 2 vô nghiệm $(s-a)^2 + b^2$, nhớ **chia lại cho $b$** trước hàm $\\sin bt$!'
              }
            />
          </div>
        </div>
        )}
      </div>
    </div>
  );
};
