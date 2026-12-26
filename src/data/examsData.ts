import { ExamPaper } from '../types';

export const EXAMS: ExamPaper[] = [
  {
    id: 'ck243-d1',
    name: 'CK 2024.3 · NN1 · Đề 1',
    sub: 'MI1131 · Mới nhất · 8.0đ phần cốt lõi · Đủ 3 chương',
    durationMin: 90,
    recommendedDay: 'Ngày 9',
    questions: [
      {
        num: 'Câu 1',
        pts: 2.0,
        hard: false,
        prompt:
          'Xét sự hội tụ, phân kỳ của các chuỗi số sau:\na) $\\sum_{n=1}^{+\\infty} \\sin(n^{-2})$ (1.0đ)\nb) $\\sum_{n=1}^{+\\infty} 2^{-n}\\cos n$ (1.0đ)',
        sol:
          '**a)** Với mọi $n \\ge 1$, ta có $0 < \\frac{1}{n^2} \\le 1 < \\frac{\\pi}{2}$ nên $u_n = \\sin\\left(\\frac{1}{n^2}\\right) > 0$ (chuỗi số dương).\n' +
          'Khi $n \\to +\\infty$, $\\frac{1}{n^2} \\to 0$ nên $u_n = \\sin\\left(\\frac{1}{n^2}\\right) \\sim \\frac{1}{n^2}$.\n' +
          'Mà chuỗi Riemann $\\sum_{n=1}^{+\\infty} \\frac{1}{n^2}$ hội tụ (do $p = 2 > 1$). Theo tiêu chuẩn so sánh 2 (VCB tương đương), chuỗi đã cho **hội tụ**.\n\n' +
          '**b)** Ta có $|u_n| = \\left|2^{-n}\\cos n\\right| = \\frac{|\\cos n|}{2^n} \\le \\left(\\frac{1}{2}\\right)^n$ với mọi $n \\ge 1$.\n' +
          'Vì chuỗi cấp số nhân $\\sum_{n=1}^{+\\infty} \\left(\\frac{1}{2}\\right)^n$ hội tụ (công bội $q = \\frac{1}{2} < 1$), theo tiêu chuẩn so sánh 1 thì $\\sum_{n=1}^{+\\infty} |u_n|$ hội tụ.\n' +
          '**Kết luận:** a) Hội tụ; b) Hội tụ tuyệt đối (nên hội tụ).',
      },
      {
        num: 'Câu 2',
        pts: 1.0,
        hard: false,
        prompt: 'Tìm miền hội tụ của chuỗi lũy thừa: $\\sum_{n=1}^{+\\infty} n 4^n x^{2n}$.',
        sol:
          '**Bước 1 (Khoảng hội tụ):** Đặt $u_n(x) = n 4^n x^{2n}$. Với $x \\ne 0$, xét tỷ số D\'Alembert:\n' +
          '$$\\lim_{n\\to+\\infty} \\left|\\frac{u_{n+1}(x)}{u_n(x)}\\right| = \\lim_{n\\to+\\infty} \\frac{(n+1)4^{n+1}x^{2n+2}}{n 4^n x^{2n}} = 4x^2 \\lim_{n\\to+\\infty} \\frac{n+1}{n} = 4x^2.$$\n' +
          'Chuỗi hội tụ khi $4x^2 < 1 \\iff |x| < \\frac{1}{2}$ (tại $x=0$ chuỗi hiển nhiên hội tụ) và phân kỳ khi $|x| > \\frac{1}{2}$.\n' +
          '**Bước 2 (Xét hai đầu mút):** Tại $x = \\pm\\frac{1}{2}$, chuỗi trở thành $\\sum_{n=1}^{+\\infty} n$. Vì $\\lim_{n\\to+\\infty} n = +\\infty \\ne 0$ (vi phạm điều kiện cần) nên chuỗi **phân kỳ** ở cả hai đầu mút.\n' +
          '**Kết luận:** Miền hội tụ là $\\left(-\\frac{1}{2};\\, \\frac{1}{2}\\right)$.',
      },
      {
        num: 'Câu 3',
        pts: 1.0,
        hard: false,
        prompt: 'Khai triển Maclaurin hàm số $y = x^3 \\sin(2x)$ và nêu miền hội tụ.',
        sol:
          '**Bước 1:** Áp dụng khai triển Maclaurin cơ bản $\\sin u = \\sum_{n=0}^{\\infty} \\frac{(-1)^n}{(2n+1)!} u^{2n+1}$, đúng với mọi $u \\in \\mathbb{R}$.\n' +
          '**Bước 2:** Thay $u = 2x$:\n' +
          '$$\\sin(2x) = \\sum_{n=0}^{\\infty} \\frac{(-1)^n 2^{2n+1}}{(2n+1)!} x^{2n+1}, \\quad \\forall x \\in \\mathbb{R}.$$\n' +
          '**Bước 3:** Nhân hai vế với $x^3$:\n' +
          '$$y = x^3 \\sin(2x) = \\sum_{n=0}^{\\infty} \\frac{(-1)^n 2^{2n+1}}{(2n+1)!} x^{2n+4}, \\quad \\forall x \\in \\mathbb{R}.$$\n' +
          '**Kết luận:** $x^3 \\sin(2x) = \\sum_{n=0}^{\\infty} \\frac{(-1)^n 2^{2n+1}}{(2n+1)!} x^{2n+4}$, miền hội tụ $\\mathbb{R}$.',
      },
      {
        num: 'Câu 4',
        pts: 3.0,
        hard: false,
        prompt:
          'Giải các phương trình vi phân sau:\na) $yy\' = 2x(y^2 + 3)$ (1.0đ)\nb) $y\'\' + 4y\' + 3y = e^x(8x + 22)$ (1.0đ)\nc) $y\' = \\frac{2y}{x} + 3x^4$ (1.0đ)',
        sol:
          '**a)** Vì $y^2 + 3 > 0$ với mọi $y \\in \\mathbb{R}$, tách biến:\n' +
          '$$\\frac{2y\\,dy}{y^2 + 3} = 4x\\,dx \\Rightarrow \\int \\frac{d(y^2 + 3)}{y^2 + 3} = \\int 4x\\,dx \\Rightarrow \\ln(y^2 + 3) = 2x^2 + C_1.$$\n' +
          'Đặt $C = e^{C_1} > 0$, ta được $y^2 = Ce^{2x^2} - 3$ ($C > 0$, xác định khi $Ce^{2x^2} \\ge 3$).\n\n' +
          '**b)** Phương trình đặc trưng $k^2 + 4k + 3 = 0 \\iff k = -1, k = -3$. Nghiệm thuần nhất $\\bar{y} = C_1 e^{-x} + C_2 e^{-3x}$.\n' +
          'Vế phải có dạng $e^{\\alpha x} P_1(x)$ với $\\alpha = 1$ (không là nghiệm PTĐT) nên thử $Y = (ax + b)e^x$.\n' +
          'Tính $Y\' = (ax + a + b)e^x$, $Y\'\' = (ax + 2a + b)e^x$. Thay vào PT và rút gọn $e^x$:\n' +
          '$$8ax + (6a + 8b) = 8x + 22 \\Rightarrow \\begin{cases} 8a = 8 \\\\ 6a + 8b = 22 \\end{cases} \\Rightarrow \\begin{cases} a = 1 \\\\ b = 2 \\end{cases}.$$\n' +
          'Vậy nghiệm tổng quát $y = C_1 e^{-x} + C_2 e^{-3x} + (x + 2)e^x$.\n\n' +
          '**c)** Đưa về dạng tuyến tính cấp 1 ($x \\ne 0$): $y\' - \\frac{2}{x}y = 3x^4$.\n' +
          'Thừa số tích phân $\\mu(x) = e^{\\int -\\frac{2}{x}\\,dx} = x^{-2}$. Nhân hai vế với $x^{-2}$:\n' +
          '$$\\left(\\frac{y}{x^2}\\right)\' = 3x^2 \\Rightarrow \\frac{y}{x^2} = x^3 + C \\Rightarrow y = x^5 + Cx^2 \\quad (x \\ne 0).$$',
      },
      {
        num: 'Câu 5a',
        pts: 1.0,
        hard: false,
        prompt:
          'Dùng phép biến đổi Laplace giải bài toán Cauchy:\n$$x\'\'\' - 5x\'\' + 9x\' - 5x = 0, \\quad x(0) = -3,\\ x\'(0) = 2,\\ x\'\'(0) = 5.$$',
        sol:
          '**Bước 1 (Biến đổi Laplace):** Đặt $X(s) = \\mathcal{L}\\{x(t)\\}(s)$. Biến đổi hai vế:\n' +
          '$$(s^3 X + 3s^2 - 2s - 5) - 5(s^2 X + 3s - 2) + 9(sX + 3) - 5X = 0$$\n' +
          '$$\\Leftrightarrow (s^3 - 5s^2 + 9s - 5)X = -3s^2 + 17s - 32.$$\n' +
          'Phân tích mẫu: $s^3 - 5s^2 + 9s - 5 = (s - 1)(s^2 - 4s + 5) = (s - 1)[(s - 2)^2 + 1]$.\n' +
          '**Bước 2 (Phân tích phân thức đơn giản):**\n' +
          '$$X(s) = \\frac{A}{s - 1} + \\frac{B(s - 2) + C}{(s - 2)^2 + 1}.$$\n' +
          'Che tay tìm $A = \\left.\\frac{-3s^2 + 17s - 32}{s^2 - 4s + 5}\\right|_{s=1} = \\frac{-18}{2} = -9$.\n' +
          'Đồng nhất hệ số $s^2$: $A + B = -3 \\Rightarrow B = 6$. Thay $s = 0$: $-\\frac{A}{-1} + \\frac{-2B + C}{5} = \\frac{-32}{-5} \\Rightarrow 9 + \\frac{C - 12}{5} = \\frac{32}{5} \\Rightarrow C = -1$.\n' +
          '**Bước 3 (Laplace ngược):**\n' +
          '$$X(s) = \\frac{-9}{s - 1} + \\frac{6(s - 2)}{(s - 2)^2 + 1} - \\frac{1}{(s - 2)^2 + 1} \\Rightarrow x(t) = -9e^t + e^{2t}(6\\cos t - \\sin t).$$',
      },
      {
        num: 'Câu 5b',
        pts: 1.0,
        hard: true,
        prompt:
          'Dùng phép biến đổi Laplace tìm nghiệm không tầm thường (theo hằng số $C$) của:\n$$tx\'\' + (4t - 2)x\' + (13t - 4)x = 0, \\quad x(0) = 0.$$',
        sol:
          '**Bước 1:** Đặt $X(s) = \\mathcal{L}\\{x(t)\\}(s)$ và áp dụng $\\mathcal{L}\\{tf(t)\\} = -F\'(s)$, với $x(0) = 0$:\n' +
          '• $\\mathcal{L}\\{tx\'\'\\} = -[s^2 X - x\'(0)]\' = -s^2 X\' - 2sX$.\n' +
          '• $\\mathcal{L}\\{4tx\'\\} = -4(sX)\' = -4sX\' - 4X$; $\\mathcal{L}\\{-2x\'\\} = -2sX$.\n' +
          '• $\\mathcal{L}\\{13tx\\} = -13X\'$; $\\mathcal{L}\\{-4x\\} = -4X$.\n' +
          '**Bước 2:** Cộng lại được PTVP cấp 1 cho $X(s)$:\n' +
          '$$(s^2 + 4s + 13)X\' + 4(s + 2)X = 0 \\Rightarrow \\frac{X\'}{X} = -\\frac{2(2s + 4)}{s^2 + 4s + 13}.$$\n' +
          'Tích phân: $\\ln|X| = -2\\ln(s^2 + 4s + 13) + C_1 \\Rightarrow X(s) = \\frac{C_0}{[(s + 2)^2 + 9]^2}$.\n' +
          '**Bước 3 (Laplace ngược):** Nhớ $\\mathcal{L}^{-1}\\left\\{\\frac{1}{(s^2 + a^2)^2}\\right\\} = \\frac{1}{2a^3}(\\sin at - at\\cos at)$ (với $a = 3$) và định lý tịnh tiến $s \\to s + 2$:\n' +
          '$$x(t) = Ce^{-2t}(\\sin 3t - 3t\\cos 3t) \\quad (C \\in \\mathbb{R}).$$',
      },
      {
        num: 'Câu 6',
        pts: 1.0,
        hard: true,
        prompt:
          'Hãy chỉ ra một chuỗi số $\\sum_{n=2}^{+\\infty} u_n$ thỏa mãn đồng thời: $u_n > -1$ với mọi $n \\ge 2$, chuỗi $\\sum_{n=2}^{+\\infty} u_n$ hội tụ và chuỗi $\\sum_{n=2}^{+\\infty} \\ln(1 + u_n)$ phân kỳ. Chứng minh.',
        sol:
          '**Chọn ví dụ:** $u_n = \\frac{(-1)^n}{\\sqrt{n}}$ ($n \\ge 2$).\n' +
          '1. Với $n \\ge 2$, $|u_n| = \\frac{1}{\\sqrt{n}} \\le \\frac{1}{\\sqrt{2}} < 1 \\Rightarrow u_n > -1$.\n' +
          '2. Chuỗi $\\sum_{n=2}^{+\\infty} \\frac{(-1)^n}{\\sqrt{n}}$ là chuỗi đan dấu có $b_n = \\frac{1}{\\sqrt{n}}$ dương, giảm, $\\lim_{n\\to+\\infty} b_n = 0 \\Rightarrow$ **hội tụ** theo tiêu chuẩn Leibniz.\n' +
          '3. Khai triển Maclaurin $\\ln(1 + t) = t - \\frac{t^2}{2} + \\frac{t^3}{3} + o(t^3)$ khi $t \\to 0$:\n' +
          '$$\\ln\\left(1 + \\frac{(-1)^n}{\\sqrt{n}}\\right) = \\underbrace{\\frac{(-1)^n}{\\sqrt{n}}}_{v_n} \\underbrace{- \\frac{1}{2n} + \\frac{(-1)^n}{3n\\sqrt{n}} + o\\left(n^{-3/2}\\right)}_{w_n}.$$\n' +
          'Ta có $\\sum v_n$ hội tụ (Leibniz), còn $w_n \\sim -\\frac{1}{2n}$ không đổi dấu khi $n$ đủ lớn nên $\\sum w_n$ phân kỳ (theo TCSS 2 với chuỗi điều hòa). Tổng của 1 chuỗi HT và 1 chuỗi PK là chuỗi **phân kỳ**.\n' +
          '**Kết luận:** Chuỗi $\\sum_{n=2}^{+\\infty} \\frac{(-1)^n}{\\sqrt{n}}$ thỏa mãn yêu cầu.',
      },
    ],
  },
  {
    id: 'ck242-d1',
    name: 'CK 2024.2 · NN1 · Đề 1',
    sub: 'MI1131 · Hệ PTVP + Euler + Bài toán lò xo Hooke',
    durationMin: 90,
    recommendedDay: 'Ngày 9',
    questions: [
      {
        num: 'Câu 1',
        pts: 2.0,
        hard: false,
        prompt:
          'Giải các hệ phương trình và phương trình vi phân sau:\na) $\\begin{cases} \\frac{dy}{dx} = 3y + 4z \\\\ \\frac{dz}{dx} = 4y + 3z \\end{cases}$ (1.0đ)\nb) $x^2 y\'\' - xy\' + y = 0$ ($x \\ne 0$) (1.0đ)',
        sol:
          '**a)** Từ phương trình thứ nhất rút $z = \\frac{1}{4}(y\' - 3y)$, lấy đạo hàm $z\' = \\frac{1}{4}(y\'\' - 3y\')$. Thay vào phương trình thứ hai:\n' +
          '$$\\frac{1}{4}(y\'\' - 3y\') = 4y + \\frac{3}{4}(y\' - 3y) \\iff y\'\' - 6y\' - 7y = 0.$$\n' +
          'PTĐT $k^2 - 6k - 7 = 0 \\iff k = 7, k = -1 \\Rightarrow y = C_1 e^{7x} + C_2 e^{-x}$.\n' +
          'Suy ra $z = \\frac{1}{4}[(7C_1 e^{7x} - C_2 e^{-x}) - 3(C_1 e^{7x} + C_2 e^{-x})] = C_1 e^{7x} - C_2 e^{-x}$.\n\n' +
          '**b)** Phương trình Euler với $x \\ne 0$. Đặt $|x| = e^u$ ($u = \\ln|x|$), khi đó $xy\' = \\dot{y}$ và $x^2 y\'\' = \\ddot{y} - \\dot{y}$.\n' +
          'Phương trình trở thành $(\\ddot{y} - \\dot{y}) - \\dot{y} + y = 0 \\iff \\ddot{y} - 2\\dot{y} + y = 0$.\n' +
          'PTĐT $(r - 1)^2 = 0$ có nghiệm kép $r = 1 \\Rightarrow y = (C_1 + C_2 u)e^u = |x|(C_1 + C_2\\ln|x|)$.\n' +
          'Gộp dấu của $x$ vào hằng số $C_1, C_2$, nghiệm tổng quát là $y = x(C_1 + C_2\\ln|x|)$ ($x \\ne 0$).',
      },
      {
        num: 'Câu 2',
        pts: 2.0,
        hard: false,
        prompt:
          'Xét sự hội tụ tuyệt đối, bán hội tụ hay phân kỳ:\na) $\\sum_{n=1}^{\\infty} \\left(\\frac{2n + 1}{3n + 1}\\right)^{2n}$ (1.0đ)\nb) $\\sum_{n=1}^{\\infty} (-1)^n \\frac{\\ln^4 n}{n}$ (1.0đ)',
        sol:
          '**a)** Chuỗi số dương ($u_n > 0$). Áp dụng tiêu chuẩn Cauchy:\n' +
          '$$\\lim_{n\\to\\infty} \\sqrt[n]{|u_n|} = \\lim_{n\\to\\infty} \\left(\\frac{2n + 1}{3n + 1}\\right)^2 = \\left(\\frac{2}{3}\\right)^2 = \\frac{4}{9} < 1.$$\n' +
          'Vậy chuỗi **hội tụ tuyệt đối**.\n\n' +
          '**b)** Xét chuỗi trị tuyệt đối $\\sum_{n=1}^{\\infty} \\frac{\\ln^4 n}{n}$. Với $n \\ge 3$ thì $\\ln n > 1 \\Rightarrow \\frac{\\ln^4 n}{n} > \\frac{1}{n}$.\n' +
          'Vì chuỗi điều hòa $\\sum \\frac{1}{n}$ phân kỳ nên $\\sum |u_n|$ phân kỳ (TCSS 1) $\\Rightarrow$ không hội tụ tuyệt đối.\n' +
          'Xét bản thân chuỗi đan dấu với $b_n = \\frac{\\ln^4 n}{n}$: hàm $f(x) = \\frac{\\ln^4 x}{x}$ có $f\'(x) = \\frac{\\ln^3 x(4 - \\ln x)}{x^2} < 0$ với $x > e^4$, và $\\lim_{x\\to+\\infty} \\frac{\\ln^4 x}{x} = 0$ (L\'Hôpital). Vậy dãy $(b_n)$ giảm dần về $0$ kể từ $n \\ge 55$, nên chuỗi hội tụ theo tiêu chuẩn Leibniz.\n' +
          '**Kết luận:** a) Hội tụ tuyệt đối; b) Bán hội tụ.',
      },
      {
        num: 'Câu 3',
        pts: 1.0,
        hard: false,
        prompt: 'Khai triển Taylor hàm số $y = \\frac{1}{x^2 + 3x + 2}$ trong lân cận $x_0 = 1$ và tìm miền hội tụ.',
        sol:
          '**Bước 1:** Phân tích phân thức: $y = \\frac{1}{(x + 1)(x + 2)} = \\frac{1}{x + 1} - \\frac{1}{x + 2}$.\n' +
          '**Bước 2:** Đặt $t = x - 1 \\Rightarrow x = t + 1$:\n' +
          '$$y = \\frac{1}{2 + t} - \\frac{1}{3 + t} = \\frac{1}{2}\\cdot\\frac{1}{1 + \\frac{t}{2}} - \\frac{1}{3}\\cdot\\frac{1}{1 + \\frac{t}{3}}.$$\n' +
          '**Bước 3:** Áp dụng $\\frac{1}{1 + u} = \\sum_{n=0}^{\\infty} (-1)^n u^n$ ($|u| < 1$):\n' +
          '• $\\frac{1}{2}\\cdot\\frac{1}{1 + t/2} = \\sum_{n=0}^{\\infty} \\frac{(-1)^n}{2^{n+1}} t^n$, hội tụ khi $|t| < 2$.\n' +
          '• $\\frac{1}{3}\\cdot\\frac{1}{1 + t/3} = \\sum_{n=0}^{\\infty} \\frac{(-1)^n}{3^{n+1}} t^n$, hội tụ khi $|t| < 3$.\n' +
          'Lấy giao miền hội tụ: $|t| < 2 \\iff |x - 1| < 2 \\iff -1 < x < 3$.\n' +
          '**Kết luận:** $y = \\sum_{n=0}^{\\infty} (-1)^n \\left(\\frac{1}{2^{n+1}} - \\frac{1}{3^{n+1}}\\right)(x - 1)^n$, miền hội tụ $(-1;\\, 3)$.',
      },
      {
        num: 'Câu 4',
        pts: 2.0,
        hard: false,
        prompt:
          'Tính các biến đổi Laplace thuận và ngược sau:\na) $\\mathcal{L}\\{t\\sin^2 t\\}$ (1.0đ)\nb) $\\mathcal{L}^{-1}\\left\\{\\ln\\frac{s - 1}{s + 1}\\right\\}$ *(nâng cao nhẹ)* (1.0đ)',
        sol:
          '**a)** Hạ bậc: $t\\sin^2 t = \\frac{t}{2}(1 - \\cos 2t) = \\frac{1}{2}t - \\frac{1}{2}t\\cos 2t$.\n' +
          'Áp dụng $\\mathcal{L}\\{t\\} = \\frac{1}{s^2}$ và $\\mathcal{L}\\{t\\cos 2t\\} = -\\frac{d}{ds}\\left(\\frac{s}{s^2 + 4}\\right) = \\frac{s^2 - 4}{(s^2 + 4)^2}$ ($s > 0$):\n' +
          '$$\\mathcal{L}\\{t\\sin^2 t\\} = \\frac{1}{2s^2} - \\frac{s^2 - 4}{2(s^2 + 4)^2} \\quad (s > 0).$$\n\n' +
          '**b)** Đặt $F(s) = \\ln\\frac{s - 1}{s + 1} = \\ln(s - 1) - \\ln(s + 1) = \\mathcal{L}\\{f(t)\\}$.\n' +
          'Áp dụng định lý $\\mathcal{L}\\{tf(t)\\} = -F\'(s)$:\n' +
          '$$F\'(s) = \\frac{1}{s - 1} - \\frac{1}{s + 1} \\Rightarrow \\mathcal{L}\\{tf(t)\\} = \\frac{1}{s + 1} - \\frac{1}{s - 1}.$$\n' +
          'Lấy Laplace ngược hai vế: $tf(t) = e^{-t} - e^t = -2\\sinh t \\Rightarrow f(t) = -\\frac{2\\sinh t}{t}$.',
      },
      {
        num: 'Câu 5',
        pts: 1.5,
        hard: true,
        prompt:
          'Dùng phép biến đổi Laplace giải bài toán giá trị ban đầu:\n$$ty\'\' - ty\' + y = 2, \\quad y(0) = 2,\\ y\'(0) = 4.$$',
        sol:
          '**Bước 1:** Đặt $Y(s) = \\mathcal{L}\\{y(t)\\}(s)$. Biến đổi hai vế (với $y(0) = 2, y\'(0) = 4$):\n' +
          '• $\\mathcal{L}\\{ty\'\'\\} = -[s^2 Y - 2s - 4]\' = -s^2 Y\' - 2sY + 2$.\n' +
          '• $\\mathcal{L}\\{-ty\'\\} = +(sY - 2)\' = sY\' + Y$.\n' +
          '• $\\mathcal{L}\\{y\\} = Y$; $\\mathcal{L}\\{2\\} = \\frac{2}{s}$.\n' +
          '**Bước 2:** Rút gọn:\n' +
          '$$-s(s - 1)Y\' - 2(s - 1)Y = \\frac{2}{s} - 2 = -\\frac{2(s - 1)}{s}.$$\n' +
          'Chia hai vế cho $-(s - 1)$: $sY\' + 2Y = \\frac{2}{s} \\iff (s^2 Y)\' = 2$.\n' +
          'Tích phân: $s^2 Y = 2s + C \\Rightarrow Y(s) = \\frac{2}{s} + \\frac{C}{s^2} \\Rightarrow y(t) = 2 + Ct$.\n' +
          '**Bước 3:** Từ $y\'(0) = 4 \\Rightarrow C = 4$. Vậy nghiệm là $y(t) = 2 + 4t$.',
      },
      {
        num: 'Câu 6',
        pts: 1.5,
        hard: false,
        prompt:
          'Một vật nặng khối lượng $m = 2\\text{ kg}$ gắn vào đầu một lò xo có độ cứng $k = 32\\text{ N/m}$ (bỏ qua ma sát). Kéo vật ra khỏi vị trí cân bằng $8\\text{ cm}$ rồi thả nhẹ không vận tốc đầu. Lập phương trình vi phân chuyển động, tìm li độ $x(t)$, biên độ và chu kỳ dao động.',
        sol:
          '**Bước 1 (Lập PTVP theo định luật Hooke & Newton II):** Chọn trục $Ox$ trùng trục lò xo, gốc $O$ tại VTCB. Đổi $8\\text{ cm} = 0.08\\text{ m}$.\n' +
          '$$mx\'\' = -kx \\iff 2x\'\' + 32x = 0 \\iff x\'\' + 16x = 0, \\quad x(0) = 0.08,\\ x\'(0) = 0.$$\n' +
          '**Bước 2 (Giải PTVP):** PTĐT $\\lambda^2 + 16 = 0 \\iff \\lambda = \\pm 4i$. Nghiệm tổng quát:\n' +
          '$$x(t) = C_1\\cos 4t + C_2\\sin 4t.$$\n' +
          'Thay $x(0) = 0.08 \\Rightarrow C_1 = 0.08$. Lấy đạo hàm $x\'(t) = -4C_1\\sin 4t + 4C_2\\cos 4t$, thay $x\'(0) = 0 \\Rightarrow C_2 = 0$.\n' +
          '**Kết luận:** Li độ $x(t) = 0.08\\cos 4t$ (m); biên độ $A = 0.08\\text{ m} = 8\\text{ cm}$; chu kỳ $T = \\frac{2\\pi}{4} = \\frac{\\pi}{2}$ (s).',
      },
    ],
  },
  {
    id: 'tt242-n1',
    name: 'Thi thử CLB · 2024.2 · NN1',
    sub: 'CLB HTHT · 7 câu · 90 phút',
    durationMin: 90,
    recommendedDay: 'Ngày 10',
    questions: [
      {
        num: 'Câu 1',
        pts: 2.0,
        hard: false,
        prompt:
          'Xét sự hội tụ tuyệt đối, bán hội tụ hay phân kỳ:\na) $\\sum_{n=2}^{\\infty} \\frac{1}{n^3(e^{\\sin(1/n)} - 1)}$\nb) $\\sum_{n=2}^{\\infty} \\frac{[(-1)^n + \\cos n](\\ln n)^2}{n^3\\ln n + \\sqrt{n}}$',
        sol:
          'a) $a_n > 0$, $a_n \\sim \\frac{1}{n^3 \\cdot (1/n)} = \\frac{1}{n^2}$ ($\\alpha=2>1$) $\\Rightarrow$ **hội tụ tuyệt đối**.\n' +
          'b) $|a_n| \\le \\frac{2\\ln n}{n^3} < \\frac{2}{n^2} \\Rightarrow$ **hội tụ tuyệt đối**.',
      },
      {
        num: 'Câu 2',
        pts: 1.0,
        hard: false,
        prompt: 'Tìm miền hội tụ của $\\sum_{n=0}^{\\infty} \\frac{3^n\\sqrt{n} + (-2)^n}{n^2+1}\\left(\\frac{3x+1}{x-3}\\right)^n$.',
        sol: 'Đặt $y = \\frac{3x+1}{x-3}$. $R = 1/3$. Tại $y = \\pm 1/3$, $|u_n| \\sim n^{-3/2}$ HT ($\\alpha = 3/2 > 1$). Miền HT: $[-3/4; 0]$.',
      },
      {
        num: 'Câu 3',
        pts: 1.0,
        hard: false,
        prompt: 'Tìm khai triển Maclaurin hàm $f(x) = \\int_0^x t^5 \\cos t^2\\,dt$.',
        sol: '$f\'(x) = x^5\\cos x^2 = \\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{4n+5}}{(2n)!} \\Rightarrow f(x) = \\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{4n+6}}{(4n+6)(2n)!}$.',
      },
      {
        num: 'Câu 4',
        pts: 3.0,
        hard: false,
        prompt:
          'Giải các PTVP:\na) $y\'\' - 3y\' + 2y = e^x(x+2) + 1$\nb) $x + 3 = 3(y\'\')^2 + 2y\'\'$\nc) $\\frac{dx}{1+\\tan^2 y} = \\left(x + \\frac{\\tan y}{x}\\right)dy$',
        sol:
          'a) $y = C_1 e^x + C_2 e^{2x} - \\frac{1}{2}x(x+6)e^x + \\frac{1}{2}$.\n' +
          'b) Đặt $t = y\'\'$: $x = 3t^2+2t-3$, $y = \\frac{12}{5}t^5 + \\frac{5}{2}t^4 + \\frac{2}{3}t^3 + 3C_1t^2 + 2C_1t + C_2$.\n' +
          'c) Đặt $t = \\tan y$, đưa về Bernoulli $x\' - x = t/x \\Rightarrow x^2 = Ce^{2\\tan y} - \\tan y - \\frac{1}{2}$.',
      },
      {
        num: 'Câu 5',
        pts: 1.0,
        hard: false,
        prompt: 'Tính $F(s) = \\mathcal{L}\\left\\{\\frac{\\sin t}{e^t t}(\\cos t + t^2\\sin t)\\right\\}(s)$.',
        sol: '$F(s) = \\frac{1}{2}\\left(\\frac{\\pi}{2} - \\arctan\\frac{s+1}{2} + \\frac{1}{(s+1)^2} - \\frac{(s+1)^2-4}{[(s+1)^2+4]^2}\\right)$ ($s > -1$).',
      },
      {
        num: 'Câu 6',
        pts: 1.0,
        hard: false,
        prompt: 'Giải $y^{(4)} + 8y\'\' + 16y = f(t)$, $y(0)=y\'(0)=y\'\'(0)=y\'\'\'(0)=0$, với $f(t) = \\begin{cases} -\\cos t, & t\\ge \\pi/2 \\\\ 0, & t < \\pi/2 \\end{cases}$.',
        sol: '$y(t) = u(t-\\pi/2)\\left[-\\frac{1}{9}\\cos t + \\frac{1}{18}\\sin 2t - \\frac{1}{48}\\left(-\\sin 2t + 2(t-\\pi/2)\\cos 2t\\right)\\right]$.',
      },
      {
        num: 'Câu 7',
        pts: 1.0,
        hard: true,
        prompt: 'Cho $S(x) = \\sum_{n=0}^{\\infty} \\frac{x^n}{(kn)!}$ ($k$ lẻ). Tìm $k$ để $\\lim_{x\\to+\\infty}\\left[S(x) - \\frac{1}{k}e^{x^{1/k}}\\right] = 0$.',
        sol: 'Đặt $t = x^{1/k}$, đưa về $G^{(k)} = G$, Laplace ra $X(s) = \\frac{s^{k-1}}{s^k-1}$. Cần $\\cos(2\\pi m/k) < 0\\ \\forall m=1..k-1 \\Rightarrow k < 4$, vậy $k = 1$ hoặc $k = 3$.',
      },
    ],
  },
  {
    id: 'ck233-d1',
    name: 'CK 2023.3 · NN1 · Đề 1',
    sub: 'MI1131 · Cực sát mức 7–8đ · Toàn phần + Laplace',
    durationMin: 90,
    recommendedDay: 'Ngày 8',
    questions: [
      {
        num: 'Câu 1',
        pts: 2.0,
        hard: false,
        prompt:
          'Xét sự hội tụ, phân kỳ của các chuỗi số sau:\na) $\\sum_{n=1}^{\\infty} \\frac{n^2 + n + 1}{3n^2 - n + 1}$ (1.0đ)\nb) $\\sum_{n=3}^{\\infty} \\frac{1}{\\sqrt{n}\\ln n}$ (1.0đ)',
        sol:
          '**a)** Xét giới hạn số hạng tổng quát: $\\lim_{n\\to\\infty} \\frac{n^2 + n + 1}{3n^2 - n + 1} = \\frac{1}{3} \\ne 0$.\n' +
          'Vi phạm điều kiện cần để chuỗi hội tụ $\\Rightarrow$ chuỗi **phân kỳ**.\n\n' +
          '**b)** Chuỗi số dương ($n \\ge 3$). Ta có $\\lim_{n\\to\\infty} \\frac{\\ln n}{\\sqrt{n}} = 0$, nên với $n$ đủ lớn thì $\\ln n < \\sqrt{n}$, suy ra:\n' +
          '$$\\frac{1}{\\sqrt{n}\\ln n} > \\frac{1}{\\sqrt{n}\\cdot\\sqrt{n}} = \\frac{1}{n}.$$\n' +
          'Vì chuỗi điều hòa $\\sum \\frac{1}{n}$ phân kỳ nên theo tiêu chuẩn so sánh 1, chuỗi đã cho **phân kỳ**.\n' +
          '**Kết luận:** Cả hai chuỗi đều phân kỳ.',
      },
      {
        num: 'Câu 2',
        pts: 1.0,
        hard: false,
        prompt: 'Tìm miền hội tụ của chuỗi lũy thừa: $\\sum_{n=1}^{\\infty} \\frac{2n + 1}{n + 1}(x + 2)^n$.',
        sol:
          '**Bước 1 (Bán kính HT):** Đặt $X = x + 2$, $a_n = \\frac{2n + 1}{n + 1}$. Áp dụng D\'Alembert:\n' +
          '$$R = \\lim_{n\\to\\infty} \\left|\\frac{a_n}{a_{n+1}}\\right| = \\lim_{n\\to\\infty} \\frac{(2n + 1)(n + 2)}{(n + 1)(2n + 3)} = 1.$$\n' +
          'Khoảng hội tụ: $|x + 2| < 1 \\iff -3 < x < -1$.\n' +
          '**Bước 2 (Xét đầu mút):**\n' +
          '• Tại $x = -1$ ($X = 1$): $u_n = \\frac{2n+1}{n+1} \\to 2 \\ne 0 \\Rightarrow$ **phân kỳ**.\n' +
          '• Tại $x = -3$ ($X = -1$): $|u_n| = \\frac{2n+1}{n+1} \\to 2 \\ne 0 \\Rightarrow$ **phân kỳ**.\n' +
          '**Kết luận:** Miền hội tụ là $(-3;\\, -1)$.',
      },
      {
        num: 'Câu 3',
        pts: 3.0,
        hard: false,
        prompt:
          'Giải các phương trình vi phân sau:\na) $e^{-\\sin y}\\,dx = (x + 1)\\cos y\\,dy$ (1.0đ)\nb) $e^{y^2}\\,dx + (2xye^{y^2} + 3y)\\,dy = 0$ (1.0đ)\nc) $y\'\' - 5y\' + 6y = 6x^2 - 10x + 2$ (1.0đ)',
        sol:
          '**a)** Xét $x = -1$ là một nghiệm kỳ dị. Với $x \\ne -1$, tách biến:\n' +
          '$$\\frac{dx}{x + 1} = e^{\\sin y}\\cos y\\,dy \\Rightarrow \\ln|x + 1| = \\int e^{\\sin y}\\,d(\\sin y) = e^{\\sin y} + C_1.$$\n' +
          'Do đó $x + 1 = Ce^{e^{\\sin y}}$ ($C \\ne 0$). Gộp cả nghiệm $x = -1$ (ứng với $C = 0$): $x = Ce^{e^{\\sin y}} - 1$ ($C \\in \\mathbb{R}$).\n\n' +
          '**b)** Đặt $P(x,y) = e^{y^2}$, $Q(x,y) = 2xye^{y^2} + 3y$. Ta có $P\'_y = 2ye^{y^2} = Q\'_x$ nên đây là PTVP toàn phần.\n' +
          'Tìm hàm thế vị $U(x,y)$: $U = \\int e^{y^2}\\,dx = xe^{y^2} + \\varphi(y)$.\n' +
          'Đạo hàm theo $y$: $U\'_y = 2xye^{y^2} + \\varphi\'(y) = 2xye^{y^2} + 3y \\Rightarrow \\varphi\'(y) = 3y \\Rightarrow \\varphi(y) = \\frac{3}{2}y^2$.\n' +
          'Tích phân tổng quát: $xe^{y^2} + \\frac{3}{2}y^2 = C$.\n\n' +
          '**c)** PTĐT $k^2 - 5k + 6 = 0 \\iff k = 2, k = 3 \\Rightarrow \\bar{y} = C_1 e^{2x} + C_2 e^{3x}$.\n' +
          'Vế phải là đa thức bậc 2 ($\\alpha = 0$ không trùng nghiệm PTĐT) nên thử $Y = ax^2 + bx + c$.\n' +
          'Thay $Y\' = 2ax + b, Y\'\' = 2a$: $6ax^2 + (6b - 10a)x + (2a - 5b + 6c) = 6x^2 - 10x + 2 \\Rightarrow a = 1, b = 0, c = 0$.\n' +
          'Nghiệm tổng quát: $y = C_1 e^{2x} + C_2 e^{3x} + x^2$.',
      },
      {
        num: 'Câu 4',
        pts: 2.0,
        hard: false,
        prompt:
          'Tính các biến đổi Laplace thuận và ngược sau:\na) $\\mathcal{L}\\{e^{3t}\\cos(2t - 1)\\}$ (1.0đ)\nb) $\\mathcal{L}^{-1}\\left\\{\\frac{2s + 1}{(s^2 + s)^2}\\right\\}$ (1.0đ)',
        sol:
          '**a)** Áp dụng công thức cộng: $\\cos(2t - 1) = \\cos 1\\cos 2t + \\sin 1\\sin 2t$.\n' +
          'Khi chưa nhân $e^{3t}$: $\\mathcal{L}\\{\\cos(2t - 1)\\} = \\frac{s\\cos 1 + 2\\sin 1}{s^2 + 4}$ ($s > 0$).\n' +
          'Áp dụng định lý tịnh tiến $s \\to s - 3$:\n' +
          '$$\\mathcal{L}\\{e^{3t}\\cos(2t - 1)\\} = \\frac{(s - 3)\\cos 1 + 2\\sin 1}{(s - 3)^2 + 4} \\quad (s > 3).$$\n\n' +
          '**b)** Nhận xét mẫu $(s^2 + s)^2 = s^2(s + 1)^2$ và tử số $2s + 1 = (s + 1)^2 - s^2$:\n' +
          '$$\\frac{2s + 1}{(s^2 + s)^2} = \\frac{(s + 1)^2 - s^2}{s^2(s + 1)^2} = \\frac{1}{s^2} - \\frac{1}{(s + 1)^2}.$$\n' +
          'Lấy Laplace ngược: $f(t) = t - te^{-t} = t(1 - e^{-t})$.',
      },
      {
        num: 'Câu 5',
        pts: 1.0,
        hard: true,
        prompt:
          'Dùng phép biến đổi Laplace tìm nghiệm không tầm thường (theo $C$) của:\n$$ty\'\' + (t - 5)y\' + y = 0, \\quad y(0) = 0.$$',
        sol:
          '**Bước 1:** Đặt $Y(s) = \\mathcal{L}\\{y(t)\\}(s)$. Do $y(0) = 0$:\n' +
          '• $\\mathcal{L}\\{ty\'\'\\} = -[s^2 Y - y\'(0)]\' = -s^2 Y\' - 2sY$.\n' +
          '• $\\mathcal{L}\\{ty\'\\} = -(sY)\' = -sY\' - Y$; $\\mathcal{L}\\{-5y\'\\} = -5sY$; $\\mathcal{L}\\{y\\} = Y$.\n' +
          '**Bước 2:** Cộng lại: $-s(s + 1)Y\' - 7sY = 0 \\iff (s + 1)Y\' + 7Y = 0$.\n' +
          'Tách biến: $\\frac{Y\'}{Y} = -\\frac{7}{s + 1} \\Rightarrow Y(s) = \\frac{C_0}{(s + 1)^7}$.\n' +
          '**Bước 3:** Lấy Laplace ngược: $y(t) = C_0 \\frac{t^6}{6!} e^{-t} = Ct^6 e^{-t}$ ($C \\in \\mathbb{R}$).',
      },
      {
        num: 'Câu 6',
        pts: 1.0,
        hard: true,
        prompt:
          'Cho hai chuỗi số dương $\\sum_{n=1}^{\\infty} a_n$ và $\\sum_{n=1}^{\\infty} b_n$ thỏa mãn $\\frac{a_{n+1}}{a_n} \\ge \\frac{b_{n+1}}{b_n}$ với mọi $n \\ge 1$. Chứng minh rằng nếu $\\sum b_n$ phân kỳ thì $\\sum a_n$ cũng phân kỳ.',
        sol:
          'Đặt $w_n = \\frac{a_n}{b_n} > 0$ ($n \\ge 1$). Từ giả thiết $\\frac{a_{n+1}}{a_n} \\ge \\frac{b_{n+1}}{b_n}$, suy ra:\n' +
          '$$\\frac{w_{n+1}}{w_n} = \\frac{a_{n+1}/b_{n+1}}{a_n/b_n} = \\frac{a_{n+1}/a_n}{b_{n+1}/b_n} \\ge 1 \\Rightarrow w_{n+1} \\ge w_n \\quad \\forall n \\ge 1.$$\n' +
          'Vậy dãy $(w_n)$ không giảm, do đó $w_n \\ge w_1 = \\frac{a_1}{b_1} > 0$, hay $a_n \\ge w_1 b_n$ với mọi $n \\ge 1$.\n' +
          'Vì $\\sum_{n=1}^{\\infty} b_n$ phân kỳ và $w_1 > 0$ nên $\\sum_{n=1}^{\\infty} w_1 b_n$ phân kỳ. Theo tiêu chuẩn so sánh 1, chuỗi $\\sum_{n=1}^{\\infty} a_n$ **phân kỳ**.',
      },
    ],
  },
  {
    id: 'ck232-k1',
    name: 'CK 2023.2 · NN1 · Kíp 1',
    sub: 'MI1131 · 6 câu · 90 phút',
    durationMin: 90,
    recommendedDay: 'Ngày 9',
    questions: [
      {
        num: 'Câu 1',
        pts: 2.0,
        hard: false,
        prompt:
          'Đánh giá sự hội tụ tuyệt đối, bán hội tụ hay phân kỳ:\na) $\\sum_{n=1}^{\\infty} \\frac{(-4)^n (9n^3 + n^2)}{(5n+2)!}$ (1.0đ)\nb) $\\sum_{n=2}^{\\infty} \\frac{(-1)^n}{n\\sqrt[5]{(\\ln n)^4}}$ (1.0đ)',
        sol:
          'a) Xét $\\sum |a_n|$, D\'Alembert mở rộng: $\\lim \\left|\\frac{a_{n+1}}{a_n}\\right| = \\lim \\frac{4}{(5n+7)\\cdots(5n+3)}\\cdot\\frac{9(n+1)^3+(n+1)^2}{9n^3+n^2} = 0 < 1 \\Rightarrow$ **hội tụ tuyệt đối**.\n' +
          'b) Chuỗi đan dấu có $b_n = \\frac{1}{n\\sqrt[5]{(\\ln n)^4}}$ dương, giảm, $\\lim b_n = 0 \\Rightarrow$ HT (Leibniz). Xét $\\sum |a_n|$ bằng tiêu chuẩn tích phân: $\\int_2^{\\infty} \\frac{d(\\ln x)}{(\\ln x)^{4/5}} = \\left.5\\sqrt[5]{\\ln x}\\right|_2^{\\infty} = +\\infty \\Rightarrow$ PK. Vậy chuỗi **bán hội tụ**.',
      },
      {
        num: 'Câu 2',
        pts: 1.0,
        hard: false,
        prompt: 'Tìm miền hội tụ của chuỗi hàm số: $\\sum_{n=2}^{\\infty} \\frac{(-3)^n(n^2+1)}{n^3+1}\\left(\\frac{x+1}{3x-1}\\right)^n$.',
        sol:
          'Đặt $y = \\frac{x+1}{3x-1}$ ($x \\ne 1/3$). Bán kính $R = \\lim |a_n / a_{n+1}| = 1/3$.\n' +
          '• $y = -1/3$: $\\sum \\frac{n^2+1}{n^3+1} \\sim \\frac{1}{n}$ (PK).\n' +
          '• $y = 1/3$: $\\sum (-1)^n \\frac{n^2+1}{n^3+1}$ (HT theo Leibniz).\n' +
          'Giải $-1/3 < \\frac{x+1}{3x-1} \\le 1/3 \\Rightarrow$ miền hội tụ $(-\\infty; -1/3)$.',
      },
      {
        num: 'Câu 3',
        pts: 2.0,
        hard: false,
        prompt:
          'a) Giải bài toán Cauchy: $xy\' + (3x-6)y = 5xe^{-3x}$, $x>0, y(1)=0$. (1.0đ)\n' +
          'b) Giải $\\left(3y - \\frac{8\\sin 2y}{x}\\right)dx + (x - 8\\cos 2y)dy = 0$ bằng thừa số tích phân. (1.0đ)',
        sol:
          'a) Chia $x$: $y\' + (3 - 6/x)y = 5e^{-3x} \\Rightarrow y = Ce^{-3x}x^6 - e^{-3x}x$. Từ $y(1)=0 \\Rightarrow C=1$. Nghiệm: $y = e^{-3x}(x^6 - x)$.\n' +
          'b) $\\frac{P\'_y - Q\'_x}{Q} = \\frac{2}{x} \\Rightarrow \\mu(x) = x^2$. Nhân $x^2$ được PTVP toàn phần $\\Rightarrow$ nghiệm $x^3y - 4x^2\\sin 2y = C$.',
      },
      {
        num: 'Câu 4',
        pts: 2.0,
        hard: false,
        prompt:
          'a) Giải $(x-5)^2y\'\' + 4(x-5)y\' + 2y = 0$ ($x>5$), biết $y_1 = \\frac{1}{5-x}$. (1.0đ)\n' +
          'b) Giải $y\'\' + 9y = 9\\sin 3x$. (1.0đ)',
        sol:
          'a) Chia $(x-5)^2 \\Rightarrow p(x) = \\frac{4}{x-5}$. Liouville cho $y_2 = \\frac{1}{(5-x)^2}$. Nghiệm: $y = \\frac{C_1}{5-x} + \\frac{C_2}{(5-x)^2}$.\n' +
          'b) $\\bar{y} = C_1\\sin 3x + C_2\\cos 3x$. Nghiệm riêng $Y = x(A\\sin 3x + B\\cos 3x) = -\\frac{3}{2}x\\cos 3x$. Nghiệm: $y = C_1\\sin 3x + C_2\\cos 3x - \\frac{3}{2}x\\cos 3x$.',
      },
      {
        num: 'Câu 5',
        pts: 2.0,
        hard: false,
        prompt:
          'a) Tìm Laplace của $f(t) = te^{-2t}(t^4 + 4\\cos 3t)$, $t \\ge 0$. (1.0đ)\n' +
          'b) Giải bằng Laplace: $y\'\'\' + 3y\'\' + 3y\' + y = \\begin{cases} 0, & 0\\le t < 3 \\\\ (t-3)e^{-t}, & t \\ge 3 \\end{cases}$, $y(0)=y\'(0)=y\'\'(0)=0$. (1.0đ)',
        sol:
          'a) $F(s) = \\frac{120}{(s+2)^6} + \\frac{4(s^2+4s-5)}{[(s+2)^2+9]^2}$.\n' +
          'b) $\\mathcal{L}\\{f\\} = \\frac{e^{-3(s+1)}}{(s+1)^2} \\Rightarrow (s+1)^3 Y(s) = \\frac{e^{-3(s+1)}}{(s+1)^2} \\Rightarrow Y(s) = \\frac{e^{-3}e^{-3s}}{(s+1)^5}$. Ngược: $y(t) = \\frac{1}{24}(t-3)^4 e^{-t} u(t-3)$.',
      },
      {
        num: 'Câu 6',
        pts: 1.0,
        hard: true,
        prompt: 'Tính tổng $\\sum_{n=0}^{\\infty} \\frac{(-1)^n n! - 10n - 5}{(6n+3)7^n n!}$.',
        sol: 'Tách $S_1 = \\frac{\\sqrt{7}}{3}\\arctan\\frac{1}{\\sqrt{7}}$ và $S_2 = -\\frac{5}{3}e^{1/7}$. Kết quả: $\\frac{\\sqrt{7}\\arctan(1/\\sqrt{7}) - 5e^{1/7}}{3}$.',
      },
    ],
  },
  {
    id: 'ck232-k2',
    name: 'CK 2023.2 · NN1 · Kíp 2',
    sub: 'MI1131 · 7 câu · 90 phút',
    durationMin: 90,
    recommendedDay: 'Ngày 9',
    questions: [
      {
        num: 'Câu 1',
        pts: 2.0,
        hard: false,
        prompt:
          'Xét sự hội tụ, phân kỳ:\na) $\\sum_{n=1}^{\\infty} \\frac{(n+1)^2}{2^n + n}$ (1.0đ)\nb) $\\sum_{n=2}^{\\infty} \\ln\\left(1 + \\frac{(-1)^n}{n^{1/3}}\\right)$ (1.0đ)',
        sol:
          'a) So sánh $a_n < \\frac{(n+1)^2}{2^n}$, dùng D\'Alembert ra $1/2 < 1 \\Rightarrow$ **hội tụ**.\n' +
          'b) Maclaurin: $\\ln\\left(1 + \\frac{(-1)^n}{n^{1/3}}\\right) = \\frac{(-1)^n}{n^{1/3}} - \\frac{1}{2n^{2/3}} + \\frac{(-1)^n}{3n} + o(n^{-4/3})$. Số hạng 1 HT (Leibniz), số hạng 2 PK ($\\alpha=2/3<1$) $\\Rightarrow$ **phân kỳ**.',
      },
      {
        num: 'Câu 2',
        pts: 1.0,
        hard: false,
        prompt: 'Tìm miền hội tụ của $\\sum_{n=1}^{\\infty} \\left(\\frac{100-2n}{n+3}\\right)^n x^n$.',
        sol: '$R = \\lim \\left|\\frac{n+3}{100-2n}\\right| = 1/2$. Tại $x = \\pm 1/2$, giới hạn trị tuyệt đối bằng $e^{-53} \\ne 0 \\Rightarrow$ PK cả hai đầu mút. Miền HT: $(-1/2; 1/2)$.',
      },
      {
        num: 'Câu 3',
        pts: 3.0,
        hard: false,
        prompt:
          'Giải các PTVP:\na) $y\' = y^2 - 2y + 1, \\ y(0) = 2$ (1.0đ)\n' +
          'b) $x^2 y\' + 8xy = 10y^3, \\ y(1) = \\frac{1}{2}$ (1.0đ)\n' +
          'c) $y\'\' - 4y\' + 3y = (16x^7 + 56x^6 + 2)e^{3x}$ (1.0đ)',
        sol:
          'a) Phân ly: $\\frac{-1}{y-1} = x + C$. Do $y(0)=2 \\Rightarrow C=-1$. Nghiệm: $\\frac{-1}{y-1} = x-1$.\n' +
          'b) Bernoulli: đặt $t = y^{-2} \\Rightarrow t\' - \\frac{16}{x}t = -\\frac{20}{x^2} \\Rightarrow \\frac{1}{y^2} = \\frac{20}{17x} + Cx^{16}$. Thay $y(1)=1/2 \\Rightarrow C = \\frac{48}{17}$.\n' +
          'c) Dùng Lagrange với $y_1 = e^x, y_2 = e^{3x}$. Nghiệm: $y = C_1 e^x + C_2 e^{3x} + (x^8 + x - 1/2)e^{3x}$.',
      },
      {
        num: 'Câu 4',
        pts: 1.0,
        hard: false,
        prompt: 'Khai triển $f(x) = \\cos 3x$, $0 < x < \\pi$, thành chuỗi Fourier chỉ chứa hàm $\\sin$.',
        sol: 'Mở rộng lẻ chu kỳ $2\\pi$ ($a_0 = a_n = 0$). $b_3 = 0$. Với $n \\ne 3$: $b_n = \\frac{2n(1+(-1)^n)}{\\pi(n^2-9)}$. Kết quả: $\\sum_{n=1, n\\ne 3}^{\\infty} \\frac{2n(1+(-1)^n)}{\\pi(n^2-9)}\\sin(nx)$.',
      },
      {
        num: 'Câu 5',
        pts: 2.0,
        hard: false,
        prompt: 'Tìm biến đổi Laplace $\\mathcal{L}\\{(e^{-t}+1)^2 \\sin 3t\\}(s)$.',
        sol: 'Khai triển thành $e^{-2t}\\sin 3t + 2e^{-t}\\sin 3t + \\sin 3t \\Rightarrow F(s) = \\frac{3}{(s+2)^2+9} + \\frac{6}{(s+1)^2+9} + \\frac{3}{s^2+9}$.',
      },
      {
        num: 'Câu 6',
        pts: 1.0,
        hard: false,
        prompt: 'Dùng Laplace giải: $x\'\'\' + x\'\' - 17x\' - 65x = 0$, $x(0)=-1, x\'(0)=24, x\'\'(0)=-63$.',
        sol: '$(s-5)(s^2+6s+13)X(s) = -s^2+23s-22 \\Rightarrow X(s) = \\frac{1}{s-5} + \\frac{13-2(s+3)}{(s+3)^2+4}$. Ngược: $x(t) = e^{5t} + e^{-3t}\\left(\\frac{13}{2}\\sin 2t - 2\\cos 2t\\right)$.',
      },
      {
        num: 'Câu 7',
        pts: 1.0,
        hard: true,
        prompt: 'Tìm điều kiện của $a$ để hệ $\\begin{cases} y\' = (a+1)y+z \\\\ z\' = 2y+az \\end{cases}$ thỏa $\\lim_{x\\to\\infty} y(x) = \\lim_{x\\to\\infty} z(x) = 0$ với mọi $y_0, z_0$.',
        sol: 'Trị riêng ma trận: $\\lambda_1 = a+2, \\lambda_2 = a-1$. Cần cả hai âm: $a+2 < 0$ và $a-1 < 0 \\iff a < -2$.',
      },
    ],
  },
  {
    id: 'ck232-d7',
    name: 'CK 2023.2 · NN3 · Đề 7',
    sub: 'MI1133 · Đề khởi động 7đ cực mượt · 9.0đ cốt lõi',
    durationMin: 90,
    recommendedDay: 'Ngày 8',
    questions: [
      {
        num: 'Câu 1',
        pts: 2.0,
        hard: false,
        prompt:
          'Xét sự hội tụ, phân kỳ của các chuỗi số sau:\na) $\\sum_{n=1}^{\\infty} \\frac{n + 7}{\\sqrt{n^2 + 7}}$ (1.0đ)\nb) $\\sum_{n=1}^{\\infty} \\frac{\\ln(n + 7)}{n^2 + 7}$ (1.0đ)',
        sol:
          '**a)** Xét giới hạn số hạng tổng quát: $\\lim_{n\\to\\infty} \\frac{n + 7}{\\sqrt{n^2 + 7}} = 1 \\ne 0$. Vi phạm điều kiện cần $\\Rightarrow$ chuỗi **phân kỳ**.\n\n' +
          '**b)** Chuỗi số dương. Vì $\\lim_{n\\to\\infty} \\frac{\\ln(n + 7)}{\\sqrt{n}} = 0$ nên với $n$ đủ lớn ta có $\\ln(n + 7) < \\sqrt{n}$, suy ra:\n' +
          '$$0 < \\frac{\\ln(n + 7)}{n^2 + 7} < \\frac{\\sqrt{n}}{n^2} = \\frac{1}{n^{3/2}}.$$\n' +
          'Chuỗi Riemann $\\sum \\frac{1}{n^{3/2}}$ hội tụ ($p = \\frac{3}{2} > 1$) $\\Rightarrow$ chuỗi đã cho **hội tụ** (TCSS 1).',
      },
      {
        num: 'Câu 2',
        pts: 1.0,
        hard: false,
        prompt: 'Tìm miền hội tụ của chuỗi lũy thừa: $\\sum_{n=1}^{\\infty} \\frac{(-7)^n}{n + 7}(x - 1)^n$.',
        sol:
          '**Bước 1:** Đặt $X = x - 1$, $a_n = \\frac{(-7)^n}{n + 7}$. Tính $R = \\lim_{n\\to\\infty} \\left|\\frac{a_n}{a_{n+1}}\\right| = \\lim_{n\\to\\infty} \\frac{n + 8}{7(n + 7)} = \\frac{1}{7}$.\n' +
          'Khoảng hội tụ: $|x - 1| < \\frac{1}{7} \\iff \\frac{6}{7} < x < \\frac{8}{7}$.\n' +
          '**Bước 2 (Hai đầu mút):**\n' +
          '• Tại $x = \\frac{6}{7}$ ($X = -\\frac{1}{7}$): chuỗi là $\\sum_{n=1}^{\\infty} \\frac{1}{n + 7}$ (phân kỳ, so sánh $\\frac{1}{n}$).\n' +
          '• Tại $x = \\frac{8}{7}$ ($X = \\frac{1}{7}$): chuỗi là $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n + 7}$ (hội tụ theo Leibniz).\n' +
          '**Kết luận:** Miền hội tụ là $\\left(\\frac{6}{7};\\, \\frac{8}{7}\\right]$.',
      },
      {
        num: 'Câu 3',
        pts: 3.0,
        hard: false,
        prompt:
          'Giải các phương trình vi phân sau:\na) $2yy\' = 7e^{-7x}(y^2 + 1), \\ y(0) = 1$ (1.0đ)\nb) $y\'\' + 7y\' = 50\\sin x$ (1.0đ)\nc) $(y^2 + 1)\\,dx + (4xy - 7)\\,dy = 0$ bằng thừa số tích phân $\\mu(y)$ (1.0đ)',
        sol:
          '**a)** Tách biến (vì $y^2 + 1 > 0$): $\\frac{2y\\,dy}{y^2 + 1} = 7e^{-7x}\\,dx \\Rightarrow \\ln(y^2 + 1) = -e^{-7x} + C$.\n' +
          'Thay $x = 0, y = 1 \\Rightarrow \\ln 2 = -1 + C \\Rightarrow C = 1 + \\ln 2$. Vậy $y^2 + 1 = 2e^{1 - e^{-7x}}$. Vì $y(0) = 1 > 0$ nên $y = \\sqrt{2e^{1 - e^{-7x}} - 1}$.\n\n' +
          '**b)** PTĐT $k^2 + 7k = 0 \\iff k = 0, k = -7 \\Rightarrow \\bar{y} = C_1 + C_2 e^{-7x}$.\n' +
          'Thử $Y = A\\cos x + B\\sin x$: $Y\' = -A\\sin x + B\\cos x$, $Y\'\' = -A\\cos x - B\\sin x$.\n' +
          'Thay vào: $(-A + 7B)\\cos x + (-B - 7A)\\sin x = 50\\sin x \\Rightarrow A = -7, B = -1$.\n' +
          'Nghiệm tổng quát: $y = C_1 + C_2 e^{-7x} - 7\\cos x - \\sin x$.\n\n' +
          '**c)** Đặt $P = y^2 + 1, Q = 4xy - 7$. Ta có $P\'_y = 2y, Q\'_x = 4y$, suy ra $\\frac{Q\'_x - P\'_y}{P} = \\frac{2y}{y^2 + 1}$ chỉ phụ thuộc $y$.\n' +
          'Thừa số tích phân: $\\mu(y) = e^{\\int \\frac{2y}{y^2+1}\\,dy} = y^2 + 1$.\n' +
          'Nhân hai vế với $y^2 + 1$: $(y^2 + 1)^2\\,dx + [4xy(y^2 + 1) - 7(y^2 + 1)]\\,dy = 0$ (toàn phần).\n' +
          'Tích phân tổng quát: $x(y^2 + 1)^2 - 7\\left(\\frac{y^3}{3} + y\\right) = C$.',
      },
      {
        num: 'Câu 4',
        pts: 1.0,
        hard: false,
        prompt: 'Tìm biến đổi Laplace ngược: $\\mathcal{L}^{-1}\\left\\{\\frac{s + 2024}{s^2 + 2s + 2}\\right\\}$.',
        sol:
          'Gom bình phương mẫu số: $s^2 + 2s + 2 = (s + 1)^2 + 1$.\n' +
          'Tách tử số theo $(s + 1)$:\n' +
          '$$\\frac{s + 2024}{(s + 1)^2 + 1} = \\frac{s + 1}{(s + 1)^2 + 1} + 2023\\cdot\\frac{1}{(s + 1)^2 + 1}.$$\n' +
          'Áp dụng định lý tịnh tiến $s \\to s + 1$: $f(t) = e^{-t}(\\cos t + 2023\\sin t)$.',
      },
      {
        num: 'Câu 5',
        pts: 2.0,
        hard: false,
        prompt:
          'Dùng phép biến đổi Laplace giải các bài toán sau:\na) $x\'\' + 4x = \\cos 2t$, $x(0) = x\'(0) = 0$ (1.0đ)\nb) $x\'\'\' - x\'\' + x\' - x = 7$, $x(0) = x\'(0) = x\'\'(0) = 0$ (1.0đ)',
        sol:
          '**a)** Biến đổi Laplace: $(s^2 + 4)X(s) = \\frac{s}{s^2 + 4} \\Rightarrow X(s) = \\frac{s}{(s^2 + 4)^2}$.\n' +
          'Nhớ $\\mathcal{L}\\{t\\sin at\\} = \\frac{2as}{(s^2 + a^2)^2}$ (với $a = 2 \\Rightarrow \\mathcal{L}\\{t\\sin 2t\\} = \\frac{4s}{(s^2 + 4)^2}$).\n' +
          'Vậy $x(t) = \\frac{t\\sin 2t}{4}$.\n\n' +
          '**b)** Biến đổi Laplace: $(s^3 - s^2 + s - 1)X(s) = \\frac{7}{s} \\Rightarrow X(s) = \\frac{7}{s(s - 1)(s^2 + 1)}$.\n' +
          'Phân tích: $X(s) = 7\\left(-\\frac{1}{s} + \\frac{1/2}{s - 1} + \\frac{\\frac{1}{2}s - \\frac{1}{2}}{s^2 + 1}\\right) = -\\frac{7}{s} + \\frac{7}{2}\\cdot\\frac{1}{s - 1} + \\frac{7}{2}\\cdot\\frac{s}{s^2 + 1} - \\frac{7}{2}\\cdot\\frac{1}{s^2 + 1}$.\n' +
          'Lấy Laplace ngược: $x(t) = -7 + \\frac{7}{2}(e^t + \\cos t - \\sin t)$.',
      },
      {
        num: 'Câu 6',
        pts: 1.0,
        hard: true,
        prompt: 'Tính tổng của chuỗi số: $S = \\sum_{n=1}^{\\infty} \\frac{n(n + 2)}{7^n}$.',
        sol:
          'Xét hàm tổng chuỗi hình học $f(x) = \\sum_{n=0}^{\\infty} x^n = \\frac{1}{1 - x}$ với $|x| < 1$.\n' +
          '• Đạo hàm rồi nhân $x$: $\\sum_{n=1}^{\\infty} nx^n = \\frac{x}{(1 - x)^2}$.\n' +
          '• Đạo hàm tiếp rồi nhân $x$: $\\sum_{n=1}^{\\infty} n^2 x^n = x\\left(\\frac{x}{(1 - x)^2}\\right)\' = \\frac{x(1 + x)}{(1 - x)^3}$.\n' +
          'Cộng lại: $\\sum_{n=1}^{\\infty} (n^2 + 2n)x^n = \\frac{x(1 + x) + 2x(1 - x)}{(1 - x)^3} = \\frac{x(3 - x)}{(1 - x)^3}$.\n' +
          'Thay $x = \\frac{1}{7} \\in (-1; 1)$: $S = \\frac{\\frac{1}{7}\\cdot\\frac{20}{7}}{\\left(\\frac{6}{7}\\right)^3} = \\frac{140}{216} = \\frac{35}{54}$.',
      },
    ],
  },
  {
    id: 'ck231-d1',
    name: 'CK 2023.1 · NN1 · Đề 1',
    sub: 'MI1131 · Đủ 3 chương + Fourier chu kì 4 + Heaviside',
    durationMin: 90,
    recommendedDay: 'Ngày 9',
    questions: [
      {
        num: 'Câu 1',
        pts: 1.0,
        hard: true,
        prompt:
          'Trong một tam giác đều cạnh $a = 1$, người ta vẽ đường tròn nội tiếp lớn nhất, sau đó ở mỗi góc vẽ vô hạn các đường tròn nhỏ hơn tiếp xúc với hai cạnh của góc và tiếp xúc ngoài với đường tròn đứng trước. Tính tổng diện tích của tất cả các đường tròn đó.',
        sol:
          'Chiều cao tam giác đều: $h = \\frac{\\sqrt{3}}{2}$. Bán kính đường tròn nội tiếp lớn nhất: $r_0 = \\frac{h}{3} = \\frac{\\sqrt{3}}{6} \\Rightarrow r_0^2 = \\frac{1}{12}$.\n' +
          'Tại mỗi góc, tiếp tuyến chung song song với cạnh đối diện cắt ra một tam giác đều đồng dạng với chiều cao $h_1 = h - 2r_0 = r_0 = \\frac{h}{3}$.\n' +
          'Do đó tỷ số đồng dạng là $\\frac{1}{3}$, tức $r_{k+1} = \\frac{r_k}{3}$ và diện tích mỗi hình tròn tiếp theo giảm đi $9$ lần.\n' +
          'Tổng diện tích (1 hình tròn giữa + 3 dãy ở 3 góc):\n' +
          '$$S = \\pi r_0^2\\left(1 + 3\\sum_{k=1}^{\\infty} \\frac{1}{9^k}\\right) = \\frac{\\pi}{12}\\left(1 + 3\\cdot\\frac{1/9}{1 - 1/9}\\right) = \\frac{\\pi}{12}\\cdot\\frac{11}{8} = \\frac{11\\pi}{96}.$$',
      },
      {
        num: 'Câu 2',
        pts: 1.0,
        hard: false,
        prompt: 'Tìm tất cả $\\alpha \\in \\mathbb{R}$ để chuỗi số $\\sum_{n=1}^{\\infty} n^\\alpha\\left(1 - \\cos\\frac{2023}{n}\\right)$ hội tụ.',
        sol:
          'Với mọi $n \\ge 1$, $u_n = n^\\alpha\\left(1 - \\cos\\frac{2023}{n}\\right) > 0$ (vì $\\frac{2023}{n}$ không là bội $2\\pi$).\n' +
          'Khi $n \\to +\\infty$, áp dụng VCB tương đương $1 - \\cos u \\sim \\frac{u^2}{2}$:\n' +
          '$$u_n \\sim n^\\alpha \\cdot \\frac{2023^2}{2n^2} = \\frac{2023^2}{2} \\cdot \\frac{1}{n^{2 - \\alpha}}.$$\n' +
          'Theo tiêu chuẩn so sánh 2 và chuỗi Riemann, chuỗi hội tụ $\\iff 2 - \\alpha > 1 \\iff \\alpha < 1$.',
      },
      {
        num: 'Câu 3',
        pts: 1.5,
        hard: false,
        prompt: 'Tìm miền hội tụ của chuỗi hàm số: $\\sum_{n=1}^{\\infty} \\frac{(2x + 1)^{3n}}{3^n \\sqrt{2n + 1}}$.',
        sol:
          '**Bước 1:** Đặt $X = \\frac{(2x + 1)^3}{3}$, chuỗi trở thành $\\sum_{n=1}^{\\infty} \\frac{X^n}{\\sqrt{2n + 1}}$ có bán kính hội tụ $R = \\lim_{n\\to\\infty} \\sqrt{\\frac{2n + 3}{2n + 1}} = 1$.\n' +
          '**Bước 2 (Xét đầu mút $X = \\pm 1$):**\n' +
          '• Tại $X = 1$: $\\sum \\frac{1}{\\sqrt{2n + 1}}$ phân kỳ (so sánh $\\frac{1}{n^{1/2}}, p = \\frac{1}{2} < 1$).\n' +
          '• Tại $X = -1$: $\\sum \\frac{(-1)^n}{\\sqrt{2n + 1}}$ hội tụ theo tiêu chuẩn Leibniz.\n' +
          '**Bước 3 (Trả về biến $x$):** $-1 \\le \\frac{(2x + 1)^3}{3} < 1 \\iff -3 \\le (2x + 1)^3 < 3 \\iff -\\sqrt[3]{3} \\le 2x + 1 < \\sqrt[3]{3}$.\n' +
          '**Kết luận:** Miền hội tụ là $\\left[\\frac{-1 - \\sqrt[3]{3}}{2};\\, \\frac{\\sqrt[3]{3} - 1}{2}\\right)$.',
      },
      {
        num: 'Câu 4',
        pts: 3.0,
        hard: false,
        prompt:
          'Giải các phương trình vi phân sau:\na) $xyy\' + y^2 = \\sin x$, $y\\left(\\frac{\\pi}{2}\\right) = 0$ (1.0đ)\nb) $y\'\' + 9y = 52xe^{2x} + 29e^{2x} + 3x + 1$ (1.0đ)\nc) $y\'\'\' = x^2 + 2e^{3x} + \\cos 2x$ (1.0đ)',
        sol:
          '**a)** Đặt $u = y^2 \\Rightarrow u\' = 2yy\'$. Nhân PT với $2x$: $x^2 u\' + 2xu = 2x\\sin x \\iff (x^2 u)\' = 2x\\sin x$.\n' +
          'Tích phân từng phần vế phải: $x^2 y^2 = 2(\\sin x - x\\cos x) + C$.\n' +
          'Thay $x = \\frac{\\pi}{2}, y = 0 \\Rightarrow 0 = 2(1 - 0) + C \\Rightarrow C = -2$.\n' +
          'Vậy $x^2 y^2 = 2(\\sin x - x\\cos x - 1)$ (tức $y = \\pm\\frac{\\sqrt{2(\\sin x - x\\cos x - 1)}}{x}$ trên miền xác định quanh $x = \\frac{\\pi}{2}$).\n\n' +
          '**b)** PTĐT $k^2 + 9 = 0 \\iff k = \\pm 3i \\Rightarrow \\bar{y} = C_1\\cos 3x + C_2\\sin 3x$.\n' +
          'Dùng nguyên lý chồng chất cho $Y = Y_1 + Y_2$:\n' +
          '• Thử $Y_1 = (ax + b)e^{2x}$ ứng với $(52x + 29)e^{2x}$: $(13a)x + (4a + 13b) = 52x + 29 \\Rightarrow a = 4, b = 1 \\Rightarrow Y_1 = (4x + 1)e^{2x}$.\n' +
          '• Thử $Y_2 = cx + d$ ứng với $3x + 1$: $9cx + 9d = 3x + 1 \\Rightarrow c = \\frac{1}{3}, d = \\frac{1}{9} \\Rightarrow Y_2 = \\frac{x}{3} + \\frac{1}{9}$.\n' +
          'Nghiệm tổng quát: $y = C_1\\cos 3x + C_2\\sin 3x + (4x + 1)e^{2x} + \\frac{x}{3} + \\frac{1}{9}$.\n\n' +
          '**c)** Lấy nguyên hàm liên tiếp 3 lần:\n' +
          '• $y\'\' = \\frac{x^3}{3} + \\frac{2}{3}e^{3x} + \\frac{1}{2}\\sin 2x + A$.\n' +
          '• $y\' = \\frac{x^4}{12} + \\frac{2}{9}e^{3x} - \\frac{1}{4}\\cos 2x + Ax + B$.\n' +
          '• $y = \\frac{x^5}{60} + \\frac{2}{27}e^{3x} - \\frac{1}{8}\\sin 2x + C_1 x^2 + C_2 x + C_3$.',
      },
      {
        num: 'Câu 5',
        pts: 1.0,
        hard: false,
        prompt: 'Tìm biến đổi Laplace của hàm số $f(t) = t^2 e^{2t} \\sin 2t$.',
        sol:
          '**Bước 1:** Đặt $g(t) = \\sin 2t \\Rightarrow G(s) = \\frac{2}{s^2 + 4}$ ($s > 0$).\n' +
          '**Bước 2:** Áp dụng $\\mathcal{L}\\{t^2 g(t)\\} = (-1)^2 G\'\'(s) = G\'\'(s)$:\n' +
          '$$G\'(s) = \\frac{-4s}{(s^2 + 4)^2} \\Rightarrow G\'\'(s) = \\frac{-4(s^2 + 4) + 16s^2}{(s^2 + 4)^3} = \\frac{4(3s^2 - 4)}{(s^2 + 4)^3}.$$\n' +
          '**Bước 3 (Tịnh tiến $s \\to s - 2$):**\n' +
          '$$\\mathcal{L}\\{t^2 e^{2t}\\sin 2t\\} = \\frac{4\\left[3(s - 2)^2 - 4\\right]}{\\left[(s - 2)^2 + 4\\right]^3} \\quad (s > 2).$$',
      },
      {
        num: 'Câu 6',
        pts: 1.0,
        hard: false,
        prompt:
          'Dùng Laplace giải bài toán:\n$$x\'\' + 25x = f(t), \\quad x(0) = 0,\\ x\'(0) = 3, \\quad f(t) = \\begin{cases} 24\\sin t, & 0 \\le t < \\pi \\\\ 0, & t \\ge \\pi \\end{cases}.$$',
        sol:
          '**Bước 1 (Biểu diễn qua Heaviside):** Do $-\\sin t = \\sin(t - \\pi)$, ta viết:\n' +
          '$$f(t) = 24\\sin t - 24u(t - \\pi)\\sin t = 24\\sin t + 24u(t - \\pi)\\sin(t - \\pi).$$\n' +
          'Biến đổi Laplace: $F(s) = \\frac{24(1 + e^{-\\pi s})}{s^2 + 1}$.\n' +
          '**Bước 2:** $(s^2 + 25)X(s) - 3 = F(s) \\Rightarrow X(s) = \\frac{3}{s^2 + 25} + (1 + e^{-\\pi s})\\left(\\frac{1}{s^2 + 1} - \\frac{1}{s^2 + 25}\\right)$.\n' +
          '**Bước 3 (Laplace ngược):**\n' +
          '$$x(t) = \\sin t + \\frac{2}{5}\\sin 5t + u(t - \\pi)\\left[\\sin(t - \\pi) - \\frac{1}{5}\\sin 5(t - \\pi)\\right].$$\n' +
          'Dùng $\\sin(t - \\pi) = -\\sin t$ và $\\sin 5(t - \\pi) = -\\sin 5t$, viết lại theo từng nhánh:\n' +
          '$$x(t) = \\begin{cases} \\sin t + \\frac{2}{5}\\sin 5t, & 0 \\le t < \\pi \\\\ \\frac{3}{5}\\sin 5t, & t \\ge \\pi \\end{cases}.$$',
      },
      {
        num: 'Câu 7',
        pts: 1.5,
        hard: false,
        prompt:
          'Cho hàm số tuần hoàn chu kỳ $2T = 4$ xác định bởi $f(x) = \\begin{cases} 0, & -2 < x < 0 \\\\ 2, & 0 < x < 2 \\end{cases}$.\na) Khai triển $f(x)$ thành chuỗi Fourier.\nb) Áp dụng định lý Dirichlet, nêu tổng của chuỗi tại mọi điểm $x \\in [-2; 2]$.',
        sol:
          '**a)** Chu kỳ $2T = 4 \\Rightarrow T = 2$. Tính hệ số Fourier:\n' +
          '• $a_0 = \\frac{1}{2}\\int_0^2 2\\,dx = 2 \\Rightarrow \\frac{a_0}{2} = 1$.\n' +
          '• $a_n = \\frac{1}{2}\\int_0^2 2\\cos\\frac{n\\pi x}{2}\\,dx = \\left.\\frac{2}{n\\pi}\\sin\\frac{n\\pi x}{2}\\right|_0^2 = 0$.\n' +
          '• $b_n = \\frac{1}{2}\\int_0^2 2\\sin\\frac{n\\pi x}{2}\\,dx = \\left.-\\frac{2}{n\\pi}\\cos\\frac{n\\pi x}{2}\\right|_0^2 = \\frac{2(1 - (-1)^n)}{n\\pi}$.\n' +
          'Với $n$ chẵn: $b_n = 0$; với $n = 2k + 1$ ($k \\ge 0$): $b_{2k+1} = \\frac{4}{(2k + 1)\\pi}$.\n' +
          'Khai triển Fourier: $f(x) \\sim 1 + \\sum_{k=0}^{\\infty} \\frac{4}{(2k + 1)\\pi}\\sin\\frac{(2k + 1)\\pi x}{2}$.\n\n' +
          '**b)** Theo định lý Dirichlet, tổng chuỗi $S(x)$ trên $[-2; 2]$ là:\n' +
          '• $S(x) = 0$ với $x \\in (-2; 0)$; $S(x) = 2$ với $x \\in (0; 2)$.\n' +
          '• Tại các điểm gián đoạn $x \\in \\{-2; 0; 2\\}$: $S(x) = \\frac{0 + 2}{2} = 1$.',
      },
    ],
  },
  {
    id: 'ck222-n1',
    name: 'CK 2022.2 · NN1',
    sub: 'MI1131 · 5 câu · 90 phút',
    durationMin: 90,
    recommendedDay: 'Tự luyện',
    questions: [
      {
        num: 'Câu 1',
        pts: 2.0,
        hard: false,
        prompt:
          'Xét sự hội tụ, phân kỳ:\na) $\\sum_{n=1}^{\\infty} \\frac{\\sqrt{2n-1} - \\sqrt{n+1}}{3n+2}$ (1.0đ)\nb) $\\sum_{n=1}^{\\infty} (-1)^{n-1} \\frac{\\ln(2n)}{\\sqrt{3n}}$ (1.0đ)',
        sol:
          'a) Nhân liên hợp: $a_n = \\frac{n-2}{(3n+2)(\\sqrt{2n-1}+\\sqrt{n+1})} \\sim \\frac{1}{3(\\sqrt{2}+1)\\sqrt{n}}$. Vì $\\alpha=1/2<1 \\Rightarrow$ **phân kỳ**.\n' +
          'b) Xét $f(x) = \\frac{\\ln(2x)}{\\sqrt{3x}}$ giảm khi $x \\ge 4$, L\'Hôpital cho $\\lim = 0 \\Rightarrow$ **hội tụ** (Leibniz).',
      },
      {
        num: 'Câu 2',
        pts: 1.0,
        hard: false,
        prompt: 'Tìm miền hội tụ của $\\sum_{n=1}^{\\infty} \\left(\\frac{4n-1}{n+5}\\right)^n \\left(\\frac{2x-1}{x+2}\\right)^{2n}$.',
        sol: 'Đặt $y = \\left(\\frac{2x-1}{x+2}\\right)^2 \\ge 0$. $R = 1/4$. Tại $y = 1/4$: $\\lim \\left(\\frac{4n-1}{4n+20}\\right)^n = e^{-21/4} \\ne 0$ (PK). Giải $0 \\le y < 1/4 \\Rightarrow$ miền HT: $(0; 4/3)$.',
      },
      {
        num: 'Câu 3',
        pts: 1.0,
        hard: false,
        prompt: 'Khai triển $f(x) = \\frac{1}{\\sqrt{4x-x^2}}$ thành chuỗi Taylor quanh $x_0 = 2$.',
        sol: 'Đặt $t = x-2 \\Rightarrow g(t) = \\frac{1}{\\sqrt{4-t^2}} = \\frac{1}{2}(1 - t^2/4)^{-1/2} = \\sum_{n=0}^{\\infty} \\frac{(2n-1)!!}{n! 2^{3n+1}}(x-2)^{2n}$.',
      },
      {
        num: 'Câu 4',
        pts: 3.0,
        hard: false,
        prompt:
          'Giải các PTVP:\na) $y\'\' - 4y\' + 5y = e^{2x}\\cos x$\nb) $tx\'\'(t) - (2t+1)x\'(t) - 2x(t) = 2e^{2t}$, $x(0) = -1/2$ *(hệ số chứa $t$ — nâng cao)*',
        sol:
          'a) $\\bar{y} = e^{2x}(C_1\\cos x + C_2\\sin x)$. Trùng $2 \\pm i \\Rightarrow Y = xe^{2x}(A\\cos x + B\\sin x) = \\frac{1}{2}xe^{2x}\\sin x$.\n' +
          'b) Laplace đưa về $X\'(s) + \\frac{3}{s-2}X(s) = -\\frac{1}{(s-2)^2} \\Rightarrow X(s) = \\frac{c}{(s-2)^3} - \\frac{1}{2(s-2)} \\Rightarrow x(t) = e^{2t}\\left(\\frac{C t^2}{2} - \\frac{1}{2}\\right)$.',
      },
      {
        num: 'Câu 5',
        pts: 3.0,
        hard: true,
        prompt:
          'a) Tính $\\mathcal{L}^{-1}\\left\\{\\frac{s^3+6}{(s^2+3)^2}\\right\\}$.\nb) Giải $(x^2+4)y\'\' + 2xy\' - \\frac{y}{x^2+4} = \\frac{2023x}{(x^2+4)^2}$.',
        sol:
          'a) $\\cos(\\sqrt{3}t) - \\frac{\\sqrt{3}}{2}t\\sin(\\sqrt{3}t) + \\frac{\\sin(\\sqrt{3}t)}{\\sqrt{3}} - t\\cos(\\sqrt{3}t)$.\n' +
          'b) Đặt $x = 2\\tan t \\Rightarrow 4y\'\'_t - y = \\frac{2023}{4}\\sin 2t \\Rightarrow y = C_1 e^{\\frac{1}{2}\\arctan(x/2)} + C_2 e^{-\\frac{1}{2}\\arctan(x/2)} - \\frac{2023}{68}\\sin(2\\arctan(x/2))$.',
      },
    ],
  },
  {
    id: 'ck222-d3',
    name: 'CK 2022.2 · NN1 · Đề 3',
    sub: 'MI1131 · Biến thiên hằng số + Heaviside + Fourier',
    durationMin: 90,
    recommendedDay: 'Ngày 10',
    questions: [
      {
        num: 'Câu 1',
        pts: 2.0,
        hard: false,
        prompt:
          'Xét sự hội tụ (nói rõ hội tụ tuyệt đối, bán hội tụ hay phân kỳ):\na) $\\sum_{n=1}^{\\infty} \\frac{(3 + 2\\cos 2023n)\\sqrt{n + 1}}{2n + 3}$ (1.0đ)\nb) $\\sum_{n=1}^{\\infty} (-1)^n \\frac{\\sqrt{n - 1}}{2n + 5}$ (1.0đ)',
        sol:
          '**a)** Vì $\\cos 2023n \\ge -1 \\Rightarrow 3 + 2\\cos 2023n \\ge 1$, chuỗi số dương có:\n' +
          '$$u_n \\ge \\frac{\\sqrt{n + 1}}{2n + 3} \\sim \\frac{1}{2\\sqrt{n}}.$$\n' +
          'Do $\\sum \\frac{1}{\\sqrt{n}}$ phân kỳ ($p = \\frac{1}{2} < 1$) nên theo TCSS 1 và 2, chuỗi đã cho **phân kỳ**.\n\n' +
          '**b)** Xét chuỗi trị tuyệt đối $\\sum |u_n|$: $|u_n| = \\frac{\\sqrt{n - 1}}{2n + 5} \\sim \\frac{1}{2\\sqrt{n}}$ nên $\\sum |u_n|$ phân kỳ.\n' +
          'Xét hàm $f(x) = \\frac{\\sqrt{x - 1}}{2x + 5}$ ($x \\ge 1$): $f\'(x) = \\frac{9 - 2x}{2\\sqrt{x - 1}(2x + 5)^2} < 0$ với $x > \\frac{9}{2}$, và $\\lim_{x\\to+\\infty} f(x) = 0$.\n' +
          'Vậy dãy $b_n = |u_n|$ giảm về $0$ kể từ $n \\ge 5$, chuỗi hội tụ theo tiêu chuẩn Leibniz.\n' +
          '**Kết luận:** a) Phân kỳ; b) Bán hội tụ.',
      },
      {
        num: 'Câu 2',
        pts: 1.0,
        hard: false,
        prompt: 'Tìm miền hội tụ của $\\sum_{n=1}^{\\infty} \\frac{1\\cdot 3\\cdot 5\\cdots(2n + 1)}{n!\\,2^n}(x^2 - 4x + 1)^n$.',
        sol:
          '**Bước 1:** Đặt $t = x^2 - 4x + 1$ và $a_n = \\frac{1\\cdot 3\\cdots(2n + 1)}{n!\\,2^n}$. Tỷ số D\'Alembert:\n' +
          '$$\\frac{a_{n+1}}{a_n} = \\frac{2n + 3}{2(n + 1)} = 1 + \\frac{1}{2n + 2} \\xrightarrow{n\\to\\infty} 1 \\Rightarrow R = 1.$$\n' +
          '**Bước 2 (Xét $|t| = 1$):** Vì $\\frac{a_{n+1}}{a_n} > 1$ nên dãy $(a_n)$ tăng ngặt ($a_n \\ge a_1 = \\frac{3}{2} > 0$), do đó $|u_n| = a_n \\not\\to 0$ (phân kỳ ở cả $t = 1$ và $t = -1$).\n' +
          '**Bước 3 (Trả về $x$):** $-1 < x^2 - 4x + 1 < 1 \\iff \\begin{cases} x^2 - 4x < 0 \\\\ x^2 - 4x + 2 > 0 \\end{cases} \\iff x \\in (0;\\, 2 - \\sqrt{2}) \\cup (2 + \\sqrt{2};\\, 4)$.',
      },
      {
        num: 'Câu 3',
        pts: 1.0,
        hard: true,
        prompt: 'Khai triển $f(x) = \\ln(x + 1)$ thành chuỗi lũy thừa theo biến $t = \\frac{2 - x}{x + 2}$ và tìm miền hội tụ.',
        sol:
          'Từ $t = \\frac{2 - x}{x + 2} \\Rightarrow x = \\frac{2(1 - t)}{1 + t} \\Rightarrow x + 1 = \\frac{3 - t}{1 + t}$.\n' +
          'Do đó:\n' +
          '$$f(x) = \\ln 3 + \\ln\\left(1 - \\frac{t}{3}\\right) - \\ln(1 + t) = \\ln 3 - \\sum_{n=1}^{\\infty} \\frac{t^n}{n\\cdot 3^n} - \\sum_{n=1}^{\\infty} \\frac{(-1)^{n-1} t^n}{n}.$$\n' +
          'Gộp lại: $f(x) = \\ln 3 + \\sum_{n=1}^{\\infty} \\left[(-1)^n - \\frac{1}{3^n}\\right]\\frac{t^n}{n}$.\n' +
          'Miền hội tụ của $\\ln(1 - t/3)$ là $[-3; 3)$, của $\\ln(1 + t)$ là $(-1; 1]$. Giao lại: $-1 < t \\le 1 \\iff -1 < \\frac{2 - x}{x + 2} \\le 1 \\iff x \\ge 0$.',
      },
      {
        num: 'Câu 4',
        pts: 3.0,
        hard: false,
        prompt:
          'Giải các phương trình vi phân sau:\na) $y\'\' + 2y\' + y = (x + 1)e^x + \\frac{e^{-x}}{x}$ (1.5đ)\nb) Dùng Laplace giải $x\'\' + 2x\' + 5x = f(t)$, $x(0) = x\'(0) = 0$, với $f(t) = \\begin{cases} \\sin 2t, & 0 \\le t < 3\\pi \\\\ 0, & t \\ge 3\\pi \\end{cases}$ (1.5đ)',
        sol:
          '**a)** PTĐT $(k + 1)^2 = 0 \\iff k = -1$ (kép) $\\Rightarrow \\bar{y} = (C_1 + C_2 x)e^{-x}$. Dùng nguyên lý chồng chất $Y = Y_1 + Y_2$:\n' +
          '• Ứng với $(x + 1)e^x$: thử $Y_1 = (ax + b)e^x \\Rightarrow (4a)x + (4a + 4b) = x + 1 \\Rightarrow a = \\frac{1}{4}, b = 0 \\Rightarrow Y_1 = \\frac{1}{4}xe^x$.\n' +
          '• Ứng với $\\frac{e^{-x}}{x}$: dùng biến thiên hằng số (hoặc đặt $Y_2 = u(x)e^{-x} \\Rightarrow u\'\' = \\frac{1}{x} \\Rightarrow u\' = \\ln|x| \\Rightarrow u = x\\ln|x| - x$). Bỏ hạng $-xe^{-x}$ vì đã nằm trong $\\bar{y}$, chọn $Y_2 = x\\ln|x|e^{-x}$.\n' +
          'Vậy $y = (C_1 + C_2 x)e^{-x} + \\frac{1}{4}xe^x + x\\ln|x|e^{-x}$ ($x \\ne 0$).\n\n' +
          '**b)** Vì $\\sin 2(t - 3\\pi) = \\sin 2t$, viết $f(t) = \\sin 2t - u(t - 3\\pi)\\sin 2(t - 3\\pi)$.\n' +
          'Biến đổi Laplace: $X(s) = (1 - e^{-3\\pi s})\\frac{2}{(s^2 + 4)(s^2 + 2s + 5)}$.\n' +
          'Phân tích $\\frac{2}{(s^2 + 4)(s^2 + 2s + 5)} = \\frac{1}{17}\\left(\\frac{4(s + 1) + 2}{(s + 1)^2 + 4} + \\frac{2 - 4s}{s^2 + 4}\\right)$, lấy ngược được:\n' +
          '$$g(t) = \\frac{e^{-t}(4\\cos 2t + \\sin 2t) + \\sin 2t - 4\\cos 2t}{17}.$$\n' +
          'Kết quả: $x(t) = g(t) - u(t - 3\\pi)g(t - 3\\pi)$.',
      },
      {
        num: 'Câu 5a',
        pts: 1.5,
        hard: false,
        prompt: 'Cho $a > 0$ và $y(x)$ thỏa $y\' = (a^3 x + ay + 3)^2$, $y(0) = -\\frac{3}{a}$. Tính $y(1)$ (với $a^2 < \\frac{\\pi}{2}$).',
        sol:
          'Đặt $u = a^3 x + ay + 3 \\Rightarrow u\' = a^3 + ay\' = a^3 + au^2 = a(a^2 + u^2)$, điều kiện đầu $u(0) = 0$.\n' +
          'Tách biến: $\\frac{du}{a^2 + u^2} = a\\,dx \\Rightarrow \\frac{1}{a}\\arctan\\left(\\frac{u}{a}\\right) = ax + C$.\n' +
          'Từ $u(0) = 0 \\Rightarrow C = 0 \\Rightarrow u = a\\tan(a^2 x)$.\n' +
          'Trả về $y$: $y(x) = \\frac{a\\tan(a^2 x) - a^3 x - 3}{a} = \\tan(a^2 x) - a^2 x - \\frac{3}{a}$.\n' +
          '**Kết luận:** $y(1) = \\tan(a^2) - a^2 - \\frac{3}{a}$.',
      },
      {
        num: 'Câu 5b',
        pts: 1.5,
        hard: true,
        prompt: 'Bằng khai triển Fourier của hàm $f(x) = x^2$ trên $[-\\pi; \\pi]$, tính tổng $S = \\sum_{n=0}^{\\infty} \\frac{(-1)^n}{(n + 1)^2}$.',
        sol:
          'Hàm $f(x) = x^2$ chẵn trên $[-\\pi; \\pi]$ nên $b_n = 0$:\n' +
          '• $a_0 = \\frac{2}{\\pi}\\int_0^\\pi x^2\\,dx = \\frac{2\\pi^2}{3} \\Rightarrow \\frac{a_0}{2} = \\frac{\\pi^2}{3}$.\n' +
          '• $a_n = \\frac{2}{\\pi}\\int_0^\\pi x^2\\cos nx\\,dx = \\frac{4(-1)^n}{n^2}$ ($n \\ge 1$).\n' +
          'Khai triển: $x^2 = \\frac{\\pi^2}{3} + 4\\sum_{m=1}^{\\infty} \\frac{(-1)^m}{m^2}\\cos mx$ (đúng tại mọi $x \\in [-\\pi; \\pi]$).\n' +
          'Thay $x = 0$: $0 = \\frac{\\pi^2}{3} + 4\\sum_{m=1}^{\\infty} \\frac{(-1)^m}{m^2} \\Rightarrow \\sum_{m=1}^{\\infty} \\frac{(-1)^{m-1}}{m^2} = \\frac{\\pi^2}{12}$.\n' +
          'Đổi chỉ số $n = m - 1$: $S = \\sum_{n=0}^{\\infty} \\frac{(-1)^n}{(n + 1)^2} = \\frac{\\pi^2}{12}$.',
      },
    ],
  },
  {
    id: 'ck213-n1',
    name: 'CK 2021.3 · NN1',
    sub: 'MI1131 · 8 câu · 90 phút',
    durationMin: 90,
    recommendedDay: 'Tự luyện',
    questions: [
      {
        num: 'Câu 1',
        pts: 2.0,
        hard: false,
        prompt:
          'Xét sự hội tụ, phân kỳ:\na) $\\sum_{n=4}^{\\infty} \\frac{1}{n^3 + n^2\\sin n}$\nb) $\\sum_{n=4}^{\\infty} \\left(\\frac{2n+1}{n+2}\\right)^{2n}$',
        sol:
          'a) Có $n + \\sin n > 3$ ($n\\ge 4$) $\\Rightarrow a_n < \\frac{1}{n^2}$ HT $\\Rightarrow$ **hội tụ** (TCSS 1).\n' +
          'b) Cauchy: $\\lim \\sqrt[n]{a_n} = \\lim \\left(\\frac{2n+1}{n+2}\\right)^2 = 4 > 1 \\Rightarrow$ **phân kỳ**.',
      },
      {
        num: 'Câu 2',
        pts: 1.0,
        hard: false,
        prompt: 'Tìm miền hội tụ của $\\sum_{n=1}^{\\infty} \\frac{(-1)^n (x-3x^2)^{2n}}{n^2+n}$.',
        sol: 'Đặt $y = (x-3x^2)^2 \\ge 0$. $R = 1$. Tại $y=1$, HT theo Leibniz. Giải $0 \\le (x-3x^2)^2 \\le 1 \\Rightarrow \\frac{1-\\sqrt{13}}{6} \\le x \\le \\frac{1+\\sqrt{13}}{6}$.',
      },
      {
        num: 'Câu 3',
        pts: 2.0,
        hard: false,
        prompt: 'Giải các PTVP:\na) $2xy\\,dx + (x^2 - 9y^2)\\,dy = 0$\nb) $y\'\' - 4y\' + 4y = 2e^{2x}$',
        sol:
          'a) $y=0$ là nghiệm; với $y\\ne 0$ đảo biến $x(y)$, đặt $u=x^2 \\Rightarrow u\' + u/y = 9y \\Rightarrow x^2 = \\frac{C + 3y^3}{y}$.\n' +
          'b) Nghiệm kép $k=2$, đặt $Y = Ax^2 e^{2x} \\Rightarrow A=1$. Nghiệm: $y = (C_1 + C_2 x + x^2)e^{2x}$.',
      },
      {
        num: 'Câu 4',
        pts: 1.0,
        hard: false,
        prompt: 'Dùng Laplace giải: $x^{(4)} + 2x\'\' + x = -2$, $x(0)=x\'(0)=x\'\'(0)=x\'\'\'(0)=0$.',
        sol: '$F(s) = \\frac{-2}{s(s^2+1)^2} = -\\frac{2}{s} + \\frac{2s}{s^2+1} + \\frac{2s}{(s^2+1)^2} \\Rightarrow x(t) = -2 + 2\\cos t + t\\sin t$.',
      },
      {
        num: 'Câu 5',
        pts: 1.0,
        hard: false,
        prompt: 'Tính $\\mathcal{L}\\{f(t)\\}(s)$ với $f(t) = \\begin{cases} \\sin 2t, & 0 \\le t < \\pi \\\\ \\cos t, & t \\ge \\pi \\end{cases}$.',
        sol: '$F(s) = \\frac{2}{s^2+4}(1 - e^{-\\pi s}) - s\\frac{e^{-\\pi s}}{s^2+1}$ ($s > 0$).',
      },
      {
        num: 'Câu 6',
        pts: 1.0,
        hard: false,
        prompt: 'Khai triển Fourier hàm chẵn chu kỳ $2\\pi$, $f(x) = 3x - 3\\pi$ trên $[0, \\pi]$.',
        sol: '$f(x) = -\\frac{3\\pi}{2} - \\sum_{k=0}^{\\infty} \\frac{12}{\\pi(2k+1)^2}\\cos[(2k+1)x]$.',
      },
      {
        num: 'Câu 7',
        pts: 1.0,
        hard: true,
        prompt: 'Cho $(x^2+1)y\'\' + a(x)y\' - y = -1$, biết $y_1 = x+1, y_2 = 1$ là 2 nghiệm riêng. Tìm $a(x)$ và NTQ.',
        sol: 'Thay $y_1$ ra $a(x) = x$. Đặt $u = y-1$ về thuần nhất, Liouville cho $u_2 = -\\sqrt{x^2+1}$. NTQ: $y = C_1 x - C_2\\sqrt{x^2+1} + 1$.',
      },
      {
        num: 'Câu 8',
        pts: 1.0,
        hard: true,
        prompt: 'Cho $m, c, k, F_0 > 0$, $c^2 > mk$. Chứng minh mọi nghiệm của $my\'\' + 2cy\' + ky = 2F_0$ đều thỏa $\\lim_{x\\to+\\infty} y(x) = \\frac{2F_0}{k}$.',
        sol: 'Theo Viete, 2 nghiệm đặc trưng thực $\\lambda_1, \\lambda_2$ đều âm. Nghiệm riêng $Y = \\frac{2F_0}{k}$. Khi $x\\to+\\infty$, $C_1 e^{\\lambda_1 x} + C_2 e^{\\lambda_2 x} \\to 0 \\Rightarrow \\lim y(x) = \\frac{2F_0}{k}$.',
      },
    ],
  },
  {
    id: 'ck212-n1',
    name: 'CK 2021.2 · NN1',
    sub: 'MI1131 · 10 câu · 90 phút',
    durationMin: 90,
    recommendedDay: 'Tự luyện',
    questions: [
      {
        num: 'Câu 1',
        pts: 1.0,
        hard: false,
        prompt: 'Phát biểu tiêu chuẩn Cauchy cho chuỗi số dương và áp dụng xét $\\sum_{n=1}^{\\infty} \\left(1 - \\frac{1}{n}\\right)^{n^2}$.',
        sol: '$\\lim \\sqrt[n]{a_n} = \\lim (1 - 1/n)^n = 1/e < 1 \\Rightarrow$ **hội tụ**.',
      },
      {
        num: 'Câu 2',
        pts: 1.0,
        hard: false,
        prompt: 'Xét sự hội tụ của $\\sum_{n=1}^{\\infty} \\ln(1 + e^{-3n})$.',
        sol: '$a_n > 0$ và $a_n \\sim e^{-3n}$ ($q = e^{-3} < 1$) $\\Rightarrow$ **hội tụ** (TCSS 2).',
      },
      {
        num: 'Câu 3',
        pts: 1.0,
        hard: false,
        prompt: 'Xét sự hội tụ của $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{\\sqrt{2n+5}}$.',
        sol: '$b_n = \\frac{1}{\\sqrt{2n+5}} > 0$, giảm về $0 \\Rightarrow$ **hội tụ** theo Leibniz.',
      },
      {
        num: 'Câu 4',
        pts: 1.0,
        hard: false,
        prompt: 'Tìm miền hội tụ của $\\sum_{n=1}^{\\infty} \\frac{(\\cos x)^n}{n}$.',
        sol: 'Đặt $y = \\cos x$, $R=1$. $y=-1$ HT, $y=1$ PK $\\Rightarrow -1 \\le \\cos x < 1 \\iff x \\ne k2\\pi$ ($k \\in \\mathbb{Z}$).',
      },
      {
        num: 'Câu 5',
        pts: 1.0,
        hard: false,
        prompt: 'Giải PTVP $(e^{2y} + x)y\' = 1$.',
        sol: 'Đảo biến $x\'(y) - x = e^{2y} \\Rightarrow x = e^{2y} + Ce^y$.',
      },
      {
        num: 'Câu 6',
        pts: 1.0,
        hard: false,
        prompt: 'Giải PTVP $x\'(y) = e^y y \\sqrt{x^2 + 3}$.',
        sol: 'Phân ly: $\\frac{dx}{\\sqrt{x^2+3}} = ye^y\\,dy \\Rightarrow \\ln(x + \\sqrt{x^2+3}) = ye^y - e^y + C$.',
      },
      {
        num: 'Câu 7',
        pts: 1.0,
        hard: false,
        prompt: 'Giải hệ PTVP $\\begin{cases} x\'(t) = y - 5\\sin t \\\\ y\'(t) = 2x + y \\end{cases}$.',
        sol: 'Khử đưa về $x\'\' - x\' - 2x = 5\\sin t - 5\\cos t \\Rightarrow x = C_1 e^{2t} + C_2 e^{-t} + 2\\cos t - \\sin t$, $y = 2C_1 e^{2t} - C_2 e^{-t} + 3\\sin t - \\cos t$.',
      },
      {
        num: 'Câu 8',
        pts: 1.0,
        hard: false,
        prompt: 'Dùng định nghĩa tính biến đổi Laplace của $f(t) = e^{3t}$.',
        sol: '$\\int_0^{\\infty} e^{-(s-3)t}\\,dt = \\frac{1}{s-3}$ ($s > 3$).',
      },
      {
        num: 'Câu 9',
        pts: 1.0,
        hard: false,
        prompt: 'Dùng Laplace giải $x\'\' + x = f(t)$, $x(0)=x\'(0)=0$, với $f(t) = \\begin{cases} \\sin 2t, & 0 \\le t < 2\\pi \\\\ 0, & t \\ge 2\\pi \\end{cases}$.',
        sol: '$x(t) = \\frac{2}{3}\\sin t - \\frac{1}{3}\\sin 2t - u(t-2\\pi)\\left(\\frac{2}{3}\\sin t - \\frac{1}{3}\\sin 2t\\right)$.',
      },
      {
        num: 'Câu 10',
        pts: 1.0,
        hard: true,
        prompt: 'Tìm điều kiện của $m \\in \\mathbb{R}$ để mọi nghiệm của $y\'\' + my\' + y = 0$ đều thỏa $\\lim_{x\\to+\\infty} y(x) = 0$.',
        sol: 'PTĐT $\\lambda^2 + m\\lambda + 1 = 0$. Xét cả 3 trường hợp ($m > 2$, $m = 2$, $0 < m < 2$) đều cho phần thực âm; $m \\le 0$ không tắt dần. Kết quả: **$m > 0$**.',
      },
    ],
  },
  {
    id: 'ck212-d3',
    name: 'CK 2021.2 · NN1 · Đề 3',
    sub: 'MI1131 · 10 câu × 1đ · Luyện tốc độ 7–8đ cực chuẩn',
    durationMin: 90,
    recommendedDay: 'Ngày 10',
    questions: [
      {
        num: 'Câu 1',
        pts: 1.0,
        hard: false,
        prompt: 'Phát biểu điều kiện cần để chuỗi số hội tụ và áp dụng xét $\\sum_{n=1}^{\\infty} \\left(1 - \\frac{3}{n}\\right)^n$.',
        sol: 'Điều kiện cần: nếu $\\sum u_n$ hội tụ thì $\\lim_{n\\to\\infty} u_n = 0$.\nÁp dụng: $\\lim_{n\\to\\infty} \\left(1 - \\frac{3}{n}\\right)^n = e^{-3} \\ne 0 \\Rightarrow$ chuỗi **phân kỳ**.',
      },
      {
        num: 'Câu 2',
        pts: 1.0,
        hard: false,
        prompt: 'Xét sự hội tụ tuyệt đối, bán hội tụ hay phân kỳ của $\\sum_{n=1}^{\\infty} (-1)^n \\frac{\\sqrt{n}}{n + 1}$.',
        sol: '• Xét $\\sum |u_n|$: $\\frac{\\sqrt{n}}{n + 1} \\sim \\frac{1}{\\sqrt{n}}$, phân kỳ ($p = \\frac{1}{2} < 1$).\n• Xét Leibniz với $f(x) = \\frac{\\sqrt{x}}{x + 1}$: $f\'(x) = \\frac{1 - x}{2\\sqrt{x}(x + 1)^2} < 0$ với $x > 1$, và $\\lim f(x) = 0 \\Rightarrow$ hội tụ.\n**Kết luận:** Chuỗi **bán hội tụ**.',
      },
      {
        num: 'Câu 3',
        pts: 1.0,
        hard: false,
        prompt: 'Xét sự hội tụ của $\\sum_{n=2}^{\\infty} \\frac{\\ln n}{n^2 + 2}$.',
        sol: 'Chuỗi số dương. Do $\\lim_{n\\to\\infty} \\frac{\\ln n}{\\sqrt{n}} = 0$, với $n$ đủ lớn ta có $\\ln n < \\sqrt{n} \\Rightarrow 0 < \\frac{\\ln n}{n^2 + 2} < \\frac{1}{n^{3/2}}$.\nVì $\\sum \\frac{1}{n^{3/2}}$ hội tụ ($p = \\frac{3}{2} > 1$) nên theo TCSS 1, chuỗi **hội tụ**.',
      },
      {
        num: 'Câu 4',
        pts: 1.0,
        hard: false,
        prompt: 'Tìm miền hội tụ của $\\sum_{n=0}^{\\infty} \\frac{\\sqrt{n}}{n^2 + 2}(x - 1)^{3n}$.',
        sol: 'Đặt $t = (x - 1)^3$, $a_n = \\frac{\\sqrt{n}}{n^2 + 2}$. Tính $R = \\lim \\frac{a_n}{a_{n+1}} = 1$.\nTại $t = \\pm 1$: $|u_n| = \\frac{\\sqrt{n}}{n^2 + 2} \\sim \\frac{1}{n^{3/2}}$, hội tụ tuyệt đối ($p = \\frac{3}{2} > 1$).\nGiải $-1 \\le (x - 1)^3 \\le 1 \\iff -1 \\le x - 1 \\le 1 \\iff 0 \\le x \\le 2$.\n**Kết luận:** Miền hội tụ là $[0;\\, 2]$.',
      },
      {
        num: 'Câu 5',
        pts: 1.0,
        hard: false,
        prompt: 'Giải phương trình vi phân: $(xy^2 + 4x)\\,dx + (3y + x^2 y)\\,dy = 0$.',
        sol: 'Nhóm nhân tử: $x(y^2 + 4)\\,dx + y(x^2 + 3)\\,dy = 0$.\nVì $x^2 + 3 > 0$ và $y^2 + 4 > 0$ với mọi $x, y$, tách biến:\n$$\\frac{2x\\,dx}{x^2 + 3} + \\frac{2y\\,dy}{y^2 + 4} = 0 \\Rightarrow \\ln(x^2 + 3) + \\ln(y^2 + 4) = C_1 \\Rightarrow (x^2 + 3)(y^2 + 4) = C \\quad (C > 0).$$',
      },
      {
        num: 'Câu 6',
        pts: 1.0,
        hard: false,
        prompt: 'Giải phương trình vi phân: $y\'\' - 2y\' + 2y = 5\\cos x$.',
        sol: 'PTĐT $k^2 - 2k + 2 = 0 \\iff k = 1 \\pm i \\Rightarrow \\bar{y} = e^x(C_1\\cos x + C_2\\sin x)$.\nThử $Y = A\\cos x + B\\sin x$: $Y\' = -A\\sin x + B\\cos x$, $Y\'\' = -A\\cos x - B\\sin x$.\nThay vào: $(A - 2B)\\cos x + (B + 2A)\\sin x = 5\\cos x \\Rightarrow A = 1, B = -2$.\n**Kết luận:** $y = e^x(C_1\\cos x + C_2\\sin x) + \\cos x - 2\\sin x$.',
      },
      {
        num: 'Câu 7',
        pts: 1.0,
        hard: false,
        prompt: 'Giải hệ phương trình vi phân: $\\begin{cases} x\' = x + 3y \\\\ y\' = x - y \\end{cases}$.',
        sol: 'Từ phương trình thứ hai rút $x = y\' + y \\Rightarrow x\' = y\'\' + y\'$. Thay vào phương trình thứ nhất:\n$$y\'\' + y\' = (y\' + y) + 3y \\iff y\'\' - 4y = 0 \\Rightarrow y = C_1 e^{2t} + C_2 e^{-2t}.$$\nSuy ra $x = y\' + y = (2C_1 e^{2t} - 2C_2 e^{-2t}) + (C_1 e^{2t} + C_2 e^{-2t}) = 3C_1 e^{2t} - C_2 e^{-2t}$ (đổi dấu $C_2$ được $x = 3C_1 e^{2t} + C_2 e^{-2t}, y = C_1 e^{2t} - C_2 e^{-2t}$).',
      },
      {
        num: 'Câu 8',
        pts: 1.0,
        hard: false,
        prompt: 'Dùng định nghĩa, tính biến đổi Laplace của $f(t) = t + 1$.',
        sol: 'Với $s > 0$, tích phân từng phần:\n$$\\mathcal{L}\\{t + 1\\} = \\int_0^{+\\infty} (t + 1)e^{-st}\\,dt = \\left.-\\frac{t + 1}{s}e^{-st}\\right|_0^{+\\infty} + \\frac{1}{s}\\int_0^{+\\infty} e^{-st}\\,dt = \\frac{1}{s} + \\frac{1}{s^2} \\quad (s > 0).$$',
      },
      {
        num: 'Câu 9',
        pts: 1.0,
        hard: false,
        prompt:
          'Dùng Laplace giải: $x\'\' - 4x = f(t)$, $x(0) = x\'(0) = 0$, với $f(t) = \\begin{cases} 0, & 0 \\le t < \\frac{\\pi}{2} \\\\ \\cos t, & t \\ge \\frac{\\pi}{2} \\end{cases}$.',
        sol: 'Vì $\\cos t = -\\sin\\left(t - \\frac{\\pi}{2}\\right)$, viết $f(t) = -u\\left(t - \\frac{\\pi}{2}\\right)\\sin\\left(t - \\frac{\\pi}{2}\\right) \\Rightarrow F(s) = -\\frac{e^{-\\frac{\\pi}{2}s}}{s^2 + 1}$.\nDo đó $X(s) = -\\frac{e^{-\\frac{\\pi}{2}s}}{(s^2 - 4)(s^2 + 1)} = -\\frac{1}{5}e^{-\\frac{\\pi}{2}s}\\left(\\frac{1}{s^2 - 4} - \\frac{1}{s^2 + 1}\\right)$.\nLấy Laplace ngược: $x(t) = -\\frac{1}{5}u\\left(t - \\frac{\\pi}{2}\\right)\\left[\\frac{1}{2}\\sinh(2t - \\pi) - \\sin\\left(t - \\frac{\\pi}{2}\\right)\\right] = -\\frac{1}{5}u\\left(t - \\frac{\\pi}{2}\\right)\\left[\\frac{1}{2}\\sinh(2t - \\pi) + \\cos t\\right]$.',
      },
      {
        num: 'Câu 10',
        pts: 1.0,
        hard: true,
        prompt: 'Tìm $m \\in \\mathbb{R}$ để mọi nghiệm của phương trình $y\'\' + 2my\' + 4y = 0$ đều tuần hoàn trên $\\mathbb{R}$.',
        sol: 'PTĐT $k^2 + 2mk + 4 = 0$, $\\Delta\' = m^2 - 4$.\n• $|m| > 2$: nghiệm thực $k_{1,2} = -m \\pm \\sqrt{m^2 - 4} \\ne 0$ (chỉ có hàm mũ, không tuần hoàn).\n• $|m| = 2$: nghiệm kép $k = \\mp 2$ (không tuần hoàn).\n• $|m| < 2$: nghiệm phức $k = -m \\pm i\\sqrt{4 - m^2}$, nghiệm $y = e^{-mx}(C_1\\cos\\omega x + C_2\\sin\\omega x)$ tuần hoàn $\\iff$ không có nhân tử suy giảm/tăng trưởng $e^{-mx}$, tức $m = 0$.\n**Kết luận:** $m = 0$.',
      },
    ],
  },
  {
    id: 'ck173-d1',
    name: 'CK 2017.3 · NN1 · Đề 1',
    sub: 'MI1131 · Đề kinh điển · 100% dạng ăn chắc điểm B',
    durationMin: 90,
    recommendedDay: 'Ngày 10',
    questions: [
      {
        num: 'Câu 1',
        pts: 2.0,
        hard: false,
        prompt:
          'Xét sự hội tụ của các chuỗi số dương sau:\na) $\\sum_{n=1}^{\\infty} \\frac{n\\sin^2(n + 1)}{1 + n^3}$ (1.0đ)\nb) $\\sum_{n=0}^{\\infty} \\frac{1}{2^n}(\\arctan\\sqrt{n + 1})^n$ (1.0đ)',
        sol:
          '**a)** Vì $0 \\le \\sin^2(n + 1) \\le 1$, ta có $0 \\le u_n \\le \\frac{n}{1 + n^3} < \\frac{1}{n^2}$.\nChuỗi Riemann $\\sum \\frac{1}{n^2}$ hội tụ ($p = 2 > 1$) $\\Rightarrow$ chuỗi **hội tụ** (TCSS 1).\n\n' +
          '**b)** Áp dụng tiêu chuẩn Cauchy:\n$$\\lim_{n\\to\\infty} \\sqrt[n]{u_n} = \\lim_{n\\to\\infty} \\frac{\\arctan\\sqrt{n + 1}}{2} = \\frac{\\pi/2}{2} = \\frac{\\pi}{4} < 1.$$\nVậy chuỗi **hội tụ**.',
      },
      {
        num: 'Câu 2',
        pts: 1.5,
        hard: false,
        prompt: 'Tìm miền hội tụ của chuỗi lũy thừa: $\\sum_{n=0}^{\\infty} \\frac{(2x - 1)^{n+1}}{5^n \\sqrt{n + 1}}$.',
        sol:
          '**Bước 1:** Đặt $t = 2x - 1$, $a_n = \\frac{1}{5^n\\sqrt{n + 1}}$. Bán kính hội tụ:\n$$R = \\lim_{n\\to\\infty} \\frac{a_n}{a_{n+1}} = 5\\lim_{n\\to\\infty}\\sqrt{\\frac{n + 2}{n + 1}} = 5.$$\n' +
          '**Bước 2 (Xét đầu mút $t = \\pm 5$):**\n• Tại $t = 5$: chuỗi là $5\\sum_{n=0}^{\\infty} \\frac{1}{\\sqrt{n + 1}}$ (phân kỳ, $p = \\frac{1}{2} < 1$).\n• Tại $t = -5$: chuỗi là $-5\\sum_{n=0}^{\\infty} \\frac{(-1)^n}{\\sqrt{n + 1}}$ (hội tụ theo Leibniz).\n' +
          '**Bước 3:** $-5 \\le 2x - 1 < 5 \\iff -2 \\le x < 3$.\n**Kết luận:** Miền hội tụ là $[-2;\\, 3)$.',
      },
      {
        num: 'Câu 3',
        pts: 2.5,
        hard: false,
        prompt:
          'Giải các phương trình vi phân sau:\na) $y\' - 2y\\tan x = y^2\\sin^2 x$ (1.25đ)\nb) $y\'\' - 3y\' + 2y = e^x + 10\\cos x$ (1.25đ)',
        sol:
          '**a)** Phương trình Bernoulli ($\\alpha = 2$). Nhận xét $y \\equiv 0$ là một nghiệm.\nVới $y \\ne 0$, chia hai vế cho $y^2$ và đặt $z = \\frac{1}{y} \\Rightarrow z\' = -\\frac{y\'}{y^2}$:\n$$z\' + 2z\\tan x = -\\sin^2 x.$$\nThừa số tích phân $\\mu(x) = e^{\\int 2\\tan x\\,dx} = e^{-2\\ln|\\cos x|} = \\frac{1}{\\cos^2 x}$. Nhân hai vế với $\\frac{1}{\\cos^2 x}$:\n$$\\left(\\frac{z}{\\cos^2 x}\\right)\' = -\\tan^2 x = 1 - \\frac{1}{\\cos^2 x} \\Rightarrow \\frac{z}{\\cos^2 x} = x - \\tan x + C.$$\nVậy $y = \\frac{1}{\\cos^2 x(x - \\tan x + C)}$ (kèm nghiệm $y \\equiv 0$).\n\n' +
          '**b)** PTĐT $k^2 - 3k + 2 = 0 \\iff k = 1, k = 2 \\Rightarrow \\bar{y} = C_1 e^x + C_2 e^{2x}$.\nDùng chồng chất $Y = Y_1 + Y_2$:\n• Ứng với $e^x$ (trùng nghiệm đơn $k = 1$): thử $Y_1 = Axe^x \\Rightarrow -Ae^x = e^x \\Rightarrow A = -1 \\Rightarrow Y_1 = -xe^x$.\n• Ứng với $10\\cos x$: thử $Y_2 = B\\cos x + D\\sin x \\Rightarrow (B - 3D)\\cos x + (D + 3B)\\sin x = 10\\cos x \\Rightarrow B = 1, D = -3$.\n**Kết luận:** $y = C_1 e^x + C_2 e^{2x} - xe^x + \\cos x - 3\\sin x$.',
      },
      {
        num: 'Câu 4',
        pts: 1.0,
        hard: false,
        prompt: 'Tìm thừa số tích phân $F(x)$ của phương trình $(3xe^y + 2y)\\,dx + (x^2 e^y + x)\\,dy = 0$ rồi giải phương trình.',
        sol:
          'Đặt $P = 3xe^y + 2y$, $Q = x^2 e^y + x$. Ta có $P\'_y = 3xe^y + 2$, $Q\'_x = 2xe^y + 1$.\n' +
          'Tính $\\frac{P\'_y - Q\'_x}{Q} = \\frac{xe^y + 1}{x(xe^y + 1)} = \\frac{1}{x}$ (chỉ phụ thuộc $x$).\n' +
          'Thừa số tích phân: $F(x) = e^{\\int \\frac{1}{x}\\,dx} = x$ ($x \\ne 0$).\n' +
          'Nhân phương trình với $x$: $(3x^2 e^y + 2xy)\\,dx + (x^3 e^y + x^2)\\,dy = 0 \\iff d(x^3 e^y + x^2 y) = 0$.\n' +
          '**Kết luận:** $F(x) = x$, tích phân tổng quát $x^3 e^y + x^2 y = C$.',
      },
      {
        num: 'Câu 5',
        pts: 1.0,
        hard: false,
        prompt: 'Tìm biến đổi Laplace ngược: $\\mathcal{L}^{-1}\\left\\{\\frac{1}{s(s - 1)^2}\\right\\}$.',
        sol:
          'Phân tích phân thức đơn giản:\n$$\\frac{1}{s(s - 1)^2} = \\frac{A}{s} + \\frac{B}{s - 1} + \\frac{C}{(s - 1)^2}.$$\n' +
          'Che tay: $A = 1$, $C = 1$. Đồng nhất hệ số $s^2$: $A + B = 0 \\Rightarrow B = -1$.\n' +
          'Lấy Laplace ngược: $\\mathcal{L}^{-1}\\left\\{\\frac{1}{s} - \\frac{1}{s - 1} + \\frac{1}{(s - 1)^2}\\right\\} = 1 - e^t + te^t$.',
      },
      {
        num: 'Câu 6',
        pts: 1.0,
        hard: false,
        prompt: 'Khai triển Maclaurin hàm số $f(x) = \\frac{1 + x}{(1 - x)^2}$ và nêu miền hội tụ.',
        sol:
          'Tách phân thức: $\\frac{1 + x}{(1 - x)^2} = \\frac{2 - (1 - x)}{(1 - x)^2} = \\frac{2}{(1 - x)^2} - \\frac{1}{1 - x}$.\n' +
          'Với $|x| < 1$: $\\frac{1}{1 - x} = \\sum_{n=0}^{\\infty} x^n$ và đạo hàm được $\\frac{1}{(1 - x)^2} = \\sum_{n=0}^{\\infty} (n + 1)x^n$.\n' +
          'Vậy $f(x) = \\sum_{n=0}^{\\infty} [2(n + 1) - 1]x^n = \\sum_{n=0}^{\\infty} (2n + 1)x^n$, miền hội tụ $(-1;\\, 1)$.',
      },
      {
        num: 'Câu 7',
        pts: 1.0,
        hard: false,
        prompt:
          'Dùng Laplace giải bài toán:\n$$y\'\' + 4y = f(t), \\quad y(0) = 0,\\ y\'(0) = 3, \\quad f(t) = \\begin{cases} 3\\sin t, & 0 \\le t < \\pi \\\\ -3\\sin t, & t \\ge \\pi \\end{cases}.$$',
        sol:
          'Viết qua Heaviside (lưu ý $-\\sin t = \\sin(t - \\pi)$): $f(t) = 3\\sin t - 6u(t - \\pi)\\sin t = 3\\sin t + 6u(t - \\pi)\\sin(t - \\pi)$.\n' +
          'Biến đổi Laplace: $(s^2 + 4)Y(s) - 3 = \\frac{3 + 6e^{-\\pi s}}{s^2 + 1}$.\n' +
          'Phân tích: $\\frac{3}{(s^2 + 1)(s^2 + 4)} = \\frac{1}{s^2 + 1} - \\frac{1}{s^2 + 4}$ nên:\n' +
          '$$Y(s) = \\frac{3}{s^2 + 4} + (1 + 2e^{-\\pi s})\\left(\\frac{1}{s^2 + 1} - \\frac{1}{s^2 + 4}\\right) = \\frac{1}{s^2 + 1} + \\frac{2}{s^2 + 4} + 2e^{-\\pi s}\\left(\\frac{1}{s^2 + 1} - \\frac{1}{s^2 + 4}\\right).$$\n' +
          'Lấy ngược: $y(t) = \\sin t + \\sin 2t + u(t - \\pi)[2\\sin(t - \\pi) - \\sin 2(t - \\pi)]$.\n' +
          'Viết từng nhánh: $y(t) = \\begin{cases} \\sin t + \\sin 2t, & 0 \\le t < \\pi \\\\ -\\sin t, & t \\ge \\pi \\end{cases}$.',
      },
    ],
  },
];
