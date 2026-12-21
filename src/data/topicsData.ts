import { Topic } from '../types';

export const TOPICS: Topic[] = [
  // ==================== CHƯƠNG 1: CHUỖI (5 DẠNG) ====================
  {
    id: 'c1-pos',
    chapter: 'Chương 1 · Chuỗi',
    short: '1.1 Chuỗi số dương',
    priority: 'core',
    tag: 'Chương 1 · 1.0đ chắc chắn (Câu 1a)',
    title: 'Chuỗi số dương & các tiêu chuẩn xét hội tụ',
    intuition:
      'Xét chuỗi số dương thực chất là xem khi cộng vô hạn số dương lại, tổng có bị "chặn" ở một con số hữu hạn (hội tụ) hay tăng mãi lên vô cùng (phân kỳ).',
    signs:
      'Mọi số hạng $a_n > 0$ (với $n$ đủ lớn). Đề yêu cầu xét sự hội tụ hay phân kỳ của $\\sum a_n$.',
    decisionGuide: [
      {
        cue: 'Nhẩm $\\lim_{n\\to\\infty} a_n \\ne 0$ (hoặc không tồn tại)',
        action: 'Kết luận **phân kỳ ngay** theo điều kiện cần.',
      },
      {
        cue: 'Có giai thừa $n!$ hoặc lũy thừa $a^n$ nhân/chia',
        action: 'Dùng **D\'Alembert** ($\\lim \\frac{a_{n+1}}{a_n}$).',
      },
      {
        cue: 'Toàn bộ số hạng có mũ $n$ hoặc $n^2$, dạng $(\\dots)^n$',
        action: 'Dùng **Cauchy** ($\\lim \\sqrt[n]{a_n}$).',
      },
      {
        cue: 'Phân thức, căn, $\\sin\\frac{1}{n}$, $\\tan\\frac{1}{n}$, $e^{1/n}-1$, $\\ln(1+\\frac{1}{n})$',
        action: 'Thay **VCB tương đương** rồi dùng **So sánh 2** với chuỗi Riemann $\\sum \\frac{1}{n^\\alpha}$.',
      },
      {
        cue: 'Có dạng $\\frac{1}{n(\\ln n)^p}$',
        action: 'Dùng **Tích phân** (đặt $u = \\ln x$).',
      },
    ],
    formulaItems: [
      {
        label: 'Điều kiện cần (luôn liếc đầu tiên)',
        content:
          'Nếu $\\sum a_n$ hội tụ thì $\\lim_{n\\to\\infty} a_n = 0$. Ngược lại, nếu $\\lim_{n\\to\\infty} a_n \\ne 0 \\Rightarrow$ chuỗi **phân kỳ**.',
      },
      {
        label: '2 chuỗi chuẩn để đem ra so sánh',
        content:
          '• **Riemann:** $\\sum \\frac{1}{n^\\alpha}$ hội tụ $\\Leftrightarrow \\alpha > 1$ (chú ý $\\alpha = 1$: $\\sum \\frac{1}{n}$ **phân kỳ**).\n' +
          '• **Cấp số nhân:** $\\sum q^n$ hội tụ $\\Leftrightarrow |q| < 1$.',
      },
      {
        label: 'So sánh 1 (bất đẳng thức)',
        content:
          'Với $0 < a_n \\le b_n$: chuỗi lớn $\\sum b_n$ HT $\\Rightarrow$ chuỗi nhỏ $\\sum a_n$ HT; chuỗi nhỏ $\\sum a_n$ PK $\\Rightarrow$ chuỗi lớn $\\sum b_n$ PK.',
      },
      {
        label: 'So sánh 2 (dùng VCB tương đương)',
        content:
          'Nếu $a_n \\sim b_n$ (tức $\\lim_{n\\to\\infty} \\frac{a_n}{b_n} = K \\in (0;+\\infty)$) thì $\\sum a_n$ và $\\sum b_n$ **cùng HT hoặc cùng PK**.',
      },
      {
        label: "D'Alembert & Cauchy",
        content:
          "• **D'Alembert:** $D = \\lim \\frac{a_{n+1}}{a_n}$ ($D<1$: HT, $D>1$: PK, $D=1$: chưa kết luận).\n" +
          '• **Cauchy:** $C = \\lim \\sqrt[n]{a_n}$ ($C<1$: HT, $C>1$: PK, $C=1$: chưa kết luận).',
      },
      {
        label: 'Tiêu chuẩn Tích phân',
        content:
          'Nếu $f(x)$ liên tục, dương, giảm trên $[n_0; +\\infty)$ với $f(n)=a_n$ thì $\\sum a_n$ cùng tính chất với $\\int_{n_0}^{+\\infty} f(x)\\,dx$.',
      },
    ],
    quickRef: {
      title: 'Bảng VCB tương đương hay dùng (khi $u \\to 0$)',
      rows: [
        ['$\\sin u \\sim u$, $\\tan u \\sim u$', '$\\arcsin u \\sim u$, $\\arctan u \\sim u$'],
        ['$e^u - 1 \\sim u$', '$\\ln(1 + u) \\sim u$'],
        ['$1 - \\cos u \\sim \\frac{u^2}{2}$', '$\\sqrt[k]{1 + u} - 1 \\sim \\frac{u}{k}$'],
        ['$(1 + u)^\\alpha - 1 \\sim \\alpha u$', '$a^u - 1 \\sim u\\ln a$'],
      ],
    },
    steps: [
      'Ghi rõ $a_n > 0$ (để khẳng định là chuỗi số dương).',
      'Liếc $\\lim_{n\\to\\infty} a_n$: nếu khác $0$, kết luận phân kỳ ngay.',
      'Chọn đúng tiêu chuẩn theo bảng chọn nhanh 10 giây ở trên.',
      'Tính giới hạn/tích phân rõ ràng và ghi rõ **tên tiêu chuẩn** khi kết luận.',
    ],
    traps:
      'Quên khẳng định chuỗi dương ($a_n > 0$) hay bị trừ 0.25đ. Chỉ thay VCB tương đương trong **tích và thương** khi $n \\to \\infty$, không thay trực tiếp trong hiệu bị triệt tiêu (ví dụ $\\sin u - u$ không được thay thành $u - u = 0$). Nếu $D=1$ hoặc $C=1$, tuyệt đối không kết luận.',
    examples: [
      {
        title: 'Ví dụ 1 · So sánh VCB (Đề CK 2023.2 NN2)',
        problem: 'Xét sự hội tụ của $\\sum_{n=1}^{\\infty} \\frac{\\tan(5/n)}{\\sqrt{n+1}}$.',
        steps: [
          'Nhận xét: với mọi $n \\ge 1$, $\\tan(5/n) > 0$ và $\\sqrt{n+1} > 0 \\Rightarrow a_n > 0$ (chuỗi dương).',
          'Khi $n \\to \\infty$, ta có $u = \\frac{5}{n} \\to 0$ nên $\\tan(5/n) \\sim \\frac{5}{n}$ và $\\sqrt{n+1} \\sim \\sqrt{n}$.',
          'Suy ra $a_n = \\frac{\\tan(5/n)}{\\sqrt{n+1}} \\sim \\frac{5}{n\\sqrt{n}} = \\frac{5}{n^{3/2}} = b_n$.',
          'Xét chuỗi so sánh $\\sum \\frac{5}{n^{3/2}}$: đây là chuỗi Riemann có $\\alpha = \\frac{3}{2} > 1$ nên hội tụ.',
        ],
        conclusion: 'Theo tiêu chuẩn So sánh 2, chuỗi đã cho **hội tụ**.',
      },
      {
        title: "Ví dụ 2 · D'Alembert (Chuỗi có mũ $a^n$)",
        problem: 'Xét sự hội tụ của $\\sum_{n=1}^{\\infty} \\frac{n^2}{3^n}$.',
        steps: [
          'Rõ ràng $a_n = \\frac{n^2}{3^n} > 0$ với mọi $n \\ge 1$ (chuỗi dương).',
          'Viết $a_{n+1} = \\frac{(n+1)^2}{3^{n+1}}$ rồi lập tỉ số $\\frac{a_{n+1}}{a_n} = \\frac{(n+1)^2}{3^{n+1}} \\cdot \\frac{3^n}{n^2} = \\frac{1}{3}\\left(1 + \\frac{1}{n}\\right)^2$.',
          'Lấy giới hạn: $D = \\lim_{n\\to\\infty} \\frac{a_{n+1}}{a_n} = \\frac{1}{3} \\cdot 1^2 = \\frac{1}{3} < 1$.',
        ],
        conclusion: "Theo tiêu chuẩn D'Alembert, chuỗi đã cho **hội tụ**.",
      },
    ],
    quizzes: [
      {
        q: 'Chuỗi $\\sum_{n=1}^{\\infty} \\frac{6^n - 2^n}{5^n + 3^n}$ có tính chất gì?',
        opts: ["Hội tụ theo D'Alembert", 'Phân kỳ vì vi phạm điều kiện cần', 'Hội tụ theo So sánh 2', 'Phân kỳ theo tích phân'],
        ans: 1,
        exp: 'Ta có $\\lim_{n\\to\\infty} a_n = \\lim (6/5)^n = +\\infty \\ne 0$, vi phạm điều kiện cần nên chuỗi phân kỳ ngay.',
      },
      {
        q: "Khi tính được giới hạn D'Alembert $D = \\lim \\frac{a_{n+1}}{a_n} = 1$, ta kết luận gì?",
        opts: ['Chuỗi hội tụ', 'Chuỗi phân kỳ', 'Chưa kết luận được, phải dùng tiêu chuẩn khác', 'Chuỗi bán hội tụ'],
        ans: 2,
        exp: 'Với $D = 1$ (hoặc Cauchy $C = 1$), tiêu chuẩn không cho kết luận. Ví dụ $\\sum 1/n$ và $\\sum 1/n^2$ đều có $D=1$.',
      },
      {
        q: 'Để xét $\\sum_{n=2}^{\\infty} \\frac{1}{n\\sqrt[5]{(\\ln n)^4}}$, nên chọn tiêu chuẩn nào nhanh nhất?',
        opts: ["D'Alembert", 'Cauchy', 'Tích phân', 'Điều kiện cần'],
        ans: 2,
        exp: 'Có dạng $\\frac{1}{n(\\ln n)^p}$ nên dùng tiêu chuẩn tích phân, đặt $u = \\ln x$ tính $\\int_2^{\\infty} \\frac{du}{u^{4/5}} = +\\infty$ (PK).',
      },
    ],
    exercises: [
      {
        title: 'Bài 1 · Đề CK 2023.2 NN1 Kíp 2',
        body: 'Xét sự hội tụ của $\\sum_{n=1}^{\\infty} \\frac{(n+1)^2}{2^n + n}$.',
        hint: "Đánh giá $a_n < \\frac{(n+1)^2}{2^n} = b_n$, rồi dùng D'Alembert cho $\\sum b_n$.",
        sol: "Có $0 < a_n < \\frac{(n+1)^2}{2^n} = b_n$. Dùng D'Alembert: $\\lim \\frac{b_{n+1}}{b_n} = \\frac{1}{2} < 1 \\Rightarrow \\sum b_n$ HT. Theo TCSS 1, chuỗi ban đầu **hội tụ**.",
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
    title: 'Chuỗi đan dấu, Hội tụ tuyệt đối & Bán hội tụ',
    intuition:
      'Với chuỗi có cả dấu $+$ và $-$, ta luôn thử "phóng đại" mọi số hạng thành dương trước ($\\sum |a_n|$): nếu dương vẫn hội tụ thì chắc chắn hội tụ bền vững (HTTĐ); nếu dương phân kỳ mới nhờ các dấu $-$ triệt tiêu bớt qua Leibniz (BHT).',
    signs:
      'Chuỗi có $(-1)^n$, $(-1)^{n-1}$, $\\cos(n\\pi)$ hoặc chứa $\\sin n, \\cos n$ đổi dấu liên tục.',
    decisionGuide: [
      {
        cue: 'Chuỗi trị tuyệt đối $\\sum |a_n|$ hội tụ',
        action: 'Kết luận **hội tụ tuyệt đối (HTTĐ)** và **dừng luôn**.',
      },
      {
        cue: '$\\sum |a_n|$ phân kỳ và có dạng đan dấu $(-1)^n b_n$',
        action: 'Kiểm tra đủ 3 ý **Leibniz** ($b_n > 0$, giảm, $\\lim b_n = 0$). Đạt $\\Rightarrow$ **Bán hội tụ (BHT)**.',
      },
      {
        cue: '$\\lim |a_n| \\ne 0$ (hoặc $L > 1$ trong D\'Alembert/Cauchy)',
        action: 'Kết luận **phân kỳ** (không cần xét Leibniz nữa).',
      },
    ],
    formulaItems: [
      {
        label: 'Hội tụ tuyệt đối (HTTĐ)',
        content: 'Nếu $\\sum |a_n|$ hội tụ $\\Rightarrow \\sum a_n$ **hội tụ** (gọi là HTTĐ).',
      },
      {
        label: 'Bán hội tụ (BHT)',
        content: '$\\sum a_n$ hội tụ **nhưng** $\\sum |a_n|$ phân kỳ.',
      },
      {
        label: 'Tiêu chuẩn Leibniz (cho chuỗi đan dấu $\\sum (-1)^{n-1} b_n$)',
        content:
          'Nếu thỏa đủ 3 điều kiện: (1) $b_n > 0$ với $n$ đủ lớn; (2) dãy $\\{b_n\\}$ **đơn điệu giảm** ($b_{n+1} < b_n$ hoặc $f\'(x) < 0$); (3) $\\lim_{n\\to\\infty} b_n = 0$ $\\Rightarrow$ chuỗi **hội tụ**.',
      },
      {
        label: "D'Alembert / Cauchy mở rộng",
        content:
          'Tính $L = \\lim \\left|\\frac{a_{n+1}}{a_n}\\right|$ hoặc $L = \\lim \\sqrt[n]{|a_n|}$: $L < 1 \\Rightarrow$ **HTTĐ**; $L > 1 \\Rightarrow$ **phân kỳ**.',
      },
    ],
    steps: [
      'Luôn xét chuỗi dương $\\sum |a_n|$ trước (áp dụng mọi tiêu chuẩn của mục 1.1).',
      'Nếu $\\sum |a_n|$ hội tụ $\\Rightarrow$ kết luận **hội tụ tuyệt đối** và dừng.',
      'Nếu $\\sum |a_n|$ phân kỳ và chuỗi đan dấu: chứng minh đủ 3 ý Leibniz.',
      'Thỏa Leibniz $\\Rightarrow$ **bán hội tụ**; nếu $\\lim b_n \\ne 0 \\Rightarrow$ **phân kỳ**.',
    ],
    traps:
      'Quên chứng minh dãy $b_n$ **đơn điệu giảm** bị trừ 0.25–0.5đ. Nhớ đổi $\\cos(n\\pi) = (-1)^n$. Với biểu thức đơn giản như $\\frac{1}{n+2}$, có thể chứng minh giảm bằng $b_{n+1} < b_n$ cho nhanh; biểu thức phức tạp (có $\\ln, \\sqrt{}$) thì đặt hàm $f(x)$ và xét dấu $f\'(x) < 0$.',
    examples: [
      {
        title: 'Ví dụ 1 · Hội tụ tuyệt đối (Đề CK 2023.2 NN1 Kíp 1)',
        problem: 'Xét tính hội tụ của $\\sum_{n=1}^{\\infty} \\frac{(-4)^n (9n^3+n^2)}{(5n+2)!}$.',
        steps: [
          "Có giai thừa $(5n+2)!$ và lũy thừa $(-4)^n$ nên dùng D'Alembert mở rộng.",
          'Lập tỉ số: $\\left|\\frac{a_{n+1}}{a_n}\\right| = \\frac{4^{n+1}(9(n+1)^3+(n+1)^2)}{(5n+7)!} \\cdot \\frac{(5n+2)!}{4^n(9n^3+n^2)}$.',
          'Rút gọn giai thừa: $\\frac{(5n+2)!}{(5n+7)!} = \\frac{1}{(5n+7)(5n+6)(5n+5)(5n+4)(5n+3)}$.',
          'Tính giới hạn: $L = \\lim_{n\\to\\infty} \\frac{4}{(5n+7)\\cdots(5n+3)} \\cdot \\frac{9(n+1)^3+(n+1)^2}{9n^3+n^2} = 0 \\cdot 1 = 0 < 1$.',
        ],
        conclusion: "Theo D'Alembert mở rộng, chuỗi **hội tụ tuyệt đối** (nên cũng hội tụ).",
      },
      {
        title: 'Ví dụ 2 · Bán hội tụ (Chứng minh đủ 3 ý Leibniz)',
        problem: 'Xét HTTĐ hay BHT của $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{\\sqrt{n}}$.',
        steps: [
          'Bước 1 (Xét $\\sum |a_n|$): $|a_n| = \\frac{1}{\\sqrt{n}} = \\frac{1}{n^{1/2}}$. Chuỗi Riemann có $\\alpha = \\frac{1}{2} \\le 1$ nên **phân kỳ** (không HTTĐ).',
          'Bước 2 (Xét Leibniz với $b_n = \\frac{1}{\\sqrt{n}}$): (i) $b_n > 0$ ($\\forall n \\ge 1$). (ii) Vì $\\sqrt{n+1} > \\sqrt{n} \\Rightarrow b_{n+1} < b_n$ nên dãy giảm. (iii) $\\lim_{n\\to\\infty} \\frac{1}{\\sqrt{n}} = 0$.',
          'Đủ 3 điều kiện Leibniz nên chuỗi gốc $\\sum \\frac{(-1)^n}{\\sqrt{n}}$ **hội tụ**.',
        ],
        conclusion: 'Chuỗi gốc hội tụ nhưng $\\sum |a_n|$ phân kỳ $\\Rightarrow$ chuỗi **bán hội tụ**.',
      },
    ],
    skippedNote: 'Đã bỏ phần Phép nhân chuỗi (tích Cauchy) vì rất hiếm xuất hiện ở nhóm câu 6–7 điểm.',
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
        hint: "Xét $f(x) = \\frac{\\ln(2x)}{\\sqrt{3x}}$, tính $f'(x)$ để chứng minh giảm với $x \\ge 4$, dùng L'Hôpital tính $\\lim$.",
        sol: "$f'(x) = \\frac{2-\\ln(2x)}{2\\sqrt{3}x^{3/2}} < 0$ khi $2x > e^2 \\approx 7.39$ ($n \\ge 4$). L'Hôpital: $\\lim \\frac{2/x}{3/(2\\sqrt{3x})} = 0$. Chuỗi **hội tụ** (và là **bán hội tụ** vì $\\frac{\\ln 2n}{\\sqrt{3n}} > \\frac{1}{\\sqrt{3n}}$).",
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
    id: 'c1-pow',
    chapter: 'Chương 1 · Chuỗi',
    short: '1.3 Chuỗi lũy thừa (Miền HT)',
    priority: 'core',
    tag: 'Chương 1 · 1.0đ chắc chắn (Câu 2)',
    title: 'Chuỗi lũy thừa: Bán kính & Miền hội tụ',
    intuition:
      'Miền hội tụ luôn là một khoảng đối xứng $(-R; R)$ quanh tâm $0$ — việc duy nhất còn lại là cắm trực tiếp 2 đầu mút $\\pm R$ vào để xem có lấy dấu ngoặc vuông `[` `]` hay ngoặc tròn `(` `)`.',
    signs:
      'Chuỗi có dạng $\\sum a_n [g(x)]^n$, thường là $(x-x_0)^n$, $\\left(\\frac{ax+b}{cx+d}\\right)^n$ hoặc $(\\cos x)^n$.',
    formulaItems: [
      {
        label: 'Bán kính hội tụ $R$ (sau khi đặt $y = g(x)$ đưa về $\\sum a_n y^n$)',
        content:
          '$$R = \\lim_{n\\to\\infty}\\left|\\frac{a_n}{a_{n+1}}\\right| \\quad \\text{hoặc} \\quad R = \\lim_{n\\to\\infty}\\frac{1}{\\sqrt[n]{|a_n|}}$$\n' +
          '*(Mẹo nhớ: **$a_n$ ở TỬ, $a_{n+1}$ ở MẪU** để ra thẳng $R$, ngược với D\'Alembert!)*',
      },
      {
        label: 'Quy tắc kết luận theo $R$',
        content:
          '• $R = 0$: chỉ hội tụ tại $y = 0$.\n' +
          '• $R = +\\infty$: hội tụ với mọi $y \\in \\mathbb{R}$.\n' +
          '• $0 < R < +\\infty$: hội tụ với $y \\in (-R; R)$ và **bắt buộc xét thêm $y = R$ và $y = -R$**.',
      },
    ],
    steps: [
      'Đặt $y = g(x)$ (ghi ĐKXĐ nếu có mẫu số) để đưa về $\\sum a_n y^n$.',
      'Tìm bán kính $R$ bằng công thức tỉ số $\\left|\\frac{a_n}{a_{n+1}}\\right|$ hoặc căn $\\frac{1}{\\sqrt[n]{|a_n|}}$.',
      'Ghi khoảng hội tụ $-R < y < R$.',
      'Thay thẳng $y = R$ và $y = -R$ vào chuỗi ban đầu để xét hội tụ/phân kỳ của chuỗi số (quay về mục 1.1 & 1.2).',
      'Giải bất phương trình tìm $x$, giao với ĐKXĐ rồi kết luận miền hội tụ.',
    ],
    traps:
      'Quên xét 2 đầu mút $y = \\pm R$ mất ngay 0.5đ. Khi gặp dạng $\\left(\\frac{An+B}{An+C}\\right)^n$ tại đầu mút, nhớ giới hạn dạng $1^\\infty = e^{\\dots} \\ne 0 \\Rightarrow$ phân kỳ do vi phạm điều kiện cần.',
    examples: [
      {
        title: 'Ví dụ · Tìm miền hội tụ 4 bước (Đề CTTT 2023.2)',
        problem: 'Tìm miền hội tụ của $\\sum_{n=1}^{\\infty} \\frac{(-1)^{n+1}}{n+2}(x-1)^n$.',
        steps: [
          'Bước 1 (Đặt ẩn): Đặt $y = x - 1$, chuỗi trở thành $\\sum_{n=1}^{\\infty} \\frac{(-1)^{n+1}}{n+2} y^n$ với $a_n = \\frac{(-1)^{n+1}}{n+2}$.',
          'Bước 2 (Tìm $R$): $R = \\lim_{n\\to\\infty}\\left|\\frac{a_n}{a_{n+1}}\\right| = \\lim_{n\\to\\infty} \\frac{n+3}{n+2} = 1 \\Rightarrow$ khoảng hội tụ $y \\in (-1; 1)$.',
          'Bước 3 (Xét đầu mút $y = 1$): Chuỗi thành $\\sum_{n=1}^{\\infty} \\frac{(-1)^{n+1}}{n+2}$. Đây là chuỗi đan dấu với $b_n = \\frac{1}{n+2} > 0$, giảm, $\\lim b_n = 0 \\Rightarrow$ **hội tụ** (Leibniz).',
          'Bước 4 (Xét đầu mút $y = -1$): Chuỗi thành $\\sum_{n=1}^{\\infty} \\frac{(-1)^{n+1}(-1)^n}{n+2} = \\sum_{n=1}^{\\infty} \\frac{-1}{n+2}$. So sánh với $\\sum \\frac{1}{n}$ ($\\alpha = 1$) $\\Rightarrow$ **phân kỳ**.',
          'Bước 5 (Trả biến $x$): Có $y \\in (-1; 1] \\iff -1 < x - 1 \\le 1 \\iff 0 < x \\le 2$.',
        ],
        conclusion: 'Miền hội tụ của chuỗi là $x \\in (0; 2]$.',
      },
    ],
    skippedNote: 'Đã lược bỏ phát biểu hàn lâm Định lý Abel và toàn bộ bài Chuỗi hàm / Hội tụ đều (Cauchy, Dirichlet) vì không cần cho mục tiêu 6–7đ.',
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
    short: '1.4 Maclaurin & Taylor',
    priority: 'core',
    tag: 'Chương 1 · 1.0đ (Câu 3)',
    title: 'Khai triển Maclaurin & Taylor của hàm số',
    intuition:
      'Thay vì tính đạo hàm cấp $n$ rất khổ, ta thuộc 6 khai triển mẫu rồi biến đổi hàm đề cho về đúng khuôn mẫu đó và thay biến vào.',
    signs: 'Đề yêu cầu khai triển $f(x)$ thành chuỗi Maclaurin (quanh $0$) hoặc Taylor quanh $x_0$.',
    decisionGuide: [
      {
        cue: 'Taylor quanh $x_0 \\ne 0$',
        action: 'Đặt $t = x - x_0$, viết lại hàm theo $t$, khai triển Maclaurin cho $t$ rồi trả $t = x - x_0$.',
      },
      {
        cue: 'Phân thức $\\frac{1}{ax^2+bx+c}$',
        action: 'Tách thành $\\frac{A}{p-x} + \\frac{B}{q-x}$, rút $p, q$ ra ngoài rồi dùng $\\frac{1}{1-u} = \\sum u^n$.',
      },
      {
        cue: 'Hàm $\\ln(a + bx)$ hoặc $\\ln\\left(\\frac{a-x}{b-x}\\right)$',
        action: 'Đưa về $\\ln a + \\ln\\left(1 + \\frac{b}{a}x\\right)$ rồi áp công thức $\\ln(1+u)$.',
      },
      {
        cue: 'Hàm $\\int_0^x g(t)\\,dt$',
        action: 'Khai triển $g(t)$ trước rồi lấy tích phân từng số hạng (không cần tính $C$ vì $f(0)=0$).',
      },
    ],
    formulaItems: [
      {
        label: '6 khai triển Maclaurin bắt buộc thuộc (chỉ thay $x$ bằng $u$)',
        content:
          '• $e^u = \\sum_{n=0}^{\\infty} \\frac{u^n}{n!}$ ($u \\in \\mathbb{R}$)\n' +
          '• $\\cos u = \\sum_{n=0}^{\\infty} \\frac{(-1)^n u^{2n}}{(2n)!}$ ($u \\in \\mathbb{R}$)\n' +
          '• $\\sin u = \\sum_{n=0}^{\\infty} \\frac{(-1)^n u^{2n+1}}{(2n+1)!}$ ($u \\in \\mathbb{R}$)\n' +
          '• $\\frac{1}{1-u} = \\sum_{n=0}^{\\infty} u^n$ ($|u| < 1$)\n' +
          '• $\\ln(1+u) = \\sum_{n=1}^{\\infty} \\frac{(-1)^{n+1} u^n}{n}$ ($u \\in (-1;1]$)\n' +
          '• $\\ln(1-u) = -\\sum_{n=1}^{\\infty} \\frac{u^n}{n}$ ($u \\in [-1;1)$)',
      },
    ],
    steps: [
      'Nếu là Taylor quanh $x_0$: đặt $t = x - x_0$ để quy về Maclaurin theo $t$.',
      'Biến đổi đại số đưa hàm về đúng dạng $e^u, \\sin u, \\cos u, \\frac{1}{1-u}, \\ln(1\\pm u)$.',
      'Áp công thức khai triển và ghi rõ điều kiện hội tụ của **từng** số hạng.',
      'Lấy **giao** các điều kiện hội tụ (ví dụ $|x|<4$ và $|x|<5 \\Rightarrow |x|<4$).',
    ],
    traps:
      'Quên ghi miền hội tụ mất 0.25đ. Khi rút hằng số từ mẫu số $\\frac{1}{4-x}$, phải viết đúng $\\frac{1}{4}\\cdot\\frac{1}{1 - x/4}$ (điều kiện là $|x/4|<1 \\iff |x|<4$, không phải $|x|<1$).',
    examples: [
      {
        title: 'Ví dụ 1 · Tách phân thức (Đề CK 2022.2 NN2)',
        problem: 'Khai triển Maclaurin hàm $f(x) = \\frac{1}{x^2 - 9x + 20}$.',
        steps: [
          'Phân tích mẫu: $x^2 - 9x + 20 = (x - 4)(x - 5) = (4 - x)(5 - x)$.',
          'Tách phân thức: $\\frac{1}{(4-x)(5-x)} = \\frac{1}{4-x} - \\frac{1}{5-x}$ (quy đồng kiểm tra: $(5-x)-(4-x)=1$, đúng!).',
          'Đưa về dạng $\\frac{1}{1-u}$: $\\frac{1}{4}\\cdot\\frac{1}{1-\\frac{x}{4}} - \\frac{1}{5}\\cdot\\frac{1}{1-\\frac{x}{5}}$.',
          'Áp công thức: $\\frac{1}{4}\\sum_{n=0}^{\\infty}\\left(\\frac{x}{4}\\right)^n$ ($|x|<4$) trừ $\\frac{1}{5}\\sum_{n=0}^{\\infty}\\left(\\frac{x}{5}\\right)^n$ ($|x|<5$).',
          'Gom lại và lấy giao miền: $\\min(4, 5) = 4 \\Rightarrow |x| < 4$.',
        ],
        conclusion: '$f(x) = \\sum_{n=0}^{\\infty}\\left(\\frac{1}{4^{n+1}} - \\frac{1}{5^{n+1}}\\right)x^n$, hội tụ khi $|x| < 4$.',
      },
      {
        title: 'Ví dụ 2 · Taylor quanh $x_0 = 1$',
        problem: 'Khai triển Taylor hàm $f(x) = e^{2x}$ quanh $x_0 = 1$.',
        steps: [
          'Đặt $t = x - 1 \\Rightarrow x = t + 1$.',
          'Thay vào hàm: $f(x) = e^{2(t+1)} = e^2 \\cdot e^{2t}$.',
          'Áp khai triển $e^u$ với $u = 2t$: $e^2 \\sum_{n=0}^{\\infty} \\frac{(2t)^n}{n!} = e^2 \\sum_{n=0}^{\\infty} \\frac{2^n}{n!} t^n$ ($\\forall t \\in \\mathbb{R}$).',
          'Trả lại biến $t = x - 1$.',
        ],
        conclusion: '$f(x) = e^2 \\sum_{n=0}^{\\infty} \\frac{2^n}{n!}(x-1)^n$, hội tụ với mọi $x \\in \\mathbb{R}$.',
      },
    ],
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
        hint: "Tính $f'(x) = x^5 \\cos(x^2)$, thay khai triển $\\cos u$, rồi tích phân từng số hạng ($f(0)=0$).",
        sol: "$f'(x) = \\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{4n+5}}{(2n)!} \\Rightarrow f(x) = \\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{4n+6}}{(4n+6)(2n)!}$ ($\\forall x \\in \\mathbb{R}$).",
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
    short: '1.5 Chuỗi Fourier cơ bản',
    priority: 'medium',
    tag: 'Chương 1 · Ôn chắc kiếm thêm điểm',
    title: 'Chuỗi Fourier chu kỳ $2\\pi$ (chẵn, lẻ & Dirichlet)',
    intuition:
      'Mọi hàm tuần hoàn đều có thể "ghép" từ tổng vô hạn các sóng $\\cos(nx)$ và $\\sin(nx)$ — nếu hàm chẵn chỉ cần sóng $\\cos$, hàm lẻ chỉ cần sóng $\\sin$.',
    signs:
      'Đề cho hàm tuần hoàn chu kỳ $2\\pi$ trên $[-\\pi; \\pi]$ hoặc trên $(0; \\pi)$ yêu cầu khai triển chỉ chứa $\\cos$ hoặc chỉ chứa $\\sin$.',
    decisionGuide: [
      {
        cue: 'Hàm chẵn (hoặc đề bảo khai triển chỉ chứa $\\cos$)',
        action: '$b_n = 0$. Chỉ tính $a_0$ và $a_n$ trên $[0; \\pi]$ rồi nhân $2$.',
      },
      {
        cue: 'Hàm lẻ (hoặc đề bảo khai triển chỉ chứa $\\sin$)',
        action: '$a_0 = a_n = 0$. Chỉ tính $b_n$ trên $[0; \\pi]$ rồi nhân $2$.',
      },
      {
        cue: 'Hàm không chẵn không lẻ trên $[-\\pi; \\pi]$',
        action: 'Tính đủ cả $a_0, a_n, b_n$ bằng tích phân từ $-\\pi$ đến $\\pi$.',
      },
    ],
    formulaItems: [
      {
        label: 'Dạng chuỗi chu kỳ $2\\pi$',
        content:
          '$$f(x) = \\frac{a_0}{2} + \\sum_{n=1}^{\\infty} \\left(a_n\\cos nx + b_n\\sin nx\\right)$$',
      },
      {
        label: 'Trường hợp hàm chẵn (chỉ $\\cos$)',
        content:
          '$b_n = 0$; $\\quad a_0 = \\frac{2}{\\pi}\\int_0^\\pi f(x)\\,dx$; $\\quad a_n = \\frac{2}{\\pi}\\int_0^\\pi f(x)\\cos(nx)\\,dx$.',
      },
      {
        label: 'Trường hợp hàm lẻ (chỉ $\\sin$)',
        content:
          '$a_0 = a_n = 0$; $\\quad b_n = \\frac{2}{\\pi}\\int_0^\\pi f(x)\\sin(nx)\\,dx$.',
      },
      {
        label: 'Định lý Dirichlet (hay hỏi ý phụ)',
        content:
          'Tại điểm liên tục $x$: $S(x) = f(x)$. Tại điểm gián đoạn loại 1 $c$: $S(c) = \\frac{f_+(c) + f_-(c)}{2}$.',
      },
    ],
    steps: [
      'Kiểm tra hàm chẵn/lẻ (hoặc xem đề yêu cầu mở rộng thành $\\cos$/$\\sin$).',
      'Tính tích phân từng phần cẩn thận; nhớ $\\cos(n\\pi) = (-1)^n$, $\\sin(n\\pi) = 0$.',
      'Thay vào công thức chuỗi — **luôn nhớ chia đôi $\\frac{a_0}{2}$**.',
    ],
    traps:
      'Quên chia 2 cho $a_0$ là lỗi mất điểm phổ biến nhất! Khi tích phân gặp mẫu $(n^2 - k^2)$ (ví dụ tích $\\cos 3x\\sin nx$), bắt buộc tách riêng $n = k$ để tránh chia cho $0$.',
    examples: [
      {
        title: 'Ví dụ · Hàm chẵn trình bày đủ bước từng phần (Đề CK 2021.3)',
        problem: 'Khai triển hàm chẵn $f(x) = 3x - 3\\pi$ trên $[0, \\pi]$, chu kỳ $2\\pi$.',
        steps: [
          'Vì hàm chẵn nên $b_n = 0$.',
          'Tính $a_0$: $a_0 = \\frac{2}{\\pi}\\int_0^\\pi (3x - 3\\pi)\\,dx = \\frac{2}{\\pi}\\left[\\frac{3}{2}x^2 - 3\\pi x\\right]_0^\\pi = \\frac{2}{\\pi}\\left(-\\frac{3\\pi^2}{2}\\right) = -3\\pi$.',
          'Tính $a_n$ bằng từng phần: đặt $u = 3x - 3\\pi \\Rightarrow du = 3\\,dx$; $dv = \\cos(nx)\\,dx \\Rightarrow v = \\frac{\\sin(nx)}{n}$.',
          'Áp công thức: $a_n = \\frac{2}{\\pi}\\left[\\left.(3x-3\\pi)\\frac{\\sin nx}{n}\\right|_0^\\pi - \\int_0^\\pi \\frac{3}{n}\\sin(nx)\\,dx\\right]$.',
          'Số hạng đầu bằng $0$ (vì $\\sin n\\pi = \\sin 0 = 0$). Số hạng sau: $\\frac{2}{\\pi}\\cdot\\frac{3}{n^2}[\\cos nx]_0^\\pi = \\frac{6}{\\pi n^2}((-1)^n - 1)$.',
          'Nhận xét: với $n$ chẵn thì $(-1)^n - 1 = 0$; với $n = 2k+1$ lẻ thì $(-1)^n - 1 = -2 \\Rightarrow a_{2k+1} = -\\frac{12}{\\pi(2k+1)^2}$.',
        ],
        conclusion: '$f(x) = -\\frac{3\\pi}{2} - \\sum_{k=0}^{\\infty} \\frac{12}{\\pi(2k+1)^2}\\cos[(2k+1)x]$ (đã chia đôi $a_0$).',
      },
    ],
    skippedNote: 'Mục tiêu 6–7đ ưu tiên thành thạo chu kỳ $2\\pi$ (chẵn/lẻ). Dạng chu kỳ $2l$ tổng quát chỉ khác ở chỗ thay $nx$ bằng $\\frac{n\\pi x}{l}$.',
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

  // ==================== CHƯƠNG 2: PTVP (6 DẠNG) ====================
  {
    id: 'c2-sep',
    chapter: 'Chương 2 · PTVP',
    short: '2.1 Phân ly & Đưa về phân ly',
    priority: 'core',
    tag: 'Chương 2 · Dạng dễ ăn điểm nhất',
    title: 'PTVP biến số phân ly & Đưa về phân ly',
    intuition:
      'Chỉ cần dồn hết $y$ sang một bên với $dy$, hết $x$ sang một bên với $dx$, rồi lấy nguyên hàm hai vế là xong.',
    signs: 'Tách được $x$ đi với $dx$, $y$ đi với $dy$; hoặc lặp lại nguyên cụm $ax + by + c$.',
    decisionGuide: [
      {
        cue: 'Tích/thương tách riêng được biến $x$ và biến $y$',
        action: 'Chia để đưa về $f(y)\\,dy = g(x)\\,dx$, nhớ **xét biểu thức bị chia $= 0$ trước**.',
      },
      {
        cue: 'Xuất hiện lặp lại cụm $ax + by + c$',
        action: 'Đặt $u = ax + by + c \\Rightarrow u\' = a + by\'$, đưa về phân ly theo $(x, u)$.',
      },
    ],
    formulaItems: [
      {
        label: 'Dạng phân ly',
        content: '$f(y)\\,dy = g(x)\\,dx \\Rightarrow \\int f(y)\\,dy = \\int g(x)\\,dx + C$.',
      },
      {
        label: 'Dạng đưa về phân ly',
        content: "$y' = F(ax + by + c) \\Rightarrow$ đặt $u = ax + by + c$, suy ra $u' = a + by'$.",
      },
    ],
    steps: [
      "Viết $y' = \\frac{dy}{dx}$ nếu đề cho dạng $y'$.",
      'Trước khi chia cho biểu thức $h(y)$ hoặc $k(x)$, **bắt buộc xét riêng $h(y)=0, k(x)=0$** xem có thỏa mãn PT gốc không.',
      'Lấy nguyên hàm hai vế $\\int f(y)\\,dy = \\int g(x)\\,dx + C$.',
      'Thay điều kiện đầu (nếu có) để tìm $C$ và kết luận.',
    ],
    traps:
      'Quên xét nghiệm kỳ dị trước khi chia bị trừ 0.25đ. Khi hai vế đều có $\\ln$, viết hằng số $C_1 = \\ln|C|$ ($C \\ne 0$) để khử $\\ln$ cho gọn, sau đó thử $C = 0$ xem có gộp luôn nghiệm kỳ dị không.',
    examples: [
      {
        title: 'Ví dụ 1 · Tách biến có xét nghiệm kỳ dị',
        problem: "Giải $y' = (y - 1)^2$.",
        steps: [
          'Nhận xét: muốn chia hai vế cho $(y - 1)^2$, ta phải xét riêng $y - 1 = 0 \\iff y = 1$.',
          'Thử $y = 1$ vào PT gốc: $VT = (1)\' = 0$, $VP = (1 - 1)^2 = 0 \\Rightarrow$ **$y = 1$ là một nghiệm kỳ dị**.',
          'Với $y \\ne 1$: viết $\\frac{dy}{(y - 1)^2} = dx$.',
          'Lấy nguyên hàm hai vế: $-\\frac{1}{y - 1} = x + C \\iff y = 1 - \\frac{1}{x + C}$.',
        ],
        conclusion: 'Nghiệm gồm $y = 1 - \\frac{1}{x + C}$ và nghiệm kỳ dị $y = 1$.',
      },
      {
        title: 'Ví dụ 2 · Đặt ẩn phụ $u = x - y$ (Đề cương 2.1h)',
        problem: "Giải $y' = \\frac{x - y - 1}{x - y - 2}$.",
        steps: [
          "Lặp lại cụm $x - y$, đặt $u = x - y \\Rightarrow u' = 1 - y' \\Rightarrow y' = 1 - u'$.",
          "Thay vào PT: $1 - u' = \\frac{u - 1}{u - 2} \\iff u' = 1 - \\frac{u - 1}{u - 2} = \\frac{-1}{u - 2}$.",
          'Tách biến: $(u - 2)\\,du = -dx$.',
          'Nguyên hàm hai vế: $\\frac{(u - 2)^2}{2} = -x + C_1 \\iff (u - 2)^2 + 2x = C$ (với $C = 2C_1$).',
          'Trả lại biến $u = x - y$.',
        ],
        conclusion: 'Nghiệm tổng quát: $(x - y - 2)^2 + 2x = C$.',
      },
    ],
    skippedNote: 'Đã bỏ dạng khuyết $x, y$ cấp 1 tham số hóa vì hiếm ra trong nhóm câu 6–7 điểm.',
    quizzes: [
      {
        q: "Khi giải $y' = y^2 - 2y + 1$ bằng tách biến, trước khi chia cho $(y-1)^2$ ta phải làm gì?",
        opts: ['Nhân hai vế với $x$', 'Xét riêng $y = 1$ xem có thỏa mãn không', 'Đặt $u = y/x$', 'Lấy đạo hàm hai vế'],
        ans: 1,
        exp: 'Phải xét riêng $y - 1 = 0 \\iff y = 1$. Thay vào PT gốc thấy $0 = 0$, nên $y = 1$ là nghiệm kỳ dị.',
      },
      {
        q: "Để giải $y' = \\cos(x - y)$, phép đặt ẩn phụ đúng là:",
        opts: ['$u = y/x$', "$u = x - y$, suy ra $y' = 1 - u'$", '$u = y^{-1}$', '$u = \\cos y$'],
        ans: 1,
        exp: "Vì lặp lại cụm $x - y$, đặt $u = x - y \\Rightarrow u' = 1 - y' \\Rightarrow y' = 1 - u'$.",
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
    title: 'Phương trình vi phân đẳng cấp cấp 1',
    intuition:
      'Mọi hạng tử có "cùng bậc" (ví dụ $x^2, xy, y^2$ đều bậc 2), nên khi chia tất cả cho bậc cao nhất của $x$, phương trình chỉ còn phụ thuộc vào đúng một tỉ số $u = y/x$.',
    signs: "Mọi hạng tử đồng bậc theo $x, y$, viết được dạng $y' = F\\left(\\frac{y}{x}\\right)$ (hoặc tỉ số 2 đường thẳng song song).",
    formulaItems: [
      {
        label: 'Dạng đẳng cấp chuẩn',
        content:
          "$$y' = F\\!\\left(\\frac{y}{x}\\right) \\xrightarrow{\\text{đặt } u = y/x,\\ y' = u'x + u} \\frac{du}{F(u) - u} = \\frac{dx}{x}$$",
      },
      {
        label: 'Trường hợp 2 đường thẳng song song ($\\Delta = 0$)',
        content:
          "Với $y' = F\\!\\left(\\frac{a_1x + b_1y + c_1}{a_2x + b_2y + c_2}\\right)$ mà $\\frac{a_1}{a_2} = \\frac{b_1}{b_2}$: đặt thẳng $u = a_1x + b_1y$ (đưa về phân ly ở 2.1).",
      },
    ],
    steps: [
      'Xét $x = 0$ nếu cần chia cho $x$. Chia cả tử và mẫu cho bậc cao nhất của $x$.',
      "Đặt $u = y/x$, thay $y' = u'x + u$ vào để đưa về phân ly.",
      'Xét $F(u) - u = 0$ tìm nghiệm kỳ dị rồi lấy nguyên hàm hai vế.',
      'Trả lại biến cũ $u = y/x$.',
    ],
    traps: "Lỗi kinh điển: viết nhầm $y' = u'x$ mà quên cộng $+u$. Luôn nhớ $(ux)' = u'x + u$.",
    examples: [
      {
        title: 'Ví dụ · Đẳng cấp chuẩn (Đề CK 2022.2 NN2)',
        problem: 'Giải $\\frac{dy}{dx} = \\frac{x^2 + 9xy + y^2}{9x^2}$.',
        steps: [
          'Với $x \\ne 0$, chia tử và mẫu cho $x^2$: $y\' = \\frac{1}{9} + \\frac{y}{x} + \\frac{1}{9}\\left(\\frac{y}{x}\\right)^2$.',
          "Đặt $u = \\frac{y}{x} \\Rightarrow y = ux \\Rightarrow y' = u'x + u$.",
          "Thay vào PT: $u'x + u = \\frac{1}{9} + u + \\frac{u^2}{9}$. Khử $u$ hai vế: $u'x = \\frac{1 + u^2}{9}$.",
          'Tách biến (vì $1 + u^2 > 0$ nên không cần xét nghiệm kỳ dị): $\\frac{du}{1 + u^2} = \\frac{dx}{9x}$.',
          'Nguyên hàm hai vế: $\\arctan u = \\frac{1}{9}\\ln|x| + C$. Trả lại biến $u = \\frac{y}{x}$.',
        ],
        conclusion: 'Nghiệm tổng quát: $\\arctan\\left(\\frac{y}{x}\\right) = \\frac{1}{9}\\ln|x| + C$.',
      },
    ],
    skippedNote: 'Đã bỏ trường hợp $\\Delta \\ne 0$ (đổi gốc tọa độ $x = u+\\alpha, y = v+\\beta$) vì giải dài, ít cần cho mục tiêu 6–7đ.',
    quizzes: [
      {
        q: "Khi đặt $u = y/x$ trong phương trình đẳng cấp thì $y'$ bằng:",
        opts: ["$u'$", "$u'x$", "$u'x + u$", "$u'x - u$"],
        ans: 2,
        exp: "Vì $y = u(x)\\cdot x$, lấy đạo hàm tích cho $y' = u'x + u$.",
      },
      {
        q: "Với $y' = \\frac{x+y+1}{2x+2y+3}$ (có $\\Delta = 0$), phép đặt đúng là:",
        opts: ['$x = u+1, y = v+2$', '$u = x + y$', '$u = y/x$', '$u = y^{-1}$'],
        ans: 1,
        exp: 'Vì $a_1/a_2 = b_1/b_2 = 1/2$ nên đặt $u = x + y$ đưa thẳng về phương trình phân ly.',
      },
    ],
    exercises: [
      {
        title: 'Bài 1 · Đề cương 2.3 (Đẳng cấp chuẩn)',
        body: 'Giải $(x + y)\\,dx - x\\,dy = 0$ ($x > 0$).',
        hint: "Đưa về $y' = 1 + \\frac{y}{x}$, đặt $u = y/x \\Rightarrow u'x + u = 1 + u$.",
        sol: '$du = \\frac{dx}{x} \\Rightarrow u = \\ln x + C \\Rightarrow y = x(\\ln x + C)$.',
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
    intuition:
      'Nhân cả 2 vế với "chiếc chìa khóa" $e^{\\int p(x)\\,dx}$ sẽ ép vế trái thành đạo hàm của đúng một tích $(y\\cdot e^{\\int p})\'$ — nhờ vậy ta chỉ cần tích phân một lần là ra nghiệm.',
    signs: "Tuyến tính: $y' + p(x)y = q(x)$. Bernoulli: giống tuyến tính nhưng vế phải có nhân thêm $y^\\alpha$ ($\\alpha \\ne 0, 1$).",
    decisionGuide: [
      {
        cue: "Chuẩn dạng $y' + p(x)y = q(x)$",
        action: 'Áp thẳng công thức nghiệm tuyến tính cấp 1.',
      },
      {
        cue: "Vế phải có thêm $y^\\alpha$ (Bernoulli)",
        action: 'Xét $y = 0$ (nếu $\\alpha > 0$), chia $y^\\alpha$, đặt $u = y^{1-\\alpha}$ đưa về tuyến tính.',
      },
      {
        cue: 'Bậc cao theo $y$ nhưng bậc nhất theo $x$ (ví dụ $(e^{2y}+x)y\'=1$)',
        action: "Đảo vai trò biến: viết $x'(y) = \\frac{1}{y'}$ rồi giải tuyến tính theo $x(y)$.",
      },
    ],
    formulaItems: [
      {
        label: 'Công thức nghiệm Tuyến tính cấp 1 ($y\' + p(x)y = q(x)$)',
        content:
          '$$y(x) = e^{-\\int p(x)\\,dx}\\left(\\int q(x) e^{\\int p(x)\\,dx}\\,dx + C\\right)$$',
      },
      {
        label: 'Biến đổi Bernoulli ($y\' + p(x)y = q(x)y^\\alpha$)',
        content:
          "Chia $y^\\alpha$, đặt $u = y^{1-\\alpha} \\Rightarrow u' + (1-\\alpha)p(x)u = (1-\\alpha)q(x)$.",
      },
    ],
    steps: [
      "Chia hai vế cho hệ số đứng trước $y'$ để đưa về đúng dạng chuẩn (hệ số trước $y'$ phải là $1$).",
      "Xác định **đúng dấu** của $p(x)$ (ví dụ $y' - \\frac{6}{x}y = 2x^2 \\Rightarrow p(x) = -\\frac{6}{x}$).",
      'Tính riêng $e^{\\int p\\,dx}$ và $e^{-\\int p\\,dx}$ trước (nhớ $e^{k\\ln|x|} = |x|^k$) rồi mới lắp vào công thức.',
    ],
    traps:
      "Quên chia hệ số đứng trước $y'$ là lỗi sai nhiều nhất! Đừng quên mẹo đảo biến $x'(y) = \\frac{1}{y'}$ khi thấy $(e^{2y}+x)y' = 1$.",
    examples: [
      {
        title: 'Ví dụ 1 · Tuyến tính chuẩn từng bước',
        problem: "Giải $xy' - 2y = x^3 e^x$ ($x > 0$).",
        steps: [
          "Chia 2 vế cho $x$ về dạng chuẩn: $y' - \\frac{2}{x}y = x^2 e^x \\Rightarrow p(x) = -\\frac{2}{x}$, $q(x) = x^2 e^x$.",
          'Tính nhân tử: $\\int p(x)\\,dx = -2\\ln x = \\ln(x^{-2}) \\Rightarrow e^{\\int p} = x^{-2}$ và $e^{-\\int p} = x^2$.',
          'Tính tích phân trong ngoặc: $\\int q(x) e^{\\int p}\\,dx = \\int (x^2 e^x)(x^{-2})\\,dx = \\int e^x\\,dx = e^x$.',
          'Lắp vào công thức: $y = x^2(e^x + C)$.',
        ],
        conclusion: 'Nghiệm tổng quát: $y = x^2 e^x + Cx^2$.',
      },
      {
        title: 'Ví dụ 2 · Đảo biến $x = x(y)$ (Đề CK 2021.2)',
        problem: "Giải $(e^{2y} + x)y' = 1$.",
        steps: [
          "Nhận xét: $y$ nằm trong $e^{2y}$ khó giải, còn $x$ chỉ có bậc 1 $\\Rightarrow$ đảo biến.",
          "Chia cho $y'$ (vì $y' \\ne 0$): $e^{2y} + x = \\frac{1}{y'} = x'(y) \\iff x' - x = e^{2y}$.",
          'Đây là tuyến tính theo $x(y)$ với $p(y) = -1, q(y) = e^{2y}$. Có $e^{\\int p\\,dy} = e^{-y}$, $e^{-\\int p\\,dy} = e^y$.',
          'Lắp công thức: $x = e^y\\left(\\int e^{2y} \\cdot e^{-y}\\,dy + C\\right) = e^y(e^y + C)$.',
        ],
        conclusion: 'Nghiệm tổng quát: $x = e^{2y} + Ce^y$.',
      },
    ],
    quizzes: [
      {
        q: "Với PT Bernoulli $y' + \\frac{8}{x}y = \\frac{10}{x^2}y^3$, phép đặt ẩn phụ đúng là:",
        opts: ['$u = y^2$', '$u = y^{-2}$', '$u = y^3$', '$u = y/x$'],
        ans: 1,
        exp: 'Vì $\\alpha = 3$, đặt $u = y^{1-\\alpha} = y^{-2}$.',
      },
      {
        q: "Với $y' - \\frac{6}{x}y = 2x^2$ ($x > 0$), nhân tử $e^{\\int p(x)\\,dx}$ bằng:",
        opts: ['$x^6$', '$x^{-6}$', '$e^{-6x}$', '$6\\ln x$'],
        ans: 1,
        exp: '$p(x) = -6/x \\Rightarrow \\int p(x)\\,dx = -6\\ln x = \\ln(x^{-6}) \\Rightarrow e^{\\int p} = x^{-6}$.',
      },
    ],
    exercises: [
      {
        title: 'Bài 1 · Đề cương 2.4b (Ngày 1)',
        body: "Giải $y' = \\frac{1}{x}(2y + xe^x - 2e^x)$.",
        hint: "Đưa về $y' - \\frac{2}{x}y = e^x - \\frac{2e^x}{x}$. Để ý $\\left(\\frac{e^x}{x^2}\\right)' = \\frac{e^x}{x^2} - \\frac{2e^x}{x^3}$.",
        sol: "$y = x^2\\left(\\int \\left(\\frac{e^x}{x^2}\\right)' dx + C\\right) = e^x + Cx^2$.",
      },
      {
        title: 'Bài 2 · Đề cương 2.6c (Ngày 1 — Đảo biến)',
        body: 'Giải $y\\,dx + (x + x^2 y^2)\\,dy = 0$.',
        hint: "Xét $y=0$, chia cho $y\\,dy$ ra Bernoulli theo $x(y)$: $x' + \\frac{1}{y}x = -y x^2$.",
        sol: "Đặt $u = x^{-1} \\Rightarrow u' - \\frac{1}{y}u = y \\Rightarrow u = y^2 + Cy$. Kết quả: $\\frac{1}{x} = y^2 + Cy$ (kèm nghiệm kỳ dị $x = 0, y = 0$).",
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
    intuition:
      'Ta đang "lắp ngược" một hàm 2 biến $u(x,y)$ sao cho vi phân toàn phần $du = P\\,dx + Q\\,dy = 0$; khi đó nghiệm tự động là $u(x,y) = C$. Nếu chưa toàn phần, nhân thêm thừa số $\\mu$ để ép nó trở thành toàn phần.',
    signs: 'Dạng $P(x,y)\\,dx + Q(x,y)\\,dy = 0$ không tách biến, không đẳng cấp, không tuyến tính.',
    decisionGuide: [
      {
        cue: "$P'_y = Q'_x$",
        action: 'Là toàn phần sẵn $\\Rightarrow$ giải tìm $u(x,y) = C$ luôn.',
      },
      {
        cue: "$P'_y \\ne Q'_x$, kiểm tra $\\frac{P'_y - Q'_x}{Q}$",
        action: 'Nếu chỉ phụ thuộc $x \\Rightarrow$ nhân $\\mu(x) = e^{\\int \\varphi(x)\\,dx}$.',
      },
      {
        cue: "Nếu không chỉ theo $x$, kiểm tra $\\frac{Q'_x - P'_y}{P}$",
        action: 'Nếu chỉ phụ thuộc $y \\Rightarrow$ nhân $\\mu(y) = e^{\\int \\psi(y)\\,dy}$.',
      },
    ],
    formulaItems: [
      {
        label: 'Điều kiện toàn phần & Hệ tìm $u(x,y)$',
        content: "$$P'_y = Q'_x \\quad \\text{và} \\quad \\begin{cases} u'_x = P \\\\ u'_y = Q \\end{cases} \\Rightarrow u(x,y) = C$$",
      },
      {
        label: 'Công thức tìm thừa số tích phân $\\mu$',
        content:
          "• $\\varphi(x) = \\frac{P'_y - Q'_x}{Q}$ (chỉ theo $x$) $\\Rightarrow \\mu(x) = e^{\\int \\varphi(x)\\,dx}$.\n" +
          "• $\\psi(y) = \\frac{Q'_x - P'_y}{P}$ (chỉ theo $y$) $\\Rightarrow \\mu(y) = e^{\\int \\psi(y)\\,dy}$.",
      },
    ],
    steps: [
      'Chuyển toàn bộ về dạng $P\\,dx + Q\\,dy = 0$ (chú ý mang theo dấu trừ vào $Q$ nếu có).',
      "Tính $P'_y$ và $Q'_x$. Nếu khác nhau thì tìm $\\mu(x)$ hoặc $\\mu(y)$ rồi nhân vào cả PT (đặt tên lại là $A\\,dx + B\\,dy = 0$).",
      'Tích phân $u(x,y) = \\int A\\,dx + C(y)$ (hoặc $\\int B\\,dy + C(x)$, chọn cái nào dễ tích phân hơn).',
      "Đạo hàm $u$ theo biến kia, cho bằng $B$ (hoặc $A$) để tìm $C'(y)$, tích phân ra $C(y)$ rồi kết luận $u(x,y) = C$.",
    ],
    traps:
      "Mẹo tránh nhầm dấu $\\mu$: mẫu là $Q$ thì trên tử $Q'_x$ mang dấu trừ ($P'_y - Q'_x$); mẫu là $P$ thì trên tử $P'_y$ mang dấu trừ ($Q'_x - P'_y$), cả hai đều dùng $e^{+\\int}$.",
    examples: [
      {
        title: 'Ví dụ · Giải đủ 4 bước không nhảy cóc (Đề CK 2023.2 NN1 Kíp 1)',
        problem: 'Giải $\\left(3y - \\frac{8\\sin 2y}{x}\\right)dx + (x - 8\\cos 2y)\\,dy = 0$ ($x > 0$).',
        steps: [
          "Bước 1 (Kiểm tra): $P = 3y - \\frac{8\\sin 2y}{x} \\Rightarrow P'_y = 3 - \\frac{16\\cos 2y}{x}$; $Q = x - 8\\cos 2y \\Rightarrow Q'_x = 1$. Vì $P'_y \\ne Q'_x$ nên chưa toàn phần.",
          "Bước 2 (Tìm $\\mu$): $\\frac{P'_y - Q'_x}{Q} = \\frac{2 - \\frac{16\\cos 2y}{x}}{x - 8\\cos 2y} = \\frac{2(x - 8\\cos 2y)}{x(x - 8\\cos 2y)} = \\frac{2}{x}$ (chỉ theo $x$!). Vậy $\\mu(x) = e^{\\int \\frac{2}{x}\\,dx} = e^{2\\ln x} = x^2$.",
          'Bước 3 (Nhân $\\mu = x^2$ vào PT): $A = 3x^2 y - 8x\\sin 2y$, $B = x^3 - 8x^2\\cos 2y$ (kiểm tra lại thấy $A\'_y = B\'_x = 3x^2 - 16x\\cos 2y$, đúng!).',
          'Bước 4 (Tìm $u(x,y)$): Tích phân $u\'_x = A$ theo $x$: $u(x,y) = \\int (3x^2 y - 8x\\sin 2y)\\,dx = x^3 y - 4x^2\\sin 2y + C(y)$.',
          "Đạo hàm theo $y$ rồi cho bằng $B$: $u'_y = x^3 - 8x^2\\cos 2y + C'(y) = x^3 - 8x^2\\cos 2y \\Rightarrow C'(y) = 0 \\Rightarrow C(y) = C_0$.",
        ],
        conclusion: 'Nghiệm tổng quát: $x^3 y - 4x^2\\sin 2y = C$.',
      },
    ],
    quizzes: [
      {
        q: 'Điều kiện để $P\\,dx + Q\\,dy = 0$ là PTVP toàn phần là:',
        opts: ["$P'_x = Q'_y$", "$P'_y = Q'_x$", '$P + Q = 0$', '$P = Q$'],
        ans: 1,
        exp: "Hai đạo hàm riêng chéo phải bằng nhau: $P'_y = Q'_x$.",
      },
      {
        q: "Nếu $\\frac{P'_y - Q'_x}{Q} = \\frac{2}{x}$ thì thừa số tích phân $\\mu(x)$ là:",
        opts: ['$x^{-2}$', '$x^2$', '$e^{2x}$', '$2\\ln x$'],
        ans: 1,
        exp: '$\\mu(x) = e^{\\int \\frac{2}{x}dx} = e^{2\\ln|x|} = x^2$.',
      },
    ],
    exercises: [
      {
        title: 'Bài 1 · Đề Thi thử 2023.2 NN1',
        body: 'Giải $e^x[\\cos(xy) - y\\sin(xy)]\\,dx - xe^x\\sin(xy)\\,dy = 0$.',
        hint: "Kiểm tra $P'_y = Q'_x$, tích phân $Q$ theo $y$ trước sẽ cực nhanh.",
        sol: "$u = \\int -xe^x\\sin(xy)\\,dy = e^x\\cos(xy) + C(x)$. Đạo hàm theo $x$ đối chiếu $P \\Rightarrow C'(x) = 0$. Nghiệm: $e^x\\cos(xy) = C$.",
      },
      {
        title: 'Bài 2 · Ví dụ 2.12 (CLB HTHT)',
        body: 'Giải $(y^2 - x^2)\\,dy + 2xy\\,dx = 0$, $y(1) = 1$.',
        hint: "Tính $\\frac{Q'_x - P'_y}{P} = \\frac{-2}{y} \\Rightarrow \\mu(y) = \\frac{1}{y^2}$.",
        sol: 'Nhân $1/y^2$ được $d\\left(y + \\frac{x^2}{y}\\right) = 0$. Từ $y(1) = 1 \\Rightarrow y + \\frac{x^2}{y} = 2$.',
      },
    ],
  },
  {
    id: 'c2-red2',
    chapter: 'Chương 2 · PTVP',
    short: '2.5 PTVP cấp 2 khuyết',
    priority: 'medium',
    tag: 'Chương 2 · Giảm bậc về cấp 1',
    title: 'PTVP cấp 2 khuyết $y$ & khuyết $x$',
    intuition:
      "Coi $y' = u$ như một ẩn mới để hạ bậc từ cấp 2 xuống cấp 1 (giải bằng kiến thức mục 2.1–2.3), xong rồi tích phân thêm 1 lần nữa là ra $y$.",
    signs: "PT cấp 2 thiếu mất chữ $y$ (chỉ có $x, y', y''$) hoặc thiếu mất chữ $x$ (chỉ có $y, y', y''$).",
    decisionGuide: [
      {
        cue: "Khuyết $y$ (không thấy chữ $y$ đứng riêng)",
        action: "Đặt $u(x) = y' \\Rightarrow y'' = u'$ (đạo hàm theo $x$).",
      },
      {
        cue: "Khuyết $x$ (không thấy chữ $x$)",
        action: "Đặt $u(y) = y' \\Rightarrow y'' = u\\cdot\\frac{du}{dy}$ (**tuyệt đối không viết $u'_y$!**).",
      },
    ],
    formulaItems: [
      {
        label: 'Khuyết $y$: $F(x, y\', y\'\') = 0$',
        content: "Đặt $u = y' \\Rightarrow y'' = u'$. Giải $F(x, u, u') = 0$ tìm $u(x)$, rồi tính $y = \\int u(x)\\,dx$.",
      },
      {
        label: 'Khuyết $x$: $F(y, y\', y\'\') = 0$',
        content:
          "Đặt $u = y'(y) \\Rightarrow y'' = \\frac{du}{dx} = \\frac{du}{dy}\\cdot\\frac{dy}{dx} = u\\cdot\\frac{du}{dy}$. Giải tìm $u(y)$, rồi tách biến $y' = u(y)$.",
      },
    ],
    steps: [
      "Nhìn biến nào bị thiếu để chọn đúng phép đổi $y''$.",
      'Giải PTVP cấp 1 thu được để tìm $u$ (xuất hiện hằng số $C_1$).',
      "Thay lại $y' = u$ và giải/tích phân lần 2 (xuất hiện hằng số $C_2$).",
    ],
    traps:
      "Với PT khuyết $x$, **tuyệt đối không viết $y'' = u'_y$** mà phải có chữ $u$ nhân đằng trước: $y'' = u\\frac{du}{dy}$. Kết quả cuối của PT cấp 2 phải có đủ 2 hằng số $C_1, C_2$.",
    examples: [
      {
        title: 'Ví dụ 1 · Khuyết $y$ (Ví dụ 2.13 - CLB HTHT)',
        problem: "Giải $y'' = y' + x$.",
        steps: [
          "Thiếu biến $y \\Rightarrow$ đặt $u = y' \\Rightarrow y'' = u'$.",
          "PT trở thành tuyến tính cấp 1: $u' - u = x$ (với $p = -1, q = x$).",
          'Giải: $u = e^x\\left(\\int x e^{-x}\\,dx + C_1\\right) = e^x\\left((-x - 1)e^{-x} + C_1\\right) = -x - 1 + C_1 e^x$.',
          "Thay $y' = u$ rồi tích phân: $y = \\int (-x - 1 + C_1 e^x)\\,dx$.",
        ],
        conclusion: 'Nghiệm tổng quát: $y = -\\frac{x^2}{2} - x + C_1 e^x + C_2$.',
      },
      {
        title: 'Ví dụ 2 · Khuyết $x$ (Ví dụ 2.15 - CLB HTHT)',
        problem: "Giải $2yy'' = (y')^2 + 1$.",
        steps: [
          "Thiếu biến $x \\Rightarrow$ đặt $u = y'(y) \\Rightarrow y'' = u\\frac{du}{dy}$.",
          'Thay vào PT: $2y u\\frac{du}{dy} = u^2 + 1$.',
          'Tách biến theo $(u, y)$: $\\frac{2u\\,du}{u^2 + 1} = \\frac{dy}{y}$.',
          'Nguyên hàm hai vế: $\\ln(u^2 + 1) = \\ln|y| + \\ln|C_1| \\Rightarrow y = C_1(1 + u^2)$ ($C_1 \\ne 0$).',
          'Để tìm $x$ gọn nhất, lấy vi phân $dy = 2C_1 u\\,du$, mà $dx = \\frac{dy}{u} = 2C_1\\,du \\Rightarrow x = 2C_1 u + C_2$.',
          'Rút $u = \\frac{x - C_2}{2C_1}$ thay lại vào $y = C_1(1 + u^2)$.',
        ],
        conclusion: 'Nghiệm: $y = C_1 + \\frac{(x - C_2)^2}{4C_1}$ (và kiểm tra thêm trường hợp $C_1 = 0$ nếu cần).',
      },
    ],
    skippedNote: 'Đã bỏ dạng tham số hóa $F(x, y\'\') = 0$ để tập trung vào 2 dạng khuyết $y$ và khuyết $x$ cốt lõi.',
    quizzes: [
      {
        q: "Trong PTVP cấp 2 **khuyết $x$** ($F(y, y', y'') = 0$), khi đặt $u = y'$ coi $u$ là hàm của $y$, thì $y''$ bằng:",
        opts: ["$u'_y$", '$u \\cdot \\frac{du}{dy}$', '$\\frac{1}{u}\\frac{du}{dy}$', "$u'_x + u$"],
        ans: 1,
        exp: "Theo đạo hàm hàm hợp: $y'' = \\frac{du}{dx} = \\frac{du}{dy}\\cdot\\frac{dy}{dx} = u\\cdot\\frac{du}{dy}$.",
      },
      {
        q: "Phương trình $y'' + \\frac{2}{x}y' = x$ thuộc dạng nào?",
        opts: ['Khuyết $x$', 'Khuyết $y$ (đặt $u(x) = y\'$, $y\'\' = u\'$)', 'Hệ số hằng', 'Toàn phần'],
        ans: 1,
        exp: "Phương trình không chứa biến $y$ nên là khuyết $y$: đặt $u = y' \\Rightarrow u' + \\frac{2}{x}u = x$ (tuyến tính cấp 1).",
      },
    ],
    exercises: [
      {
        title: 'Bài 1 · Đề cương 3.1a (Khuyết $y$)',
        body: "Giải $xy'' - y' = x^2$ ($x > 0$).",
        hint: "Đặt $u = y' \\Rightarrow u' - \\frac{1}{x}u = x$ (tuyến tính cấp 1).",
        sol: '$u = x^2 + C_1 x \\Rightarrow y = \\int (x^2 + C_1 x)\\,dx = \\frac{x^3}{3} + \\frac{C_1}{2}x^2 + C_2$.',
      },
      {
        title: 'Bài 2 · Đề cương 3.2b (Khuyết $x$)',
        body: "Giải $y'' = 2yy'$.",
        hint: "Đặt $u = y'(y) \\Rightarrow u\\frac{du}{dy} = 2yu$. Nhớ xét $u = 0$ (tức $y = C$).",
        sol: 'Với $u \\ne 0$: $\\frac{du}{dy} = 2y \\Rightarrow u = y^2 + C_1 \\Rightarrow \\frac{dy}{y^2 + C_1} = dx$ (tách 3 trường hợp $C_1 > 0, =0, <0$).',
      },
    ],
  },
  {
    id: 'c2-const',
    chapter: 'Chương 2 · PTVP',
    short: '2.6 Cấp 2 hệ số hằng',
    priority: 'core',
    tag: 'Chương 2 · 100% có trong đề (1–1.5đ)',
    title: 'PTVP tuyến tính cấp 2 hệ số hằng',
    intuition:
      'Nghiệm luôn gồm 2 mảnh ghép: **phần thuần nhất $\\bar{y}$** (giải phương trình bậc 2 đặc trưng) cộng với **một nghiệm riêng $Y$** (đoán theo đúng hình dáng vế phải $f(x)$, có cộng thêm $x^s$ nếu bị trùng).',
    signs: "Dạng $y'' + py' + qy = f(x)$ với $p, q$ là các hằng số thực.",
    formulaItems: [
      {
        label: 'Bước 1 — Tìm $\\bar{y}$ từ PT đặc trưng $k^2 + pk + q = 0$',
        content:
          '• **2 nghiệm thực phân biệt** $k_1 \\ne k_2$: $\\bar{y} = C_1 e^{k_1 x} + C_2 e^{k_2 x}$.\n' +
          '• **Nghiệm kép** $k_1 = k_2 = k$: $\\bar{y} = (C_1 + C_2 x)e^{kx}$.\n' +
          '• **Nghiệm phức** $k = \\alpha \\pm i\\beta$: $\\bar{y} = e^{\\alpha x}(C_1\\cos\\beta x + C_2\\sin\\beta x)$.',
      },
      {
        label: 'Bước 2 — Công thức nghiệm tổng quát',
        content:
          '$y = \\bar{y} + Y$ (nếu $f(x) = f_1(x) + f_2(x)$ thì tìm riêng $Y_1, Y_2$ rồi cộng lại).',
      },
    ],
    quickRef: {
      title: 'Bảng đoán nhanh dạng nghiệm riêng $Y$',
      rows: [
        ['$f(x) = e^{\\alpha x} P_n(x)$', '$Y = x^s e^{\\alpha x} Q_n(x)$ ($s = 0,1,2$ là số lần $\\alpha$ trùng nghiệm PTĐT)'],
        ['$f(x) = e^{\\alpha x}[P_m\\cos\\beta x + P_n\\sin\\beta x]$', '$Y = x^s e^{\\alpha x}[Q_l\\cos\\beta x + R_l\\sin\\beta x]$ với $l=\\max(m,n)$, $s$ theo bội của $\\alpha \\pm i\\beta$'],
        ['Ví dụ bẫy: $f(x) = 9\\sin 3x$', 'Đọc là $\\alpha = 0, \\beta = 3$. Vẫn **phải** có đủ $(A\\sin 3x + B\\cos 3x)$!'],
      ],
    },
    steps: [
      'Giải phương trình bậc 2 $k^2 + pk + q = 0$ để viết $\\bar{y}$.',
      'Đọc $\\alpha$ (hoặc $\\alpha \\pm i\\beta$) từ vế phải, so với nghiệm PTĐT để chốt đúng $s = 0, 1$ hay $2$.',
      "Đặt $Y$, tính cẩn thận $Y'$ và $Y''$, thay vào PT gốc rồi đồng nhất hệ số tìm $A, B, C\\dots$",
      'Cộng $y = \\bar{y} + Y$ để kết luận.',
    ],
    traps:
      'Bẫy kinh điển mất trọn nửa điểm: quên nhân $x$ (hoặc $x^2$) khi $\\alpha$ trùng nghiệm PTĐT! Và với $f(x)$ chỉ có $\\sin$ (hoặc chỉ có $\\cos$), $Y$ vẫn **bắt buộc** viết đủ cả hai hàm $\\sin$ và $\\cos$.',
    examples: [
      {
        title: 'Ví dụ 1 · Dạng mũ bị trùng nghiệm đơn (Đề CTTT 2023.2)',
        problem: "Giải $y'' - 4y' + 3y = e^{3x}$.",
        steps: [
          'PTĐT: $k^2 - 4k + 3 = 0 \\Rightarrow k_1 = 1, k_2 = 3 \\Rightarrow \\bar{y} = C_1 e^x + C_2 e^{3x}$.',
          'Vế phải là $e^{3x}$ ($\\alpha = 3$, đa thức bậc $0$). Số $3$ trùng nghiệm đơn PTĐT nên $s = 1 \\Rightarrow$ đặt $Y = Ax e^{3x}$.',
          "Tính đạo hàm: $Y' = A(1 + 3x)e^{3x}$, $Y'' = A(6 + 9x)e^{3x}$.",
          'Thay vào PT gốc (rút gọn $e^{3x}$): $A(6 + 9x) - 4A(1 + 3x) + 3Ax = 1 \\iff (9-12+3)Ax + (6-4)A = 1 \\iff 2A = 1 \\Rightarrow A = \\frac{1}{2}$.',
        ],
        conclusion: 'Nghiệm tổng quát: $y = C_1 e^x + C_2 e^{3x} + \\frac{1}{2}xe^{3x}$.',
      },
      {
        title: 'Ví dụ 2 · Dạng lượng giác trùng nghiệm phức (Đề CK 2023.2 NN1 Kíp 1)',
        problem: "Giải $y'' + 9y = 9\\sin 3x$.",
        steps: [
          'PTĐT: $k^2 + 9 = 0 \\Rightarrow k = \\pm 3i \\Rightarrow \\bar{y} = C_1\\cos 3x + C_2\\sin 3x$.',
          'Vế phải có $\\alpha + i\\beta = 0 + 3i$, trùng nghiệm đơn $3i$ ($s = 1$) $\\Rightarrow$ đặt $Y = x(A\\sin 3x + B\\cos 3x)$.',
          "Tính đạo hàm: $Y' = (A\\sin 3x + B\\cos 3x) + x(3A\\cos 3x - 3B\\sin 3x)$.",
          "$Y'' = 6A\\cos 3x - 6B\\sin 3x - 9x(A\\sin 3x + B\\cos 3x) = 6A\\cos 3x - 6B\\sin 3x - 9Y$.",
          'Thay vào $Y\'\' + 9Y = 9\\sin 3x$: $6A\\cos 3x - 6B\\sin 3x = 9\\sin 3x$. Đồng nhất: $A = 0, -6B = 9 \\Rightarrow B = -\\frac{3}{2}$.',
        ],
        conclusion: 'Nghiệm tổng quát: $y = C_1\\cos 3x + C_2\\sin 3x - \\frac{3}{2}x\\cos 3x$.',
      },
    ],
    skippedNote: 'Đã bỏ toàn bộ phần nâng cao Wronsky, Liouville, Lagrange, Euler & Hệ PTVP vì không cần cho mục tiêu 6–7đ.',
    quizzes: [
      {
        q: "Với $y'' - 4y' + 4y = (3x+1)e^{2x}$, dạng nghiệm riêng $Y$ đúng là:",
        opts: ['$(Ax+B)e^{2x}$', '$x(Ax+B)e^{2x}$', '$x^2(Ax+B)e^{2x}$', '$Ax^2 e^{2x}$'],
        ans: 2,
        exp: 'PTĐT $(k-2)^2=0$ có nghiệm kép $k=2$, trùng $\\alpha=2$ nên phải nhân $x^2$.',
      },
      {
        q: "Với $y'' + 4y = \\cos 2x$, dạng nghiệm riêng $Y$ đúng là:",
        opts: ['$A\\cos 2x$', '$A\\cos 2x + B\\sin 2x$', '$x(A\\cos 2x + B\\sin 2x)$', '$x^2 A\\cos 2x$'],
        ans: 2,
        exp: 'PTĐT có $k = \\pm 2i$ trùng $0 \\pm 2i$, nên phải nhân $x$ và viết đủ cả $\\cos, \\sin$.',
      },
    ],
    exercises: [
      {
        title: 'Bài 1 · Đề Thi thử 2024.2 NN2',
        body: "Giải $y'' - 4y' + 4y = 8e^{2x} - 4x$.",
        hint: 'Chồng chất: $Y = Ax^2 e^{2x} + Bx + C$.',
        sol: '$\\bar{y} = (C_1 + C_2 x)e^{2x}$. Tìm được $A = 4, B = -1, C = -1$. Nghiệm: $y = (C_1 + C_2 x)e^{2x} + 4x^2 e^{2x} - x - 1$.',
      },
      {
        title: 'Bài 2 · Đề cương 3.9a',
        body: "Giải $y'' + y = 2\\sin x$.",
        hint: 'PTĐT có $k = \\pm i$ trùng $0 \\pm i$ nên đặt $Y = x(A\\cos x + B\\sin x)$.',
        sol: '$\\bar{y} = C_1\\cos x + C_2\\sin x$. Đồng nhất ra $A = -1, B = 0$. Nghiệm: $y = C_1\\cos x + C_2\\sin x - x\\cos x$.',
      },
    ],
  },

  // ==================== CHƯƠNG 3: LAPLACE (3 DẠNG) ====================
  {
    id: 'c3-fwd',
    chapter: 'Chương 3 · Laplace',
    short: '3.1 Laplace thuận & Tịnh tiến',
    priority: 'core',
    tag: 'Chương 3 · 1.0đ dễ ăn (Câu 5a)',
    title: 'Biến đổi Laplace thuận & các phép tịnh tiến',
    intuition:
      'Laplace giống như một "cỗ máy đổi ngôn ngữ": nó biến các hàm theo thời gian $t$ (khó lấy đạo hàm) thành các phân thức đơn giản theo biến $s$.',
    signs: 'Đề yêu cầu tính $\\mathcal{L}\\{f(t)\\}(s)$ bằng bảng cơ bản, tịnh tiến $s$, nhân $t^n$ hoặc hàm nhánh Heaviside.',
    formulaItems: [
      {
        label: 'Tịnh tiến $s$ (gặp $e^{at}$)',
        content: '$\\mathcal{L}\\{e^{at} f(t)\\}(s) = F(s - a)$ (nhớ **làm sau cùng**: thay mọi $s$ thành $s - a$).',
      },
      {
        label: 'Nhân với $t^n$',
        content: "$\\mathcal{L}\\{t^n f(t)\\}(s) = (-1)^n F^{(n)}(s)$ (với $n=1$: $-F'(s)$).",
      },
      {
        label: 'Tịnh tiến $t$ (hàm Heaviside $u(t-a)$)',
        content: '$\\mathcal{L}\\{u(t-a)f(t-a)\\}(s) = e^{-as} F(s)$ (phải đổi **mọi** chữ $t$ trong ngoặc về $(t-a)$!).',
      },
    ],
    quickRef: {
      title: 'Bảng 7 công thức Laplace gốc phải thuộc lòng',
      rows: [
        ['$\\mathcal{L}\\{1\\} = \\frac{1}{s}$', '$\\mathcal{L}\\{t^n\\} = \\frac{n!}{s^{n+1}}$ ($n \\in \\mathbb{N}$)'],
        ['$\\mathcal{L}\\{e^{at}\\} = \\frac{1}{s - a}$', '$\\mathcal{L}\\{u(t-a)\\} = \\frac{e^{-as}}{s}$'],
        ['$\\mathcal{L}\\{\\cos kt\\} = \\frac{s}{s^2 + k^2}$', '$\\mathcal{L}\\{\\sin kt\\} = \\frac{k}{s^2 + k^2}$'],
        ['$\\mathcal{L}\\{e^{at}\\cos kt\\} = \\frac{s-a}{(s-a)^2+k^2}$', '$\\mathcal{L}\\{e^{at}\\sin kt\\} = \\frac{k}{(s-a)^2+k^2}$'],
      ],
    },
    steps: [
      'Khai triển hằng đẳng thức / hạ bậc lượng giác để tách thành tổng các hàm quen.',
      'Nếu có $e^{at}$, tính Laplace của phần còn lại trước rồi mới thay $s \\to s - a$ **ở bước cuối cùng**.',
      'Nếu có $u(t-a)$, cộng trừ $a$ để ép mọi chữ $t$ thành cụm $(t-a)$ trước khi áp công thức.',
    ],
    traps:
      'Quên đổi $t$ thành $(t-a) + a$ khi gặp Heaviside: $u(t-2)e^{-t}$ **không phải** $\\frac{e^{-2s}}{s+1}$ mà phải tách $e^{-t} = e^{-2}e^{-(t-2)}$ để ra $\\frac{e^{-2}e^{-2s}}{s+1}$!',
    examples: [
      {
        title: 'Ví dụ 1 · Tịnh tiến $s$ (Đề CK 2023.2 NN1 Kíp 2)',
        problem: 'Tính $\\mathcal{L}\\{(e^{-t}+1)^2 \\sin 3t\\}$.',
        steps: [
          'Khai triển bình phương: $(e^{-t}+1)^2\\sin 3t = e^{-2t}\\sin 3t + 2e^{-t}\\sin 3t + \\sin 3t$.',
          'Nhớ công thức gốc: $\\mathcal{L}\\{\\sin 3t\\} = \\frac{3}{s^2 + 9}$.',
          'Áp tịnh tiến $s$ cho từng số hạng: thay $s \\to s+2$ ở hạng đầu, $s \\to s+1$ ở hạng hai.',
        ],
        conclusion: '$F(s) = \\frac{3}{(s+2)^2+9} + \\frac{6}{(s+1)^2+9} + \\frac{3}{s^2+9}$.',
      },
      {
        title: 'Ví dụ 2 · Hàm Heaviside (Đổi $t$ về $t-a$)',
        problem: 'Tính $\\mathcal{L}\\{u(t - 2) e^{-t}\\}$.',
        steps: [
          'Cần đưa biểu thức đi cùng $u(t-2)$ về hàm theo $(t-2)$.',
          'Viết $t = (t - 2) + 2 \\Rightarrow e^{-t} = e^{-(t-2) - 2} = e^{-2} \\cdot e^{-(t-2)}$.',
          'Đưa hằng số $e^{-2}$ ra ngoài: $e^{-2}\\mathcal{L}\\{u(t-2)e^{-(t-2)}\\}$.',
          'Áp công thức tịnh tiến $t$ với $f(t) = e^{-t} \\Rightarrow F(s) = \\frac{1}{s+1}$.',
        ],
        conclusion: '$\\mathcal{L}\\{u(t-2)e^{-t}\\} = e^{-2} \\cdot e^{-2s} \\cdot \\frac{1}{s+1} = \\frac{e^{-2(s+1)}}{s+1}$.',
      },
    ],
    skippedNote: 'Đã bỏ công thức chia $t$ ($\\int_s^\\infty F(\\lambda)\\,d\\lambda$) vì ít ra ở câu cơ bản 6–7đ.',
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
        hint: "Tách $t^5 e^{-2t} + 4te^{-2t}\\cos 3t$. Dùng $\\mathcal{L}\\{t\\cos 3t\\} = -(\\frac{s}{s^2+9})'$ rồi thay $s \\to s+2$.",
        sol: '$F(s) = \\frac{120}{(s+2)^6} + \\frac{4(s^2+4s-5)}{[(s+2)^2+9]^2}$ ($s > -2$).',
      },
    ],
  },
  {
    id: 'c3-inv',
    chapter: 'Chương 3 · Laplace',
    short: '3.2 Laplace ngược & Tách phân thức',
    priority: 'core',
    tag: 'Chương 3 · Kỹ năng sống còn',
    title: 'Biến đổi Laplace ngược & Mẹo tách phân thức',
    intuition:
      'Mọi bài Laplace ngược cơ bản chỉ có 1 nhiệm vụ: "xé nhỏ" một phân thức cồng kềnh thành tổng các mảnh $\\frac{A}{s-a}$, $\\frac{s-a}{(s-a)^2+b^2}$ và $\\frac{b}{(s-a)^2+b^2}$ để tra thẳng bảng.',
    signs: 'Đề yêu cầu tính $\\mathcal{L}^{-1}\\{F(s)\\}(t)$ với phân thức $P(s)/Q(s)$ hoặc phân thức có nhân $e^{-as}$.',
    decisionGuide: [
      {
        cue: 'Mẫu có nghiệm đơn $(s - a)$',
        action: 'Dùng **mẹo Che tay** tìm hệ số $A$ trong 5 giây.',
      },
      {
        cue: 'Mẫu bậc 2 vô nghiệm $s^2 + ps + q$',
        action: 'Gom hằng đẳng thức $(s - a)^2 + b^2$, tách tử thành $M(s-a) + N$ để ra $\\cos bt$ và $\\sin bt$.',
      },
      {
        cue: 'Có nhân $e^{-as}$ ở tử',
        action: 'Che $e^{-as}$ đi, tìm $f(t)$ trước, xong thay mọi $t \\to (t-a)$ rồi nhân $u(t-a)$.',
      },
    ],
    formulaItems: [
      {
        label: 'Tách phân thức mẫu bậc 1 lặp',
        content: '$(s-a)^n \\to \\frac{A_1}{s-a} + \\frac{A_2}{(s-a)^2} + \\dots + \\frac{A_n}{(s-a)^n}$.',
      },
      {
        label: 'Tách phân thức mẫu bậc 2 vô nghiệm',
        content:
          '$\\frac{Ms+N}{(s-a)^2+b^2} = M\\frac{s-a}{(s-a)^2+b^2} + \\frac{Ma+N}{b}\\cdot\\frac{b}{(s-a)^2+b^2} \\xrightarrow{\\mathcal{L}^{-1}} e^{at}\\left(M\\cos bt + \\frac{Ma+N}{b}\\sin bt\\right)$.',
      },
      {
        label: 'Tịnh tiến $t$ (gặp $e^{-as}$)',
        content: '$\\mathcal{L}^{-1}\\{e^{-as} F(s)\\}(t) = u(t-a) f(t-a)$.',
      },
    ],
    quickRef: {
      title: 'Mẹo "Che tay" tìm hệ số nghiệm đơn trong 5 giây',
      rows: [
        ['Ví dụ cần tách', '$\\frac{2s + 13}{(s+3)(s+5)} = \\frac{A}{s+3} + \\frac{B}{s+5}$'],
        ['Tìm $A$ (ứng với $s=-3$)', 'Che $(s+3)$ ở mẫu, thay $s = -3$ vào phần còn lại: $A = \\frac{2(-3)+13}{-3+5} = \\frac{7}{2}$'],
        ['Tìm $B$ (ứng với $s=-5$)', 'Che $(s+5)$ ở mẫu, thay $s = -5$ vào phần còn lại: $B = \\frac{2(-5)+13}{-5+3} = -\\frac{3}{2}$'],
      ],
    },
    steps: [
      'Phân tích mẫu $Q(s)$ thành nhân tử bậc 1 và tam thức bậc 2 vô nghiệm.',
      'Dùng mẹo **Che tay** lấy ngay các hệ số của nghiệm đơn.',
      'Thay $s = 0$ hoặc $s = 1$ (hoặc đồng nhất hệ số) để tìm các hệ số còn lại.',
      'Gom bình phương $(s-a)^2 + b^2$ và kiểm tra kỹ phép chia $b$ trước hàm $\\sin bt$.',
    ],
    traps:
      'Quên chia lại $b$ trước hàm $\\sin bt$: $\\mathcal{L}^{-1}\\left\\{\\frac{3}{s^2+25}\\right\\} = \\frac{3}{5}\\sin 5t$ (không phải $3\\sin 5t$!).',
    examples: [
      {
        title: 'Ví dụ 1 · Tách phân thức đủ từng bước (Đề CTTT 2023.2)',
        problem: 'Tính $\\mathcal{L}^{-1}\\left\\{\\frac{s^2+2}{s^3-4s^2+8s}\\right\\}$.',
        steps: [
          'Phân tích mẫu: $s(s^2 - 4s + 8) = s[(s-2)^2 + 4]$ (vô nghiệm thực vì $(s-2)^2+4 > 0$).',
          'Đặt dạng tách: $\\frac{s^2+2}{s(s^2-4s+8)} = \\frac{A}{s} + \\frac{Bs+C}{s^2-4s+8}$.',
          'Che tay tìm $A$ (ứng với $s=0$): che chữ $s$ rồi thay $s=0 \\Rightarrow A = \\frac{0+2}{0-0+8} = \\frac{1}{4}$.',
          'Quy đồng tử để tìm $B, C$: $s^2 + 2 = \\frac{1}{4}(s^2-4s+8) + (Bs+C)s \\Rightarrow$ so hệ số $s^2$: $1 = \\frac{1}{4} + B \\Rightarrow B = \\frac{3}{4}$; so hệ số $s$: $0 = -1 + C \\Rightarrow C = 1$.',
          'Tách $\\frac{\\frac{3}{4}s + 1}{(s-2)^2+4} = \\frac{1}{4}\\cdot\\frac{3s+4}{(s-2)^2+4} = \\frac{1}{4}\\cdot\\frac{3(s-2) + 10}{(s-2)^2+4} = \\frac{3}{4}\\frac{s-2}{(s-2)^2+2^2} + \\frac{5}{4}\\frac{2}{(s-2)^2+2^2}$.',
          'Tra bảng ngược từng mảnh (có $a=2, b=2$).',
        ],
        conclusion: '$f(t) = \\frac{1}{4} + \\frac{e^{2t}}{4}(3\\cos 2t + 5\\sin 2t)$.',
      },
      {
        title: 'Ví dụ 2 · Tịnh tiến $t$ với $e^{-as}$',
        problem: 'Tính $\\mathcal{L}^{-1}\\left\\{\\frac{e^{-2s}}{(s-1)^2}\\right\\}$.',
        steps: [
          'Tạm che $e^{-2s}$: còn $F(s) = \\frac{1}{(s-1)^2}$.',
          'Tra ngược $F(s)$: nhớ $\\mathcal{L}\\{t\\} = \\frac{1}{s^2}$, dịch $s \\to s-1$ ra $f(t) = t e^t$.',
          'Mở $e^{-2s}$ ($a = 2$): nhân $u(t-2)$ và thay **mọi** chữ $t$ thành $(t-2)$.',
        ],
        conclusion: '$u(t-2)(t-2)e^{t-2}$.',
      },
    ],
    skippedNote: 'Đã bỏ Tích chập (Convolution) và Laplace ngược hàm $\\ln, \\arctan$ để nhẹ đầu cho mục tiêu 6–7đ.',
    quizzes: [
      {
        q: 'Biến đổi Laplace ngược $\\mathcal{L}^{-1}\\left\\{\\frac{1}{s^2+9}\\right\\}(t)$ bằng:',
        opts: ['$\\sin 3t$', '$\\frac{1}{3}\\sin 3t$', '$\\cos 3t$', '$\\frac{1}{9}\\sin 3t$'],
        ans: 1,
        exp: 'Vì $\\mathcal{L}\\{\\sin 3t\\} = \\frac{3}{s^2+9}$, nên phải nhân $1/3$ ra ngoài.',
      },
      {
        q: 'Dùng mẹo che tay tách $\\frac{5s+1}{(s-1)(s+2)} = \\frac{A}{s-1} + \\frac{B}{s+2}$, giá trị $A$ bằng:',
        opts: ['$A = 2$', '$A = 3$', '$A = 1$', '$A = -2$'],
        ans: 0,
        exp: 'Che $(s-1)$ ở mẫu rồi thay $s = 1$ vào phần còn lại: $A = \\frac{5(1)+1}{1+2} = \\frac{6}{3} = 2$.',
      },
    ],
    exercises: [
      {
        title: 'Bài 1 · Tách phân thức cơ bản',
        body: 'Tìm $\\mathcal{L}^{-1}\\left\\{\\frac{3s + 7}{(s+1)(s+3)}\\right\\}(t)$.',
        hint: 'Dùng mẹo Che tay tìm ngay $A$ (thay $s=-1$) và $B$ (thay $s=-3$).',
        sol: '$A = \\frac{4}{2} = 2$, $B = \\frac{-2}{-2} = 1$. Vậy $f(t) = 2e^{-t} + e^{-3t}$.',
      },
      {
        title: 'Bài 2 · Gom bình phương lượng giác',
        body: 'Tìm $\\mathcal{L}^{-1}\\left\\{\\frac{2s + 5}{s^2 + 4s + 13}\\right\\}(t)$.',
        hint: 'Viết mẫu thành $(s+2)^2 + 3^2$, viết tử thành $2(s+2) + 1$.',
        sol: '$\\frac{2(s+2)}{(s+2)^2+9} + \\frac{1}{3}\\cdot\\frac{3}{(s+2)^2+9} \\Rightarrow f(t) = e^{-2t}\\left(2\\cos 3t + \\frac{1}{3}\\sin 3t\\right)$.',
      },
    ],
  },
  {
    id: 'c3-ode',
    chapter: 'Chương 3 · Laplace',
    short: '3.3 Giải PTVP bằng Laplace',
    priority: 'core',
    tag: 'Chương 3 · 1.0–1.5đ chắc chắn',
    title: 'Giải PTVP bằng biến đổi Laplace',
    intuition:
      'Laplace biến phép đạo hàm khó chịu thành phép nhân với $s$: từ một phương trình vi phân, ta chỉ cần giải phương trình đại số tìm $X(s)$ rồi tra ngược lại là ra luôn nghiệm riêng (không cần tìm $C_1, C_2$!).',
    signs: 'Đề cho PTVP cấp 1–3 hệ số hằng kèm điều kiện đầu $x(0), x\'(0), \\dots$ và yêu cầu giải bằng Laplace.',
    formulaItems: [
      {
        label: 'Sơ đồ 3 bước giải',
        content:
          '$$\\text{PTVP} \\xrightarrow{\\mathcal{L}} \\text{PT đại số} \\xrightarrow{\\text{Rút } X(s)} X(s) = \\frac{P(s)}{Q(s)} \\xrightarrow{\\mathcal{L}^{-1}} x(t)$$',
      },
      {
        label: 'Công thức biến đổi đạo hàm (thay đúng điều kiện đầu)',
        content:
          "• $\\mathcal{L}\\{x'\\} = sX(s) - x(0)$\n" +
          "• $\\mathcal{L}\\{x''\\} = s^2 X(s) - sx(0) - x'(0)$\n" +
          "• $\\mathcal{L}\\{x'''\\} = s^3 X(s) - s^2 x(0) - sx'(0) - x''(0)$",
      },
    ],
    steps: [
      'Đặt $X(s) = \\mathcal{L}\\{x(t)\\}$, tác động $\\mathcal{L}$ vào cả 2 vế và thay điều kiện đầu.',
      'Gom tất cả số hạng có $X(s)$ sang vế trái, chuyển số hạng còn lại sang vế phải.',
      'Chia để rút $X(s) = \\frac{P(s)}{Q(s)}$.',
      'Tách phân thức (dùng mẹo Che tay mục 3.2) rồi lấy $\\mathcal{L}^{-1}$ ra nghiệm $x(t)$.',
    ],
    traps:
      "Cẩn thận 2 lỗi hay mất điểm nhất: (1) Sai dấu khi thay điều kiện đầu âm ($x'(0) = -3 \\Rightarrow -x'(0) = +3$); (2) Quên nhân hệ số trước $x''$ vào cả cụm điều kiện đầu ($4x'' \\to 4[s^2 X - sx(0) - x'(0)]$).",
    examples: [
      {
        title: 'Ví dụ 1 · PTVP cấp 2 thuần nhất (Ví dụ 3.7 - CLB HTHT)',
        problem: "Giải $x'' + 8x' + 15x = 0$, với $x(0) = 2,\\ x'(0) = -3$.",
        steps: [
          'Lấy Laplace hai vế: $[s^2 X - sx(0) - x\'(0)] + 8[sX - x(0)] + 15X = 0$.',
          'Thay $x(0)=2, x\'(0)=-3$ (chú ý dấu $-(-3) = +3$): $[s^2 X - 2s + 3] + 8[sX - 2] + 15X = 0$.',
          'Gom $X(s)$: $(s^2 + 8s + 15)X(s) = 2s + 13 \\Rightarrow X(s) = \\frac{2s + 13}{(s+3)(s+5)}$.',
          'Dùng mẹo Che tay: $A = \\frac{2(-3)+13}{-3+5} = \\frac{7}{2}$, $B = \\frac{2(-5)+13}{-5+3} = -\\frac{3}{2}$.',
          'Tra ngược $\\mathcal{L}^{-1}$: $x(t) = \\frac{7}{2}e^{-3t} - \\frac{3}{2}e^{-5t}$.',
        ],
        conclusion: 'Nghiệm: $x(t) = \\frac{1}{2}(7e^{-3t} - 3e^{-5t})$.',
      },
      {
        title: 'Ví dụ 2 · PTVP cấp 2 có vế phải',
        problem: "Giải $y'' + 3y' + 2y = e^{-t}$, với $y(0) = 0,\\ y'(0) = 0$.",
        steps: [
          'Vì điều kiện đầu đều bằng $0$, lấy Laplace ra cực gọn: $(s^2 + 3s + 2)Y(s) = \\frac{1}{s+1}$.',
          'Phân tích $s^2 + 3s + 2 = (s+1)(s+2) \\Rightarrow Y(s) = \\frac{1}{(s+1)^2(s+2)}$.',
          'Tách phân thức: $\\frac{1}{(s+1)^2(s+2)} = \\frac{A}{s+1} + \\frac{B}{(s+1)^2} + \\frac{C}{s+2}$.',
          'Che tay tìm $C$ ($s=-2$): $C = \\frac{1}{(-1)^2} = 1$. Che $(s+1)^2$ tìm $B$ ($s=-1$): $B = \\frac{1}{-1+2} = 1$. Thay $s=0$: $\\frac{1}{2} = A + 1 + \\frac{1}{2} \\Rightarrow A = -1$.',
          'Vậy $Y(s) = -\\frac{1}{s+1} + \\frac{1}{(s+1)^2} + \\frac{1}{s+2}$, tra ngược từng mảnh.',
        ],
        conclusion: 'Nghiệm: $y(t) = -e^{-t} + te^{-t} + e^{-2t}$.',
      },
    ],
    skippedNote: 'Đã bỏ dạng PTVP hệ số chứa $t$ ($\\mathcal{L}\\{tx^{(n)}\\}$) và hệ PTVP phức tạp — thuộc nhóm phân loại 9–10 điểm.',
    quizzes: [
      {
        q: "Với $x(0) = 2, x'(0) = -3$, biến đổi Laplace $\\mathcal{L}\\{x''(t)\\}$ là:",
        opts: ['$s^2 X(s) - 2s - 3$', '$s^2 X(s) - 2s + 3$', '$s^2 X(s) + 2s - 3$', '$s^2 X(s) - 3s + 2$'],
        ans: 1,
        exp: "$s^2 X(s) - sx(0) - x'(0) = s^2 X(s) - 2s - (-3) = s^2 X(s) - 2s + 3$.",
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
        body: "Giải bằng Laplace: $y^{(3)} - 6y'' + 12y' - 8y = 0$, $y(0) = y''(0) = 0, y'(0) = 1$.",
        hint: '$s^3 - 6s^2 + 12s - 8 = (s-2)^3$. Vế phải là $s - 6 = (s-2) - 4$.',
        sol: '$Y(s) = \\frac{1}{(s-2)^2} - \\frac{4}{(s-2)^3} \\Rightarrow y(t) = te^{2t} - 2t^2 e^{2t}$.',
      },
      {
        title: 'Bài 2 · Đề cương 2.1a (Cấp 2 cơ bản)',
        body: "Giải bằng Laplace: $y'' - y = 0$, $y(0) = 1, y'(0) = 0$.",
        hint: '$(s^2 - 1)Y(s) = s \\Rightarrow Y(s) = \\frac{s}{(s-1)(s+1)}$.',
        sol: 'Che tay ra $Y(s) = \\frac{1}{2}\\left(\\frac{1}{s-1} + \\frac{1}{s+1}\\right) \\Rightarrow y(t) = \\frac{1}{2}(e^t + e^{-t})$.',
      },
    ],
  },
];
