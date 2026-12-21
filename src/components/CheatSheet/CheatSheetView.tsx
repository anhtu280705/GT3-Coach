import React from 'react';
import { MathText } from '../MathText';

export const CheatSheetView: React.FC = () => {
  return (
    <div className="space-y-5 ui-fade-in">
      <div>
        <h1 className="text-2xl font-semibold text-[var(--text-primary)] tracking-tight">
          Bảng công thức tra nhanh (Mục tiêu 7.0+)
        </h1>
        <p className="text-sm text-[var(--text-secondary)] mt-1">
          Tổng hợp đúng các công thức cốt lõi cho mục tiêu 7.0+ (Điểm B): VCB tương đương, Maclaurin, Fourier 2π / 2l, PTVP cấp 1–2 (gồm Liouville &amp; Euler) và Laplace rút gọn.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 items-start">
        {/* Left Column */}
        <div className="space-y-4">
          <div className="ui-card rounded-xl p-5 space-y-3">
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

          <div className="ui-card rounded-xl p-5 space-y-3">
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

          <div className="ui-card rounded-xl p-5 space-y-3">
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
          </div>

          <div className="ui-card rounded-xl p-5 space-y-2">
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
        </div>

        {/* Right Column: Laplace */}
        <div className="space-y-4">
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
      </div>
    </div>
  );
};
