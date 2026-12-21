import { ExamPaper } from '../types';

export const EXAMS: ExamPaper[] = [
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
];
