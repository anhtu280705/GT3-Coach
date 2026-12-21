import { Topic } from '../types';

export const TOPICS: Topic[] = [
  // ==================== CHƯƠNG 1: CHUỖI (6 DẠNG) ====================
  {
    id: 'c1-pos',
    chapter: 'Chương 1 · Chuỗi',
    short: '1.1 Chuỗi số dương',
    priority: 'core',
    tag: 'Chương 1 · 1.0đ chắc chắn',
    title: 'Chuỗi số dương & các tiêu chuẩn xét hội tụ',
    signs: 'Mọi số hạng $a_n > 0$ (với $n$ đủ lớn). Đề yêu cầu xét sự hội tụ hay phân kỳ của $\\sum a_n$.',
    formula:
      '**Điều kiện cần:** $\\sum a_n$ hội tụ $\\Rightarrow \\lim_{n\\to\\infty} a_n = 0$. Nếu $\\lim a_n \\ne 0 \\Rightarrow$ **phân kỳ**.\n' +
      '**Chuỗi Riemann:** $\\sum \\frac{1}{n^\\alpha}$ hội tụ $\\Leftrightarrow \\alpha > 1$ | **Cấp số nhân:** $\\sum q^n$ hội tụ $\\Leftrightarrow |q| < 1$.\n' +
      '**So sánh 1:** $0 < a_n \\le b_n$: $\\sum b_n$ HT $\\Rightarrow \\sum a_n$ HT; $\\sum a_n$ PK $\\Rightarrow \\sum b_n$ PK.\n' +
      '**So sánh 2:** $\\lim \\frac{a_n}{b_n} = K \\in (0;+\\infty) \\Rightarrow$ cùng HT hoặc cùng PK.\n' +
      '**D\'Alembert:** $D = \\lim \\frac{a_{n+1}}{a_n}$ ($D<1$: HT, $D>1$: PK, $D=1$: chưa kết luận).\n' +
      '**Cauchy:** $C = \\lim \\sqrt[n]{a_n}$ ($C<1$: HT, $C>1$: PK, $C=1$: chưa kết luận).\n' +
      '**Tích phân:** Nếu $f(x)$ liên tục, dương, giảm trên $[n_0;+\\infty)$, $f(n)=a_n$, thì $\\sum a_n$ cùng tính chất $\\int_{n_0}^{+\\infty} f(x)\\,dx$.',
    steps: [
      'Luôn liếc kiểm tra $\\lim_{n\\to\\infty} a_n$ có khác $0$ không (nếu khác $0$, kết luận phân kỳ theo điều kiện cần ngay).',
      'Chọn tiêu chuẩn theo dấu hiệu: có $n!, a^n \\to$ D\'Alembert; có $(\\dots)^n \\to$ Cauchy; đa thức/căn/$\\sin\\frac{1}{n}$/$\\tan\\frac{1}{n}$/$(e^{\\frac{1}{n}}-1) \\to$ VCB tương đương + So sánh 2; có $\\frac{1}{n(\\ln n)^\\alpha} \\to$ Tích phân.',
      'Ghi rõ $a_n > 0$ (chuỗi dương) và nêu rõ tên tiêu chuẩn khi kết luận.',
    ],
    traps:
      'Quên khẳng định chuỗi dương ($a_n > 0$) hay bị trừ 0.25đ. Khi thay VCB tương đương chỉ thay trong tích/thương khi $n \\to \\infty$, không thay trực tiếp trong hiệu bị triệt tiêu (cần dùng khai triển Maclaurin). Nếu $D=1$ hoặc $C=1$, tuyệt đối không kết luận.',
    example:
      '**Ví dụ (Đề CK 2023.2 NN2):** Xét $\\sum_{n=1}^{\\infty} \\frac{\\tan(5/n)}{\\sqrt{n+1}}$.\n' +
      'Có $a_n > 0$ ($\\forall n \\ge 1$). Khi $n \\to \\infty$: $\\tan(5/n) \\sim \\frac{5}{n}$ nên\n' +
      '$$a_n = \\frac{\\tan(5/n)}{\\sqrt{n+1}} \\sim \\frac{5}{n\\sqrt{n}} = \\frac{5}{n^{3/2}}$$\n' +
      'Vì $\\sum \\frac{5}{n^{3/2}}$ hội tụ ($\\alpha = 3/2 > 1$), theo TCSS 2 chuỗi đã cho **hội tụ**.',
    quizzes: [
      {
        q: 'Chuỗi $\\sum_{n=1}^{\\infty} \\frac{6^n - 2^n}{5^n + 3^n}$ có tính chất gì?',
        opts: ['Hội tụ theo D\'Alembert', 'Phân kỳ vì vi phạm điều kiện cần', 'Hội tụ theo So sánh 2', 'Phân kỳ theo tích phân'],
        ans: 1,
        exp: 'Ta có $\\lim_{n\\to\\infty} a_n = \\lim (6/5)^n = +\\infty \\ne 0$, vi phạm điều kiện cần nên chuỗi phân kỳ ngay.',
      },
      {
        q: 'Khi tính được giới hạn D\'Alembert $D = \\lim \\frac{a_{n+1}}{a_n} = 1$, ta kết luận gì?',
        opts: ['Chuỗi hội tụ', 'Chuỗi phân kỳ', 'Chưa kết luận được, phải dùng tiêu chuẩn khác', 'Chuỗi bán hội tụ'],
        ans: 2,
        exp: 'Với $D = 1$ (hoặc Cauchy $C = 1$), tiêu chuẩn không cho kết luận. Ví dụ $\\sum 1/n$ và $\\sum 1/n^2$ đều có $D=1$.',
      },
      {
        q: 'Để xét $\\sum_{n=2}^{\\infty} \\frac{1}{n\\sqrt[5]{(\\ln n)^4}}$, nên chọn tiêu chuẩn nào nhanh nhất?',
        opts: ['D\'Alembert', 'Cauchy', 'Tích phân', 'Điều kiện cần'],
        ans: 2,
        exp: 'Có dạng $\\frac{1}{n(\\ln n)^p}$ nên dùng tiêu chuẩn tích phân, đặt $u = \\ln x$ tính $\\int_2^{\\infty} \\frac{du}{u^{4/5}} = +\\infty$ (PK).',
      },
    ],
    exercises: [
      {
        title: 'Bài 1 · Đề CK 2023.2 NN1 Kíp 2',
        body: 'Xét sự hội tụ của $\\sum_{n=1}^{\\infty} \\frac{(n+1)^2}{2^n + n}$.',
        hint: 'Đánh giá $a_n < \\frac{(n+1)^2}{2^n} = b_n$, rồi dùng D\'Alembert cho $\\sum b_n$.',
        sol: 'Có $0 < a_n < \\frac{(n+1)^2}{2^n} = b_n$. Dùng D\'Alembert: $\\lim \\frac{b_{n+1}}{b_n} = \\frac{1}{2} < 1 \\Rightarrow \\sum b_n$ HT. Theo TCSS 1, chuỗi ban đầu **hội tụ**.',
      },
      {
        title: 'Bài 2 · Đề CK 2021.2',
        body: 'Xét sự hội tụ của $\\sum_{n=1}^{\\infty} \\left(1 - \\frac{1}{n}\\right)^{n^2}$.',
        hint: 'Biểu thức có mũ $n^2$, lấy căn bậc $n$ (tiêu chuẩn Cauchy).',
        sol: '$\\lim_{n\\to\\infty} \\sqrt[n]{a_n} = \\lim \\left(1 - \\frac{1}{n}\\right)^n = e^{-1} = \\frac{1}{e} < 1$. Theo tiêu chuẩn Cauchy, chuỗi **hội tụ**.',
      },
    ],
  },
  {
    id: 'c1-alt',
    chapter: 'Chương 1 · Chuỗi',
    short: '1.2 Đan dấu & HTTĐ / BHT',
    priority: 'core',
    tag: 'Chương 1 · 1.0đ hay ra Câu 1b',
    title: 'Chuỗi dấu bất kỳ, HTTĐ, Bán hội tụ & Phép nhân chuỗi',
    signs: 'Chuỗi có dạng $\\sum (-1)^n b_n$ ($b_n > 0$), $\\cos(n\\pi)$, hoặc chứa $\\cos n, \\sin n$ (đổi dấu bất kỳ).',
    formula:
      '**Hội tụ tuyệt đối (HTTĐ):** $\\sum |a_n|$ hội tụ $\\Rightarrow \\sum a_n$ hội tụ.\n' +
      '**Bán hội tụ (BHT):** $\\sum a_n$ hội tụ nhưng $\\sum |a_n|$ phân kỳ.\n' +
      '**Tiêu chuẩn Leibniz** (cho $\\sum (-1)^{n-1} b_n$, $b_n > 0$): Nếu $\\{b_n\\}$ **giảm** và $\\lim_{n\\to\\infty} b_n = 0$ thì chuỗi hội tụ và $|S| \\le b_1$.\n' +
      '**D\'Alembert / Cauchy mở rộng:** Xét $\\lim |a_{n+1}/a_n| = L$ (hoặc $\\lim \\sqrt[n]{|a_n|} = L$): $L<1 \\Rightarrow$ HTTĐ; $L>1 \\Rightarrow$ cả hai PK.\n' +
      '**Phép nhân chuỗi (Cauchy product):** Nếu $\\sum a_n = A$ và $\\sum b_n = B$ đều HTTĐ thì $\\sum c_n = A\\cdot B$ với $c_n = \\sum_{k=1}^n a_k b_{n+1-k}$.',
    steps: [
      'Luôn xét chuỗi trị tuyệt đối $\\sum |a_n|$ trước (quy về chuỗi dương dạng 1.1).',
      'Nếu $\\sum |a_n|$ hội tụ $\\Rightarrow$ kết luận **hội tụ tuyệt đối** và dừng luôn.',
      'Nếu $\\sum |a_n|$ phân kỳ và là chuỗi đan dấu: chứng minh đủ 3 ý Leibniz ($b_n > 0$, $b_n$ đơn điệu giảm qua $b_{n+1}<b_n$ hoặc $f\'(x)<0$, và $\\lim b_n = 0$).',
      'Thỏa Leibniz $\\Rightarrow$ **bán hội tụ**. Nếu $\\lim b_n \\ne 0 \\Rightarrow$ **phân kỳ**.',
    ],
    traps:
      'Quên chứng minh dãy $b_n$ **đơn điệu giảm** bị trừ 0.25–0.5đ. Khi đề cho $\\cos(n\\pi)$ nhớ đổi thành $(-1)^n$. Với chuỗi chứa $\\ln\\left(1+\\frac{(-1)^n}{n^p}\\right)$ cần khai triển Maclaurin đến bậc làm rõ dấu (như Đề CK 2023.2 Kíp 2).',
    example:
      '**Ví dụ (Đề CK 2023.2 NN1 Kíp 1):** Xét $\\sum_{n=1}^{\\infty} \\frac{(-4)^n (9n^3+n^2)}{(5n+2)!}$.\n' +
      'Dùng D\'Alembert mở rộng:\n' +
      '$$\\lim_{n\\to\\infty}\\left|\\frac{a_{n+1}}{a_n}\\right| = \\lim \\frac{4}{(5n+7)\\cdots(5n+3)}\\cdot\\frac{9(n+1)^3+(n+1)^2}{9n^3+n^2} = 0 < 1$$\n' +
      'Vậy chuỗi **hội tụ tuyệt đối**.',
    quizzes: [
      {
        q: 'Chuỗi $\\sum_{n=1}^{\\infty} \\frac{(-1)^{n-1}}{n^2 + 1}$ có tính chất gì?',
        opts: ['Hội tụ tuyệt đối', 'Bán hội tụ', 'Phân kỳ', 'Không kết luận được'],
        ans: 0,
        exp: 'Có $|a_n| = \\frac{1}{n^2+1} < \\frac{1}{n^2}$ và $\\sum \\frac{1}{n^2}$ HT ($\\alpha = 2 > 1$), nên chuỗi gốc **hội tụ tuyệt đối**.',
      },
      {
        q: 'Điều kiện nào KHÔNG thuộc tiêu chuẩn Leibniz cho $\\sum (-1)^n b_n$?',
        opts: ['$b_n > 0$ với $n$ đủ lớn', '$b_n$ là dãy giảm', '$\\lim_{n\\to\\infty} b_n = 0$', '$\\sum b_n$ hội tụ'],
        ans: 3,
        exp: 'Leibniz không cần $\\sum b_n$ hội tụ (nếu $\\sum b_n$ hội tụ thì đã là HTTĐ). Ví dụ $\\sum \\frac{(-1)^n}{n}$ vẫn hội tụ.',
      },
    ],
    exercises: [
      {
        title: 'Bài 1 · Đề CK 2022.2 NN1',
        body: 'Xét sự hội tụ của $\\sum_{n=1}^{\\infty} (-1)^{n-1} \\frac{\\ln(2n)}{\\sqrt{3n}}$.',
        hint: 'Xét $f(x) = \\frac{\\ln(2x)}{\\sqrt{3x}}$, tính $f\'(x)$ để chứng minh giảm với $x \\ge 4$, dùng L\'Hôpital tính $\\lim$.',
        sol: '$f\'(x) = \\frac{2-\\ln(2x)}{2\\sqrt{3}x^{3/2}} < 0$ khi $2x > e^2 \\approx 7.39$ ($n \\ge 4$). L\'Hôpital: $\\lim \\frac{2/x}{3/(2\\sqrt{3x})} = 0$. Chuỗi **hội tụ** (và là **bán hội tụ** vì $\\frac{\\ln 2n}{\\sqrt{3n}} > \\frac{1}{\\sqrt{3n}}$).',
      },
      {
        title: 'Bài 2 · Đề Thi thử 2024.2 NN2',
        body: 'Xét HTTĐ hay BHT của $\\sum_{n=2}^{\\infty} \\frac{(-1)^n}{n + \\sin n}$.',
        hint: 'Xét $\\sum |a_n|$ so sánh với $\\sum 1/n$; xét chuỗi gốc theo Leibniz.',
        sol: '1) $|a_n| = \\frac{1}{n+\\sin n} \\sim \\frac{1}{n} \\Rightarrow \\sum |a_n|$ PK. 2) $b_n = \\frac{1}{n+\\sin n} > 0$, $\\lim b_n = 0$, giảm vì $n+1+\\sin(n+1) - (n+\\sin n) = 1 + 2\\cos(n+\\frac{1}{2})\\sin\\frac{1}{2} > 1 - 2\\sin\\frac{1}{2} > 0$. Vậy chuỗi **bán hội tụ**.',
      },
    ],
  },
  {
    id: 'c1-func',
    chapter: 'Chương 1 · Chuỗi',
    short: '1.3 Chuỗi hàm & Hội tụ đều',
    priority: 'medium',
    tag: 'Chương 1 · Đầy đủ giáo trình',
    title: 'Chuỗi hàm số & Hội tụ đều',
    signs: 'Chuỗi dạng $\\sum_{n=1}^{\\infty} u_n(x)$ hỏi xét hội tụ đều trên tập $X$, hoặc dùng tính chất liên tục, khả tích, khả vi.',
    formula:
      '**Tiêu chuẩn Weierstrass (hay dùng nhất):** Nếu $|u_n(x)| \\le a_n\\ (\\forall x\\in X)$ và $\\sum a_n$ hội tụ thì $\\sum u_n(x)$ hội tụ **tuyệt đối và đều** trên $X$.\n' +
      '**Tiêu chuẩn Cauchy:** $\\forall \\varepsilon > 0,\\ \\exists N(\\varepsilon)$ (không phụ thuộc $x$) sao cho $\\forall p > q > N: |S_p(x) - S_q(x)| < \\varepsilon,\\ \\forall x \\in X$.\n' +
      '**Tiêu chuẩn Dirichlet:** Nếu $u_n(x) = a_n(x)b_n(x)$ với $\\left|\\sum_{k=1}^n a_k(x)\\right| \\le c\\ (\\forall n, x\\in X)$ và $b_n(x)$ đơn điệu giảm dần về $0$ đều trên $X$ thì hội tụ đều trên $X$.\n' +
      '**Tính chất khi hội tụ đều:**\n' +
      '• Liên tục: $u_n$ liên tục $\\Rightarrow S(x)$ liên tục ($\\lim_{x\\to x_0} \\sum u_n = \\sum \\lim_{x\\to x_0} u_n$).\n' +
      '• Khả tích: $\\int_a^b \\left(\\sum u_n(x)\\right)dx = \\sum \\int_a^b u_n(x)\\,dx$.\n' +
      '• Khả vi: $\\sum u_n$ HT về $S(x)$ và $\\sum u\'_n(x)$ **HT đều** trên $(a,b) \\Rightarrow S\'(x) = \\sum u\'_n(x)$.',
    steps: [
      'Để chứng minh hội tụ đều: ưu tiên chặn trên $|u_n(x)| \\le a_n$ với $\\sum a_n$ hội tụ (Weierstrass).',
      'Để chứng minh KHÔNG hội tụ đều: dùng phủ định tiêu chuẩn Cauchy — chọn $x_n$ phụ thuộc $n$ sao cho $|u_{n+1}(x_n)| \\ge \\varepsilon_0 > 0$.',
      'Khi muốn lấy tích phân hoặc đạo hàm từng số hạng, cần nêu rõ chuỗi hội tụ đều trên đoạn $[a,b]$ đang xét.',
    ],
    traps:
      'Với tính khả vi, **phải kiểm tra chuỗi đạo hàm $\\sum u\'_n(x)$ hội tụ đều**, không phải chỉ chuỗi gốc $\\sum u_n(x)$. Weierstrass chỉ là điều kiện đủ — không tìm được $a_n$ chặn trên chưa hẳn là không hội tụ đều.',
    example:
      '**Ví dụ (Ví dụ 1.17 - CLB HTHT):** Chứng minh $\\sum_{n=1}^{\\infty} \\frac{\\sin nx}{2^n}$ hội tụ đều trên $\\mathbb{R}$.\n' +
      'Ta có $\\left|\\frac{\\sin nx}{2^n}\\right| \\le \\frac{1}{2^n}$ với $\\forall x \\in \\mathbb{R}, n \\ge 1$.\n' +
      'Mà chuỗi số $\\sum_{n=1}^{\\infty} \\frac{1}{2^n}$ hội tụ (cấp số nhân $q = 1/2 < 1$). Theo tiêu chuẩn Weierstrass, chuỗi **hội tụ tuyệt đối và đều trên $\\mathbb{R}$**.',
    quizzes: [
      {
        q: 'Để chứng minh $\\sum_{n=1}^{\\infty} \\frac{\\cos(nx)}{n^2 + x^2}$ hội tụ đều trên $\\mathbb{R}$, dùng tiêu chuẩn nào?',
        opts: ['Weierstrass với $a_n = \\frac{1}{n^2}$', 'D\'Alembert', 'Tích phân', 'Leibniz'],
        ans: 0,
        exp: 'Vì $\\left|\\frac{\\cos(nx)}{n^2+x^2}\\right| \\le \\frac{1}{n^2}$ với mọi $x\\in\\mathbb{R}$ và $\\sum \\frac{1}{n^2}$ hội tụ ($\\alpha = 2 > 1$).',
      },
      {
        q: 'Khi nào được phép lấy đạo hàm từng số hạng: $\\left(\\sum u_n(x)\\right)\' = \\sum u\'_n(x)$ trên $(a,b)$?',
        opts: ['Chỉ cần $\\sum u_n(x)$ hội tụ điểm', 'Cần $\\sum u_n(x)$ hội tụ về $S(x)$ và $\\sum u\'_n(x)$ hội tụ đều trên $(a,b)$', 'Chỉ cần $u_n(x)$ liên tục', 'Luôn đúng với mọi chuỗi hàm'],
        ans: 1,
        exp: 'Định lý khả vi yêu cầu $u_n \\in C^1$, $\\sum u_n$ hội tụ về $S(x)$ và **chuỗi đạo hàm $\\sum u\'_n$ hội tụ đều** trên $(a,b)$.',
      },
    ],
    exercises: [
      {
        title: 'Bài 1 · Ví dụ 1.16 (CLB HTHT)',
        body: 'Chứng minh chuỗi $\\sum_{n=1}^{\\infty} \\frac{x^n}{n!}$ không hội tụ đều trên $(0; +\\infty)$.',
        hint: 'Dùng phủ định Cauchy: chọn $m = n+1$ và $x_n = \\sqrt[n]{n!/2}$ (hoặc $x_n$ sao cho $u_{n+1}(x_n) = 1/2$).',
        sol: 'Chọn $\\varepsilon = 1/4$. Với mọi $n_0$, chọn $m = n+1 > n > n_0$ và $x_n = \\sqrt[n+1]{(n+1)!/2} > 0$. Khi đó $|S_m(x_n) - S_n(x_n)| = \\frac{x_n^{n+1}}{(n+1)!} = \\frac{1}{2} > \\frac{1}{4}$. Vi phạm tiêu chuẩn Cauchy nên chuỗi **không hội tụ đều** trên $(0;+\\infty)$.',
      },
      {
        title: 'Bài 2 · Ví dụ 1.18 (CLB HTHT)',
        body: 'Dùng tính khả tích của chuỗi hội tụ đều, tìm tổng $H(x) = \\sum_{n=1}^{\\infty} n x^{n-1}$ với $|x| < 1/2$.',
        hint: 'Tích phân từng số hạng $\\int_0^x H(t)\\,dt = \\sum_{n=1}^{\\infty} x^n = \\frac{x}{1-x}$, sau đó lấy đạo hàm.',
        sol: '$H$ hội tụ đều trên $[-1/2; 1/2]$ (Weierstrass). $\\int_0^x H(t)\\,dt = \\sum_{n=1}^{\\infty} x^n = \\frac{1}{1-x} - 1 = \\frac{x}{1-x}$. Đạo hàm hai vế: $H(x) = \\frac{1}{(1-x)^2}$.',
      },
    ],
  },
  {
    id: 'c1-pow',
    chapter: 'Chương 1 · Chuỗi',
    short: '1.4 Chuỗi lũy thừa',
    priority: 'core',
    tag: 'Chương 1 · 1.0đ chắc chắn (Câu 2)',
    title: 'Chuỗi lũy thừa: Bán kính, Miền hội tụ & Tính chất',
    signs: 'Chuỗi có dạng $\\sum a_n [g(x)]^n$, thường là $(x-x_0)^n$, $\\left(\\frac{ax+b}{cx+d}\\right)^n$ hoặc $(\\cos x)^n$.',
    formula:
      '**Định lý Abel:** Nếu $\\sum a_n x^n$ HT tại $x_0 \\ne 0$ thì HTTĐ tại mọi $|x| < |x_0|$.\n' +
      '**Bán kính hội tụ $R$:** Đặt $y = g(x)$ đưa về $\\sum a_n y^n$:\n' +
      '$$R = \\lim_{n\\to\\infty}\\left|\\frac{a_n}{a_{n+1}}\\right| \\quad \\text{hoặc} \\quad R = \\lim_{n\\to\\infty}\\frac{1}{\\sqrt[n]{|a_n|}}$$\n' +
      '• $R = 0$: chỉ HT tại $y = 0$. • $R = +\\infty$: HT với mọi $y \\in \\mathbb{R}$. • $0 < R < +\\infty$: HT với $y \\in (-R; R)$ và **xét thêm $y = \\pm R$**.\n' +
      '**Tính chất trên $(-R; R)$:** Hội tụ đều trên mọi $[a,b] \\subset (-R,R)$, liên tục, khả vi và khả tích từng số hạng.',
    steps: [
      'Đặt $y = g(x)$ (ghi ĐKXĐ nếu có mẫu số hoặc hàm đặc biệt), đưa về $\\sum a_n y^n$.',
      'Tìm bán kính $R$ (nhớ $a_n$ ở TỬ, $a_{n+1}$ ở MẪU để ra thẳng $R$).',
      'Kết luận khoảng hội tụ $-R < y < R$.',
      'Thay lần lượt $y = R$ và $y = -R$ vào chuỗi để xét hội tụ/phân kỳ của chuỗi số.',
      'Giải bất phương trình tìm $x$, giao với ĐKXĐ rồi kết luận miền hội tụ.',
    ],
    traps:
      'Quên xét 2 đầu mút $y = \\pm R$ mất ngay 0.5đ. Khi gặp dạng $\\left(\\frac{An+B}{An+C}\\right)^n$ tại đầu mút, nhớ giới hạn dạng $1^\\infty = e^{\\dots} \\ne 0 \\Rightarrow$ phân kỳ do vi phạm điều kiện cần.',
    example:
      '**Ví dụ (Đề CTTT 2023.2):** Tìm miền hội tụ $\\sum_{n=1}^{\\infty} \\frac{(-1)^{n+1}}{n+2}(x-1)^n$.\n' +
      'Đặt $y = x-1$. $R = \\lim \\frac{n+3}{n+2} = 1 \\Rightarrow y \\in (-1;1)$.\n' +
      '• Tại $y = 1$: $\\sum \\frac{(-1)^{n+1}}{n+2}$ HT (Leibniz).\n' +
      '• Tại $y = -1$: $\\sum \\frac{-1}{n+2}$ PK (Riemann $\\alpha = 1$).\n' +
      'Vậy $y \\in (-1; 1] \\Rightarrow$ miền hội tụ $x \\in (0; 2]$.',
    quizzes: [
      {
        q: 'Bán kính hội tụ $R$ của $\\sum_{n=1}^{\\infty} \\frac{2^n}{n^2} x^n$ là:',
        opts: ['$R = 2$', '$R = \\frac{1}{2}$', '$R = 1$', '$R = +\\infty$'],
        ans: 1,
        exp: '$R = \\lim \\left|\\frac{a_n}{a_{n+1}}\\right| = \\lim \\frac{2^n / n^2}{2^{n+1} / (n+1)^2} = \\frac{1}{2}$.',
      },
      {
        q: 'Miền hội tụ của $\\sum_{n=1}^{\\infty} \\frac{2^n}{n^2} x^n$ là:',
        opts: ['$(-1/2; 1/2)$', '$[-1/2; 1/2]$', '$[-1/2; 1/2)$', '$(-1/2; 1/2]$'],
        ans: 1,
        exp: 'Tại $x = \\pm 1/2$, $|u_n| = 1/n^2$ hội tụ ($\\alpha = 2 > 1$), nên lấy cả 2 đầu mút.',
      },
    ],
    exercises: [
      {
        title: 'Bài 1 · Đề CK 2023.2 NN1 Kíp 2',
        body: 'Tìm miền hội tụ $\\sum_{n=1}^{\\infty} \\left(\\frac{100-2n}{n+3}\\right)^n x^n$.',
        hint: 'Dùng $R = \\lim \\frac{1}{\\sqrt[n]{|a_n|}}$, chú ý giới hạn $e^{-53}$ ở hai đầu mút.',
        sol: '$R = \\lim \\left|\\frac{n+3}{100-2n}\\right| = \\frac{1}{2}$. Tại $x = -1/2$: $\\lim \\left(\\frac{2n-100}{2n+6}\\right)^n = e^{-53} \\ne 0$ (PK). Tại $x = 1/2$: giới hạn trị tuyệt đối bằng $e^{-53} \\ne 0$ (PK). Miền HT: $(-1/2; 1/2)$.',
      },
      {
        title: 'Bài 2 · Đề CK 2021.2',
        body: 'Tìm miền hội tụ $\\sum_{n=1}^{\\infty} \\frac{(\\cos x)^n}{n}$.',
        hint: 'Đặt $y = \\cos x$, xét $y = \\pm 1$, rồi giải $-1 \\le \\cos x < 1$.',
        sol: '$R = 1$. Tại $y=1$: $\\sum 1/n$ PK. Tại $y=-1$: $\\sum (-1)^n/n$ HT (Leibniz). Vậy $-1 \\le \\cos x < 1 \\iff x \\ne k2\\pi$ ($k \\in \\mathbb{Z}$).',
      },
    ],
  },
  {
    id: 'c1-mac',
    chapter: 'Chương 1 · Chuỗi',
    short: '1.5 Maclaurin & Taylor',
    priority: 'core',
    tag: 'Chương 1 · 1.0đ (Câu 3)',
    title: 'Khai triển Maclaurin & Taylor của hàm số',
    signs: 'Đề yêu cầu khai triển $f(x)$ thành chuỗi Maclaurin (quanh $0$) hoặc Taylor quanh $x_0$.',
    formula:
      '**Công thức Taylor:** $f(x) = \\sum_{n=0}^{\\infty} \\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n$ (điều kiện: $\\lim_{n\\to\\infty} R_n(x) = 0$).\n' +
      '**7 khai triển Maclaurin phải thuộc:**\n' +
      '• $e^x = \\sum_{n=0}^{\\infty} \\frac{x^n}{n!}$ ($\\mathbb{R}$)\n' +
      '• $\\cos x = \\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{2n}}{(2n)!}$ ($\\mathbb{R}$)\n' +
      '• $\\sin x = \\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{2n+1}}{(2n+1)!}$ ($\\mathbb{R}$)\n' +
      '• $\\ln(1+x) = \\sum_{n=1}^{\\infty} \\frac{(-1)^{n+1} x^n}{n}$ ($(-1;1]$)\n' +
      '• $\\ln(1-x) = -\\sum_{n=1}^{\\infty} \\frac{x^n}{n}$ ($[-1;1)$)\n' +
      '• $\\arctan x = \\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{2n+1}}{2n+1}$ ($[-1;1]$)\n' +
      '• $(1+x)^\\alpha = \\sum_{n=0}^{\\infty} \\frac{\\alpha(\\alpha-1)\\cdots(\\alpha-n+1)}{n!}x^n$ ($(-1;1)$)',
    steps: [
      'Taylor quanh $x_0$: đặt $t = x - x_0$, biến đổi $g(t) = f(t+x_0)$, khai triển Maclaurin cho $g(t)$, rồi trả biến $t = x - x_0$.',
      'Phân thức $\\frac{1}{ax^2+bx+c}$: tách thành tổng phân thức bậc nhất $\\frac{A}{p-x} + \\frac{B}{q-x}$ rồi áp $\\frac{1}{1-u} = \\sum u^n$.',
      'Hàm $\\ln$ hoặc $\\int_0^x g(t)dt$: lấy đạo hàm $f\'(x)$, khai triển $f\'(x)$, rồi tích phân từng số hạng và tìm $C$ từ $f(0)$.',
    ],
    traps:
      'Đừng quên ghi **miền hội tụ** của khai triển (khi dùng giao của 2 miền $|x| < r_1$ và $|x| < r_2$ thì lấy $|x| < \\min(r_1, r_2)$). Khi tích phân từ $f\'(x)$ nhớ cộng $+C$ và tìm $C$ từ $f(0)$!',
    example:
      '**Ví dụ (Đề CK 2022.2 NN2):** Khai triển Maclaurin $f(x) = \\frac{1}{x^2 - 9x + 20}$.\n' +
      '$$f(x) = \\frac{1}{4-x} - \\frac{1}{5-x} = \\frac{1}{4}\\sum_{n=0}^{\\infty}\\left(\\frac{x}{4}\\right)^n - \\frac{1}{5}\\sum_{n=0}^{\\infty}\\left(\\frac{x}{5}\\right)^n \\quad (|x| < 4)$$',
    quizzes: [
      {
        q: 'Khai triển Maclaurin của $\\frac{1}{1+2x}$ hội tụ với điều kiện nào?',
        opts: ['$|x| < 2$', '$|x| < \\frac{1}{2}$', '$x \\in \\mathbb{R}$', '$|x| \\le \\frac{1}{2}$'],
        ans: 1,
        exp: 'Đặt $u = -2x$, công thức $\\frac{1}{1-u} = \\sum u^n$ đúng khi $|u| < 1 \\iff |x| < 1/2$.',
      },
      {
        q: 'Số hạng tổng quát trong khai triển Maclaurin của $f(x) = \\cos(x^2)$ là:',
        opts: ['$\\frac{(-1)^n x^{2n}}{(2n)!}$', '$\\frac{(-1)^n x^{4n}}{(2n)!}$', '$\\frac{(-1)^n x^{4n+2}}{(2n+1)!}$', '$\\frac{x^{4n}}{(2n)!}$'],
        ans: 1,
        exp: 'Thay $x$ bằng $x^2$ vào $\\cos x = \\sum_{n=0}^\\infty \\frac{(-1)^n x^{2n}}{(2n)!}$ ta được $\\frac{(-1)^n x^{4n}}{(2n)!}$.',
      },
    ],
    exercises: [
      {
        title: 'Bài 1 · Đề Thi thử 2024.2 NN1',
        body: 'Tìm khai triển Maclaurin của $f(x) = \\int_0^x t^5 \\cos(t^2)\\,dt$.',
        hint: 'Tính $f\'(x) = x^5 \\cos(x^2)$, thay khai triển $\\cos u$, rồi tích phân từng số hạng ($f(0)=0$).',
        sol: '$f\'(x) = \\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{4n+5}}{(2n)!} \\Rightarrow f(x) = \\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{4n+6}}{(4n+6)(2n)!}$ ($\\forall x \\in \\mathbb{R}$).',
      },
      {
        title: 'Bài 2 · Đề Thi thử 2023.2 NN1',
        body: 'Khai triển Maclaurin hàm $f(x) = \\ln\\left(1 + \\frac{1}{1-x}\\right)$ với $x < 1$.',
        hint: 'Viết $\\ln\\left(\\frac{2-x}{1-x}\\right) = \\ln 2 + \\ln(1 - x/2) - \\ln(1 - x)$.',
        sol: '$f(x) = \\ln 2 - \\sum_{n=1}^{\\infty} \\frac{x^n}{n2^n} + \\sum_{n=1}^{\\infty} \\frac{x^n}{n} = \\ln 2 + \\sum_{n=1}^{\\infty} \\frac{x^n}{n}\\left(1 - \\frac{1}{2^n}\\right)$ ($|x| < 1$).',
      },
    ],
  },
  {
    id: 'c1-fourier',
    chapter: 'Chương 1 · Chuỗi',
    short: '1.6 Chuỗi Fourier',
    priority: 'medium',
    tag: 'Chương 1 · 1.0đ (Câu 4 / Câu 6)',
    title: 'Chuỗi Fourier ($2\\pi$, $2l$, chẵn/lẻ & Dirichlet)',
    signs: 'Đề yêu cầu khai triển hàm tuần hoàn chu kỳ $2\\pi$ / $2l$, hoặc hàm trên $(0; l)$ thành chuỗi Fourier chỉ chứa $\\sin$ hoặc $\\cos$.',
    formula:
      '**Chu kỳ $2l$:** $f(x) = \\frac{a_0}{2} + \\sum_{n=1}^{\\infty} \\left(a_n \\cos\\frac{n\\pi x}{l} + b_n \\sin\\frac{n\\pi x}{l}\\right)$\n' +
      '$$a_0 = \\frac{1}{l}\\int_{-l}^l f(x)\\,dx, \\quad a_n = \\frac{1}{l}\\int_{-l}^l f(x)\\cos\\frac{n\\pi x}{l}\\,dx, \\quad b_n = \\frac{1}{l}\\int_{-l}^l f(x)\\sin\\frac{n\\pi x}{l}\\,dx$$\n' +
      '• **Hàm chẵn** (hoặc khai triển $\\cos$): $b_n = 0$, $a_n = \\frac{2}{l}\\int_0^l f(x)\\cos\\frac{n\\pi x}{l}\\,dx$ (tương tự cho $a_0$).\n' +
      '• **Hàm lẻ** (hoặc khai triển $\\sin$): $a_0 = a_n = 0$, $b_n = \\frac{2}{l}\\int_0^l f(x)\\sin\\frac{n\\pi x}{l}\\,dx$.\n' +
      '**Định lý Dirichlet:** Tại điểm liên tục $x$: $S(x) = f(x)$; tại điểm gián đoạn loại 1 $c$: $S(c) = \\frac{f_+(c) + f_-(c)}{2}$.',
    steps: [
      'Xác định chu kỳ $2l$ (từ đó biết $l$). Nếu đề cho trên $(0; l)$ và yêu cầu chỉ chứa $\\sin$ $\\to$ mở rộng thành hàm lẻ; chỉ chứa $\\cos$ $\\to$ mở rộng thành hàm chẵn.',
      'Tính $a_0, a_n, b_n$ bằng tích phân từng phần (hoặc công thức tích thành tổng). Nhớ $\\cos(n\\pi) = (-1)^n$, $\\sin(n\\pi) = 0$.',
      'Thay vào công thức chuỗi (luôn nhớ chia đôi $\\frac{a_0}{2}$).',
    ],
    traps:
      'Quên chia 2 cho $a_0$ là lỗi phổ biến nhất. Khi tích phân xuất hiện mẫu $(n^2 - k^2)$ (ví dụ gặp $\\cos 3x \\sin nx$), **bắt buộc xét riêng $n = k$** để không chia cho 0!',
    example:
      '**Ví dụ (Đề CK 2021.3 NN1):** Khai triển hàm chẵn $f(x) = 3x - 3\\pi$ trên $[0,\\pi]$, chu kỳ $2\\pi$.\n' +
      'Do chẵn nên $b_n = 0$. $a_0 = \\frac{2}{\\pi}\\int_0^\\pi (3x-3\\pi)dx = -3\\pi$.\n' +
      '$a_n = \\frac{2}{\\pi}\\int_0^\\pi (3x-3\\pi)\\cos(nx)dx = \\frac{6}{\\pi n^2}((-1)^n - 1)$.\n' +
      'Vậy $f(x) = -\\frac{3\\pi}{2} - \\sum_{k=0}^{\\infty} \\frac{12}{\\pi(2k+1)^2}\\cos[(2k+1)x]$.',
    quizzes: [
      {
        q: 'Muốn khai triển $f(x) = \\cos(3x)$ trên $(0; \\pi)$ thành chuỗi Fourier chỉ chứa hàm $\\sin$, ta cần:',
        opts: ['Mở rộng thành hàm chẵn', 'Mở rộng thành hàm lẻ ($a_0 = a_n = 0$)', 'Tính cả $a_n$ và $b_n$', 'Chỉ tính $a_0$ và $b_n$'],
        ans: 1,
        exp: 'Để chuỗi chỉ còn $\\sin(nx)$ thì mọi $a_0 = a_n = 0$, tức là mở rộng lẻ $f(-x) = -f(x)$ trên $(-\\pi; \\pi)$.',
      },
      {
        q: 'Theo định lý Dirichlet, tại điểm gián đoạn loại 1 $x = c$, tổng chuỗi Fourier $S(c)$ bằng:',
        opts: ['$f(c)$', '$0$', '$\\frac{f_+(c) + f_-(c)}{2}$', '$f_+(c) - f_-(c)$'],
        ans: 2,
        exp: 'Chuỗi Fourier hội tụ về trung bình cộng của giới hạn trái và giới hạn phải tại điểm gián đoạn loại 1.',
      },
    ],
    exercises: [
      {
        title: 'Bài 1 · Đề CK 2023.2 NN1 Kíp 2',
        body: 'Khai triển $f(x) = \\cos(3x)$, $0 < x < \\pi$, thành chuỗi Fourier chỉ chứa các hàm $\\sin$.',
        hint: 'Mở rộng lẻ chu kỳ $2\\pi$, dùng công thức $\\cos 3x \\sin nx = \\frac{1}{2}[\\sin(n+3)x + \\sin(n-3)x]$. Nhớ tách riêng $n=3$.',
        sol: '$b_3 = \\frac{1}{\\pi}\\int_0^\\pi \\sin 6x\\,dx = 0$. Với $n \\ne 3$: $b_n = \\frac{2n(1+(-1)^n)}{\\pi(n^2-9)}$. Vậy $f(x) = \\sum_{n=1, n\\ne 3}^{\\infty} \\frac{2n(1+(-1)^n)}{\\pi(n^2-9)}\\sin(nx)$.',
      },
      {
        title: 'Bài 2 · Đề Thi thử 2023.2 NN2',
        body: 'Khai triển $f(x) = -x$ ($-\\pi \\le x \\le 0$) thành chuỗi Fourier cosine.',
        hint: 'Mở rộng chẵn thành $g(x) = |x|$ trên $[-\\pi; \\pi]$, suy ra $b_n = 0$.',
        sol: '$a_0 = \\frac{2}{\\pi}\\int_0^\\pi x\\,dx = \\pi$; $a_n = \\frac{2((-1)^n - 1)}{\\pi n^2}$. Vậy $f(x) = \\frac{\\pi}{2} - \\sum_{n=1}^{\\infty} \\frac{4}{\\pi(2n-1)^2}\\cos[(2n-1)x]$.',
      },
    ],
  },

  // ==================== CHƯƠNG 2: PTVP (7 DẠNG) ====================
  {
    id: 'c2-sep',
    chapter: 'Chương 2 · PTVP',
    short: '2.1 Phân ly & Khuyết cấp 1',
    priority: 'core',
    tag: 'Chương 2 · Mục 2.1 (Ngày 1)',
    title: 'PTVP biến số phân ly, Đưa về phân ly & Khuyết cấp 1',
    signs: 'Tách được $x$ đi với $dx$, $y$ đi với $dy$. Hoặc lặp lại cụm $ax+by+c$. Hoặc khuyết $x$ / khuyết $y$.',
    formula:
      '**Phân ly:** $f(y)\\,dy = g(x)\\,dx \\Rightarrow \\int f(y)\\,dy = \\int g(x)\\,dx + C$.\n' +
      '**Đưa về phân ly:** $y\' = F(ax+by+c) \\Rightarrow$ đặt $u = ax+by+c$, $u\' = a + by\'$.\n' +
      '**Khuyết $y$ ($x = f(y\')$):** đặt $y\' = t \\Rightarrow \\begin{cases} x = f(t) \\\\ y = \\int t f\'(t)\\,dt \\end{cases}$.\n' +
      '**Khuyết $x$ ($y = f(y\')$):** đặt $y\' = t \\Rightarrow \\begin{cases} y = f(t) \\\\ x = \\int \\frac{f\'(t)}{t}\\,dt \\end{cases}$.',
    steps: [
      'Viết $y\' = \\frac{dy}{dx}$ nếu đề cho dạng $y\'$.',
      'Trước khi chia cho biểu thức $h(y)$ hoặc $k(x)$, **bắt buộc xét riêng $h(y)=0, k(x)=0$** xem có là nghiệm kỳ dị không.',
      'Lấy nguyên hàm hai vế $\\int f(y)\\,dy = \\int g(x)\\,dx + C$.',
      'Thay điều kiện đầu (nếu có) để tìm $C$ và kết luận nghiệm riêng.',
    ],
    traps:
      'Quên xét nghiệm kỳ dị trước khi chia bị trừ 0.25đ. Khi hai vế đều có $\\ln$, viết $C_1 = \\ln|C|$ ($C \\ne 0$) để khử $\\ln$ cho gọn, sau đó thử $C = 0$ xem có gộp được nghiệm kỳ dị không.',
    example:
      '**Ví dụ (Đề cương 2.1h):** Giải $y\' = \\frac{x-y-1}{x-y-2}$.\n' +
      'Đặt $u = x - y \\Rightarrow y\' = 1 - u\'$. Thay vào: $1 - u\' = \\frac{u-1}{u-2} \\iff u\' = \\frac{-1}{u-2}$.\n' +
      'Tách biến: $(u-2)du = -dx \\Rightarrow \\frac{(u-2)^2}{2} = -x + C_1 \\Rightarrow (x-y-2)^2 + 2x = C$.',
    quizzes: [
      {
        q: 'Khi giải $y\' = y^2 - 2y + 1$ bằng tách biến, trước khi chia cho $(y-1)^2$ ta phải làm gì?',
        opts: ['Nhân hai vế với $x$', 'Xét riêng $y = 1$ xem có thỏa mãn không', 'Đặt $u = y/x$', 'Lấy đạo hàm hai vế'],
        ans: 1,
        exp: 'Phải xét riêng $y - 1 = 0 \\iff y = 1$. Thay vào PT gốc thấy $0 = 0$, nên $y = 1$ là nghiệm kỳ dị.',
      },
      {
        q: 'Để giải $y\' = \\cos(x - y)$, phép đặt ẩn phụ đúng là:',
        opts: ['$u = y/x$', '$u = x - y$, suy ra $y\' = 1 - u\'$', '$u = y^{-1}$', '$u = \\cos y$'],
        ans: 1,
        exp: 'Vì lặp lại cụm $x - y$, đặt $u = x - y \\Rightarrow u\' = 1 - y\' \\Rightarrow y\' = 1 - u\'$.',
      },
    ],
    exercises: [
      {
        title: 'Bài 1 · Đề cương 2.1i (Ngày 1)',
        body: 'Giải $x^2(y^3+5)\\,dx + (x^3+5)y^2\\,dy = 0$, với $y(0) = 1$.',
        hint: 'Chia cho $(x^3+5)(y^3+5)$ và đưa về $\\frac{1}{3}d\\ln|x^3+5| + \\frac{1}{3}d\\ln|y^3+5| = 0$.',
        sol: '$(x^3+5)(y^3+5) = C$. Thay $x=0, y=1 \\Rightarrow C = 30$. Nghiệm: $(x^3+5)(y^3+5) = 30$.',
      },
      {
        title: 'Bài 2 · Đề cương 2.1j (Ngày 1)',
        body: 'Giải $xy\\,dx + (1+y^2)\\sqrt{1+x^2}\\,dy = 0$, với $y(\\sqrt{8}) = 1$.',
        hint: 'Tách $\\frac{x}{\\sqrt{1+x^2}}dx + \\frac{1+y^2}{y}dy = 0$.',
        sol: '$\\sqrt{1+x^2} + \\ln|y| + \\frac{y^2}{2} = C$. Thay $x=\\sqrt{8}, y=1 \\Rightarrow C = 3 + 0 + \\frac{1}{2} = \\frac{7}{2}$.',
      },
    ],
  },
  {
    id: 'c2-hom',
    chapter: 'Chương 2 · PTVP',
    short: '2.2 Đẳng cấp cấp 1',
    priority: 'core',
    tag: 'Chương 2 · Mục 2.3 (Ngày 2)',
    title: 'Phương trình đẳng cấp & Đưa về đẳng cấp',
    signs: 'Mọi hạng tử đồng bậc theo $x, y$, viết được dạng $y\' = F(y/x)$ hoặc $y\' = F\\left(\\frac{a_1x+b_1y+c_1}{a_2x+b_2y+c_2}\\right)$.',
    formula:
      '**Đẳng cấp:** $y\' = F\\!\\left(\\frac{y}{x}\\right)$. Đặt $u = \\frac{y}{x} \\Rightarrow y\' = u\'x + u$, đưa về $\\frac{du}{F(u)-u} = \\frac{dx}{x}$.\n' +
      '**Đưa về đẳng cấp:** $y\' = F\\!\\left(\\frac{a_1x+b_1y+c_1}{a_2x+b_2y+c_2}\\right)$:\n' +
      '• $\\Delta = \\begin{vmatrix}a_1&b_1\\\\a_2&b_2\\end{vmatrix} \\ne 0$: giải hệ tìm $(\\alpha, \\beta)$, đặt $x = u+\\alpha, y = v+\\beta$.\n' +
      '• $\\Delta = 0$: đặt $u = a_1x + b_1y$ (đưa thẳng về phân ly biến số).',
    steps: [
      'Xét $x = 0$ nếu cần chia cho $x$. Chia cả tử và mẫu cho bậc cao nhất của $x$.',
      'Đặt $u = y/x$, thay $y\' = u\'x + u$ vào đưa về phân ly.',
      'Xét $F(u) - u = 0$ tìm nghiệm kỳ dị rồi lấy nguyên hàm hai vế.',
      'Trả lại biến cũ $u = y/x$.',
    ],
    traps: 'Lỗi kinh điển: viết nhầm $y\' = u\'x$ mà quên cộng $+u$. Luôn kiểm tra $(ux)\' = u\'x + u$.',
    example:
      '**Ví dụ (Đề CK 2022.2 NN2):** Giải $\\frac{dy}{dx} = \\frac{x^2 + 9xy + y^2}{9x^2}$.\n' +
      'Với $x \\ne 0$: $y\' = \\frac{1}{9} + \\frac{y}{x} + \\frac{1}{9}\\left(\\frac{y}{x}\\right)^2$. Đặt $u = y/x$:\n' +
      '$$u\'x + u = \\frac{1}{9} + u + \\frac{u^2}{9} \\iff \\frac{du}{1+u^2} = \\frac{dx}{9x} \\iff \\arctan\\frac{y}{x} = \\frac{1}{9}\\ln|x| + C$$',
    quizzes: [
      {
        q: 'Khi đặt $u = y/x$ trong phương trình đẳng cấp thì $y\'$ bằng:',
        opts: ['$u\'$', '$u\'x$', '$u\'x + u$', '$u\'x - u$'],
        ans: 2,
        exp: 'Vì $y = u(x)\\cdot x$, lấy đạo hàm tích cho $y\' = u\'x + u$.',
      },
      {
        q: 'Với $y\' = \\frac{x+y+1}{2x+2y+3}$ (có $\\Delta = 0$), phép đặt đúng là:',
        opts: ['$x = u+1, y = v+2$', '$u = x + y$', '$u = y/x$', '$u = y^{-1}$'],
        ans: 1,
        exp: 'Vì $a_1/a_2 = b_1/b_2 = 1/2$ nên đặt $u = x + y$ đưa thẳng về phương trình phân ly.',
      },
    ],
    exercises: [
      {
        title: 'Bài 1 · Đề Thi thử 2024.2 NN2',
        body: 'Giải $y\' = \\frac{x+y+14}{x-y-2}$ bằng cách đặt $X = x+6, Y = y+8$.',
        hint: 'Thay vào thu được $Y\' = \\frac{X+Y}{X-Y}$, rồi đặt $u = Y/X$.',
        sol: '$\\frac{1-u}{1+u^2}du = \\frac{dX}{X} \\Rightarrow \\arctan\\left(\\frac{y+8}{x+6}\\right) - \\frac{1}{2}\\ln\\left(1 + \\left(\\frac{y+8}{x+6}\\right)^2\\right) = \\ln|x+6| + C$.',
      },
    ],
  },
  {
    id: 'c2-lin',
    chapter: 'Chương 2 · PTVP',
    short: '2.3 Tuyến tính & Bernoulli',
    priority: 'core',
    tag: 'Chương 2 · Cực kỳ hay thi',
    title: 'PTVP tuyến tính cấp 1 & Bernoulli (kể cả đảo biến)',
    signs: 'Tuyến tính: $y\' + p(x)y = q(x)$. Bernoulli: $y\' + p(x)y = q(x)y^\\alpha$ ($\\alpha \\ne 0, 1$).',
    formula:
      '**Tuyến tính cấp 1:** $y\' + p(x)y = q(x)$\n' +
      '$$y(x) = e^{-\\int p(x)\\,dx}\\left(\\int q(x) e^{\\int p(x)\\,dx}\\,dx + C\\right)$$\n' +
      '**Bernoulli:** Chia $y^\\alpha$ (xét $y=0$ nếu $\\alpha > 0$), đặt $u = y^{1-\\alpha}$:\n' +
      '$$u\' + (1-\\alpha)p(x)u = (1-\\alpha)q(x)$$\n' +
      '**Mẹo đảo biến $x = x(y)$:** Nếu PT bậc cao theo $y$ nhưng tuyến tính/Bernoulli theo $x$, chia để lấy $x\'(y) = dx/dy$.',
    steps: [
      'Chia hai vế cho hệ số đứng trước $y\'$ để đưa về dạng chuẩn.',
      'Xác định đúng dấu của $p(x)$ (ví dụ $y\' - \\frac{6}{x}y = 2x^2 \\Rightarrow p(x) = -\\frac{6}{x}$).',
      'Nếu là Bernoulli: xét $y = 0$, đặt $u = y^{1-\\alpha}$, thay vào giải như tuyến tính theo $u$.',
      'Thay vào công thức, tính nguyên hàm cẩn thận (nhớ $e^{k\\ln|x|} = |x|^k$).',
    ],
    traps:
      'Quên chia hệ số đứng trước $y\'$ (ví dụ $xy\' + (3x-6)y = 5xe^{-3x}$ mà để $p=3x-6$ là sai). Chú ý đảo biến $x = x(y)$ khi đề cho $(e^{2y}+x)y\'=1$.',
    example:
      '**Ví dụ (Đề CK 2021.2):** Giải $(e^{2y}+x)y\' = 1$.\n' +
      'Đảo biến: $e^{2y}+x = \\frac{1}{y\'} = x\'(y) \\iff x\' - x = e^{2y}$.\n' +
      'Tuyến tính theo $x(y)$ với $p(y) = -1, q(y) = e^{2y}$:\n' +
      '$$x = e^y\\left(\\int e^{2y} e^{-y}\\,dy + C\\right) = e^{2y} + Ce^y$$',
    quizzes: [
      {
        q: 'Với PT Bernoulli $y\' + \\frac{8}{x}y = \\frac{10}{x^2}y^3$, phép đặt ẩn phụ đúng là:',
        opts: ['$u = y^2$', '$u = y^{-2}$', '$u = y^3$', '$u = y/x$'],
        ans: 1,
        exp: 'Vì $\\alpha = 3$, đặt $u = y^{1-\\alpha} = y^{-2}$.',
      },
      {
        q: 'Với $y\' - \\frac{6}{x}y = 2x^2$ ($x > 0$), nhân tử $e^{\\int p(x)\\,dx}$ bằng:',
        opts: ['$x^6$', '$x^{-6}$', '$e^{-6x}$', '$6\\ln x$'],
        ans: 1,
        exp: '$p(x) = -6/x \\Rightarrow \\int p(x)\\,dx = -6\\ln x = \\ln(x^{-6}) \\Rightarrow e^{\\int p} = x^{-6}$.',
      },
    ],
    exercises: [
      {
        title: 'Bài 1 · Đề cương 2.4b (Ngày 1)',
        body: 'Giải $y\' = \\frac{1}{x}(2y + xe^x - 2e^x)$.',
        hint: 'Đưa về $y\' - \\frac{2}{x}y = e^x - \\frac{2e^x}{x}$. Để ý $\\left(\\frac{e^x}{x^2}\\right)\' = \\frac{e^x}{x^2} - \\frac{2e^x}{x^3}$.',
        sol: '$y = x^2\\left(\\int \\left(\\frac{e^x}{x^2}\right)\' dx + C\\right) = e^x + Cx^2$.',
      },
      {
        title: 'Bài 2 · Đề cương 2.6c (Ngày 1 — Đảo biến)',
        body: 'Giải $y\\,dx + (x + x^2 y^2)\\,dy = 0$.',
        hint: 'Xét $y=0$, chia cho $y\\,dy$ ra Bernoulli theo $x(y)$: $x\' + \\frac{1}{y}x = -y x^2$.',
        sol: 'Đặt $u = x^{-1} \\Rightarrow u\' - \\frac{1}{y}u = y \\Rightarrow u = y^2 + Cy$. Kết quả: $\\frac{1}{x} = y^2 + Cy$ (kèm nghiệm kỳ dị $x = 0, y = 0$).',
      },
    ],
  },
  {
    id: 'c2-exact',
    chapter: 'Chương 2 · PTVP',
    short: '2.4 Toàn phần & Thừa số TP',
    priority: 'core',
    tag: 'Chương 2 · NN1 rất hay thi',
    title: 'PTVP toàn phần & Thừa số tích phân',
    signs: 'Dạng $P(x,y)\\,dx + Q(x,y)\\,dy = 0$ không tách biến, không đẳng cấp, không tuyến tính.',
    formula:
      '**Toàn phần:** $P\'_y = Q\'_x$. Nghiệm $u(x,y) = C$ với $\\begin{cases} u\'_x = P \\\\ u\'_y = Q \\end{cases}$.\n' +
      '**Thừa số tích phân** (khi $P\'_y \\ne Q\'_x$):\n' +
      '• Nếu $\\varphi(x) = \\frac{P\'_y - Q\'_x}{Q}$ chỉ theo $x \\Rightarrow \\mu(x) = e^{\\int \\varphi(x)\\,dx}$.\n' +
      '• Nếu $\\psi(y) = \\frac{Q\'_x - P\'_y}{P}$ chỉ theo $y \\Rightarrow \\mu(y) = e^{\\int \\psi(y)\\,dy}$.',
    steps: [
      'Chuyển toàn bộ về một vế dạng $P\\,dx + Q\\,dy = 0$ (chú ý dấu trừ của $Q$).',
      'Tính $P\'_y$ và $Q\'_x$. Nếu bằng nhau thì giải luôn toàn phần.',
      'Nếu khác nhau, tính $\\frac{P\'_y - Q\'_x}{Q}$ (chỉ theo $x$?) hoặc $\\frac{Q\'_x - P\'_y}{P}$ (chỉ theo $y$?) để tìm $\\mu$.',
      'Nhân $\\mu$ vào PT gốc, kiểm tra lại $A\'_y = B\'_x$, rồi tích phân tìm $u(x,y) = C$.',
    ],
    traps:
      'Mẹo tránh nhầm dấu $\\mu$: mẫu $Q$ thì trên tử $Q\'_x$ mang dấu trừ ($P\'_y - Q\'_x$); mẫu $P$ thì trên tử $P\'_y$ mang dấu trừ ($Q\'_x - P\'_y$), cả hai đều $e^{+\\int}$.',
    example:
      '**Ví dụ (Đề CK 2023.2 NN1 Kíp 1):** $(3y - \\frac{8\\sin 2y}{x})dx + (x - 8\\cos 2y)dy = 0$.\n' +
      '$P\'_y = 3 - \\frac{16\\cos 2y}{x}$, $Q\'_x = 1 \\Rightarrow \\frac{P\'_y - Q\'_x}{Q} = \\frac{2}{x} \\Rightarrow \\mu(x) = x^2$.\n' +
      'Nhân $x^2$ vào được PTVP toàn phần $\\Rightarrow$ nghiệm $x^3 y - 4x^2 \\sin 2y = C$.',
    quizzes: [
      {
        q: 'Điều kiện để $P\\,dx + Q\\,dy = 0$ là PTVP toàn phần là:',
        opts: ['$P\'_x = Q\'_y$', '$P\'_y = Q\'_x$', '$P + Q = 0$', '$P = Q$'],
        ans: 1,
        exp: 'Hai đạo hàm riêng chéo phải bằng nhau: $P\'_y = Q\'_x$.',
      },
      {
        q: 'Nếu $\\frac{P\'_y - Q\'_x}{Q} = \\frac{2}{x}$ thì thừa số tích phân $\\mu(x)$ là:',
        opts: ['$x^{-2}$', '$x^2$', '$e^{2x}$', '$2\\ln x$'],
        ans: 1,
        exp: '$\\mu(x) = e^{\\int \\frac{2}{x}dx} = e^{2\\ln|x|} = x^2$.',
      },
    ],
    exercises: [
      {
        title: 'Bài 1 · Đề Thi thử 2023.2 NN1',
        body: 'Giải $e^x[\\cos(xy) - y\\sin(xy)]\\,dx - xe^x\\sin(xy)\\,dy = 0$.',
        hint: 'Kiểm tra $P\'_y = Q\'_x$, tích phân $Q$ theo $y$ trước sẽ cực nhanh.',
        sol: '$u = \\int -xe^x\\sin(xy)\\,dy = e^x\\cos(xy) + C(x)$. Đạo hàm theo $x$ đối chiếu $P \\Rightarrow C\'(x) = 0$. Nghiệm: $e^x\\cos(xy) = C$.',
      },
      {
        title: 'Bài 2 · Ví dụ 2.12 (CLB HTHT)',
        body: 'Giải $(y^2 - x^2)\\,dy + 2xy\\,dx = 0$, $y(1) = 1$.',
        hint: 'Tính $\\frac{Q\'_x - P\'_y}{P} = \\frac{-2}{y} \\Rightarrow \\mu(y) = \\frac{1}{y^2}$.',
        sol: 'Nhân $1/y^2$ được $d\\left(y + \\frac{x^2}{y}\\right) = 0$. Từ $y(1) = 1 \\Rightarrow y + \\frac{x^2}{y} = 2$.',
      },
    ],
  },
  {
    id: 'c2-red2',
    chapter: 'Chương 2 · PTVP',
    short: '2.5 PTVP cấp 2 khuyết',
    priority: 'medium',
    tag: 'Chương 2 · Mục 3.1–3.2 (Ngày 4)',
    title: 'Các phương trình vi phân cấp 2 khuyết',
    signs: 'PT cấp 2 không có đủ bộ $(x, y, y\', y\'\')$: khuyết $y$, khuyết $x$, hoặc dạng $F(x, y\'\') = 0$.',
    formula:
      '**Khuyết $y$ ($F(x, y\', y\'\') = 0$):** Đặt $u = y\' \\Rightarrow y\'\' = u\'$, giải PT cấp 1 $F(x, u, u\') = 0$, rồi $y = \\int u(x)\\,dx$.\n' +
      '**Khuyết $x$ ($F(y, y\', y\'\') = 0$):** Đặt $u = y\'(y) \\Rightarrow y\'\' = \\frac{du}{dx} = u\\cdot\\frac{du}{dy}$. Giải $F(y, u, u\\frac{du}{dy}) = 0$, rồi giải $y\' = u(y)$.\n' +
      '**Dạng $F(x, y\'\') = 0$:** Đặt $y\'\' = t$, giải $x = f(t)$: $y\' = \\int t f\'(t)\\,dt$, sau đó $y = \\int y\'(t) f\'(t)\\,dt$.',
    steps: [
      'Nhìn biến nào bị thiếu: thiếu $y \\to$ đặt $u(x) = y\'$; thiếu $x \\to$ đặt $u(y) = y\'$ và **nhớ $y\'\' = u\\frac{du}{dy}$**.',
      'Giải PTVP cấp 1 thu được để tìm $u$ (sinh hằng số $C_1$).',
      'Thay lại $y\' = u$ và tích phân lần 2 (sinh hằng số $C_2$).',
    ],
    traps:
      'Với PT khuyết $x$, **tuyệt đối không viết $y\'\' = u\'_y$** mà phải dùng quy tắc hợp $y\'\' = \\frac{du}{dy}\\cdot\\frac{dy}{dx} = u\\frac{du}{dy}$. Khi gặp $F(x, y\'\')=0$ (như Câu 4b Đề TT 2024.2), nhớ viết $dy = y\'\\,dx$ theo tham số $t$.',
    example:
      '**Ví dụ (Ví dụ 2.13 - CLB HTHT):** Giải $y\'\' = y\' + x$.\n' +
      'Khuyết $y$: đặt $u = y\' \\Rightarrow u\' - u = x$. Giải tuyến tính cấp 1:\n' +
      '$$u = -x - 1 + C_1 e^x \\Rightarrow y = \\int (-x-1+C_1 e^x)\\,dx = -\\frac{x^2}{2} - x + C_1 e^x + C_2$$',
    quizzes: [
      {
        q: 'Trong PTVP cấp 2 **khuyết $x$** ($F(y, y\', y\'\') = 0$), khi đặt $u = y\'$ coi $u$ là hàm của $y$, thì $y\'\'$ bằng:',
        opts: ['$u\'_y$', '$u \\cdot \\frac{du}{dy}$', '$\\frac{1}{u}\\frac{du}{dy}$', '$u\'_x + u$'],
        ans: 1,
        exp: 'Theo đạo hàm hàm hợp: $y\'\' = \\frac{du}{dx} = \\frac{du}{dy}\\cdot\\frac{dy}{dx} = u\\cdot\\frac{du}{dy}$.',
      },
      {
        q: 'Phương trình $x + 3 = 3(y\'\')^2 + 2y\'\'$ thuộc dạng nào?',
        opts: ['Khuyết $x$', 'Tuyến tính hệ số hằng', 'Dạng $F(x, y\'\') = 0$, đặt $t = y\'\'$', 'PT Euler'],
        ans: 2,
        exp: 'Chỉ chứa $x$ và $y\'\'$, nên đặt tham số $t = y\'\'$ để tính $dx = (6t+2)dt$, $dy\' = t\\,dx$, $dy = y\'\\,dx$.',
      },
    ],
    exercises: [
      {
        title: 'Bài 1 · Đề Thi thử 2024.2 NN1 (Câu 4b)',
        body: 'Giải $x + 3 = 3(y\'\')^2 + 2y\'\'$.',
        hint: 'Đặt $t = y\'\' \\Rightarrow x = 3t^2 + 2t - 3, dx = (6t+2)dt$. Tính $y\' = \\int t\\,dx$ rồi $y = \\int y\'\\,dx$.',
        sol: '$y\' = 2t^3 + t^2 + C_1$. $y = \\int (2t^3+t^2+C_1)(6t+2)dt = \\frac{12}{5}t^5 + \\frac{5}{2}t^4 + \\frac{2}{3}t^3 + 3C_1 t^2 + 2C_1 t + C_2$.',
      },
      {
        title: 'Bài 2 · Ví dụ 2.15 (CLB HTHT)',
        body: 'Giải $2yy\'\' = (y\')^2 + 1$.',
        hint: 'Khuyết $x$: đặt $u = y\' \\Rightarrow 2yu\\frac{du}{dy} = u^2 + 1$.',
        sol: '$\\frac{2u\\,du}{u^2+1} = \\frac{dy}{y} \\Rightarrow y = C_1(1 + u^2)$. Do $dx = \\frac{dy}{u} = 2C_1\\,du \\Rightarrow u = \\frac{x}{2C_1} + C_2$. Nghiệm: $y = C_1 + \\frac{(x+2C_1 C_2)^2}{4C_1}$.',
      },
    ],
  },
  {
    id: 'c2-const',
    chapter: 'Chương 2 · PTVP',
    short: '2.6 Cấp 2 hệ số hằng',
    priority: 'core',
    tag: 'Chương 2 · 100% có trong đề',
    title: 'PTVP tuyến tính cấp 2 hệ số hằng',
    signs: 'Dạng $y\'\' + py\' + qy = f(x)$ với $p, q$ là các hằng số thực.',
    formula:
      '**Nghiệm tổng quát:** $y = \\bar{y} + Y$.\n' +
      '**PT đặc trưng:** $k^2 + pk + q = 0$:\n' +
      '• $\\Delta > 0$ ($k_1 \\ne k_2$): $\\bar{y} = C_1 e^{k_1 x} + C_2 e^{k_2 x}$.\n' +
      '• $\\Delta = 0$ ($k$ kép): $\\bar{y} = (C_1 + C_2 x)e^{kx}$.\n' +
      '• $\\Delta < 0$ ($k = \\alpha \\pm i\\beta$): $\\bar{y} = e^{\\alpha x}(C_1 \\cos\\beta x + C_2 \\sin\\beta x)$.\n' +
      '**Nghiệm riêng $Y$:**\n' +
      '• Dạng 1: $f(x) = e^{\\alpha x} P_n(x) \\Rightarrow Y = x^s e^{\\alpha x} Q_n(x)$ ($s=0,1,2$ theo bội của $\\alpha$).\n' +
      '• Dạng 2: $f(x) = e^{\\alpha x}[P_m\\cos\\beta x + P_n\\sin\\beta x] \\Rightarrow Y = x^s e^{\\alpha x}[Q_l\\cos\\beta x + R_l\\sin\\beta x]$, $l=\\max(m,n)$.',
    steps: [
      'Giải PT đặc trưng tìm $\\bar{y}$.',
      'Nếu $f(x)$ là tổng các dạng khác nhau, tách theo nguyên lý chồng chất $f = f_1 + f_2$.',
      'Đếm chính xác độ bội $s$ để nhân $x^s$ vào nghiệm riêng $Y$.',
      'Tính $Y\', Y\'\'$, thay vào PT gốc đồng nhất hệ số tìm $A, B, C\\dots$ rồi cộng $y = \\bar{y} + Y$.',
    ],
    traps:
      'Bẫy kinh điển: quên nhân $x$ (hoặc $x^2$) khi $\\alpha$ trùng nghiệm PTĐT! Với $f(x) = 9\\sin 3x$ (không có $\\cos$), $Y$ vẫn **bắt buộc** viết đủ cả $(A\\sin 3x + B\\cos 3x)$.',
    example:
      '**Ví dụ (Đề CK 2023.2 NN1 Kíp 1):** Giải $y\'\' + 9y = 9\\sin 3x$.\n' +
      'PTĐT $k^2 + 9 = 0 \\Rightarrow k = \\pm 3i \\Rightarrow \\bar{y} = C_1\\cos 3x + C_2\\sin 3x$.\n' +
      'Vì $\\pm 3i$ trùng nghiệm đơn ($s=1$), đặt $Y = x(A\\sin 3x + B\\cos 3x)$. Đồng nhất ra $A = 0, B = -3/2$.\n' +
      'Nghiệm: $y = C_1\\cos 3x + C_2\\sin 3x - \\frac{3}{2}x\\cos 3x$.',
    quizzes: [
      {
        q: 'Với $y\'\' - 4y\' + 4y = (3x+1)e^{2x}$, dạng nghiệm riêng $Y$ đúng là:',
        opts: ['$(Ax+B)e^{2x}$', '$x(Ax+B)e^{2x}$', '$x^2(Ax+B)e^{2x}$', '$Ax^2 e^{2x}$'],
        ans: 2,
        exp: 'PTĐT $(k-2)^2=0$ có nghiệm kép $k=2$, trùng $\\alpha=2$ nên phải nhân $x^2$.',
      },
      {
        q: 'Với $y\'\' + 4y = \\cos 2x$, dạng nghiệm riêng $Y$ đúng là:',
        opts: ['$A\\cos 2x$', '$A\\cos 2x + B\\sin 2x$', '$x(A\\cos 2x + B\\sin 2x)$', '$x^2 A\\cos 2x$'],
        ans: 2,
        exp: 'PTĐT có $k = \\pm 2i$ trùng $0 \\pm 2i$, nên phải nhân $x$ và viết đủ cả $\\cos, \\sin$.',
      },
    ],
    exercises: [
      {
        title: 'Bài 1 · Đề CTTT 2023.2',
        body: 'Giải $y\'\' - 4y\' + 3y = e^{3x}$.',
        hint: 'PTĐT có $k=1, 3$; $\\alpha = 3$ là nghiệm đơn nên đặt $Y = Axe^{3x}$.',
        sol: '$\\bar{y} = C_1 e^x + C_2 e^{3x}$. Thay $Y = Axe^{3x} \\Rightarrow 2A = 1 \\Rightarrow A = 1/2$. Nghiệm: $y = C_1 e^x + C_2 e^{3x} + \\frac{1}{2}xe^{3x}$.',
      },
      {
        title: 'Bài 2 · Đề Thi thử 2024.2 NN2',
        body: 'Giải $y\'\' - 4y\' + 4y = 8e^{2x} - 4x$.',
        hint: 'Chồng chất: $Y = Ax^2 e^{2x} + Bx + C$.',
        sol: '$\\bar{y} = (C_1 + C_2 x)e^{2x}$. Tìm được $A = 4, B = -1, C = -1$. Nghiệm: $y = (C_1 + C_2 x)e^{2x} + 4x^2 e^{2x} - x - 1$.',
      },
    ],
  },
  {
    id: 'c2-var',
    chapter: 'Chương 2 · PTVP',
    short: '2.7 Biến thiên & Hệ PTVP',
    priority: 'medium',
    tag: 'Chương 2 · Mục tiêu 8+ (Ngày 4)',
    title: 'Wronsky, Liouville, Lagrange, Euler & Hệ PTVP',
    signs: 'Biết trước 1 nghiệm $y_1$, vế phải không phải dạng đặc biệt, PT Euler $x^2y\'\'+axy\'+by=0$, hoặc hệ 2 PT cấp 1.',
    formula:
      '**Định thức Wronsky:** $W(y_1, y_2) = \\begin{vmatrix} y_1 & y_2 \\\\ y\'_1 & y\'_2 \\end{vmatrix}$. Nếu $\\exists x_0: W(x_0) \\ne 0 \\Rightarrow$ ĐLTT.\n' +
      '**Liouville** (cho $y\'\' + p(x)y\' + q(x)y = 0$, biết $y_1$): $$y_2 = y_1 \\int \\frac{e^{-\\int p(x)\\,dx}}{y_1^2}\\,dx$$\n' +
      '**Lagrange** ($Y = C_1(x)y_1 + C_2(x)y_2$): $\\begin{cases} C\'_1 y_1 + C\'_2 y_2 = 0 \\\\ C\'_1 y\'_1 + C\'_2 y\'_2 = f(x) \\end{cases}$.\n' +
      '**Euler ($|x| = e^t$):** Với $x > 0$: $xy\' = y\'_t$, $x^2y\'\' = y\'\'_t - y\'_t$ (đưa về PT hệ số hằng).\n' +
      '**Hệ PTVP:** Dùng phương pháp khử để đưa về 1 PT cấp 2 (chỉ có đúng 2 hằng số $C_1, C_2$).',
    steps: [
      'Với Liouville / Lagrange: **luôn chia hai vế cho hệ số của $y\'\'$** trước khi lấy $p(x)$ hoặc $f(x)$.',
      'Với Euler: giải PT hệ số hằng theo $t$, rồi trả lại biến cũ $t = \\ln|x|$ ($e^{kt} = |x|^k$).',
      'Với hệ PTVP: đạo hàm PT(1), rút $z$ thay vào PT(2), giải $y(x)$ rồi thay ngược tìm $z(x)$ (không sinh thêm $C_3, C_4$).',
    ],
    traps:
      'Bẫy lớn nhất: quên chia hệ số trước $y\'\'$ khi áp dụng Liouville và Lagrange. Với bài toán có vế phải bậc cao như $(16x^7 + 56x^6 + 2)e^{3x}$ (Đề CK 2023.2 Kíp 2), dùng **Lagrange** nhanh gấp 10 lần đồng nhất hệ số!',
    example:
      '**Ví dụ (Đề CK 2023.2 NN2):** Giải $x^2y\'\' + 5xy\' - 5y = 0$.\n' +
      'Đặt $|x| = e^t \\Rightarrow (y\'\'_t - y\'_t) + 5y\'_t - 5y = 0 \\iff y\'\'_t + 4y\'_t - 5y = 0$.\n' +
      'PTĐT $k^2 + 4k - 5 = 0 \\Rightarrow k = 1, -5 \\Rightarrow y = C_1 |x| + C_2 |x|^{-5}$.',
    quizzes: [
      {
        q: 'Áp dụng Liouville cho $x^2 y\'\' + xy\' - y = 0$ (biết $y_1 = x$), hàm $p(x)$ bằng:',
        opts: ['$x$', '$1/x$', '$-1/x^2$', '$x^2$'],
        ans: 1,
        exp: 'Phải chia cả hai vế cho $x^2$: $y\'\' + \\frac{1}{x}y\' - \\frac{1}{x^2}y = 0 \\Rightarrow p(x) = \\frac{1}{x}$.',
      },
      {
        q: 'Nghiệm tổng quát của hệ 2 PTVP tuyến tính cấp 1 chứa bao nhiêu hằng số tùy ý?',
        opts: ['1', '2', '3', '4'],
        ans: 1,
        exp: 'Hệ 2 PT cấp 1 tương đương 1 PT cấp 2 nên chỉ có đúng 2 hằng số $C_1, C_2$ dùng chung cho cả $y$ và $z$.',
      },
    ],
    exercises: [
      {
        title: 'Bài 1 · Đề CK 2023.2 NN1 Kíp 1',
        body: 'Giải $(x-5)^2 y\'\' + 4(x-5)y\' + 2y = 0$ ($x>5$), biết $y_1 = \\frac{1}{5-x}$.',
        hint: 'Chia cho $(x-5)^2 \\Rightarrow p(x) = \\frac{4}{x-5}$, dùng Liouville.',
        sol: '$y_2 = \\frac{1}{5-x}\\int \\frac{(x-5)^2}{(x-5)^4}dx = \\frac{1}{(5-x)^2}$. Nghiệm: $y = \\frac{C_1}{5-x} + \\frac{C_2}{(5-x)^2}$.',
      },
      {
        title: 'Bài 2 · Ví dụ 2.34 (CLB HTHT)',
        body: 'Giải hệ $\\begin{cases} y\' = y + 2z \\\\ z\' = 4y + 3z \\end{cases}$.',
        hint: 'Từ PT(1): $z = \\frac{1}{2}(y\'-y)$ và $y\'\' = y\' + 2z\'$, thay vào PT(2).',
        sol: 'Ra $y\'\' - 4y\' - 5y = 0 \\Rightarrow y = C_1 e^{-x} + C_2 e^{5x}$. Thay ngược vào $z = \\frac{1}{2}(y\'-y) = -C_1 e^{-x} + 2C_2 e^{5x}$.',
      },
    ],
  },

  // ==================== CHƯƠNG 3: LAPLACE (3 DẠNG) ====================
  {
    id: 'c3-fwd',
    chapter: 'Chương 3 · Laplace',
    short: '3.1 Laplace thuận & Heaviside',
    priority: 'core',
    tag: 'Chương 3 · 1.0đ (Câu 5a)',
    title: 'Biến đổi Laplace thuận & các phép tịnh tiến',
    signs: 'Đề yêu cầu tính $\\mathcal{L}\\{f(t)\\}(s)$ bằng định nghĩa, bảng cơ bản, tịnh tiến $s$, nhân/chia $t$ hoặc hàm nhánh Heaviside.',
    formula:
      '**Định nghĩa:** $F(s) = \\mathcal{L}\\{f(t)\\}(s) = \\int_0^{+\\infty} e^{-st} f(t)\\,dt$ (tồn tại với $f$ liên tục từng khúc và bậc mũ).\n' +
      '**Tịnh tiến $s$:** $\\mathcal{L}\\{e^{at} f(t)\\}(s) = F(s - a)$.\n' +
      '**Nhân $t^n$:** $\\mathcal{L}\\{t^n f(t)\\}(s) = (-1)^n F^{(n)}(s)$.\n' +
      '**Chia $t$:** $\\mathcal{L}\\!\\left\\{\\frac{f(t)}{t}\\right\\}(s) = \\int_s^{+\\infty} F(\\lambda)\\,d\\lambda$.\n' +
      '**Tịnh tiến $t$ (Heaviside):** $\\mathcal{L}\\{u(t-a)f(t-a)\\}(s) = e^{-as} F(s)$.',
    steps: [
      'Biến đổi lượng giác / khai triển hằng đẳng thức để đưa về hàm trong Bảng 1.',
      'Nếu có $e^{at}$, thực hiện tịnh tiến $s$ **sau cùng** (thay $s \\to s-a$) để tránh phải đạo hàm biểu thức phức tạp.',
      'Với hàm nhánh, viết qua $u(t-a)$ rồi đổi mọi $t$ trong ngoặc về $(t-a)$ (hoặc tính thẳng tích phân định nghĩa).',
    ],
    traps:
      'Quên đổi $t$ thành $(t-a)+a$ khi dùng Heaviside: ví dụ $u(t-3)e^{-t} = e^{-3}u(t-3)e^{-(t-3)} \\Rightarrow \\frac{e^{-3s}e^{-3}}{s+1}$, không phải $\\frac{e^{-3s}}{s+1}$!',
    example:
      '**Ví dụ (Đề CK 2023.2 NN1 Kíp 2):** Tính $\\mathcal{L}\\{(e^{-t}+1)^2 \\sin 3t\\}$.\n' +
      'Khai triển: $(e^{-2t} + 2e^{-t} + 1)\\sin 3t$. Áp dụng tịnh tiến $s$:\n' +
      '$$F(s) = \\frac{3}{(s+2)^2+9} + \\frac{6}{(s+1)^2+9} + \\frac{3}{s^2+9}$$',
    quizzes: [
      {
        q: 'Biến đổi Laplace $\\mathcal{L}\\{e^{-3t}\\cos 2t\\}(s)$ bằng:',
        opts: ['$\\frac{s}{s^2+4}$', '$\\frac{s+3}{(s+3)^2+4}$', '$\\frac{s-3}{(s-3)^2+4}$', '$\\frac{2}{(s+3)^2+4}$'],
        ans: 1,
        exp: '$\\mathcal{L}\\{\\cos 2t\\} = \\frac{s}{s^2+4}$. Tịnh tiến $e^{-3t}$ ($a=-3$): thay $s \\to s+3$.',
      },
      {
        q: 'Biến đổi Laplace $\\mathcal{L}\\{t e^{2t}\\}(s)$ bằng:',
        opts: ['$\\frac{1}{s-2}$', '$\\frac{1}{(s-2)^2}$', '$\\frac{-1}{(s-2)^2}$', '$\\frac{2}{(s-2)^2}$'],
        ans: 1,
        exp: '$\\mathcal{L}\\{t\\} = \\frac{1}{s^2}$, tịnh tiến $s \\to s-2$ ra $\\frac{1}{(s-2)^2}$.',
      },
    ],
    exercises: [
      {
        title: 'Bài 1 · Đề CK 2022.2 NN2',
        body: 'Tìm $\\mathcal{L}\\{6e^{3t}\\cos 2t + t^3 e^{2t}\\}(s)$.',
        hint: 'Tách tuyến tính, áp dụng tịnh tiến $s$ cho từng số hạng.',
        sol: '$F(s) = \\frac{6(s-3)}{(s-3)^2+4} + \\frac{6}{(s-2)^4}$ ($s > 3$).',
      },
      {
        title: 'Bài 2 · Đề CK 2023.2 NN1 Kíp 1',
        body: 'Tìm $\\mathcal{L}\\{t e^{-2t}(t^4 + 4\\cos 3t)\\}(s)$.',
        hint: 'Tách $t^5 e^{-2t} + 4te^{-2t}\\cos 3t$. Dùng $\\mathcal{L}\\{t\\cos 3t\\} = -(\\frac{s}{s^2+9})\'$ rồi thay $s \\to s+2$.',
        sol: '$F(s) = \\frac{120}{(s+2)^6} + \\frac{4(s^2+4s-5)}{[(s+2)^2+9]^2}$ ($s > -2$).',
      },
    ],
  },
  {
    id: 'c3-inv',
    chapter: 'Chương 3 · Laplace',
    short: '3.2 Laplace ngược & Tích chập',
    priority: 'core',
    tag: 'Chương 3 · Kỹ năng sống còn',
    title: 'Biến đổi Laplace ngược, Tách phân thức & Tích chập',
    signs: 'Đề yêu cầu tính $\\mathcal{L}^{-1}\\{F(s)\\}(t)$ với phân thức $P(s)/Q(s)$, hàm chứa $e^{-as}$, tích $F(s)G(s)$, hoặc $\\ln$.',
    formula:
      '**Phân thức bậc 1:** $(s-a)^n \\to \\frac{A_1}{s-a} + \\dots + \\frac{A_n}{(s-a)^n}$.\n' +
      '**Phân thức bậc 2:** $\\frac{Ms+N}{(s-a)^2+b^2} = M\\frac{s-a}{(s-a)^2+b^2} + \\frac{Ma+N}{b}\\frac{b}{(s-a)^2+b^2}$.\n' +
      '**Tích chập (Convolution):** $f*g(t) = \\int_0^t f(\\lambda)g(t-\\lambda)\\,d\\lambda \\Rightarrow \\mathcal{L}^{-1}\\{F(s)G(s)\\} = f(t) * g(t)$.\n' +
      '**Ngược của hàm $\\ln, \\arctan$:** $f(t) = -\\frac{1}{t}\\mathcal{L}^{-1}\\{F\'(s)\\}(t)$.\n' +
      '**Tịnh tiến $t$:** $\\mathcal{L}^{-1}\\{e^{-as} F(s)\\}(t) = u(t-a)f(t-a)$.',
    steps: [
      'Phân tích mẫu $Q(s)$ thành nhân tử bậc 1 và tam thức bậc 2 vô nghiệm.',
      'Tách phân thức (che tay tìm nhanh hệ số nghiệm đơn, thay $s$ đặc biệt hoặc đồng nhất hệ số cho phần còn lại).',
      'Gom bình phương $(s-a)^2 + b^2$ và chia đúng hệ số $b$ trước hàm $\\sin bt$.',
    ],
    traps:
      'Quên chia lại $b$ trước hàm $\\sin bt$: $\\mathcal{L}^{-1}\\left\\{\\frac{3}{s^2+25}\\right\\} = \\frac{3}{5}\\sin 5t$. Với tích phân ảnh $\\mathcal{L}^{-1}\\{F(s)/s\\} = \\int_0^t f(\\tau)d\\tau$, có thể dùng thay cho tách phân thức nếu mẫu có $s$ mũ cao.',
    example:
      '**Ví dụ (Đề CTTT 2023.2):** Tính $\\mathcal{L}^{-1}\\left\\{\\frac{s^2+2}{s^3-4s^2+8s}\\right\\}$.\n' +
      '$$\\frac{s^2+2}{s(s^2-4s+8)} = \\frac{1}{4s} + \\frac{3(s-2)+10}{4[(s-2)^2+4]} \\xrightarrow{\\mathcal{L}^{-1}} \\frac{1}{4} + \\frac{e^{2t}}{4}(3\\cos 2t + 5\\sin 2t)$$',
    quizzes: [
      {
        q: 'Biến đổi Laplace ngược $\\mathcal{L}^{-1}\\left\\{\\frac{1}{s^2+9}\\right\\}(t)$ bằng:',
        opts: ['$\\sin 3t$', '$\\frac{1}{3}\\sin 3t$', '$\\cos 3t$', '$\\frac{1}{9}\\sin 3t$'],
        ans: 1,
        exp: 'Vì $\\mathcal{L}\\{\\sin 3t\\} = \\frac{3}{s^2+9}$, nên phải nhân $1/3$ ra ngoài.',
      },
      {
        q: 'Tìm $\\mathcal{L}^{-1}\\{F(s)\\}$ với $F(s) = \\ln\\left(\\frac{1}{s^2+1}\\right)$, ta dùng tính chất nào?',
        opts: ['Tích chập', '$f(t) = -\\frac{1}{t}\\mathcal{L}^{-1}\\{F\'(s)\\}$', 'Tịnh tiến $t$', 'Khai triển Maclaurin'],
        ans: 1,
        exp: 'Đạo hàm của $\\ln$ triệt tiêu thành phân thức $\\frac{-2s}{s^2+1}$, suy ra $f(t) = \\frac{2}{t}\\cos t$.',
      },
    ],
    exercises: [
      {
        title: 'Bài 1 · Đề Thi thử 2023.2 NN2',
        body: 'Tìm $\\mathcal{L}^{-1}\\left\\{\\ln\\left(\\frac{1}{s^2+4s+5}\\right)\\right\\}(t)$.',
        hint: '$F\'(s) = \\frac{-(2s+4)}{s^2+4s+5} = -2\\frac{s+2}{(s+2)^2+1}$.',
        sol: '$f(t) = -\\frac{1}{t}\\mathcal{L}^{-1}\\{F\'(s)\\} = \\frac{2}{t}e^{-2t}\\cos t$.',
      },
      {
        title: 'Bài 2 · Ví dụ 3.20 (Tích chập - CLB HTHT)',
        body: 'Tìm $\\mathcal{L}^{-1}\\left\\{\\frac{s}{(s^2+b^2)^2}\\right\\}(t)$ bằng tích chập.',
        hint: 'Tách thành $\\frac{1}{b}\\cdot\\frac{b}{s^2+b^2}\\cdot\\frac{s}{s^2+b^2} \\to \\frac{1}{b}(\\sin bt * \\cos bt)$.',
        sol: '$\\frac{1}{b}\\int_0^t \\sin b\\lambda \\cos b(t-\\lambda)\\,d\\lambda = \\frac{1}{2b}\\int_0^t [\\sin bt + \\sin b(2\\lambda - t)]\\,d\\lambda = \\frac{1}{2b} t\\sin bt$.',
      },
    ],
  },
  {
    id: 'c3-ode',
    chapter: 'Chương 3 · Laplace',
    short: '3.3 Giải PTVP bằng Laplace',
    priority: 'core',
    tag: 'Chương 3 · 1.0–1.5đ chắc chắn',
    title: 'Giải PTVP & Hệ PTVP bằng Laplace',
    signs: 'Đề yêu cầu dùng biến đổi Laplace giải bài toán giá trị ban đầu (cấp 1–4, hàm nhánh Heaviside) hoặc hệ PTVP.',
    formula:
      '**Quy trình:** $\\text{PTVP} \\xrightarrow{\\mathcal{L}} \\text{PT Đại số} \\xrightarrow{\\text{Giải}} X(s) \\xrightarrow{\\mathcal{L}^{-1}} x(t)$.\n' +
      '• $\\mathcal{L}\\{x\'\\} = sX(s) - x(0)$\n' +
      '• $\\mathcal{L}\\{x\'\'\\} = s^2 X(s) - sx(0) - x\'(0)$\n' +
      '• $\\mathcal{L}\\{x\'\'\'\\} = s^3 X(s) - s^2 x(0) - sx\'(0) - x\'\'(0)$\n' +
      '• $\\mathcal{L}\\{x^{(4)}\\} = s^4 X(s) - s^3 x(0) - s^2 x\'(0) - sx\'\'(0) - x\'\'\'(0)$\n' +
      '*(Ghi chú: Dạng PTVP có hệ số chứa $t$ dùng $\\mathcal{L}\\{tx^{(n)}\\} = -\\frac{d}{ds}\\mathcal{L}\\{x^{(n)}\\}$ thuộc phần phân loại 9–10đ, mục tiêu B có thể bỏ qua.)*',
    steps: [
      'Đặt $X(s) = \\mathcal{L}\\{x(t)\\}$, tác động $\\mathcal{L}$ vào hai vế và thay đúng điều kiện đầu.',
      'Rút $X(s) = \\frac{P(s)}{Q(s)}$ (hoặc giải hệ đại số tìm $X(s), Y(s)$ bằng định thức Cramer).',
      'Tách phân thức và lấy $\\mathcal{L}^{-1}$ tìm nghiệm $x(t)$ (nếu có $u(t-a)$ nhớ dịch chuyển mọi chữ $t$).',
    ],
    traps:
      'Sai dấu khi thay điều kiện đầu âm ($x\'(0) = -3 \\Rightarrow -x\'(0) = +3$) hoặc quên nhân hệ số trước $x\'\'$ vào cả cụm điều kiện đầu ($4x\'\' \\to 4[s^2X - sx(0) - x\'(0)]$).',
    example:
      '**Ví dụ (Ví dụ 3.7 - CLB HTHT):** $x\'\' + 8x\' + 15x = 0$, $x(0) = 2, x\'(0) = -3$.\n' +
      '$$(s^2+8s+15)X(s) = 2s + 13 \\Rightarrow X(s) = \\frac{1}{2}\\left(\\frac{7}{s+3} - \\frac{3}{s+5}\\right)$$\n' +
      'Vậy $x(t) = \\frac{1}{2}(7e^{-3t} - 3e^{-5t})$.',
    quizzes: [
      {
        q: 'Với $x(0) = 2, x\'(0) = -3$, biến đổi Laplace $\\mathcal{L}\\{x\'\'(t)\\}$ là:',
        opts: ['$s^2 X(s) - 2s - 3$', '$s^2 X(s) - 2s + 3$', '$s^2 X(s) + 2s - 3$', '$s^2 X(s) - 3s + 2$'],
        ans: 1,
        exp: '$s^2 X(s) - sx(0) - x\'(0) = s^2 X(s) - 2s - (-3) = s^2 X(s) - 2s + 3$.',
      },
      {
        q: 'Biến đổi Laplace của hàm nhánh $f(t) = \\begin{cases} -1, & 0 \\le t < 2 \\\\ 0, & t \\ge 2 \\end{cases}$ là:',
        opts: ['$\\frac{e^{-2s}-1}{s}$', '$\\frac{1-e^{-2s}}{s}$', '$\\frac{-e^{-2s}}{s}$', '$\\frac{-1}{s}$'],
        ans: 0,
        exp: '$\\int_0^2 -e^{-st}dt = \\left.\\frac{e^{-st}}{s}\\right|_0^2 = \\frac{e^{-2s}-1}{s}$.',
      },
    ],
    exercises: [
      {
        title: 'Bài 1 · Đề CK 2022.2 NN2',
        body: 'Giải bằng Laplace: $y^{(3)} - 6y\'\' + 12y\' - 8y = 0$, $y(0) = y\'\'(0) = 0, y\'(0) = 1$.',
        hint: '$s^3 - 6s^2 + 12s - 8 = (s-2)^3$. Vế phải là $s - 6 = (s-2) - 4$.',
        sol: '$Y(s) = \\frac{1}{(s-2)^2} - \\frac{4}{(s-2)^3} \\Rightarrow y(t) = te^{2t} - 2t^2 e^{2t}$.',
      },
      {
        title: 'Bài 2 · Đề CK 2023.2 NN2',
        body: 'Giải bằng Laplace: $x^{(4)} + 8x\'\' + 16x = 0$, $x(0)=x\'(0)=x^{(3)}(0)=0, x\'\'(0)=5$.',
        hint: '$s^4 + 8s^2 + 16 = (s^2+4)^2$. Áp $\\mathcal{L}^{-1}\\left\\{\\frac{2ks}{(s^2+k^2)^2}\\right\\} = t\\sin kt$.',
        sol: '$X(s) = \\frac{5s}{(s^2+4)^2} = \\frac{5}{4}\\cdot\\frac{2\\cdot 2s}{(s^2+2^2)^2} \\Rightarrow x(t) = \\frac{5}{4}t\\sin 2t$.',
      },
    ],
  },
];
