import React from 'react';
import { MathText } from '../MathText';

export const CheatSheetView: React.FC = () => {
  return (
    <div className="space-y-5 ui-fade-in">
      <div>
        <h1 className="text-2xl font-semibold text-[var(--text-primary)] tracking-tight">
          Bảng công thức tra nhanh
        </h1>
        <p className="text-sm text-[var(--text-secondary)] mt-1">
          Tổng hợp toàn bộ công thức Maclaurin, Chuỗi Fourier, PTVP cấp 1–2 và Bảng Laplace 1, 2, 3 theo tài liệu CLB HTHT HUST.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 items-start">
        {/* Left Column */}
        <div className="space-y-4">
          <div className="ui-card rounded-xl p-5 space-y-3">
            <h2 className="text-base font-medium text-[var(--text-primary)]">
              1. Khai triển Maclaurin cơ bản
            </h2>
            <div className="ui-raised rounded-xl p-4 text-sm leading-8 text-[var(--text-primary)]">
              <MathText
                text={
                  '$e^x = \\sum_{n=0}^{\\infty} \\frac{x^n}{n!} = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + \\dots \\ (\\mathbb{R})$\n' +
                  '$\\cos x = \\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{2n}}{(2n)!} = 1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\dots \\ (\\mathbb{R})$\n' +
                  '$\\sin x = \\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{2n+1}}{(2n+1)!} = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\dots \\ (\\mathbb{R})$\n' +
                  '$\\ln(1+x) = \\sum_{n=1}^{\\infty} \\frac{(-1)^{n+1} x^n}{n} \\ (x \\in (-1;1])$\n' +
                  '$\\ln(1-x) = -\\sum_{n=1}^{\\infty} \\frac{x^n}{n} \\ (x \\in [-1;1))$\n' +
                  '$\\frac{1}{1-x} = \\sum_{n=0}^{\\infty} x^n \\ (|x|<1); \\quad \\frac{1}{1+x} = \\sum_{n=0}^{\\infty} (-1)^n x^n \\ (|x|<1)$\n' +
                  '$\\arctan x = \\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{2n+1}}{2n+1} \\ (x \\in [-1;1])$\n' +
                  '$(1+x)^\\alpha = 1 + \\frac{\\alpha}{1!}x + \\frac{\\alpha(\\alpha-1)}{2!}x^2 + \\dots \\ (|x|<1)$'
                }
              />
            </div>
          </div>

          <div className="ui-card rounded-xl p-5 space-y-3">
            <h2 className="text-base font-medium text-[var(--text-primary)]">
              2. Tổng hợp giải PTVP cấp 1 &amp; cấp 2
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
                    ['Đẳng cấp $y\' = F(y/x)$', 'Đặt $u = y/x \\Rightarrow y\' = u + u\'x$'],
                    ['Tuyến tính $y\' + p(x)y = q(x)$', '$y = e^{-\\int p}(\\int q e^{\\int p}dx + C)$'],
                    ['Bernoulli $y\' + p(x)y = q(x)y^\\alpha$', 'Xét $y=0$, chia $y^\\alpha$, đặt $u = y^{1-\\alpha}$'],
                    ['Toàn phần $P\'_y = Q\'_x$', '$u\'_x = P, u\'_y = Q \\Rightarrow u(x,y) = C$'],
                    ['Thừa số tích phân', '$\\mu(x) = e^{\\int \\frac{P\'_y-Q\'_x}{Q}dx}$; $\\mu(y) = e^{\\int \\frac{Q\'_x-P\'_y}{P}dy}$'],
                    ['Cấp 2 khuyết $x$', 'Đặt $u = y\'(y) \\Rightarrow y\'\' = u\\frac{du}{dy}$'],
                    ['Liouville (biết $y_1$)', '$y_2 = y_1 \\int \\frac{e^{-\\int p(x)dx}}{y_1^2}dx$ (chia về $y\'\'$)'],
                    ['Lagrange ($Y = C_1y_1 + C_2y_2$)', '$\\begin{cases} C\'_1 y_1 + C\'_2 y_2 = 0 \\\\ C\'_1 y\'_1 + C\'_2 y\'_2 = f(x) \\end{cases}$'],
                    ['Euler $x^2y\'\'+axy\'+by=0$', 'Đặt $|x|=e^t$: $xy\'=y\'_t$, $x^2y\'\'=y\'\'_t-y\'_t$ ($x>0$)'],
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
          </div>

          <div className="ui-card rounded-xl p-5 space-y-2">
            <h2 className="text-base font-medium text-[var(--text-primary)]">
              3. Chuỗi Fourier chu kỳ $2l$
            </h2>
            <div className="ui-raised rounded-xl p-4 text-sm leading-7">
              <MathText
                text={
                  '$f(x) = \\frac{a_0}{2} + \\sum_{n=1}^{\\infty}\\left(a_n\\cos\\frac{n\\pi x}{l} + b_n\\sin\\frac{n\\pi x}{l}\\right)$\n' +
                  '• Chẵn (chỉ $\\cos$): $b_n = 0$, $a_n = \\frac{2}{l}\\int_0^l f(x)\\cos\\frac{n\\pi x}{l}dx$.\n' +
                  '• Lẻ (chỉ $\\sin$): $a_0 = a_n = 0$, $b_n = \\frac{2}{l}\\int_0^l f(x)\\sin\\frac{n\\pi x}{l}dx$.'
                }
              />
            </div>
          </div>
        </div>

        {/* Right Column: Laplace */}
        <div className="space-y-4">
          <div className="ui-card rounded-xl p-5 space-y-3">
            <h2 className="text-base font-medium text-[var(--text-primary)]">
              4. Bảng biến đổi Laplace (Bảng 1 — Cơ bản)
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="bg-[var(--bg-raised)] text-[var(--text-secondary)]">
                    <th className="border border-[var(--border-hairline)] px-3 py-2 text-left font-medium">$f(t)$</th>
                    <th className="border border-[var(--border-hairline)] px-3 py-2 text-left font-medium">$F(s)$</th>
                    <th className="border border-[var(--border-hairline)] px-3 py-2 text-left font-medium">Điều kiện</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['$1$', '$\\frac{1}{s}$', '$s > 0$'],
                    ['$t$', '$\\frac{1}{s^2}$', '$s > 0$'],
                    ['$t^n \\ (n \\in \\mathbb{N})$', '$\\frac{n!}{s^{n+1}}$', '$s > 0$'],
                    ['$t^a \\ (a > -1)$', '$\\frac{\\Gamma(a+1)}{s^{a+1}}$', '$s > 0$'],
                    ['$e^{at}$', '$\\frac{1}{s-a}$', '$s > a$'],
                    ['$\\cos kt$', '$\\frac{s}{s^2+k^2}$', '$s > 0$'],
                    ['$\\sin kt$', '$\\frac{k}{s^2+k^2}$', '$s > 0$'],
                    ['$\\cosh kt$', '$\\frac{s}{s^2-k^2}$', '$s > |k|$'],
                    ['$\\sinh kt$', '$\\frac{k}{s^2-k^2}$', '$s > |k|$'],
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

            <div className="rounded-xl bg-[var(--positive-soft)] p-3.5 text-xs sm:text-sm text-[var(--positive)] leading-7">
              <div className="font-medium mb-0.5">2 công thức bổ sung (hay dùng, nhớ chứng minh):</div>
              <MathText
                text={
                  '$\\mathcal{L}^{-1}\\!\\left\\{\\frac{s}{(s^2+k^2)^2}\\right\\} = \\frac{1}{2k} t\\sin kt$\n' +
                  '$\\mathcal{L}^{-1}\\!\\left\\{\\frac{1}{(s^2+k^2)^2}\\right\\} = \\frac{1}{2k^3}(\\sin kt - kt\\cos kt)$'
                }
              />
            </div>
          </div>

          <div className="ui-card rounded-xl p-5 space-y-3">
            <h2 className="text-base font-medium text-[var(--text-primary)]">
              5. Tính chất biến đổi Laplace (Bảng 2 &amp; Bảng 3)
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="bg-[var(--bg-raised)] text-[var(--text-secondary)]">
                    <th className="border border-[var(--border-hairline)] px-3 py-2 text-left font-medium">Miền $t$</th>
                    <th className="border border-[var(--border-hairline)] px-3 py-2 text-left font-medium">Miền $s$</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['$e^{at} f(t)$ (tịnh tiến $s$)', '$F(s - a)$'],
                    ['$u(t-a)f(t-a)$ (tịnh tiến $t$)', '$e^{-as} F(s)$'],
                    ['$t^n f(t)$', '$(-1)^n F^{(n)}(s)$'],
                    ['$f(t) / t$', '$\\int_s^{+\\infty} F(\\lambda)\\,d\\lambda$'],
                    ['$f*g(t) = \\int_0^t f(\\lambda)g(t-\\lambda)d\\lambda$', '$F(s)G(s)$'],
                    ['$\\int_0^t f(\\tau)\\,d\\tau$', '$\\frac{F(s)}{s}$'],
                    ['$f\'(t)$', '$sF(s) - f(0)$'],
                    ['$f\'\'(t)$', '$s^2F(s) - sf(0) - f\'(0)$'],
                    ['$f^{(n)}(t)$', '$s^nF(s) - s^{n-1}f(0) - \\dots - f^{(n-1)}(0)$'],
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
        </div>
      </div>
    </div>
  );
};
