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
        action: "Dùng **D'Alembert** ($\\lim \\frac{a_{n+1}}{a_n}$).",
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
        title: 'Đề cương I.2a-e · Tiêu chuẩn phân kỳ',
        body: 'Xét sự hội tụ của $\\sum_{n=1}^{\\infty} \\frac{2n+3}{6n-1}$.',
        hint: 'Tính $\\lim_{n\\to\\infty} a_n$ theo điều kiện cần.',
        sol:
          'Xét số hạng tổng quát $a_n = \\frac{2n+3}{6n-1}$.\n' +
          'Ta có: $\\lim_{n\\to\\infty} a_n = \\lim_{n\\to\\infty} \\frac{2 + 3/n}{6 - 1/n} = \\frac{1}{3} \\ne 0$.\n' +
          'Chuỗi vi phạm điều kiện cần để hội tụ ($\\lim_{n\\to\\infty} a_n = 0$).\n' +
          '**Kết luận:** Chuỗi đã cho **phân kỳ**.',
      },
      {
        title: 'Đề cương I.2a-f · Tiêu chuẩn phân kỳ',
        body: 'Xét sự hội tụ của $\\sum_{n=1}^{\\infty} \\left(\\frac{n+1}{n+2}\\right)^n$.',
        hint: 'Đưa về dạng giới hạn cơ bản $\\left(1 - \\frac{1}{n+2}\\right)^n$.',
        sol:
          'Xét $a_n = \\left(\\frac{n+1}{n+2}\\right)^n = \\left(1 - \\frac{1}{n+2}\\right)^n$.\n' +
          'Ta có: $\\lim_{n\\to\\infty} a_n = \\lim_{n\\to\\infty} \\left[\\left(1 - \\frac{1}{n+2}\\right)^{-(n+2)}\\right]^{-\\frac{n}{n+2}} = e^{-1} = \\frac{1}{e} \\ne 0$.\n' +
          'Chuỗi vi phạm điều kiện cần để hội tụ.\n' +
          '**Kết luận:** Chuỗi đã cho **phân kỳ**.',
      },
      {
        title: 'Đề cương I.2b-a · So sánh VCB',
        body: 'Xét sự hội tụ của $\\sum_{n=1}^{\\infty} \\frac{\\sqrt{n^2+n+1}}{n^2\\sqrt{n}+2}$.',
        hint: 'Giữ bậc cao nhất ở tử ($n$) và mẫu ($n^{5/2}$).',
        sol:
          'Với mọi $n \\ge 1$, $a_n = \\frac{\\sqrt{n^2+n+1}}{n^2\\sqrt{n}+2} > 0$ nên đây là chuỗi số dương.\n' +
          'Khi $n \\to \\infty$: $\\sqrt{n^2+n+1} \\sim n$ và $n^2\\sqrt{n}+2 \\sim n^{5/2}$.\n' +
          'Chọn chuỗi so sánh $\\sum_{n=1}^{\\infty} b_n$ với $b_n = \\frac{1}{n^{3/2}} > 0$.\n' +
          'Ta có: $\\lim_{n\\to\\infty} \\frac{a_n}{b_n} = \\lim_{n\\to\\infty} \\frac{n^{3/2}\\sqrt{n^2+n+1}}{n^{5/2}+2} = \\lim_{n\\to\\infty} \\frac{\\sqrt{1+1/n+1/n^2}}{1+2/n^{5/2}} = 1 \\in (0;+\\infty)$.\n' +
          'Mà chuỗi Riemann $\\sum_{n=1}^{\\infty} \\frac{1}{n^{3/2}}$ hội tụ do $\\alpha = \\frac{3}{2} > 1$.\n' +
          '**Kết luận:** Theo tiêu chuẩn so sánh 2, chuỗi đã cho **hội tụ**.',
      },
      {
        title: 'Đề cương I.2b-e · So sánh VCB',
        body: 'Xét sự hội tụ của $\\sum_{n=1}^{\\infty} \\ln\\left(1 + \\frac{1}{n}\\right)$.',
        hint: 'Dùng VCB $\\ln(1+u) \\sim u$ khi $u = 1/n \\to 0$.',
        sol:
          'Với mọi $n \\ge 1$, $a_n = \\ln\\left(1 + \\frac{1}{n}\\right) > 0$ nên đây là chuỗi số dương.\n' +
          'Khi $n \\to \\infty$, $\\frac{1}{n} \\to 0$ nên $\\ln\\left(1 + \\frac{1}{n}\\right) \\sim \\frac{1}{n}$.\n' +
          'Chọn $b_n = \\frac{1}{n} > 0$, ta có $\\lim_{n\\to\\infty} \\frac{a_n}{b_n} = 1 \\in (0;+\\infty)$.\n' +
          'Mà chuỗi điều hòa $\\sum_{n=1}^{\\infty} \\frac{1}{n}$ phân kỳ (chuỗi Riemann với $\\alpha = 1$).\n' +
          '**Kết luận:** Theo tiêu chuẩn so sánh 2, chuỗi đã cho **phân kỳ**.',
      },
      {
        title: 'Đề cương I.2b-j · So sánh VCB',
        body: 'Xét sự hội tụ của $\\sum_{n=1}^{\\infty} \\sqrt{n}\\left(1 - \\cos\\frac{2}{n}\\right)$.',
        hint: 'Dùng VCB $1 - \\cos u \\sim \\frac{u^2}{2}$ với $u = \\frac{2}{n}$.',
        sol:
          'Với mọi $n \\ge 1$, $\\cos\\frac{2}{n} < 1$ nên $a_n = \\sqrt{n}\\left(1 - \\cos\\frac{2}{n}\\right) > 0$ (chuỗi số dương).\n' +
          'Khi $n \\to \\infty$, $\\frac{2}{n} \\to 0$ nên $1 - \\cos\\frac{2}{n} \\sim \\frac{(2/n)^2}{2} = \\frac{2}{n^2}$.\n' +
          'Do đó: $a_n \\sim \\sqrt{n}\\cdot\\frac{2}{n^2} = \\frac{2}{n^{3/2}}$.\n' +
          'Xét chuỗi so sánh $\\sum_{n=1}^{\\infty} \\frac{2}{n^{3/2}}$: hội tụ do là chuỗi Riemann với $\\alpha = \\frac{3}{2} > 1$.\n' +
          '**Kết luận:** Theo tiêu chuẩn so sánh 2, chuỗi đã cho **hội tụ**.',
      },
      {
        title: "Đề cương I.2c-a · D'Alembert",
        body: 'Xét sự hội tụ của $\\sum_{n=1}^{\\infty} \\frac{2019^n}{n!}$.',
        hint: "Có $n!$ và $2019^n$, dùng D'Alembert.",
        sol:
          'Với mọi $n \\ge 1$, $a_n = \\frac{2019^n}{n!} > 0$ (chuỗi số dương).\n' +
          "Áp dụng tiêu chuẩn D'Alembert, xét tỉ số:\n" +
          '$\\frac{a_{n+1}}{a_n} = \\frac{2019^{n+1}}{(n+1)!} \\cdot \\frac{n!}{2019^n} = \\frac{2019}{n+1}$.\n' +
          'Suy ra $D = \\lim_{n\\to\\infty} \\frac{a_{n+1}}{a_n} = \\lim_{n\\to\\infty} \\frac{2019}{n+1} = 0 < 1$.\n' +
          "**Kết luận:** Theo tiêu chuẩn D'Alembert, chuỗi đã cho **hội tụ**.",
      },
      {
        title: 'Đề cương I.2d-a · Cauchy',
        body: 'Xét sự hội tụ của $\\sum_{n=1}^{\\infty} \\left(\\frac{3n+2}{3n+3}\\right)^{n^2}$.',
        hint: 'Lấy căn bậc $n$ để hạ mũ $n^2$ xuống $n$.',
        sol:
          'Với mọi $n \\ge 1$, $a_n = \\left(\\frac{3n+2}{3n+3}\\right)^{n^2} > 0$ (chuỗi số dương).\n' +
          'Áp dụng tiêu chuẩn Cauchy:\n' +
          '$\\sqrt[n]{a_n} = \\left(\\frac{3n+2}{3n+3}\\right)^n = \\left(1 - \\frac{1}{3n+3}\\right)^n = \\left[\\left(1 - \\frac{1}{3n+3}\\right)^{-(3n+3)}\\right]^{-\\frac{n}{3n+3}}$.\n' +
          'Suy ra $C = \\lim_{n\\to\\infty} \\sqrt[n]{a_n} = e^{-1/3} < 1$.\n' +
          '**Kết luận:** Theo tiêu chuẩn Cauchy, chuỗi đã cho **hội tụ**.',
      },
      {
        title: 'Đề cương I.2e-a · Tích phân',
        body: 'Xét sự hội tụ của $\\sum_{n=2}^{\\infty} \\frac{1}{n\\ln^2 n}$.',
        hint: 'Xét $f(x) = \\frac{1}{x\\ln^2 x}$ trên $[2; +\\infty)$, đặt $u = \\ln x$.',
        sol:
          'Xét hàm $f(x) = \\frac{1}{x\\ln^2 x}$ trên $[2; +\\infty)$. Ta thấy:\n' +
          '• $f(x)$ liên tục và dương trên $[2; +\\infty)$.\n' +
          "• $f'(x) = -\\frac{\\ln^2 x + 2\\ln x}{x^2\\ln^4 x} = -\\frac{\\ln x + 2}{x^2\\ln^3 x} < 0$ với mọi $x \\ge 2 \\Rightarrow f(x)$ giảm trên $[2; +\\infty)$.\n" +
          '• Có $f(n) = a_n$ nên áp dụng được tiêu chuẩn tích phân Cauchy.\n' +
          'Xét tích phân suy rộng (đặt $u = \\ln x \\Rightarrow du = \\frac{dx}{x}$):\n' +
          '$I = \\int_2^{+\\infty} \\frac{dx}{x\\ln^2 x} = \\lim_{b\\to+\\infty} \\int_{\\ln 2}^{\\ln b} \\frac{du}{u^2} = \\lim_{b\\to+\\infty} \\left[-\\frac{1}{u}\\right]_{\\ln 2}^{\\ln b} = \\lim_{b\\to+\\infty} \\left(\\frac{1}{\\ln 2} - \\frac{1}{\\ln b}\\right) = \\frac{1}{\\ln 2}$ (hội tụ).\n' +
          '**Kết luận:** Theo tiêu chuẩn tích phân, chuỗi đã cho **hội tụ**.',
      },
      {
        title: "Đề cương I.2c-b · Tiêu chuẩn D'Alembert",
        body: 'Xét sự hội tụ của $\\sum_{n=1}^{\\infty} \\frac{n^n}{4^n n!}$.',
        hint: "Lập tỷ số $\\frac{a_{n+1}}{a_n}$ và dùng giới hạn $\\lim_{n\\to\\infty}\\left(1 + \\frac{1}{n}\\right)^n = e$.",
        sol:
          '**Bước 1:** Chuỗi số dương với $a_n = \\frac{n^n}{4^n n!} > 0$ ($\\forall n \\ge 1$).\n' +
          "**Bước 2:** Áp dụng tiêu chuẩn D'Alembert:\n" +
          '$$\\frac{a_{n+1}}{a_n} = \\frac{(n+1)^{n+1}}{4^{n+1}(n+1)!} \\cdot \\frac{4^n n!}{n^n} = \\frac{1}{4}\\left(\\frac{n+1}{n}\\right)^n = \\frac{1}{4}\\left(1 + \\frac{1}{n}\\right)^n.$$\n' +
          'Suy ra $D = \\lim_{n\\to\\infty} \\frac{a_{n+1}}{a_n} = \\frac{e}{4} < 1$ (vì $e \\approx 2{,}718 < 4$).\n' +
          '**Kết luận:** Theo tiêu chuẩn D\'Alembert, chuỗi đã cho **hội tụ**.',
      },
      {
        title: 'Đề thi CK 2024.3 (Đ2) · VCB tương đương',
        body: 'Xét sự hội tụ của $\\sum_{n=1}^{\\infty} \\tan(2^{-n})$.',
        hint: 'Khi $u \\to 0$, $\\tan u \\sim u$. So sánh với chuỗi cấp số nhân $\\sum 2^{-n}$.',
        sol:
          '**Bước 1:** Với mọi $n \\ge 1$, $0 < 2^{-n} \\le \\frac{1}{2} < \\frac{\\pi}{2}$ nên $a_n = \\tan(2^{-n}) > 0$ (chuỗi số dương).\n' +
          '**Bước 2:** Khi $n \\to \\infty$, $2^{-n} \\to 0$ nên $a_n = \\tan(2^{-n}) \\sim \\frac{1}{2^n}$.\n' +
          'Chuỗi cấp số nhân $\\sum_{n=1}^{\\infty} \\left(\\frac{1}{2}\\right)^n$ hội tụ (công bội $q = \\frac{1}{2} < 1$).\n' +
          '**Kết luận:** Theo tiêu chuẩn so sánh 2 (VCB tương đương), chuỗi đã cho **hội tụ**.',
      },
      {
        title: 'Đề thi CK 2023.2 (Đ5) · VCB tương đương',
        body: 'Xét sự hội tụ của $\\sum_{n=1}^{\\infty} \\frac{\\tan(5/n)}{\\sqrt{n + 1}}$.',
        hint: 'Dùng $\\tan(5/n) \\sim 5/n$ và $\\sqrt{n+1} \\sim n^{1/2}$ để đưa về chuỗi Riemann.',
        sol:
          '**Bước 1:** Với $n \\ge 4$, $0 < \\frac{5}{n} < \\frac{\\pi}{2}$ nên $a_n = \\frac{\\tan(5/n)}{\\sqrt{n + 1}} > 0$ (chuỗi số dương kể từ $n = 4$).\n' +
          '**Bước 2:** Khi $n \\to \\infty$, $\\tan\\left(\\frac{5}{n}\\right) \\sim \\frac{5}{n}$ và $\\sqrt{n + 1} \\sim n^{1/2}$, suy ra:\n' +
          '$$a_n \\sim \\frac{5}{n \\cdot n^{1/2}} = \\frac{5}{n^{3/2}}.$$\n' +
          'Chuỗi Riemann $\\sum_{n=1}^{\\infty} \\frac{1}{n^{3/2}}$ hội tụ (vì $p = \\frac{3}{2} > 1$).\n' +
          '**Kết luận:** Theo tiêu chuẩn so sánh 2, chuỗi đã cho **hội tụ**.',
      },
      {
        title: 'Đề thi CK 2022.2 (Đ5) · Tiêu chuẩn Cauchy',
        body: 'Xét sự hội tụ của $\\sum_{n=1}^{\\infty} \\left(\\frac{2n - 1}{2n + 1}\\right)^{n(n + 3)}$.',
        hint: 'Lấy căn bậc $n$ rồi đưa về dạng $\\left(1 - \\frac{2}{2n+1}\\right)^\\frac{2n+1}{2} \\to e^{-1}$.',
        sol:
          '**Bước 1:** Chuỗi số dương ($a_n > 0$ với mọi $n \\ge 1$). Áp dụng tiêu chuẩn Cauchy:\n' +
          '$$\\sqrt[n]{a_n} = \\left(\\frac{2n - 1}{2n + 1}\\right)^{n + 3} = \\left(1 - \\frac{2}{2n + 1}\\right)^{n + 3} = \\left[\\left(1 - \\frac{2}{2n + 1}\\right)^{-\\frac{2n+1}{2}}\\right]^{-\\frac{2(n + 3)}{2n + 1}}.$$\n' +
          '**Bước 2:** Khi $n \\to \\infty$, biểu thức trong ngoặc vuông tiến về $e$, số mũ tiến về $-1$, nên:\n' +
          '$$C = \\lim_{n\\to\\infty} \\sqrt[n]{a_n} = e^{-1} = \\frac{1}{e} < 1.$$\n' +
          '**Kết luận:** Theo tiêu chuẩn Cauchy, chuỗi đã cho **hội tụ**.',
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
        cue: "$\\lim |a_n| \\ne 0$ (hoặc $L > 1$ trong D'Alembert/Cauchy)",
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
          "Nếu thỏa đủ 3 điều kiện: (1) $b_n > 0$ với $n$ đủ lớn; (2) dãy $\\{b_n\\}$ **đơn điệu giảm** ($b_{n+1} < b_n$ hoặc $f'(x) < 0$); (3) $\\lim_{n\\to\\infty} b_n = 0$ $\\Rightarrow$ chuỗi **hội tụ**.",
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
      "Quên chứng minh dãy $b_n$ **đơn điệu giảm** bị trừ 0.25–0.5đ. Nhớ đổi $\\cos(n\\pi) = (-1)^n$. Với biểu thức đơn giản như $\\frac{1}{n+2}$, có thể chứng minh giảm bằng $b_{n+1} < b_n$ cho nhanh; biểu thức phức tạp (có $\\ln, \\sqrt{}$) thì đặt hàm $f(x)$ và xét dấu $f'(x) < 0$.",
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
    skippedNote: 'Đã bỏ phần Phép nhân chuỗi (tích Cauchy) vì rất hiếm xuất hiện ở mức 7.0 điểm.',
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
        title: 'Đề cương I.2f-a · Chuỗi dấu bất kỳ',
        body: 'Xét HTTĐ hay BHT của $\\sum_{n=1}^{\\infty} \\frac{\\cos n}{\\sqrt{n^3 + 1}}$.',
        hint: 'Chặn $|\\cos n| \\le 1$ rồi so sánh với $\\sum \\frac{1}{n^{3/2}}$.',
        sol:
          '**Bước 1 (Xét chuỗi trị tuyệt đối $\\sum |a_n|$):**\n' +
          'Với mọi $n \\ge 1$, do $|\\cos n| \\le 1$ và $\\sqrt{n^3+1} > \\sqrt{n^3} = n^{3/2}$, ta có:\n' +
          '$0 \\le |a_n| = \\frac{|\\cos n|}{\\sqrt{n^3+1}} \\le \\frac{1}{n^{3/2}}$.\n' +
          'Mà chuỗi Riemann $\\sum_{n=1}^{\\infty} \\frac{1}{n^{3/2}}$ hội tụ do $\\alpha = \\frac{3}{2} > 1$.\n' +
          'Theo tiêu chuẩn so sánh 1, $\\sum_{n=1}^{\\infty} |a_n|$ hội tụ.\n' +
          '**Kết luận:** Chuỗi đã cho **hội tụ tuyệt đối** (nên cũng hội tụ).',
      },
      {
        title: 'Đề cương I.2f-c · Chuỗi đan dấu',
        body: 'Xét HTTĐ hay BHT của $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{3^n + \\cos n}$.',
        hint: 'Chặn mẫu dưới $3^n + \\cos n \\ge 3^n - 1 \\ge \\frac{1}{2}\\cdot 3^n$.',
        sol:
          '**Bước 1 (Xét chuỗi trị tuyệt đối $\\sum |a_n|$):**\n' +
          'Với mọi $n \\ge 1$, ta có $3^n + \\cos n \\ge 3^n - 1 > 0$ và $3^n - 1 \\ge \\frac{1}{2}\\cdot 3^n$ (vì $3^n \\ge 3 > 2$).\n' +
          'Suy ra: $0 < |a_n| = \\frac{1}{3^n + \\cos n} \\le \\frac{2}{3^n}$.\n' +
          'Chuỗi $\\sum_{n=1}^{\\infty} \\frac{2}{3^n}$ là chuỗi cấp số nhân công bội $q = \\frac{1}{3} \\in (0;1)$ nên hội tụ.\n' +
          'Theo tiêu chuẩn so sánh 1, $\\sum_{n=1}^{\\infty} |a_n|$ hội tụ.\n' +
          '**Kết luận:** Chuỗi đã cho **hội tụ tuyệt đối**.',
      },
      {
        title: 'Đề cương I.2f-d · Leibniz (Bán hội tụ)',
        body: 'Xét HTTĐ hay BHT của $\\sum_{n=1}^{\\infty} \\frac{(-1)^n \\sqrt{n}}{n + 1}$.',
        hint: 'Xét $|a_n| \\sim \\frac{1}{\\sqrt{n}}$; xét hàm $f(x) = \\frac{\\sqrt{x}}{x+1}$ để chứng minh giảm.',
        sol:
          '**Bước 1 (Xét $\\sum |a_n|$):**\n' +
          'Ta có $|a_n| = \\frac{\\sqrt{n}}{n+1} > 0$. Khi $n \\to \\infty$, $|a_n| \\sim \\frac{\\sqrt{n}}{n} = \\frac{1}{n^{1/2}}$.\n' +
          'Vì $\\sum_{n=1}^{\\infty} \\frac{1}{n^{1/2}}$ phân kỳ (Riemann $\\alpha = \\frac{1}{2} \\le 1$), theo TCSS 2 chuỗi $\\sum |a_n|$ **phân kỳ** (không HTTĐ).\n' +
          '**Bước 2 (Xét tiêu chuẩn Leibniz cho chuỗi đan dấu):**\n' +
          'Đặt $b_n = \\frac{\\sqrt{n}}{n+1}$.\n' +
          '1) $b_n > 0$ với mọi $n \\ge 1$.\n' +
          "2) Xét $f(x) = \\frac{\\sqrt{x}}{x+1}$ trên $[1;+\\infty)$: $f'(x) = \\frac{\\frac{1}{2\\sqrt{x}}(x+1) - \\sqrt{x}}{(x+1)^2} = \\frac{1 - x}{2\\sqrt{x}(x+1)^2} < 0$ với mọi $x > 1$. Vậy $\\{b_n\\}$ là dãy đơn điệu giảm.\n" +
          '3) $\\lim_{n\\to\\infty} b_n = \\lim_{n\\to\\infty} \\frac{1/\\sqrt{n}}{1 + 1/n} = 0$.\n' +
          'Theo tiêu chuẩn Leibniz, chuỗi gốc hội tụ.\n' +
          '**Kết luận:** Chuỗi đã cho **bán hội tụ**.',
      },
      {
        title: 'Đề cương I.2f-e · Đổi $\\cos(n\\pi) = (-1)^n$',
        body: 'Xét HTTĐ hay BHT của $\\sum_{n=1}^{\\infty} \\frac{n\\cos(n\\pi)}{2n^2 + 1}$.',
        hint: 'Viết $\\cos(n\\pi) = (-1)^n$ rồi xét $|a_n| \\sim \\frac{1}{2n}$ và Leibniz.',
        sol:
          'Ta có $\\cos(n\\pi) = (-1)^n$, nên chuỗi có dạng $\\sum_{n=1}^{\\infty} (-1)^n \\frac{n}{2n^2+1}$.\n' +
          '**Bước 1 (Xét $\\sum |a_n|$):**\n' +
          '$|a_n| = \\frac{n}{2n^2+1} > 0$, khi $n \\to \\infty$: $|a_n| \\sim \\frac{1}{2n}$.\n' +
          'Vì $\\sum_{n=1}^{\\infty} \\frac{1}{2n}$ phân kỳ (Riemann $\\alpha = 1$), theo TCSS 2 chuỗi $\\sum |a_n|$ **phân kỳ**.\n' +
          '**Bước 2 (Xét tiêu chuẩn Leibniz):**\n' +
          'Đặt $b_n = \\frac{n}{2n^2+1}$.\n' +
          '1) $b_n > 0$ với mọi $n \\ge 1$.\n' +
          "2) Xét $f(x) = \\frac{x}{2x^2+1}$: $f'(x) = \\frac{(2x^2+1) - 4x^2}{(2x^2+1)^2} = \\frac{1 - 2x^2}{(2x^2+1)^2} < 0$ với mọi $x \\ge 1 \\Rightarrow \\{b_n\\}$ giảm.\n" +
          '3) $\\lim_{n\\to\\infty} b_n = \\lim_{n\\to\\infty} \\frac{1/n}{2 + 1/n^2} = 0$.\n' +
          'Theo tiêu chuẩn Leibniz, chuỗi gốc hội tụ.\n' +
          '**Kết luận:** Chuỗi đã cho **bán hội tụ**.',
      },
      {
        title: 'Đề cương I.2f-f · Leibniz (Bán hội tụ)',
        body: 'Xét HTTĐ hay BHT của $\\sum_{n=1}^{\\infty} \\frac{(-1)^n(n - 1)}{n^2 + 1}$.',
        hint: 'Xét $|a_n| \\sim \\frac{1}{n}$; chứng minh $f(x) = \\frac{x-1}{x^2+1}$ giảm với $x$ đủ lớn.',
        sol:
          '**Bước 1 (Xét $\\sum |a_n|$):**\n' +
          'Với $n \\ge 2$, $|a_n| = \\frac{n-1}{n^2+1} > 0$. Khi $n \\to \\infty$, $|a_n| \\sim \\frac{1}{n}$.\n' +
          'Vì $\\sum \\frac{1}{n}$ phân kỳ ($\\alpha = 1$), theo TCSS 2 chuỗi $\\sum |a_n|$ **phân kỳ**.\n' +
          '**Bước 2 (Xét tiêu chuẩn Leibniz cho $n \\ge 3$):**\n' +
          '(Số hạng $n=1$ bằng $0$, không ảnh hưởng tính hội tụ.) Đặt $b_n = \\frac{n-1}{n^2+1}$.\n' +
          '1) $b_n > 0$ với mọi $n \\ge 2$.\n' +
          "2) Xét $f(x) = \\frac{x-1}{x^2+1}$: $f'(x) = \\frac{(x^2+1) - 2x(x-1)}{(x^2+1)^2} = \\frac{-x^2+2x+1}{(x^2+1)^2} < 0$ với mọi $x > 1 + \\sqrt{2} \\approx 2{,}41$. Do đó $\\{b_n\\}$ đơn điệu giảm từ $n \\ge 3$.\n" +
          '3) $\\lim_{n\\to\\infty} b_n = \\lim_{n\\to\\infty} \\frac{1/n - 1/n^2}{1 + 1/n^2} = 0$.\n' +
          'Theo tiêu chuẩn Leibniz, chuỗi gốc hội tụ.\n' +
          '**Kết luận:** Chuỗi đã cho **bán hội tụ**.',
      },
      {
        title: "Đề cương I.2f-g · D'Alembert mở rộng",
        body: 'Xét HTTĐ hay BHT của $\\sum_{n=1}^{\\infty} \\frac{(-1)^n n^3}{2^n - 1}$.',
        hint: "Dùng D'Alembert mở rộng $\\lim \\left|\\frac{a_{n+1}}{a_n}\\right|$.",
        sol:
          'Xét chuỗi trị tuyệt đối $\\sum_{n=1}^{\\infty} |a_n|$ với $|a_n| = \\frac{n^3}{2^n - 1} > 0$ ($\\forall n \\ge 1$).\n' +
          "Áp dụng tiêu chuẩn D'Alembert:\n" +
          '$\\left|\\frac{a_{n+1}}{a_n}\\right| = \\frac{(n+1)^3}{2^{n+1}-1} \\cdot \\frac{2^n - 1}{n^3} = \\left(1 + \\frac{1}{n}\\right)^3 \\cdot \\frac{1 - 2^{-n}}{2 - 2^{-n}}$.\n' +
          'Suy ra $D = \\lim_{n\\to\\infty} \\left|\\frac{a_{n+1}}{a_n}\\right| = 1^3 \\cdot \\frac{1}{2} = \\frac{1}{2} < 1$.\n' +
          "Do đó $\\sum |a_n|$ hội tụ theo D'Alembert.\n" +
          '**Kết luận:** Chuỗi đã cho **hội tụ tuyệt đối**.',
      },
      {
        title: 'Đề thi CK 2024.3 (Đ2) · Chuỗi dấu bất kỳ',
        body: 'Xét sự hội tụ tuyệt đối, bán hội tụ hay phân kỳ của $\\sum_{n=1}^{\\infty} n^{-3}\\sin n$.',
        hint: 'Đánh giá trị tuyệt đối $|\\sin n| \\le 1$ để so sánh với chuỗi Riemann.',
        sol:
          '**Bước 1:** Xét chuỗi trị tuyệt đối $\\sum_{n=1}^{\\infty} |a_n|$ với $|a_n| = \\frac{|\\sin n|}{n^3}$.\n' +
          '**Bước 2:** Vì $|\\sin n| \\le 1$ với mọi $n \\ge 1$, ta có $0 \\le |a_n| \\le \\frac{1}{n^3}$.\n' +
          'Mà chuỗi Riemann $\\sum_{n=1}^{\\infty} \\frac{1}{n^3}$ hội tụ (do $p = 3 > 1$). Theo tiêu chuẩn so sánh 1, chuỗi $\\sum |a_n|$ hội tụ.\n' +
          '**Kết luận:** Chuỗi đã cho **hội tụ tuyệt đối** (do đó hội tụ).',
      },
      {
        title: 'Đề thi CK 2024.2 (Đ2) · Bán hội tụ (Leibniz)',
        body: 'Xét sự hội tụ tuyệt đối, bán hội tụ hay phân kỳ của $\\sum_{n=1}^{\\infty} (-1)^n \\frac{\\ln^3 n}{n}$.',
        hint: 'So sánh $|a_n|$ với $\\frac{1}{n}$ để loại HTTĐ, rồi xét đạo hàm $f(x) = \\frac{\\ln^3 x}{x}$ cho Leibniz.',
        sol:
          '**Bước 1 (Xét HTTĐ):** Với $n \\ge 3$ thì $\\ln n > 1 \\Rightarrow |a_n| = \\frac{\\ln^3 n}{n} > \\frac{1}{n}$.\n' +
          'Vì chuỗi điều hòa $\\sum \\frac{1}{n}$ phân kỳ nên theo TCSS 1, $\\sum |a_n|$ **phân kỳ** (không HTTĐ).\n' +
          '**Bước 2 (Xét Leibniz):** Đặt $b_n = \\frac{\\ln^3 n}{n} > 0$ ($n \\ge 2$) và $f(x) = \\frac{\\ln^3 x}{x}$:\n' +
          "• $f'(x) = \\frac{3\\ln^2 x - \\ln^3 x}{x^2} = \\frac{\\ln^2 x(3 - \\ln x)}{x^2} < 0$ với $x > e^3 \\approx 20{,}09$, nên $(b_n)$ giảm kể từ $n \\ge 21$.\n" +
          "• Dùng L'Hôpital: $\\lim_{x\\to+\\infty} \\frac{\\ln^3 x}{x} = 0$.\n" +
          'Theo tiêu chuẩn Leibniz, chuỗi gốc hội tụ.\n' +
          '**Kết luận:** Chuỗi đã cho **bán hội tụ**.',
      },
      {
        title: 'Đề thi CK 2023.2 (Đ5) · Bán hội tụ (Leibniz)',
        body: 'Xét sự hội tụ tuyệt đối, bán hội tụ hay phân kỳ của $\\sum_{n=1}^{\\infty} (-1)^n \\frac{n + 5}{5n^2 - 1}$.',
        hint: 'So sánh $|a_n|$ với $\\frac{1}{5n}$ và xét đạo hàm $f(x) = \\frac{x + 5}{5x^2 - 1}$.',
        sol:
          '**Bước 1 (Xét HTTĐ):** Với mọi $n \\ge 1$, $|a_n| = \\frac{n + 5}{5n^2 - 1} \\sim \\frac{1}{5n}$.\n' +
          'Vì chuỗi $\\sum \\frac{1}{n}$ phân kỳ nên theo TCSS 2, $\\sum |a_n|$ **phân kỳ** (không HTTĐ).\n' +
          '**Bước 2 (Xét Leibniz):** Đặt $b_n = \\frac{n + 5}{5n^2 - 1} > 0$ và $f(x) = \\frac{x + 5}{5x^2 - 1}$:\n' +
          "• $f'(x) = \\frac{(5x^2 - 1) - 10x(x + 5)}{(5x^2 - 1)^2} = \\frac{-5x^2 - 50x - 1}{(5x^2 - 1)^2} < 0$ với mọi $x \\ge 1$, nên $(b_n)$ giảm.\n" +
          '• $\\lim_{n\\to\\infty} b_n = 0$.\n' +
          'Theo tiêu chuẩn Leibniz, chuỗi gốc hội tụ.\n' +
          '**Kết luận:** Chuỗi đã cho **bán hội tụ**.',
      },
      {
        title: 'Đề thi CK 2022.2 (Đ7) · Tách tổng 2 chuỗi',
        body: 'Xét sự hội tụ tuyệt đối, bán hội tụ hay phân kỳ của $\\sum_{n=1}^{\\infty} \\frac{(-1)^n n + 1}{n^2 + 1}$.',
        hint: 'Tách thành tổng hai chuỗi $\\sum (-1)^n\\frac{n}{n^2+1} + \\sum \\frac{1}{n^2+1}$, và chú ý $|a_n| \\ge \\frac{n-1}{n^2+1}$.',
        sol:
          '**Bước 1 (Xét HTTĐ):** Với $n \\ge 2$, $|(-1)^n n + 1| \\ge n - 1$, suy ra $|a_n| \\ge \\frac{n - 1}{n^2 + 1} \\sim \\frac{1}{n}$.\n' +
          'Vì $\\sum \\frac{1}{n}$ phân kỳ nên $\\sum |a_n|$ **phân kỳ** (không HTTĐ).\n' +
          '**Bước 2 (Xét hội tụ gốc):** Tách số hạng tổng quát:\n' +
          '$$a_n = \\underbrace{\\frac{(-1)^n n}{n^2 + 1}}_{u_n} + \\underbrace{\\frac{1}{n^2 + 1}}_{v_n}.$$\n' +
          '• Chuỗi $\\sum u_n$ hội tụ theo Leibniz (vì $f(x) = \\frac{x}{x^2+1}$ có $f\'(x) = \\frac{1-x^2}{(x^2+1)^2} < 0$ với $x > 1$ và $\\lim = 0$).\n' +
          '• Chuỗi $\\sum v_n$ hội tụ (vì $0 < \\frac{1}{n^2+1} < \\frac{1}{n^2}$, Riemann $p = 2 > 1$).\n' +
          'Tổng hai chuỗi hội tụ là một chuỗi hội tụ.\n' +
          '**Kết luận:** Chuỗi đã cho **bán hội tụ**.',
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
          "*(Mẹo nhớ: **$a_n$ ở TỬ, $a_{n+1}$ ở MẪU** để ra thẳng $R$, ngược với D'Alembert!)*",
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
    skippedNote: 'Đã lược bỏ phát biểu hàn lâm Định lý Abel và toàn bộ bài Chuỗi hàm / Hội tụ đều (Cauchy, Dirichlet) vì thuộc mức 8.5–10đ.',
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
        title: 'Đề cương I.3h · Miền hội tụ',
        body: 'Tìm miền hội tụ của $\\sum_{n=1}^{\\infty} \\frac{(x+2)^n}{n\\sqrt{n}}$.',
        hint: 'Đặt $y = x+2$, $R = 1$. Chú ý $\\alpha = 3/2 > 1$ ở 2 đầu mút.',
        sol:
          'Đặt $y = x + 2$, chuỗi trở thành $\\sum_{n=1}^{\\infty} \\frac{y^n}{n^{3/2}}$ với $a_n = \\frac{1}{n^{3/2}}$.\n' +
          'Bán kính hội tụ: $R = \\lim_{n\\to\\infty} \\left|\\frac{a_n}{a_{n+1}}\\right| = \\lim_{n\\to\\infty} \\left(\\frac{n+1}{n}\\right)^{3/2} = 1$.\n' +
          'Suy ra khoảng hội tụ là $y \\in (-1; 1)$.\n' +
          '• **Tại $y = 1$:** chuỗi thành $\\sum_{n=1}^{\\infty} \\frac{1}{n^{3/2}}$, hội tụ (Riemann $\\alpha = \\frac{3}{2} > 1$).\n' +
          '• **Tại $y = -1$:** chuỗi thành $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n^{3/2}}$. Do $\\sum \\left|\\frac{(-1)^n}{n^{3/2}}\\right| = \\sum \\frac{1}{n^{3/2}}$ hội tụ nên chuỗi HTTĐ (hội tụ).\n' +
          'Vậy $y \\in [-1; 1] \\iff -1 \\le x + 2 \\le 1 \\iff -3 \\le x \\le -1$.\n' +
          '**Kết luận:** Miền hội tụ là $D = [-3; -1]$.',
      },
      {
        title: 'Đề cương I.3k · Miền hội tụ',
        body: 'Tìm miền hội tụ của $\\sum_{n=1}^{\\infty} \\frac{(x-1)^n}{2n\\sqrt{n}+1}$.',
        hint: 'Đặt $y = x-1$, tìm $R = 1$ rồi xét $|u_n| \\sim \\frac{1}{2n^{3/2}}$.',
        sol:
          'Đặt $y = x - 1$, chuỗi trở thành $\\sum_{n=1}^{\\infty} \\frac{y^n}{2n\\sqrt{n}+1}$ với $a_n = \\frac{1}{2n\\sqrt{n}+1}$.\n' +
          'Bán kính hội tụ: $R = \\lim_{n\\to\\infty} \\left|\\frac{a_n}{a_{n+1}}\\right| = \\lim_{n\\to\\infty} \\frac{2(n+1)^{3/2}+1}{2n^{3/2}+1} = 1$.\n' +
          'Suy ra khoảng hội tụ là $y \\in (-1; 1)$.\n' +
          '• **Tại $y = \\pm 1$:** xét chuỗi trị tuyệt đối $\\sum_{n=1}^{\\infty} \\frac{1}{2n\\sqrt{n}+1}$. Khi $n \\to \\infty$, $\\frac{1}{2n\\sqrt{n}+1} \\sim \\frac{1}{2n^{3/2}}$. Mà $\\sum \\frac{1}{2n^{3/2}}$ hội tụ ($\\alpha = \\frac{3}{2} > 1$) nên theo TCSS 2 chuỗi HTTĐ tại cả $y = 1$ và $y = -1$.\n' +
          'Vậy $y \\in [-1; 1] \\iff -1 \\le x - 1 \\le 1 \\iff 0 \\le x \\le 2$.\n' +
          '**Kết luận:** Miền hội tụ là $D = [0; 2]$.',
      },
      {
        title: 'Đề cương I.3l · Miền hội tụ',
        body: 'Tìm miền hội tụ của $\\sum_{n=1}^{\\infty} \\frac{n}{2n+1}(x-2)^n$.',
        hint: 'Tại $y = \\pm 1$, kiểm tra điều kiện cần $\\lim |u_n| = 1/2 \\ne 0$.',
        sol:
          'Đặt $y = x - 2$, chuỗi trở thành $\\sum_{n=1}^{\\infty} \\frac{n}{2n+1} y^n$ với $a_n = \\frac{n}{2n+1}$.\n' +
          'Bán kính hội tụ: $R = \\lim_{n\\to\\infty} \\left|\\frac{a_n}{a_{n+1}}\\right| = \\lim_{n\\to\\infty} \\frac{n(2n+3)}{(n+1)(2n+1)} = 1$.\n' +
          'Suy ra khoảng hội tụ là $y \\in (-1; 1)$.\n' +
          '• **Tại $y = 1$:** $\\lim_{n\\to\\infty} \\frac{n}{2n+1} = \\frac{1}{2} \\ne 0 \\Rightarrow$ chuỗi **phân kỳ** (vi phạm điều kiện cần).\n' +
          '• **Tại $y = -1$:** $\\lim_{n\\to\\infty} \\left|(-1)^n \\frac{n}{2n+1}\\right| = \\frac{1}{2} \\ne 0 \\Rightarrow$ không tồn tại giới hạn $0$, chuỗi **phân kỳ**.\n' +
          'Vậy $y \\in (-1; 1) \\iff -1 < x - 2 < 1 \\iff 1 < x < 3$.\n' +
          '**Kết luận:** Miền hội tụ là $D = (1; 3)$.',
      },
      {
        title: 'Đề cương I.3n · Miền hội tụ (Đặt phân thức)',
        body: 'Tìm miền hội tụ của $\\sum_{n=2}^{\\infty} \\frac{1+n}{n(n-1)}\\left(\\frac{2x+1}{1-x}\\right)^n$.',
        hint: 'ĐKXĐ: $x \\ne 1$. Đặt $y = \\frac{2x+1}{1-x}$, $R = 1$, xét 2 đầu mút rồi giải $-1 \\le y < 1$.',
        sol:
          'ĐKXĐ: $x \\ne 1$. Đặt $y = \\frac{2x+1}{1-x}$, chuỗi thành $\\sum_{n=2}^{\\infty} \\frac{n+1}{n(n-1)} y^n$ với $a_n = \\frac{n+1}{n(n-1)}$.\n' +
          'Bán kính hội tụ: $R = \\lim_{n\\to\\infty} \\left|\\frac{a_n}{a_{n+1}}\\right| = \\lim_{n\\to\\infty} \\frac{(n+1)^2}{(n-1)(n+2)} = 1$. Khoảng hội tụ: $y \\in (-1; 1)$.\n' +
          '• **Tại $y = 1$:** $\\sum_{n=2}^{\\infty} \\frac{n+1}{n(n-1)}$. Vì $\\frac{n+1}{n(n-1)} \\sim \\frac{1}{n}$ ($n\\to\\infty$) và $\\sum \\frac{1}{n}$ phân kỳ nên chuỗi **phân kỳ** (TCSS 2).\n' +
          '• **Tại $y = -1$:** $\\sum_{n=2}^{\\infty} (-1)^n \\frac{n+1}{n(n-1)}$. Ta có $b_n = \\frac{1}{n-1} + \\frac{1}{n(n-1)} > 0$ (tổng 2 dãy giảm) nên $\\{b_n\\}$ đơn điệu giảm và $\\lim_{n\\to\\infty} b_n = 0$. Theo Leibniz, chuỗi **hội tụ**.\n' +
          'Suy ra $-1 \\le \\frac{2x+1}{1-x} < 1 \\iff \\begin{cases} \\frac{2x+1}{1-x} + 1 \\ge 0 \\\\ \\frac{2x+1}{1-x} - 1 < 0 \\end{cases} \\iff \\begin{cases} \\frac{x+2}{1-x} \\ge 0 \\\\ \\frac{3x}{1-x} < 0 \\end{cases} \\iff \\begin{cases} -2 \\le x < 1 \\\\ x < 0 \\text{ hoặc } x > 1 \\end{cases}$.\n' +
          '**Kết luận:** Miền hội tụ là $D = [-2; 0)$.',
      },
      {
        title: 'Đề cương I.3q · Miền hội tụ',
        body: 'Tìm miền hội tụ của $\\sum_{n=1}^{\\infty} \\frac{(-1)^n n}{\\sqrt{n^3+1}}(2x+1)^n$.',
        hint: 'Đặt $y = 2x+1$, $R = 1$. Chú ý dấu $(-1)^n$ khi thay $y = \\pm 1$.',
        sol:
          'Đặt $y = 2x + 1$, chuỗi thành $\\sum_{n=1}^{\\infty} \\frac{(-1)^n n}{\\sqrt{n^3+1}} y^n$ với $a_n = \\frac{(-1)^n n}{\\sqrt{n^3+1}}$.\n' +
          'Bán kính hội tụ: $R = \\lim_{n\\to\\infty} \\left|\\frac{a_n}{a_{n+1}}\\right| = \\lim_{n\\to\\infty} \\frac{n}{n+1}\\sqrt{\\frac{(n+1)^3+1}{n^3+1}} = 1$. Khoảng hội tụ: $y \\in (-1; 1)$.\n' +
          '• **Tại $y = 1$:** chuỗi đan dấu $\\sum_{n=1}^{\\infty} (-1)^n \\frac{n}{\\sqrt{n^3+1}}$. Đặt $b_n = \\frac{n}{\\sqrt{n^3+1}} > 0$. Xét $f(x) = \\frac{x}{\\sqrt{x^3+1}}$ có $f\'(x) = \\frac{2-x^3}{2(x^3+1)^{3/2}} < 0$ với mọi $x \\ge 2$ (và $b_1 = \\frac{1}{\\sqrt{2}} > b_2 = \\frac{2}{3}$), nên $\\{b_n\\}$ giảm và $\\lim b_n = 0$. Theo Leibniz, chuỗi **hội tụ**.\n' +
          '• **Tại $y = -1$:** chuỗi dương $\\sum_{n=1}^{\\infty} \\frac{n}{\\sqrt{n^3+1}}$. Vì $\\frac{n}{\\sqrt{n^3+1}} \\sim \\frac{1}{n^{1/2}}$ và $\\sum \\frac{1}{n^{1/2}}$ phân kỳ ($\\alpha = \\frac{1}{2} \\le 1$), theo TCSS 2 chuỗi **phân kỳ**.\n' +
          'Vậy $-1 < 2x + 1 \\le 1 \\iff -1 < x \\le 0$.\n' +
          '**Kết luận:** Miền hội tụ là $D = (-1; 0]$.',
      },
      {
        title: 'Đề cương I.3r · Miền hội tụ',
        body: 'Tìm miền hội tụ của $\\sum_{n=1}^{\\infty} \\frac{x^n}{2^n + 3^n}$.',
        hint: 'Dùng Cauchy $R = \\lim \\frac{1}{\\sqrt[n]{a_n}}$ (rút $3^n$ ra khỏi căn).',
        sol:
          'Ta có $a_n = \\frac{1}{2^n + 3^n} > 0$. Áp dụng công thức Cauchy tìm bán kính hội tụ:\n' +
          '$\\sqrt[n]{|a_n|} = \\frac{1}{\\sqrt[n]{2^n + 3^n}} = \\frac{1}{3\\sqrt[n]{(2/3)^n + 1}} \\xrightarrow{n\\to\\infty} \\frac{1}{3} \\Rightarrow R = 3$.\n' +
          'Suy ra khoảng hội tụ là $x \\in (-3; 3)$.\n' +
          '• **Tại $x = \\pm 3$:** $|u_n| = \\frac{3^n}{2^n + 3^n} = \\frac{1}{(2/3)^n + 1} \\xrightarrow{n\\to\\infty} 1 \\ne 0$.\n' +
          'Vi phạm điều kiện cần nên chuỗi **phân kỳ** tại cả $x = 3$ và $x = -3$.\n' +
          '**Kết luận:** Miền hội tụ là $D = (-3; 3)$.',
      },
      {
        title: 'Đề cương I.3m · Miền hội tụ',
        body: 'Tìm miền hội tụ của $\\sum_{n=1}^{\\infty} \\frac{n^2}{1 + n^3} x^n$.',
        hint: 'Tìm $R = 1$, rồi xét riêng hai đầu mút $x = 1$ (so sánh $\\frac{1}{n}$) và $x = -1$ (Leibniz).',
        sol:
          '**Bước 1 (Bán kính hội tụ):** Đặt $a_n = \\frac{n^2}{1 + n^3}$. Tính $R = \\lim_{n\\to\\infty} \\left|\\frac{a_n}{a_{n+1}}\\right| = \\lim_{n\\to\\infty} \\frac{n^2[1+(n+1)^3]}{(1+n^3)(n+1)^2} = 1$.\n' +
          'Khoảng hội tụ là $(-1; 1)$.\n' +
          '**Bước 2 (Xét đầu mút):**\n' +
          '• Tại $x = 1$: chuỗi $\\sum_{n=1}^{\\infty} \\frac{n^2}{1 + n^3}$ có $\\frac{n^2}{1 + n^3} \\sim \\frac{1}{n}$ nên **phân kỳ**.\n' +
          "• Tại $x = -1$: chuỗi đan dấu $\\sum_{n=1}^{\\infty} (-1)^n \\frac{n^2}{1 + n^3}$. Hàm $f(x) = \\frac{x^2}{1+x^3}$ có $f'(x) = \\frac{x(2-x^3)}{(1+x^3)^2} < 0$ với $x > \\sqrt[3]{2}$, và $\\lim = 0 \\Rightarrow$ **hội tụ** theo Leibniz.\n" +
          '**Kết luận:** Miền hội tụ là $D = [-1;\\, 1)$.',
      },
      {
        title: 'Đề thi CK 2024.3 (Đ2) · Chuỗi lũy thừa chẵn',
        body: 'Tìm miền hội tụ của $\\sum_{n=1}^{\\infty} \\frac{n^2 x^{2n}}{9^n}$.',
        hint: "Đặt $t = x^2$ hoặc dùng trực tiếp D'Alembert $\\lim |u_{n+1}/u_n| < 1$.",
        sol:
          '**Bước 1:** Với $x \\ne 0$, đặt $u_n(x) = \\frac{n^2 x^{2n}}{9^n}$. Áp dụng D\'Alembert:\n' +
          '$$\\lim_{n\\to\\infty} \\left|\\frac{u_{n+1}(x)}{u_n(x)}\\right| = \\lim_{n\\to\\infty} \\frac{(n+1)^2}{n^2} \\cdot \\frac{x^2}{9} = \\frac{x^2}{9}.$$\n' +
          'Chuỗi hội tụ khi $\\frac{x^2}{9} < 1 \\iff -3 < x < 3$ (và hiển nhiên hội tụ tại $x = 0$), phân kỳ khi $|x| > 3$.\n' +
          '**Bước 2 (Xét đầu mút $x = \\pm 3$):** Chuỗi trở thành $\\sum_{n=1}^{\\infty} n^2$. Vì $\\lim_{n\\to\\infty} n^2 = +\\infty \\ne 0$ nên chuỗi **phân kỳ**.\n' +
          '**Kết luận:** Miền hội tụ là $D = (-3;\\, 3)$.',
      },
      {
        title: 'Đề thi CK 2023.2 (Đ5) · Miền hội tụ',
        body: 'Tìm miền hội tụ của $\\sum_{n=1}^{\\infty} \\frac{5^n}{(2023n - 5)^2} x^{n+1}$.',
        hint: 'Đưa nhân tử $x$ ra ngoài, tìm $R = \\frac{1}{5}$. Cả hai đầu mút đều hội tụ tuyệt đối theo Riemann $p = 2$.',
        sol:
          '**Bước 1:** Tách $x$ ra ngoài: $x\\sum_{n=1}^{\\infty} \\frac{5^n}{(2023n - 5)^2} x^n$. Tính bán kính hội tụ:\n' +
          '$$R = \\lim_{n\\to\\infty} \\left|\\frac{a_n}{a_{n+1}}\\right| = \\frac{1}{5}\\lim_{n\\to\\infty} \\left(\\frac{2023(n+1) - 5}{2023n - 5}\\right)^2 = \\frac{1}{5}.$$\n' +
          'Khoảng hội tụ: $\\left(-\\frac{1}{5};\\, \\frac{1}{5}\\right)$.\n' +
          '**Bước 2 (Xét hai đầu mút $x = \\pm \\frac{1}{5}$):** Ta có $|u_n| = \\frac{1}{5(2023n - 5)^2} \\sim \\frac{1}{5\\cdot 2023^2 \\cdot n^2}$.\n' +
          'Vì chuỗi Riemann $\\sum \\frac{1}{n^2}$ hội tụ ($p = 2 > 1$) nên chuỗi **hội tụ tuyệt đối** tại cả hai đầu mút.\n' +
          '**Kết luận:** Miền hội tụ là $D = \\left[-\\frac{1}{5};\\, \\frac{1}{5}\\right]$.',
      },
      {
        title: 'Đề thi CK 2023.1 (Đ2) · Lũy thừa bậc $3n$',
        body: 'Tìm miền hội tụ của $\\sum_{n=1}^{\\infty} \\frac{(3x + 1)^{3n}}{9^n \\sqrt{3n + 1}}$.',
        hint: 'Đặt $X = \\frac{(3x+1)^3}{9}$, tìm $R = 1$, xét $X = \\pm 1$ rồi lấy căn bậc 3.',
        sol:
          '**Bước 1:** Đặt $X = \\frac{(3x + 1)^3}{9}$. Chuỗi trở thành $\\sum_{n=1}^{\\infty} \\frac{X^n}{\\sqrt{3n + 1}}$, có $R = \\lim_{n\\to\\infty} \\sqrt{\\frac{3n + 4}{3n + 1}} = 1$.\n' +
          '**Bước 2 (Xét đầu mút $X = \\pm 1$):**\n' +
          '• Tại $X = 1$: $\\sum \\frac{1}{\\sqrt{3n+1}}$ phân kỳ (so sánh $\\frac{1}{\\sqrt{n}}, p = \\frac{1}{2} < 1$).\n' +
          '• Tại $X = -1$: $\\sum \\frac{(-1)^n}{\\sqrt{3n+1}}$ hội tụ theo tiêu chuẩn Leibniz.\n' +
          '**Bước 3 (Trả về $x$):** $-1 \\le \\frac{(3x + 1)^3}{9} < 1 \\iff -9 \\le (3x + 1)^3 < 9 \\iff -\\sqrt[3]{9} \\le 3x + 1 < \\sqrt[3]{9}$.\n' +
          '**Kết luận:** Miền hội tụ là $D = \\left[\\frac{-1 - \\sqrt[3]{9}}{3};\\, \\frac{\\sqrt[3]{9} - 1}{3}\\right)$.',
      },
      {
        title: 'Đề thi CK 2021.2 (Đ5) · Chuỗi lũy thừa theo $\\tan x$',
        body: 'Tìm miền hội tụ của $\\sum_{n=1}^{\\infty} \\sqrt{2n + 2021}\\,\\tan^n x$.',
        hint: 'Đặt $X = \\tan x$, nhớ điều kiện xác định $x \\ne \\frac{\\pi}{2} + k\\pi$ và xét $X = \\pm 1$.',
        sol:
          '**Bước 1:** Điều kiện xác định: $x \\ne \\frac{\\pi}{2} + k\\pi$ ($k \\in \\mathbb{Z}$). Đặt $X = \\tan x$.\n' +
          'Chuỗi $\\sum_{n=1}^{\\infty} \\sqrt{2n + 2021}\\,X^n$ có bán kính hội tụ $R = \\lim_{n\\to\\infty} \\sqrt{\\frac{2n + 2021}{2n + 2023}} = 1$.\n' +
          '**Bước 2 (Xét $X = \\pm 1$):** $|u_n| = \\sqrt{2n + 2021} \\to +\\infty \\ne 0$ (vi phạm điều kiện cần) $\\Rightarrow$ phân kỳ cả hai đầu mút.\n' +
          '**Bước 3 (Trả về $x$):** $-1 < \\tan x < 1 \\iff -\\frac{\\pi}{4} + k\\pi < x < \\frac{\\pi}{4} + k\\pi$ ($k \\in \\mathbb{Z}$).\n' +
          '**Kết luận:** Miền hội tụ là $D = \\bigcup_{k\\in\\mathbb{Z}} \\left(-\\frac{\\pi}{4} + k\\pi;\\, \\frac{\\pi}{4} + k\\pi\\right)$.',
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
        title: 'Đề cương I.6a · Maclaurin (Lượng giác)',
        body: 'Khai triển Maclaurin hàm $f(x) = \\sin^2 x \\cos^2 x$.',
        hint: 'Hạ bậc: $\\sin^2 x \\cos^2 x = \\frac{1}{4}\\sin^2 2x = \\frac{1 - \\cos 4x}{8}$.',
        sol:
          'Biến đổi lượng giác:\n' +
          '$f(x) = \\frac{1}{4}(2\\sin x\\cos x)^2 = \\frac{1}{4}\\sin^2 2x = \\frac{1 - \\cos 4x}{8}$.\n' +
          'Áp dụng khai triển $\\cos u = \\sum_{n=0}^{\\infty} \\frac{(-1)^n u^{2n}}{(2n)!}$ ($\\forall u \\in \\mathbb{R}$) với $u = 4x$:\n' +
          '$f(x) = \\frac{1}{8}\\left[1 - \\left(1 + \\sum_{n=1}^{\\infty} \\frac{(-1)^n (4x)^{2n}}{(2n)!}\\right)\\right] = -\\frac{1}{8}\\sum_{n=1}^{\\infty} \\frac{(-1)^n 4^{2n} x^{2n}}{(2n)!}$.\n' +
          'Rút gọn hệ số: $-\\frac{(-1)^n 4^{2n}}{8} = \\frac{(-1)^{n-1} 2^{4n}}{2^3} = (-1)^{n-1} 2^{4n-3}$.\n' +
          '**Kết luận:** $f(x) = \\sum_{n=1}^{\\infty} \\frac{(-1)^{n-1} 2^{4n-3}}{(2n)!} x^{2n}$, hội tụ với mọi $x \\in \\mathbb{R}$.',
      },
      {
        title: 'Đề cương I.6c · Maclaurin',
        body: 'Khai triển Maclaurin hàm $f(x) = x + x\\cos x$.',
        hint: 'Thay khai triển $\\cos x$ rồi nhân $x$ vào từng số hạng.',
        sol:
          'Áp dụng khai triển $\\cos x = \\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{2n}}{(2n)!} = 1 + \\sum_{n=1}^{\\infty} \\frac{(-1)^n x^{2n}}{(2n)!}$ ($\\forall x \\in \\mathbb{R}$).\n' +
          'Nhân thêm $x$ rồi cộng $x$:\n' +
          '$f(x) = x + x\\left(1 + \\sum_{n=1}^{\\infty} \\frac{(-1)^n x^{2n}}{(2n)!}\\right) = 2x + \\sum_{n=1}^{\\infty} \\frac{(-1)^n x^{2n+1}}{(2n)!}$.\n' +
          '**Kết luận:** $f(x) = 2x + \\sum_{n=1}^{\\infty} \\frac{(-1)^n x^{2n+1}}{(2n)!}$, hội tụ với mọi $x \\in \\mathbb{R}$.',
      },
      {
        title: 'Đề cương I.6d · Maclaurin (Phân thức)',
        body: 'Khai triển Maclaurin hàm $f(x) = \\frac{1}{x^2 - 3x + 2}$.',
        hint: 'Tách thành $\\frac{1}{1-x} - \\frac{1}{2-x}$.',
        sol:
          'Phân tích mẫu và tách phân thức:\n' +
          '$f(x) = \\frac{1}{(x-1)(x-2)} = \\frac{1}{1-x} - \\frac{1}{2-x} = \\frac{1}{1-x} - \\frac{1}{2}\\cdot\\frac{1}{1 - x/2}$.\n' +
          'Áp dụng khai triển $\\frac{1}{1-u} = \\sum_{n=0}^{\\infty} u^n$ ($|u| < 1$) cho từng số hạng:\n' +
          '• $\\frac{1}{1-x} = \\sum_{n=0}^{\\infty} x^n$, hội tụ khi $|x| < 1$.\n' +
          '• $\\frac{1}{2}\\cdot\\frac{1}{1-x/2} = \\frac{1}{2}\\sum_{n=0}^{\\infty} \\left(\\frac{x}{2}\\right)^n = \\sum_{n=0}^{\\infty} \\frac{x^n}{2^{n+1}}$, hội tụ khi $|x/2| < 1 \\iff |x| < 2$.\n' +
          'Lấy giao hai miền hội tụ: $|x| < 1 \\cap |x| < 2 \\iff |x| < 1$.\n' +
          '**Kết luận:** $f(x) = \\sum_{n=0}^{\\infty}\\left(1 - \\frac{1}{2^{n+1}}\\right)x^n$, hội tụ khi $x \\in (-1; 1)$.',
      },
      {
        title: 'Đề cương I.6g · Maclaurin (Logarit)',
        body: 'Khai triển Maclaurin hàm $f(x) = \\ln(1 + 2x)$.',
        hint: 'Áp công thức $\\ln(1+u)$ với $u = 2x$ và chú ý miền $u \\in (-1; 1]$.',
        sol:
          'Áp dụng khai triển $\\ln(1+u) = \\sum_{n=1}^{\\infty} \\frac{(-1)^{n+1} u^n}{n}$, hội tụ khi $u \\in (-1; 1]$.\n' +
          'Thay $u = 2x$:\n' +
          '$f(x) = \\sum_{n=1}^{\\infty} \\frac{(-1)^{n+1}(2x)^n}{n} = \\sum_{n=1}^{\\infty} \\frac{(-1)^{n+1} 2^n}{n} x^n$.\n' +
          'Điều kiện hội tụ: $-1 < 2x \\le 1 \\iff -\\frac{1}{2} < x \\le \\frac{1}{2}$.\n' +
          '**Kết luận:** $f(x) = \\sum_{n=1}^{\\infty} \\frac{(-1)^{n+1} 2^n}{n} x^n$, hội tụ khi $x \\in \\left(-\\frac{1}{2}; \\frac{1}{2}\\right]$.',
      },
      {
        title: 'Đề cương I.6i · Maclaurin (Logarit)',
        body: 'Khai triển Maclaurin hàm $f(x) = \\ln\\frac{1+x}{1-x}$.',
        hint: 'Tách thành $\\ln(1+x) - \\ln(1-x)$ để các số hạng mũ chẵn triệt tiêu.',
        sol:
          'ĐKXĐ: $-1 < x < 1$. Tách hàm: $f(x) = \\ln(1+x) - \\ln(1-x)$.\n' +
          'Áp dụng 2 khai triển chuẩn:\n' +
          '• $\\ln(1+x) = \\sum_{n=1}^{\\infty} \\frac{(-1)^{n+1} x^n}{n}$, $x \\in (-1; 1]$.\n' +
          '• $\\ln(1-x) = -\\sum_{n=1}^{\\infty} \\frac{x^n}{n}$, $x \\in [-1; 1)$.\n' +
          'Trừ vế theo vế (giao miền $(-1; 1]$ và $[-1; 1)$ là $(-1; 1)$):\n' +
          '$f(x) = \\sum_{n=1}^{\\infty} \\frac{(-1)^{n+1} + 1}{n} x^n$.\n' +
          'Nhận xét: với $n$ chẵn thì $(-1)^{n+1}+1 = 0$; với $n = 2k+1$ lẻ ($k \\ge 0$) thì $(-1)^{n+1}+1 = 2$.\n' +
          '**Kết luận:** $f(x) = 2\\sum_{k=0}^{\\infty} \\frac{x^{2k+1}}{2k+1}$, hội tụ khi $x \\in (-1; 1)$.',
      },
      {
        title: 'Đề cương I.7a · Taylor quanh $x_0 = 1$',
        body: 'Khai triển Taylor hàm $f(x) = \\frac{x^2 - 1}{x + 2}$ quanh $x_0 = 1$.',
        hint: 'Đặt $t = x - 1$, chia đa thức $\\frac{t^2+2t}{t+3} = t - 1 + \\frac{3}{t+3}$.',
        sol:
          'Đặt $t = x - 1 \\Rightarrow x = t + 1$. Ta có:\n' +
          '$f(t+1) = \\frac{(t+1)^2 - 1}{(t+1) + 2} = \\frac{t^2 + 2t}{t + 3}$.\n' +
          'Chia đa thức: $t^2 + 2t = (t+3)(t-1) + 3$, suy ra:\n' +
          '$f(t+1) = t - 1 + \\frac{3}{3+t} = t - 1 + \\frac{1}{1 - (-t/3)}$.\n' +
          'Áp dụng $\\frac{1}{1-u} = \\sum_{n=0}^{\\infty} u^n$ ($|u| < 1$) với $u = -\\frac{t}{3}$:\n' +
          '$f(t+1) = t - 1 + \\left(1 - \\frac{t}{3} + \\sum_{n=2}^{\\infty} \\frac{(-1)^n}{3^n} t^n\\right) = \\frac{2}{3}t + \\sum_{n=2}^{\\infty} \\frac{(-1)^n}{3^n} t^n$.\n' +
          'Điều kiện hội tụ: $\\left|-\\frac{t}{3}\\right| < 1 \\iff |t| < 3 \\iff |x-1| < 3 \\iff -2 < x < 4$.\n' +
          '**Kết luận:** $f(x) = \\frac{2}{3}(x-1) + \\sum_{n=2}^{\\infty} \\frac{(-1)^n}{3^n}(x-1)^n$, hội tụ khi $x \\in (-2; 4)$.',
      },
      {
        title: 'Đề cương I.7b · Taylor quanh $x_0 = 2$',
        body: 'Khai triển Taylor hàm $f(x) = \\frac{1}{x^2 + 2x - 3}$ quanh $x_0 = 2$.',
        hint: 'Tách $\\frac{1}{4}\\left(\\frac{1}{x-1} - \\frac{1}{x+3}\\right)$ rồi đặt $t = x - 2$.',
        sol:
          'Phân tích mẫu và tách phân thức:\n' +
          '$f(x) = \\frac{1}{(x-1)(x+3)} = \\frac{1}{4}\\left(\\frac{1}{x-1} - \\frac{1}{x+3}\\right)$.\n' +
          'Đặt $t = x - 2 \\Rightarrow x = t + 2$:\n' +
          '$f(t+2) = \\frac{1}{4}\\left(\\frac{1}{1+t} - \\frac{1}{5+t}\\right) = \\frac{1}{4}\\left(\\frac{1}{1-(-t)} - \\frac{1}{5}\\cdot\\frac{1}{1-(-t/5)}\\right)$.\n' +
          'Khai triển từng phân thức:\n' +
          '• $\\frac{1}{1+t} = \\sum_{n=0}^{\\infty} (-1)^n t^n$, $|t| < 1$.\n' +
          '• $\\frac{1}{5}\\cdot\\frac{1}{1+t/5} = \\sum_{n=0}^{\\infty} \\frac{(-1)^n}{5^{n+1}} t^n$, $|t| < 5$.\n' +
          'Giao miền hội tụ: $|t| < 1 \\iff |x-2| < 1 \\iff 1 < x < 3$.\n' +
          '**Kết luận:** $f(x) = \\frac{1}{4}\\sum_{n=0}^{\\infty} (-1)^n\\left(1 - \\frac{1}{5^{n+1}}\\right)(x-2)^n$, hội tụ khi $x \\in (1; 3)$.',
      },
      {
        title: 'Đề cương I.6h · Maclaurin (Logarit)',
        body: 'Khai triển Maclaurin hàm $f(x) = x\\ln(x + 2)$ và nêu miền hội tụ.',
        hint: 'Đặt nhân tử $2$ trong logarit: $\\ln(x + 2) = \\ln 2 + \\ln\\left(1 + \\frac{x}{2}\\right)$.',
        sol:
          '**Bước 1:** Với $x > -2$, tách $\\ln(x + 2) = \\ln\\left[2\\left(1 + \\frac{x}{2}\\right)\\right] = \\ln 2 + \\ln\\left(1 + \\frac{x}{2}\\right)$.\n' +
          '**Bước 2:** Áp dụng $\\ln(1 + u) = \\sum_{n=1}^{\\infty} \\frac{(-1)^{n-1}}{n} u^n$ (hội tụ với $-1 < u \\le 1$), thay $u = \\frac{x}{2}$:\n' +
          '$$\\ln\\left(1 + \\frac{x}{2}\\right) = \\sum_{n=1}^{\\infty} \\frac{(-1)^{n-1}}{n \\cdot 2^n} x^n, \\quad -2 < x \\le 2.$$\n' +
          '**Bước 3:** Nhân hai vế với $x$ và cộng $x\\ln 2$:\n' +
          '$$f(x) = x\\ln 2 + \\sum_{n=1}^{\\infty} \\frac{(-1)^{n-1}}{n \\cdot 2^n} x^{n+1}, \\quad x \\in (-2;\\, 2].$$\n' +
          '**Kết luận:** $f(x) = x\\ln 2 + \\sum_{n=1}^{\\infty} \\frac{(-1)^{n-1}}{n \\cdot 2^n} x^{n+1}$, miền hội tụ $(-2;\\, 2]$.',
      },
      {
        title: 'Đề thi CK 2024.3 (Đ2) · Maclaurin lượng giác',
        body: 'Khai triển Maclaurin hàm $y = x^2 \\cos(3x)$ và nêu miền hội tụ.',
        hint: 'Thay $u = 3x$ vào khai triển chuẩn $\\cos u = \\sum_{n=0}^{\\infty} \\frac{(-1)^n}{(2n)!} u^{2n}$.',
        sol:
          '**Bước 1:** Dùng khai triển chuẩn $\\cos u = \\sum_{n=0}^{\\infty} \\frac{(-1)^n}{(2n)!} u^{2n}$, đúng với mọi $u \\in \\mathbb{R}$.\n' +
          '**Bước 2:** Thay $u = 3x$: $\\cos(3x) = \\sum_{n=0}^{\\infty} \\frac{(-1)^n 9^n}{(2n)!} x^{2n}$ ($\\forall x \\in \\mathbb{R}$).\n' +
          '**Bước 3:** Nhân hai vế với $x^2$:\n' +
          '**Kết luận:** $y = \\sum_{n=0}^{\\infty} \\frac{(-1)^n 9^n}{(2n)!} x^{2n+2}$, miền hội tụ $\\mathbb{R}$.',
      },
      {
        title: 'Đề thi CK 2024.2 (Đ2) · Taylor quanh $x_0 = 1$',
        body: 'Khai triển Taylor hàm $y = \\frac{1}{x^2 + 4x + 3}$ trong lân cận $x_0 = 1$ và tìm miền hội tụ.',
        hint: 'Phân tích $\\frac{1}{2}\\left(\\frac{1}{x+1} - \\frac{1}{x+3}\\right)$ rồi đặt $t = x - 1$.',
        sol:
          '**Bước 1:** Phân tích phân thức: $y = \\frac{1}{(x + 1)(x + 3)} = \\frac{1}{2}\\left(\\frac{1}{x + 1} - \\frac{1}{x + 3}\\right)$.\n' +
          '**Bước 2:** Đặt $t = x - 1 \\Rightarrow x = t + 1$:\n' +
          '$$y = \\frac{1}{2}\\left(\\frac{1}{2 + t} - \\frac{1}{4 + t}\\right) = \\frac{1}{2}\\left(\\frac{1}{2}\\cdot\\frac{1}{1 + t/2} - \\frac{1}{4}\\cdot\\frac{1}{1 + t/4}\\right).$$\n' +
          '**Bước 3:** Áp dụng $\\frac{1}{1 + u} = \\sum_{n=0}^{\\infty} (-1)^n u^n$ ($|u| < 1$):\n' +
          '• $\\frac{1}{2(1+t/2)} = \\sum_{n=0}^{\\infty} \\frac{(-1)^n}{2^{n+1}} t^n$, $|t| < 2$.\n' +
          '• $\\frac{1}{4(1+t/4)} = \\sum_{n=0}^{\\infty} \\frac{(-1)^n}{4^{n+1}} t^n$, $|t| < 4$.\n' +
          'Giao miền: $|t| < 2 \\iff |x - 1| < 2 \\iff -1 < x < 3$.\n' +
          '**Kết luận:** $y = \\sum_{n=0}^{\\infty} \\frac{(-1)^n}{2}\\left(\\frac{1}{2^{n+1}} - \\frac{1}{4^{n+1}}\\right)(x - 1)^n$, miền hội tụ $(-1;\\, 3)$.',
      },
      {
        title: 'Đề thi CK 2023.2 (Đ5) · Maclaurin hàm mũ',
        body: 'Khai triển Maclaurin hàm $f(x) = \\frac{(1 - e^{5x})^2}{e^{5x}}$ và nêu miền hội tụ.',
        hint: 'Rút gọn tử mẫu thành $e^{-5x} + e^{5x} - 2$ để các số hạng bậc lẻ tự triệt tiêu.',
        sol:
          '**Bước 1:** Khai triển tử số và chia $e^{5x}$:\n' +
          '$$f(x) = \\frac{1 - 2e^{5x} + e^{10x}}{e^{5x}} = e^{-5x} + e^{5x} - 2.$$\n' +
          '**Bước 2:** Dùng $e^u = \\sum_{k=0}^{\\infty} \\frac{u^k}{k!}$ ($\\forall u \\in \\mathbb{R}$):\n' +
          '$$e^{5x} + e^{-5x} = \\sum_{k=0}^{\\infty} \\frac{5^k + (-5)^k}{k!} x^k = 2 + \\sum_{n=1}^{\\infty} \\frac{2\\cdot 25^n}{(2n)!} x^{2n}.$$\n' +
          '**Bước 3:** Trừ $2$ đi, số hạng $n = 0$ triệt tiêu.\n' +
          '**Kết luận:** $f(x) = \\sum_{n=1}^{\\infty} \\frac{2\\cdot 25^n}{(2n)!} x^{2n}$, miền hội tụ $\\mathbb{R}$.',
      },
      {
        title: 'Đề thi CK 2022.2 (Đ5) · Maclaurin phân thức',
        body: 'Khai triển Maclaurin hàm $f(x) = \\frac{1}{x^2 - 7x + 12}$ và nêu miền hội tụ.',
        hint: 'Tách thành $\\frac{1}{3 - x} - \\frac{1}{4 - x}$ rồi đưa về $\\frac{1}{1 - u}$.',
        sol:
          '**Bước 1:** $f(x) = \\frac{1}{(x - 3)(x - 4)} = \\frac{1}{x - 4} - \\frac{1}{x - 3} = \\frac{1}{3 - x} - \\frac{1}{4 - x}$.\n' +
          '**Bước 2:** Đưa về dạng chuẩn $\\frac{1}{1 - u} = \\sum_{n=0}^{\\infty} u^n$ ($|u| < 1$):\n' +
          '$$f(x) = \\frac{1}{3}\\cdot\\frac{1}{1 - x/3} - \\frac{1}{4}\\cdot\\frac{1}{1 - x/4} = \\sum_{n=0}^{\\infty} \\frac{x^n}{3^{n+1}} - \\sum_{n=0}^{\\infty} \\frac{x^n}{4^{n+1}}.$$\n' +
          'Giao miền hội tụ: $|x| < 3$ và $|x| < 4 \\Rightarrow |x| < 3$.\n' +
          '**Kết luận:** $f(x) = \\sum_{n=0}^{\\infty} \\left(\\frac{1}{3^{n+1}} - \\frac{1}{4^{n+1}}\\right) x^n$, miền hội tụ $(-3;\\, 3)$.',
      },
    ],
  },
  {
    id: 'c1-fourier',
    chapter: 'Chương 1 · Chuỗi',
    short: '1.5 Chuỗi Fourier (2π & 2l)',
    priority: 'medium',
    tag: 'Chương 1 · Ôn chắc đạt 7.0+',
    title: 'Chuỗi Fourier chu kỳ $2\\pi$ & $2l$ (chẵn, lẻ & Dirichlet)',
    intuition:
      'Mọi hàm tuần hoàn đều có thể "ghép" từ tổng vô hạn các sóng $\\cos$ và $\\sin$ — nếu hàm chẵn chỉ cần sóng $\\cos$, hàm lẻ chỉ cần sóng $\\sin$.',
    signs:
      'Đề cho hàm tuần hoàn chu kỳ $2\\pi$ (hoặc $T = 2l$), hoặc hàm trên $(0; \\pi)$ yêu cầu khai triển chỉ chứa $\\cos$ hoặc chỉ chứa $\\sin$.',
    decisionGuide: [
      {
        cue: 'Hàm chẵn (hoặc đề bảo khai triển chỉ chứa $\\cos$)',
        action: '$b_n = 0$. Chỉ tính $a_0$ và $a_n$ trên $[0; l]$ rồi nhân $2$.',
      },
      {
        cue: 'Hàm lẻ (hoặc đề bảo khai triển chỉ chứa $\\sin$)',
        action: '$a_0 = a_n = 0$. Chỉ tính $b_n$ trên $[0; l]$ rồi nhân $2$.',
      },
      {
        cue: 'Hàm không chẵn không lẻ trên $[-l; l]$',
        action: 'Tính đủ cả $a_0, a_n, b_n$ bằng tích phân từ $-l$ đến $l$.',
      },
    ],
    formulaItems: [
      {
        label: 'Dạng chuỗi chu kỳ $2\\pi$ ($l = \\pi$)',
        content:
          '$$f(x) = \\frac{a_0}{2} + \\sum_{n=1}^{\\infty} \\left(a_n\\cos nx + b_n\\sin nx\\right)$$',
      },
      {
        label: 'Dạng chuỗi chu kỳ $2l$ tổng quát (ví dụ $T = 4 \\Rightarrow l = 2$)',
        content:
          '$$f(x) = \\frac{a_0}{2} + \\sum_{n=1}^{\\infty} \\left(a_n\\cos\\frac{n\\pi x}{l} + b_n\\sin\\frac{n\\pi x}{l}\\right)$$\n' +
          '• **Chẵn:** $b_n = 0$, $a_n = \\frac{2}{l}\\int_0^l f(x)\\cos\\frac{n\\pi x}{l}\\,dx$ (tương tự cho $a_0$).\n' +
          '• **Lẻ:** $a_0 = a_n = 0$, $b_n = \\frac{2}{l}\\int_0^l f(x)\\sin\\frac{n\\pi x}{l}\\,dx$.',
      },
      {
        label: 'Định lý Dirichlet (hay hỏi ý phụ)',
        content:
          'Tại điểm liên tục $x$: $S(x) = f(x)$. Tại điểm gián đoạn loại 1 $c$: $S(c) = \\frac{f_+(c) + f_-(c)}{2}$.',
      },
    ],
    steps: [
      'Xác định nửa chu kỳ $l = T/2$ và kiểm tra hàm chẵn/lẻ (hoặc xem đề yêu cầu mở rộng thành $\\cos$/$\\sin$).',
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
        title: 'Đề cương I.8.2a · Hàm lẻ chu kỳ $2\\pi$',
        body: 'Khai triển Fourier: $f(x)$ lẻ, tuần hoàn $T = 2\\pi$, $f(x) = x$ với $x \\in [0, \\pi]$.',
        hint: 'Hàm lẻ nên $a_0 = a_n = 0$, tính $b_n = \\frac{2}{\\pi}\\int_0^\\pi x\\sin(nx)\\,dx$ bằng từng phần.',
        sol:
          'Vì $f(x)$ là hàm lẻ, tuần hoàn $T = 2\\pi$ ($l = \\pi$) nên $a_0 = a_n = 0$ ($\\forall n \\ge 1$).\n' +
          'Tính $b_n = \\frac{2}{\\pi}\\int_0^\\pi x\\sin(nx)\\,dx$.\n' +
          'Đặt $u = x \\Rightarrow du = dx$; $dv = \\sin(nx)\\,dx \\Rightarrow v = -\\frac{\\cos(nx)}{n}$.\n' +
          '$b_n = \\frac{2}{\\pi}\\left[\\left.-\\frac{x\\cos nx}{n}\\right|_0^\\pi + \\frac{1}{n}\\int_0^\\pi \\cos(nx)\\,dx\\right] = \\frac{2}{\\pi}\\left(-\\frac{\\pi\\cos n\\pi}{n} + \\left.\\frac{\\sin nx}{n^2}\\right|_0^\\pi\\right)$.\n' +
          'Vì $\\cos(n\\pi) = (-1)^n$ và $\\sin(n\\pi) = \\sin 0 = 0$, ta được $b_n = \\frac{-2(-1)^n}{n} = \\frac{2(-1)^{n+1}}{n}$.\n' +
          '**Kết luận:** $f(x) = 2\\sum_{n=1}^{\\infty} \\frac{(-1)^{n+1}}{n}\\sin(nx)$ (với $x \\in (-\\pi; \\pi)$).',
      },
      {
        title: 'Đề cương I.8.2b · Hàm chẵn chu kỳ $T = 4$',
        body: 'Khai triển Fourier: $f(x)$ chẵn, tuần hoàn $T = 4$, $f(x) = 2 - x$ với $x \\in (0, 2)$.',
        hint: 'Có $l = T/2 = 2$, $b_n = 0$, tính $a_0 = \\int_0^2 (2-x)\\,dx$ và $a_n = \\int_0^2 (2-x)\\cos\\frac{n\\pi x}{2}\\,dx$.',
        sol:
          'Vì $f(x)$ chẵn, chu kỳ $T = 2l = 4 \\Rightarrow l = 2$, nên $b_n = 0$ ($\\forall n \\ge 1$).\n' +
          '• **Tính $a_0$:** $a_0 = \\frac{2}{2}\\int_0^2 (2-x)\\,dx = \\left[2x - \\frac{x^2}{2}\\right]_0^2 = 4 - 2 = 2 \\Rightarrow \\frac{a_0}{2} = 1$.\n' +
          '• **Tính $a_n$:** $a_n = \\int_0^2 (2-x)\\cos\\frac{n\\pi x}{2}\\,dx$. Đặt $u = 2-x \\Rightarrow du = -dx$; $dv = \\cos\\frac{n\\pi x}{2}\\,dx \\Rightarrow v = \\frac{2}{n\\pi}\\sin\\frac{n\\pi x}{2}$.\n' +
          '$a_n = \\left.(2-x)\\frac{2}{n\\pi}\\sin\\frac{n\\pi x}{2}\\right|_0^2 + \\frac{2}{n\\pi}\\int_0^2 \\sin\\frac{n\\pi x}{2}\\,dx = 0 + \\frac{4}{n^2\\pi^2}\\left[-\\cos\\frac{n\\pi x}{2}\\right]_0^2 = \\frac{4}{n^2\\pi^2}\\left(1 - (-1)^n\\right)$.\n' +
          'Nhận xét: nếu $n$ chẵn thì $a_n = 0$; nếu $n = 2k+1$ lẻ ($k \\ge 0$) thì $a_{2k+1} = \\frac{8}{(2k+1)^2\\pi^2}$.\n' +
          '**Kết luận:** $f(x) = 1 + \\frac{8}{\\pi^2}\\sum_{k=0}^{\\infty} \\frac{1}{(2k+1)^2}\\cos\\frac{(2k+1)\\pi x}{2}$.',
      },
      {
        title: 'Đề cương I.8.2c · Mở rộng theo hàm cos',
        body: 'Khai triển $f(x) = x + 1$, $0 \\le x < \\pi$, thành chuỗi Fourier theo hàm cosin.',
        hint: 'Mở rộng chẵn ($b_n = 0$), tính $a_0 = \\frac{2}{\\pi}\\int_0^\\pi (x+1)\\,dx$ và $a_n = \\frac{2}{\\pi}\\int_0^\\pi (x+1)\\cos nx\\,dx$.',
        sol:
          'Mở rộng $f(x)$ thành hàm chẵn trên $(-\\pi; \\pi)$, tuần hoàn $T = 2\\pi$ ($l = \\pi$), suy ra $b_n = 0$.\n' +
          '• **Tính $a_0$:** $a_0 = \\frac{2}{\\pi}\\int_0^\\pi (x+1)\\,dx = \\frac{2}{\\pi}\\left[\\frac{x^2}{2} + x\\right]_0^\\pi = \\frac{2}{\\pi}\\left(\\frac{\\pi^2}{2} + \\pi\\right) = \\pi + 2 \\Rightarrow \\frac{a_0}{2} = \\frac{\\pi}{2} + 1$.\n' +
          '• **Tính $a_n$:** Đặt $u = x+1 \\Rightarrow du = dx$; $dv = \\cos(nx)\\,dx \\Rightarrow v = \\frac{\\sin nx}{n}$.\n' +
          '$a_n = \\frac{2}{\\pi}\\left[\\left.(x+1)\\frac{\\sin nx}{n}\\right|_0^\\pi - \\frac{1}{n}\\int_0^\\pi \\sin(nx)\\,dx\\right] = \\frac{2}{\\pi n^2}[\\cos nx]_0^\\pi = \\frac{2\\left((-1)^n - 1\\right)}{\\pi n^2}$.\n' +
          'Với $n$ chẵn: $a_n = 0$; với $n = 2k+1$ lẻ ($k \\ge 0$): $a_{2k+1} = -\\frac{4}{\\pi(2k+1)^2}$.\n' +
          '**Kết luận:** $f(x) = \\frac{\\pi}{2} + 1 - \\frac{4}{\\pi}\\sum_{k=0}^{\\infty} \\frac{\\cos[(2k+1)x]}{(2k+1)^2}$ (với $x \\in [0; \\pi)$).',
      },
      {
        title: 'Đề cương I.8.2d · Mở rộng theo hàm sin',
        body: 'Khai triển $f(x) = x - 1$, $0 < x < \\pi$, thành chuỗi Fourier theo hàm sin.',
        hint: 'Mở rộng lẻ ($a_0 = a_n = 0$), tính $b_n = \\frac{2}{\\pi}\\int_0^\\pi (x-1)\\sin nx\\,dx$.',
        sol:
          'Mở rộng $f(x)$ thành hàm lẻ trên $(-\\pi; \\pi)$, tuần hoàn $T = 2\\pi$ ($l = \\pi$), suy ra $a_0 = a_n = 0$.\n' +
          'Tính $b_n = \\frac{2}{\\pi}\\int_0^\\pi (x-1)\\sin(nx)\\,dx$.\n' +
          'Đặt $u = x-1 \\Rightarrow du = dx$; $dv = \\sin(nx)\\,dx \\Rightarrow v = -\\frac{\\cos nx}{n}$.\n' +
          '$b_n = \\frac{2}{\\pi}\\left[\\left.-\\frac{(x-1)\\cos nx}{n}\\right|_0^\\pi + \\frac{1}{n}\\int_0^\\pi \\cos(nx)\\,dx\\right]$.\n' +
          'Thay cận (lưu ý $\\int_0^\\pi \\cos nx\\,dx = 0$ với $n \\ge 1$):\n' +
          '$b_n = \\frac{2}{\\pi}\\left[-\\frac{(\\pi-1)(-1)^n}{n} - \\frac{1}{n}\\right] = \\frac{2\\left[(1-\\pi)(-1)^n - 1\\right]}{\\pi n}$.\n' +
          '**Kết luận:** $f(x) = \\frac{2}{\\pi}\\sum_{n=1}^{\\infty} \\frac{(1-\\pi)(-1)^n - 1}{n}\\sin(nx)$ (với $x \\in (0; \\pi)$).',
      },
      {
        title: 'Đề cương I.8.1a · Sóng vuông chu kỳ $T = 4$',
        body: 'Khai triển Fourier hàm tuần hoàn chu kỳ $T = 4$ xác định bởi $f(x) = \\begin{cases} 4, & 0 < x < 2 \\\\ -4, & 2 < x < 4 \\end{cases}$ và nêu giá trị chuỗi tại điểm gián đoạn.',
        hint: 'Nửa chu kỳ $l = 2$. Hàm mở rộng lẻ trên $(-2; 2)$ nên $a_0 = a_n = 0$.',
        sol:
          '**Bước 1:** Với $T = 4 \\Rightarrow l = 2$. Do tính tuần hoàn, trên $(-2; 0)$ ta có $f(x) = -4$, nên $f(x)$ là **hàm lẻ** trên $(-2; 2) \\Rightarrow a_0 = a_n = 0$.\n' +
          '**Bước 2 (Tính $b_n$):**\n' +
          '$$b_n = \\frac{2}{2}\\int_0^2 4\\sin\\frac{n\\pi x}{2}\\,dx = \\left[-\\frac{8}{n\\pi}\\cos\\frac{n\\pi x}{2}\\right]_0^2 = \\frac{8\\left(1 - (-1)^n\\right)}{n\\pi}.$$\n' +
          'Với $n$ chẵn: $b_n = 0$; với $n = 2k + 1$ ($k \\ge 0$): $b_{2k+1} = \\frac{16}{(2k + 1)\\pi}$.\n' +
          '**Bước 3 (Dirichlet):** Tại các điểm gián đoạn $x = 2k$ ($k \\in \\mathbb{Z}$), chuỗi hội tụ về $\\frac{4 + (-4)}{2} = 0$.\n' +
          '**Kết luận:** $f(x) \\sim \\frac{16}{\\pi}\\sum_{k=0}^{\\infty} \\frac{1}{2k + 1}\\sin\\frac{(2k + 1)\\pi x}{2}$; tại $x = 2k$ tổng bằng $0$.',
      },
      {
        title: 'Đề cương I.8.1c · Hàm dấu chu kỳ $2\\pi$',
        body: 'Khai triển Fourier hàm tuần hoàn chu kỳ $T = 2\\pi$: $f(x) = \\begin{cases} 1, & -\\pi \\le x < 0 \\\\ -1, & 0 \\le x < \\pi \\end{cases}$ và nêu giá trị chuỗi tại $x = k\\pi$.',
        hint: 'Hàm lẻ trên $(-\\pi; \\pi)$ (trừ $x=0$), nên $a_0 = a_n = 0$, chỉ tính $b_n$.',
        sol:
          '**Bước 1:** Trên $(-\\pi; 0)$ và $(0; \\pi)$, $f(-x) = -f(x)$ (hàm lẻ) nên $a_0 = a_n = 0$.\n' +
          '**Bước 2 (Tính $b_n$):**\n' +
          '$$b_n = \\frac{2}{\\pi}\\int_0^\\pi (-1)\\sin(nx)\\,dx = \\left[\\frac{2}{n\\pi}\\cos(nx)\\right]_0^\\pi = \\frac{2\\left((-1)^n - 1\\right)}{n\\pi}.$$\n' +
          'Với $n$ chẵn: $b_n = 0$; với $n = 2k + 1$: $b_{2k+1} = -\\frac{4}{(2k + 1)\\pi}$.\n' +
          '**Bước 3 (Dirichlet):** Tại các điểm gián đoạn $x = k\\pi$ ($k \\in \\mathbb{Z}$), chuỗi hội tụ về $\\frac{1 + (-1)}{2} = 0$.\n' +
          '**Kết luận:** $f(x) \\sim -\\frac{4}{\\pi}\\sum_{k=0}^{\\infty} \\frac{\\sin[(2k + 1)x]}{2k + 1}$; tại $x = k\\pi$ tổng bằng $0$.',
      },
      {
        title: 'Đề thi CK 2023.2 (Đ2) · Mở rộng theo cos',
        body: 'Khai triển hàm $f(x) = \\sin 3x$ trên $(0; \\pi)$ thành chuỗi Fourier chỉ chứa hàm $\\cos$.',
        hint: 'Mở rộng chẵn ($b_n = 0$), dùng công thức tích thành tổng $\\sin 3x\\cos nx = \\frac{1}{2}[\\sin(3+n)x + \\sin(3-n)x]$, chú ý xét riêng $n = 3$.',
        sol:
          '**Bước 1:** Mở rộng chẵn chu kỳ $2\\pi$ ($l = \\pi$), suy ra $b_n = 0$.\n' +
          '**Bước 2 (Tính $a_0$):** $a_0 = \\frac{2}{\\pi}\\int_0^\\pi \\sin 3x\\,dx = \\frac{2}{\\pi}\\left[-\\frac{\\cos 3x}{3}\\right]_0^\\pi = \\frac{4}{3\\pi} \\Rightarrow \\frac{a_0}{2} = \\frac{2}{3\\pi}$.\n' +
          '**Bước 3 (Tính $a_n$):**\n' +
          '• Với $n = 3$: $a_3 = \\frac{2}{\\pi}\\int_0^\\pi \\sin 3x\\cos 3x\\,dx = \\frac{1}{\\pi}\\int_0^\\pi \\sin 6x\\,dx = 0$.\n' +
          '• Với $n \\ne 3$: $a_n = \\frac{1}{\\pi}\\int_0^\\pi [\\sin(3 + n)x + \\sin(3 - n)x]\\,dx = \\frac{1}{\\pi}\\left[\\frac{1 - (-1)^{3+n}}{3 + n} + \\frac{1 - (-1)^{3-n}}{3 - n}\\right]$.\n' +
          'Khi $n$ lẻ: $a_n = 0$. Khi $n = 2k$ ($k \\ge 1$): $a_{2k} = \\frac{2}{\\pi}\\left(\\frac{1}{3 + 2k} + \\frac{1}{3 - 2k}\\right) = \\frac{12}{\\pi(9 - 4k^2)}$.\n' +
          '**Kết luận:** $\\sin 3x = \\frac{2}{3\\pi} + \\sum_{k=1}^{\\infty} \\frac{12}{\\pi(9 - 4k^2)}\\cos(2kx)$ với $x \\in (0; \\pi)$.',
      },
      {
        title: 'Đề thi CK 2021.2 (Đ5) · Chu kỳ $2\\pi$',
        body: 'Khai triển Fourier hàm $f(x) = \\pi - 2x$ trên $(-\\pi; \\pi)$, tuần hoàn chu kỳ $2\\pi$.',
        hint: 'Tách phần hằng $\\pi$ (đi thẳng vào $a_0/2$) và phần lẻ $-2x$ (chỉ sinh $b_n$).',
        sol:
          '**Bước 1:** Vì $g(x) = -2x$ là hàm lẻ trên $(-\\pi; \\pi)$, ta có $a_n = 0$ ($\\forall n \\ge 1$) và:\n' +
          '$$a_0 = \\frac{1}{\\pi}\\int_{-\\pi}^\\pi (\\pi - 2x)\\,dx = 2\\pi \\Rightarrow \\frac{a_0}{2} = \\pi.$$\n' +
          '**Bước 2 (Tính $b_n$):** Tích phân từng phần:\n' +
          '$$b_n = \\frac{2}{\\pi}\\int_0^\\pi (-2x)\\sin(nx)\\,dx = -\\frac{4}{\\pi}\\left[\\left.-\\frac{x\\cos nx}{n}\\right|_0^\\pi + \\frac{1}{n}\\int_0^\\pi \\cos(nx)\\,dx\\right] = \\frac{4(-1)^n}{n}.$$\n' +
          '**Kết luận:** $f(x) \\sim \\pi + 4\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n}\\sin(nx)$ với $x \\in (-\\pi; \\pi)$.',
      },
      {
        title: 'Đề thi CK 2017.2 (Đ1) · Hàm chẵn chu kỳ $2\\pi$',
        body: 'Khai triển Fourier hàm tuần hoàn $T = 2\\pi$: $f(x) = \\begin{cases} 1 + x, & -\\pi \\le x \\le 0 \\\\ 1 - x, & 0 < x < \\pi \\end{cases}$.',
        hint: 'Nhận xét $f(x) = 1 - |x|$ là hàm chẵn trên $[-\\pi; \\pi]$ nên $b_n = 0$.',
        sol:
          '**Bước 1:** Hàm $f(x) = 1 - |x|$ là **hàm chẵn** trên $[-\\pi; \\pi] \\Rightarrow b_n = 0$.\n' +
          '**Bước 2 (Tính $a_0$):** $a_0 = \\frac{2}{\\pi}\\int_0^\\pi (1 - x)\\,dx = \\frac{2}{\\pi}\\left(\\pi - \\frac{\\pi^2}{2}\\right) = 2 - \\pi \\Rightarrow \\frac{a_0}{2} = 1 - \\frac{\\pi}{2}$.\n' +
          '**Bước 3 (Tính $a_n$):** Vì $\\int_0^\\pi \\cos(nx)\\,dx = 0$ ($n \\ge 1$), tích phân từng phần:\n' +
          '$$a_n = -\\frac{2}{\\pi}\\int_0^\\pi x\\cos(nx)\\,dx = -\\frac{2}{\\pi}\\left[\\frac{x\\sin nx}{n} + \\frac{\\cos nx}{n^2}\\right]_0^\\pi = \\frac{2\\left(1 - (-1)^n\\right)}{\\pi n^2}.$$\n' +
          'Với $n$ chẵn: $a_n = 0$; với $n = 2k + 1$: $a_{2k+1} = \\frac{4}{\\pi(2k + 1)^2}$.\n' +
          '**Kết luận:** $f(x) = 1 - \\frac{\\pi}{2} + \\frac{4}{\\pi}\\sum_{k=0}^{\\infty} \\frac{\\cos[(2k + 1)x]}{(2k + 1)^2}$ (liên tục nên đúng $\\forall x \\in [-\\pi; \\pi]$).',
      },
      {
        title: 'Đề thi CK 2016.3 (Đ1) · Mở rộng theo sin + Dirichlet',
        body: 'Khai triển $f(x) = \\begin{cases} 1, & 0 \\le x \\le \\frac{\\pi}{2} \\\\ 2, & \\frac{\\pi}{2} < x \\le \\pi \\end{cases}$ thành chuỗi Fourier chỉ chứa hàm $\\sin$ trên $[0; \\pi]$ và nêu tổng tại $x = \\frac{\\pi}{2}$.',
        hint: 'Mở rộng lẻ chu kỳ $2\\pi$ ($a_0 = a_n = 0$), tách tích phân tính $b_n$ tại $\\frac{\\pi}{2}$.',
        sol:
          '**Bước 1:** Mở rộng lẻ chu kỳ $2\\pi$ ($l = \\pi$), suy ra $a_0 = a_n = 0$.\n' +
          '**Bước 2 (Tính $b_n$):**\n' +
          '$$b_n = \\frac{2}{\\pi}\\left(\\int_0^{\\pi/2} \\sin(nx)\\,dx + 2\\int_{\\pi/2}^\\pi \\sin(nx)\\,dx\\right) = \\frac{2}{\\pi n}\\left[\\left(1 - \\cos\\frac{n\\pi}{2}\\right) + 2\\left(\\cos\\frac{n\\pi}{2} - (-1)^n\\right)\\right].$$\n' +
          'Rút gọn: $b_n = \\frac{2}{\\pi n}\\left(1 + \\cos\\frac{n\\pi}{2} - 2(-1)^n\\right)$.\n' +
          '**Bước 3 (Dirichlet tại $x = \\frac{\\pi}{2}$):** $S\\left(\\frac{\\pi}{2}\\right) = \\frac{f(\\frac{\\pi}{2}^-) + f(\\frac{\\pi}{2}^+)}{2} = \\frac{1 + 2}{2} = \\frac{3}{2}$.\n' +
          '**Kết luận:** $f(x) \\sim \\sum_{n=1}^{\\infty} \\frac{2}{\\pi n}\\left(1 + \\cos\\frac{n\\pi}{2} - 2(-1)^n\\right)\\sin(nx)$; tại $x = \\frac{\\pi}{2}$ tổng bằng $\\frac{3}{2}$.',
      },
    ],
  },

  // ==================== CHƯƠNG 2: PTVP (7 DẠNG) ====================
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
        action: "Đặt $u = ax + by + c \\Rightarrow u' = a + by'$, đưa về phân ly theo $(x, u)$.",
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
          "Thử $y = 1$ vào PT gốc: $VT = (1)' = 0$, $VP = (1 - 1)^2 = 0 \\Rightarrow$ **$y = 1$ là một nghiệm kỳ dị**.",
          'Với $y \\ne 1$: viết $\\frac{dy}{(y - 1)^2} = dx$.',
          'Lấy nguyên hàm hai vế: $-\\frac{1}{y - 1} = x + C \\iff y = 1 - \\frac{1}{x + C}$.',
        ],
        conclusion: 'Nghiệm gồm $y = 1 - \\frac{1}{x + C}$ và nghiệm kỳ dị $y = 1$.',
      },
      {
        title: 'Ví dụ 2 · Đặt ẩn phụ $u = x - y$ (Đề cương II.2.1h)',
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
    skippedNote: 'Đã bỏ dạng khuyết $x, y$ cấp 1 tham số hóa vì ít ra ở mức 7.0 điểm.',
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
        title: 'Đề cương II.2.1a · Phân ly',
        body: 'Giải $\\tan y\\,dx - x\\ln x\\,dy = 0$.',
        hint: 'Xét $\\tan y = 0$ ($y = k\\pi$) và $x\\ln x = 0$ ($x = 1$), rồi chia tách biến.',
        sol:
          'ĐKXĐ: $x > 0$ và $y \\ne \\frac{\\pi}{2} + k\\pi$ ($k \\in \\mathbb{Z}$).\n' +
          'Viết lại PT: $\\tan y\\,dx = x\\ln x\\,dy$.\n' +
          '**Bước 1 (Xét nghiệm kỳ dị trước khi chia):**\n' +
          '• $\\tan y = 0 \\iff y = k\\pi$ ($k \\in \\mathbb{Z}$): thử lại thấy $0 = 0 \\Rightarrow$ là nghiệm.\n' +
          '• $x\\ln x = 0 \\iff x = 1$ (do $x > 0$): thử lại thấy $0 = 0 \\Rightarrow$ là nghiệm.\n' +
          '**Bước 2 (Tách biến với $x \\ne 1$, $y \\ne k\\pi$):**\n' +
          '$\\frac{dx}{x\\ln x} = \\frac{\\cos y}{\\sin y}\\,dy$.\n' +
          'Lấy tích phân hai vế:\n' +
          '$\\int \\frac{d(\\ln x)}{\\ln x} = \\int \\frac{d(\\sin y)}{\\sin y} \\iff \\ln|\\ln x| = \\ln|\\sin y| + C_1$.\n' +
          'Đặt $C = \\pm e^{-C_1} \\ne 0$, ta được $\\sin y = C\\ln x$. (Thử $C = 0$ thu lại đúng họ nghiệm $y = k\\pi$.)\n' +
          '**Kết luận:** Nghiệm tổng quát là $\\sin y = C\\ln x$ ($C \\in \\mathbb{R}$) và nghiệm kỳ dị $x = 1$.',
      },
      {
        title: 'Đề cương II.2.1e · Phân ly',
        body: "Giải $y' - y^2 - 3y + 4 = 0$.",
        hint: "Viết $y' = (y+4)(y-1)$, xét $y = -4, y = 1$, rồi tách $\\frac{1}{(y-1)(y+4)} = \\frac{1}{5}\\left(\\frac{1}{y-1} - \\frac{1}{y+4}\\right)$.",
        sol:
          "Viết lại PT: $\\frac{dy}{dx} = y^2 + 3y - 4 = (y - 1)(y + 4)$.\n" +
          '**Bước 1 (Xét nghiệm kỳ dị):**\n' +
          "$(y-1)(y+4) = 0 \\iff y = 1$ hoặc $y = -4$. Thử lại vào PT gốc đều cho $0 = 0 \\Rightarrow$ cả hai đều là nghiệm.\n" +
          '**Bước 2 (Tách biến với $y \\ne 1,\\ y \\ne -4$):**\n' +
          '$\\frac{dy}{(y-1)(y+4)} = dx \\iff \\frac{1}{5}\\left(\\frac{1}{y-1} - \\frac{1}{y+4}\\right)dy = dx$.\n' +
          'Lấy tích phân hai vế:\n' +
          '$\\frac{1}{5}\\ln\\left|\\frac{y-1}{y+4}\\right| = x + C_1 \\iff \\left|\\frac{y-1}{y+4}\\right| = e^{5x + 5C_1}$.\n' +
          'Đặt $C = \\pm e^{5C_1} \\ne 0$: $\\frac{y-1}{y+4} = Ce^{5x}$. (Thử $C = 0$ thu lại đúng nghiệm $y = 1$.)\n' +
          '**Kết luận:** Nghiệm tổng quát $\\frac{y-1}{y+4} = Ce^{5x}$ ($C \\in \\mathbb{R}$) và nghiệm kỳ dị $y = -4$.',
      },
      {
        title: 'Đề cương II.2.1g · Đưa về phân ly',
        body: "Giải $y' = \\sin(y - x - 1)$.",
        hint: "Đặt $u = y - x - 1 \\Rightarrow y' = u' + 1$, đưa về $\\frac{du}{1 - \\sin u} = -dx$.",
        sol:
          "Đặt $u = y - x - 1 \\Rightarrow y = u + x + 1 \\Rightarrow y' = u' + 1$.\n" +
          "Thay vào PT gốc:\n" +
          "$u' + 1 = \\sin u \\iff u' = \\sin u - 1 = -(1 - \\sin u)$.\n" +
          '**Bước 1 (Xét nghiệm kỳ dị trước khi chia):**\n' +
          "$1 - \\sin u = 0 \\iff \\sin u = 1 \\iff u = \\frac{\\pi}{2} + k2\\pi$ ($k \\in \\mathbb{Z}$).\n" +
          "Tức là $y = x + 1 + \\frac{\\pi}{2} + k2\\pi$. Thử lại PT gốc: $VT = 1,\\ VP = \\sin\\left(\\frac{\\pi}{2} + k2\\pi\\right) = 1 \\Rightarrow$ là nghiệm.\n" +
          '**Bước 2 (Tách biến với $\\sin u \\ne 1$):**\n' +
          '$\\frac{du}{1 - \\sin u} = -dx$.\n' +
          'Nhân cả tử và mẫu với $(1 + \\sin u)$:\n' +
          '$\\frac{1 + \\sin u}{1 - \\sin^2 u}\\,du = -dx \\iff \\left(\\frac{1}{\\cos^2 u} + \\frac{\\sin u}{\\cos^2 u}\\right)du = -dx$.\n' +
          'Lấy tích phân hai vế (lưu ý $\\int \\frac{\\sin u}{\\cos^2 u}\\,du = -\\int \\frac{d(\\cos u)}{\\cos^2 u} = \\frac{1}{\\cos u}$):\n' +
          '$\\tan u + \\frac{1}{\\cos u} = -x + C$.\n' +
          'Trả lại biến $u = y - x - 1$.\n' +
          '**Kết luận:** $\\tan(y - x - 1) + \\frac{1}{\\cos(y - x - 1)} + x = C$ và nghiệm kỳ dị $y = x + 1 + \\frac{\\pi}{2} + k2\\pi$ ($k \\in \\mathbb{Z}$).',
      },
      {
        title: 'Đề cương II.2.1h · Đưa về phân ly',
        body: "Giải $y' = \\frac{x - y - 1}{x - y - 2}$.",
        hint: "Đặt $u = x - y \\Rightarrow y' = 1 - u'$.",
        sol:
          "ĐKXĐ: $x - y - 2 \\ne 0$. Đặt $u = x - y \\Rightarrow u' = 1 - y' \\Rightarrow y' = 1 - u'$.\n" +
          "Thay vào PT gốc:\n" +
          "$1 - u' = \\frac{u - 1}{u - 2} \\iff u' = 1 - \\frac{u - 1}{u - 2} = \\frac{-1}{u - 2}$.\n" +
          'Tách biến: $(u - 2)\\,du = -dx$.\n' +
          'Lấy tích phân hai vế: $\\frac{(u - 2)^2}{2} = -x + C_1 \\iff (u - 2)^2 + 2x = C$ (với $C = 2C_1$).\n' +
          'Trả lại biến $u = x - y$.\n' +
          '**Kết luận:** Nghiệm tổng quát là $(x - y - 2)^2 + 2x = C$ ($C \\in \\mathbb{R}$, với $x - y \\ne 2$).',
      },
      {
        title: 'Đề cương II.2.1i · Phân ly (Điều kiện đầu)',
        body: 'Giải $x^2(y^3 + 5)\\,dx + (x^3 + 5)y^2\\,dy = 0$, với $y(0) = 1$.',
        hint: 'Chia cho $(x^3+5)(y^3+5)$ và đưa về $\\frac{1}{3}d\\ln|x^3+5| + \\frac{1}{3}d\\ln|y^3+5| = 0$.',
        sol:
          'Xét điều kiện đầu $x = 0, y = 1 \\Rightarrow x^3 + 5 = 5 \\ne 0$ và $y^3 + 5 = 6 \\ne 0$.\n' +
          'Chia hai vế cho $(x^3 + 5)(y^3 + 5) \\ne 0$:\n' +
          '$\\frac{x^2}{x^3 + 5}\\,dx + \\frac{y^2}{y^3 + 5}\\,dy = 0$.\n' +
          'Lấy tích phân hai vế:\n' +
          '$\\frac{1}{3}\\ln|x^3 + 5| + \\frac{1}{3}\\ln|y^3 + 5| = C_1 \\iff \\ln|(x^3 + 5)(y^3 + 5)| = 3C_1 \\iff (x^3 + 5)(y^3 + 5) = C$.\n' +
          'Thay điều kiện đầu $y(0) = 1$: $(0 + 5)(1 + 5) = C \\Rightarrow C = 30$.\n' +
          '**Kết luận:** Nghiệm riêng là $(x^3 + 5)(y^3 + 5) = 30$.',
      },
      {
        title: 'Đề cương II.2.1j · Phân ly (Điều kiện đầu)',
        body: 'Giải $xy\\,dx + (1+y^2)\\sqrt{1+x^2}\\,dy = 0$, với $y(\\sqrt{8}) = 1$.',
        hint: 'Tách $\\frac{x}{\\sqrt{1+x^2}}dx + \\frac{1+y^2}{y}dy = 0$.',
        sol:
          'Do $y(\\sqrt{8}) = 1 \\ne 0$, xét lân cận $y > 0$ và chia hai vế cho $y\\sqrt{1+x^2} > 0$:\n' +
          '$\\frac{x}{\\sqrt{1+x^2}}\\,dx + \\frac{1 + y^2}{y}\\,dy = 0 \\iff \\frac{x}{\\sqrt{1+x^2}}\\,dx + \\left(\\frac{1}{y} + y\\right)dy = 0$.\n' +
          'Lấy tích phân hai vế (lưu ý $\\int \\frac{x}{\\sqrt{1+x^2}}\\,dx = \\frac{1}{2}\\int \\frac{d(1+x^2)}{\\sqrt{1+x^2}} = \\sqrt{1+x^2}$):\n' +
          '$\\sqrt{1+x^2} + \\ln|y| + \\frac{y^2}{2} = C$.\n' +
          'Thay điều kiện đầu $x = \\sqrt{8},\\ y = 1$:\n' +
          '$\\sqrt{1+8} + \\ln 1 + \\frac{1}{2} = C \\Rightarrow C = 3 + 0 + \\frac{1}{2} = \\frac{7}{2}$.\n' +
          '**Kết luận:** Nghiệm riêng là $\\sqrt{1+x^2} + \\ln y + \\frac{y^2}{2} = \\frac{7}{2}$ ($y > 0$).',
      },
      {
        title: 'Đề cương II.2.1f · Đưa về phân ly',
        body: "Giải phương trình vi phân $y'(2x + y) = 1$.",
        hint: "Đặt $u = 2x + y \\Rightarrow u' = 2 + y'$, hoặc đảo biến xem $x$ là hàm theo $y$.",
        sol:
          "**Bước 1 (Đổi biến):** Đặt $u = 2x + y \\Rightarrow u' = 2 + y' \\Rightarrow y' = u' - 2$. Thay vào PT:\n" +
          "$$(u' - 2)u = 1 \\iff uu' = 2u + 1.$$\n" +
          '**Bước 2 (Xét nghiệm kỳ dị & tách biến):** Nếu $2u + 1 = 0 \\iff 2x + y = -\\frac{1}{2}$ thì thỏa mãn PT (nghiệm kỳ dị).\n' +
          'Với $2u + 1 \\ne 0$, tách biến:\n' +
          '$$\\frac{u\\,du}{2u + 1} = dx \\iff \\left(\\frac{1}{2} - \\frac{1}{2(2u + 1)}\\right)du = dx.$$\n' +
          'Tích phân: $\\frac{1}{2}u - \\frac{1}{4}\\ln|2u + 1| = x + C_1 \\iff 2u - 4x - \\ln|2u + 1| = 4C_1$.\n' +
          'Thay $u = 2x + y$ (nên $2u - 4x = 2y$): $2y - \\ln|4x + 2y + 1| = C_2 \\iff 4x + 2y + 1 = Ce^{2y}$ ($C \\ne 0$).\n' +
          '**Kết luận:** Nghiệm tổng quát (gộp cả nghiệm kỳ dị với $C = 0$): $4x + 2y + 1 = Ce^{2y}$ ($C \\in \\mathbb{R}$).',
      },
      {
        title: 'Đề thi CK 2024.3 (Đ2) · Phân ly có căn',
        body: "Giải phương trình vi phân $yy' = 4x\\sqrt{y^2 + 5}$.",
        hint: 'Vì $y^2 + 5 > 0$, chia trực tiếp cho $\\sqrt{y^2 + 5}$ và nhận xét $d(y^2 + 5) = 2y\\,dy$.',
        sol:
          '**Bước 1:** Vì $\\sqrt{y^2 + 5} > 0$ với mọi $y \\in \\mathbb{R}$, tách biến an toàn (không có nghiệm kỳ dị):\n' +
          '$$\\frac{2y\\,dy}{2\\sqrt{y^2 + 5}} = 4x\\,dx \\iff \\frac{d(y^2 + 5)}{2\\sqrt{y^2 + 5}} = 4x\\,dx.$$\n' +
          '**Bước 2:** Lấy nguyên hàm hai vế:\n' +
          '$$\\sqrt{y^2 + 5} = 2x^2 + C \\quad (2x^2 + C \\ge \\sqrt{5}).$$\n' +
          '**Kết luận:** $y^2 = (2x^2 + C)^2 - 5$ trên miền $2x^2 + C \\ge \\sqrt{5}$.',
      },
      {
        title: 'Đề thi CK 2023.3 (Đ2) · Phân ly hàm mũ',
        body: 'Giải phương trình vi phân $e^{-\\sin x}\\,dy = (y + 1)\\cos x\\,dx$.',
        hint: 'Đừng quên xét riêng nghiệm kỳ dị $y = -1$ trước khi chia cho $y + 1$.',
        sol:
          '**Bước 1 (Xét nghiệm kỳ dị):** Kiểm tra $y \\equiv -1$: hai vế đều bằng $0 \\Rightarrow y = -1$ là một nghiệm.\n' +
          '**Bước 2 (Tách biến với $y \\ne -1$):** Nhân hai vế với $e^{\\sin x}$ và chia cho $y + 1$:\n' +
          '$$\\frac{dy}{y + 1} = e^{\\sin x}\\cos x\\,dx = e^{\\sin x}\\,d(\\sin x).$$\n' +
          'Tích phân hai vế: $\\ln|y + 1| = e^{\\sin x} + C_1 \\iff y + 1 = Ce^{e^{\\sin x}}$ ($C \\ne 0$).\n' +
          '**Kết luận:** Gộp cả $y = -1$ (ứng với $C = 0$): $y = Ce^{e^{\\sin x}} - 1$ ($C \\in \\mathbb{R}$).',
      },
      {
        title: 'Đề thi CK 2017.2 (Đ5) · Phân ly cơ bản',
        body: 'Giải phương trình vi phân $2y(x^2 + 4)\\,dy = (y^2 + 1)\\,dx$.',
        hint: 'Nhớ công thức nguyên hàm $\\int \\frac{dx}{x^2 + a^2} = \\frac{1}{a}\\arctan\\frac{x}{a} + C$.',
        sol:
          '**Bước 1:** Vì $x^2 + 4 > 0$ và $y^2 + 1 > 0$ với mọi $x, y \\in \\mathbb{R}$, tách biến:\n' +
          '$$\\frac{2y\\,dy}{y^2 + 1} = \\frac{dx}{x^2 + 4}.$$\n' +
          '**Bước 2:** Lấy nguyên hàm hai vế:\n' +
          '$$\\int \\frac{d(y^2 + 1)}{y^2 + 1} = \\int \\frac{dx}{x^2 + 2^2} \\Rightarrow \\ln(y^2 + 1) = \\frac{1}{2}\\arctan\\frac{x}{2} + C.$$\n' +
          '**Kết luận:** Tích phân tổng quát là $\\ln(y^2 + 1) = \\frac{1}{2}\\arctan\\frac{x}{2} + C$ ($C \\in \\mathbb{R}$).',
      },
      {
        title: 'Đề thi CK 2016.1 (Đ2) · Đưa về phân ly (ĐK đầu)',
        body: "Giải bài toán Cauchy: $y' = (x + y + 1)^2$, $y(0) = 0$.",
        hint: "Đặt $u = x + y + 1 \\Rightarrow u' = 1 + u^2$, suy ra $u = \\tan(x + C)$.",
        sol:
          "**Bước 1:** Đặt $u = x + y + 1 \\Rightarrow u' = 1 + y' = 1 + u^2$. Điều kiện đầu: $u(0) = 0 + 0 + 1 = 1$.\n" +
          '**Bước 2:** Vì $1 + u^2 > 0$, tách biến:\n' +
          '$$\\frac{du}{1 + u^2} = dx \\Rightarrow \\arctan u = x + C.$$\n' +
          'Thay $x = 0, u = 1 \\Rightarrow C = \\arctan 1 = \\frac{\\pi}{4}$. Suy ra $u = \\tan\\left(x + \\frac{\\pi}{4}\\right)$.\n' +
          '**Kết luận:** $y = \\tan\\left(x + \\frac{\\pi}{4}\\right) - x - 1$ (với $-\\frac{3\\pi}{4} < x < \\frac{\\pi}{4}$).',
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
          "Với $x \\ne 0$, chia tử và mẫu cho $x^2$: $y' = \\frac{1}{9} + \\frac{y}{x} + \\frac{1}{9}\\left(\\frac{y}{x}\\right)^2$.",
          "Đặt $u = \\frac{y}{x} \\Rightarrow y = ux \\Rightarrow y' = u'x + u$.",
          "Thay vào PT: $u'x + u = \\frac{1}{9} + u + \\frac{u^2}{9}$. Khử $u$ hai vế: $u'x = \\frac{1 + u^2}{9}$.",
          'Tách biến (vì $1 + u^2 > 0$ nên không cần xét nghiệm kỳ dị): $\\frac{du}{1 + u^2} = \\frac{dx}{9x}$.',
          'Nguyên hàm hai vế: $\\arctan u = \\frac{1}{9}\\ln|x| + C$. Trả lại biến $u = \\frac{y}{x}$.',
        ],
        conclusion: 'Nghiệm tổng quát: $\\arctan\\left(\\frac{y}{x}\\right) = \\frac{1}{9}\\ln|x| + C$.',
      },
    ],
    skippedNote: 'Đã bỏ trường hợp $\\Delta \\ne 0$ (đổi gốc tọa độ) vì giải dài, ít cần cho mức 7.0 điểm.',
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
        title: 'Đề cương II.2.3a · Đẳng cấp',
        body: "Giải $y' = \\frac{y}{x} + \\frac{x}{y} + 1$.",
        hint: "Đặt $u = y/x \\Rightarrow u'x + u = u + \\frac{1}{u} + 1$.",
        sol:
          "ĐKXĐ: $x \\ne 0,\\ y \\ne 0$. Đặt $u = \\frac{y}{x} \\Rightarrow y = ux \\Rightarrow y' = u'x + u$ ($u \\ne 0$).\n" +
          "Thay vào PT: $u'x + u = u + \\frac{1}{u} + 1 \\iff u'x = \\frac{1 + u}{u}$.\n" +
          '**Bước 1 (Xét nghiệm kỳ dị):** $1 + u = 0 \\iff u = -1 \\iff y = -x$. Thử lại: $VT = -1,\\ VP = -1 - 1 + 1 = -1 \\Rightarrow$ là nghiệm.\n' +
          '**Bước 2 (Tách biến với $u \\ne -1$):**\n' +
          '$\\frac{u}{u+1}\\,du = \\frac{dx}{x} \\iff \\left(1 - \\frac{1}{u+1}\\right)du = \\frac{dx}{x}$.\n' +
          'Tích phân hai vế: $u - \\ln|u+1| = \\ln|x| + C \\iff u = \\ln|(u+1)x| + C$.\n' +
          'Trả lại biến $u = \\frac{y}{x}$ (có $(u+1)x = x + y$).\n' +
          '**Kết luận:** Nghiệm tổng quát $\\frac{y}{x} = \\ln|x + y| + C$ và nghiệm kỳ dị $y = -x$ ($x \\ne 0$).',
      },
      {
        title: 'Đề cương II.2.3b · Đẳng cấp',
        body: "Giải $xy' = x\\sin\\frac{y}{x} + y$.",
        hint: "Chia cho $x$, đặt $u = y/x \\Rightarrow u'x = \\sin u$.",
        sol:
          "Với $x \\ne 0$, chia hai vế cho $x$: $y' = \\sin\\frac{y}{x} + \\frac{y}{x}$.\n" +
          "Đặt $u = \\frac{y}{x} \\Rightarrow y' = u'x + u$. Thay vào PT: $u'x + u = \\sin u + u \\iff u'x = \\sin u$.\n" +
          '**Bước 1 (Xét nghiệm kỳ dị):** $\\sin u = 0 \\iff u = k\\pi \\iff y = k\\pi x$ ($k \\in \\mathbb{Z}$). Thử lại thỏa mãn PT gốc.\n' +
          '**Bước 2 (Tách biến với $\\sin u \\ne 0$):**\n' +
          '$\\frac{du}{\\sin u} = \\frac{dx}{x} \\iff \\frac{du}{2\\sin\\frac{u}{2}\\cos\\frac{u}{2}} = \\frac{dx}{x} \\iff \\frac{d(\\tan\\frac{u}{2})}{\\tan\\frac{u}{2}} = \\frac{dx}{x}$.\n' +
          'Tích phân hai vế: $\\ln\\left|\\tan\\frac{u}{2}\\right| = \\ln|x| + C_1 \\iff \\tan\\frac{u}{2} = Cx$ ($C = \\pm e^{C_1} \\ne 0$).\n' +
          'Trả biến $u = \\frac{y}{x}$ (khi $C = 0$ thu lại được $y = k2\\pi x$).\n' +
          '**Kết luận:** $\\tan\\frac{y}{2x} = Cx$ ($C \\in \\mathbb{R}$) và họ nghiệm $y = (2k+1)\\pi x$ ($k \\in \\mathbb{Z},\\ x \\ne 0$).',
      },
      {
        title: 'Đề cương II.2.3c · Đẳng cấp',
        body: "Giải $x^2 y' + y^2 + xy + x^2 = 0$.",
        hint: "Chia cho $x^2$ rồi đặt $u = y/x \\Rightarrow u'x + u = -u^2 - u - 1$.",
        sol:
          "Với $x \\ne 0$, chia hai vế cho $x^2$: $y' = -\\left(\\frac{y}{x}\\right)^2 - \\frac{y}{x} - 1$.\n" +
          "Đặt $u = \\frac{y}{x} \\Rightarrow y' = u'x + u$. Thay vào PT:\n" +
          "$u'x + u = -u^2 - u - 1 \\iff u'x = -(u^2 + 2u + 1) = -(u + 1)^2$.\n" +
          '**Bước 1 (Xét nghiệm kỳ dị):** $u + 1 = 0 \\iff y = -x$. Thử lại: $-x^2 + x^2 - x^2 + x^2 = 0 \\Rightarrow$ là nghiệm.\n' +
          '**Bước 2 (Tách biến với $u \\ne -1$):**\n' +
          '$\\frac{du}{(u+1)^2} = -\\frac{dx}{x} \\implies -\\frac{1}{u+1} = -\\ln|x| - C \\iff \\frac{1}{u+1} = \\ln|x| + C$.\n' +
          'Trả biến $u = \\frac{y}{x}$: $\\frac{1}{y/x + 1} = \\frac{x}{x+y} = \\ln|x| + C$.\n' +
          '**Kết luận:** Nghiệm tổng quát $\\frac{x}{x+y} = \\ln|x| + C$ và nghiệm kỳ dị $y = -x$ ($x \\ne 0$).',
      },
      {
        title: 'Đề cương II.2.3d · Đẳng cấp',
        body: 'Giải $(x + 2y)\\,dx - x\\,dy = 0$.',
        hint: "Đưa về $y' = 1 + 2\\frac{y}{x}$, đặt $u = y/x \\Rightarrow u'x = 1 + u$.",
        sol:
          "Với $x \\ne 0$, viết lại PT: $y' = 1 + 2\\frac{y}{x}$.\n" +
          "Đặt $u = \\frac{y}{x} \\Rightarrow y' = u'x + u$. Thay vào PT: $u'x + u = 1 + 2u \\iff u'x = 1 + u$.\n" +
          '**Bước 1 (Xét nghiệm kỳ dị):** $1 + u = 0 \\iff y = -x$. Thử lại: $-x\\,dx + x\\,dx = 0 \\Rightarrow$ là nghiệm.\n' +
          '**Bước 2 (Tách biến với $u \\ne -1$):**\n' +
          '$\\frac{du}{1+u} = \\frac{dx}{x} \\implies \\ln|1+u| = \\ln|x| + C_1 \\iff 1 + u = Cx$ ($C = \\pm e^{C_1} \\ne 0$).\n' +
          'Trả biến $u = \\frac{y}{x}$: $y = Cx^2 - x$. (Thử $C = 0$ thu lại đúng nghiệm $y = -x$.)\n' +
          '**Kết luận:** Nghiệm tổng quát là $y = Cx^2 - x$ ($C \\in \\mathbb{R}$).',
      },
      {
        title: 'Đề cương II.2.3g · Đẳng cấp (Điều kiện đầu)',
        body: "Giải $xy' = y\\ln\\frac{y}{x}$, với $y(1) = 1$.",
        hint: "Đặt $u = y/x \\Rightarrow u'x + u = u\\ln u$. Xét nghiệm kỳ dị $u = e$ trước khi chia.",
        sol:
          'ĐKXĐ: $\\frac{y}{x} > 0$. Do $y(1) = 1$ nên xét trên miền $x > 0,\\ y > 0$.\n' +
          "Chia hai vế cho $x$: $y' = \\frac{y}{x}\\ln\\frac{y}{x}$. Đặt $u = \\frac{y}{x} > 0 \\Rightarrow y' = u'x + u$.\n" +
          "Thay vào PT: $u'x + u = u\\ln u \\iff u'x = u(\\ln u - 1)$.\n" +
          '**Bước 1 (Xét nghiệm kỳ dị):** $u(\\ln u - 1) = 0$. Do $u > 0 \\Rightarrow \\ln u = 1 \\iff u = e \\iff y = ex$ (không thỏa $y(1) = 1$).\n' +
          '**Bước 2 (Tách biến với $u \\ne e$):**\n' +
          '$\\frac{du}{u(\\ln u - 1)} = \\frac{dx}{x} \\iff \\frac{d(\\ln u - 1)}{\\ln u - 1} = \\frac{dx}{x}$.\n' +
          'Tích phân hai vế: $\\ln|\\ln u - 1| = \\ln x + C_1 \\iff \\ln u - 1 = Cx$ ($C \\ne 0$).\n' +
          'Thay $x = 1,\\ y = 1 \\Rightarrow u = 1$: $\\ln 1 - 1 = C\\cdot 1 \\Rightarrow C = -1$.\n' +
          'Suy ra $\\ln\\frac{y}{x} = 1 - x \\iff y = x e^{1-x}$ ($x > 0$).\n' +
          '**Kết luận:** Nghiệm riêng là $y = x e^{1-x}$ ($x > 0$).',
      },
      {
        title: 'Đề cương II.2.3h · Đẳng cấp (Điều kiện đầu)',
        body: 'Giải bài toán Cauchy: $(\\sqrt{xy} - x)\\,dy + y\\,dx = 0$, $y(1) = 1$.',
        hint: 'Trong lân cận $(1; 1)$, $x > 0, y > 0$. Đặt $y = ux$ ($u > 0$) để tách biến.',
        sol:
          '**Bước 1:** Xét lân cận $(1; 1)$ nên $x > 0, y > 0$. Đặt $y = ux \\Rightarrow dy = u\\,dx + x\\,du$ ($u > 0$). Thay vào PT:\n' +
          '$$x(\\sqrt{u} - 1)(u\\,dx + x\\,du) + ux\\,dx = 0 \\iff u\\sqrt{u}\\,dx + x(\\sqrt{u} - 1)\\,du = 0.$$\n' +
          '**Bước 2 (Tách biến):** Chia cho $xu\\sqrt{u} > 0$:\n' +
          '$$\\frac{dx}{x} + \\left(\\frac{1}{u} - u^{-3/2}\\right)du = 0 \\Rightarrow \\ln x + \\ln u + \\frac{2}{\\sqrt{u}} = C.$$\n' +
          'Trả về $u = \\frac{y}{x}$ (chú ý $\\ln x + \\ln u = \\ln y$): $\\ln y + 2\\sqrt{\\frac{x}{y}} = C$.\n' +
          '**Bước 3:** Thay $x = 1, y = 1 \\Rightarrow 0 + 2 = C \\Rightarrow C = 2$.\n' +
          '**Kết luận:** Nghiệm riêng là $\\ln y + 2\\sqrt{\\frac{x}{y}} = 2$.',
      },
      {
        title: 'Đề thi CK 2022.2 (Đ5) · Đẳng cấp cơ bản',
        body: 'Giải phương trình vi phân $\\frac{dy}{dx} = \\frac{x^2 + 6xy + y^2}{6x^2}$.',
        hint: 'Chia tử mẫu cho $x^2$ rồi đặt $u = \\frac{y}{x}$ — hai số hạng $u$ sẽ triệt tiêu gọn!',
        sol:
          "**Bước 1 ($x \\ne 0$):** Đặt $y = ux \\Rightarrow y' = u + xu'$. Phương trình trở thành:\n" +
          "$$u + xu' = \\frac{1}{6} + u + \\frac{u^2}{6} \\iff xu' = \\frac{1 + u^2}{6}.$$\n" +
          '**Bước 2 (Tách biến):** Vì $1 + u^2 > 0$, tách biến:\n' +
          '$$\\frac{du}{1 + u^2} = \\frac{dx}{6x} \\Rightarrow \\arctan u = \\frac{\\ln|x|}{6} + C \\Rightarrow u = \\tan\\left(\\frac{\\ln|x|}{6} + C\\right).$$\n' +
          '**Kết luận:** $y = x\\tan\\left(\\frac{\\ln|x|}{6} + C\\right)$ ($x \\ne 0$).',
      },
      {
        title: 'Đề thi CK 2016.2 (Đ3) · Đẳng cấp',
        body: "Giải phương trình vi phân $2y' + \\left(\\frac{y}{x}\\right)^2 = -1$.",
        hint: "Đặt $u = \\frac{y}{x} \\Rightarrow 2xu' = -(u + 1)^2$. Đừng quên nghiệm kỳ dị $u = -1$.",
        sol:
          "**Bước 1 ($x \\ne 0$):** Đặt $y = ux \\Rightarrow y' = u + xu'$. Thay vào PT:\n" +
          "$$2(u + xu') + u^2 = -1 \\iff 2xu' = -(u + 1)^2.$$\n" +
          '**Bước 2:** Xét nghiệm kỳ dị $u = -1 \\iff y = -x$ (thỏa mãn PT).\n' +
          'Với $u \\ne -1$, tách biến:\n' +
          '$$-\\frac{2\\,du}{(u + 1)^2} = \\frac{dx}{x} \\Rightarrow \\frac{2}{u + 1} = \\ln|x| + C \\Rightarrow u = \\frac{2}{\\ln|x| + C} - 1.$$\n' +
          '**Kết luận:** $y = x\\left(\\frac{2}{\\ln|x| + C} - 1\\right)$ ($x \\ne 0$) và nghiệm kỳ dị $y = -x$.',
      },
      {
        title: 'Đề thi CK 2016.2 (Đ5) · Đẳng cấp lượng giác',
        body: "Giải phương trình vi phân $xy' = y + 2x^3 \\sin^2\\left(\\frac{y}{x}\\right)$.",
        hint: 'Đặt $u = \\frac{y}{x} \\Rightarrow u\' = 2x\\sin^2 u$. Chú ý họ nghiệm kỳ dị $\\sin u = 0$.',
        sol:
          "**Bước 1 ($x \\ne 0$):** Đặt $y = ux \\Rightarrow y' = u + xu'$. Thay vào PT và rút gọn $u$:\n" +
          "$$x(u + xu') = ux + 2x^3\\sin^2 u \\iff u' = 2x\\sin^2 u.$$\n" +
          '**Bước 2:** Xét nghiệm kỳ dị $\\sin u = 0 \\iff u = k\\pi \\iff y = k\\pi x$ ($k \\in \\mathbb{Z}$).\n' +
          'Với $\\sin u \\ne 0$, tách biến:\n' +
          '$$\\frac{du}{\\sin^2 u} = 2x\\,dx \\Rightarrow -\\cot u = x^2 - C \\Rightarrow \\cot\\left(\\frac{y}{x}\\right) = C - x^2.$$\n' +
          '**Kết luận:** $\\cot\\left(\\frac{y}{x}\\right) = C - x^2$ ($x \\ne 0$) và họ nghiệm kỳ dị $y = k\\pi x$ ($k \\in \\mathbb{Z}$).',
      },
      {
        title: 'Đề thi CK 2015.2 (Đ3) · Đẳng cấp hàm mũ',
        body: "Giải phương trình vi phân $xy' = xe^{y/x} + y$.",
        hint: "Đặt $u = \\frac{y}{x} \\Rightarrow xu' = e^u \\Rightarrow e^{-u}\\,du = \\frac{dx}{x}$.",
        sol:
          "**Bước 1 ($x \\ne 0$):** Đặt $y = ux \\Rightarrow y' = u + xu'$. Thay vào PT:\n" +
          "$$x(u + xu') = xe^u + ux \\iff xu' = e^u.$$\n" +
          '**Bước 2 (Tách biến):** Vì $e^u > 0$, tách biến:\n' +
          '$$e^{-u}\\,du = \\frac{dx}{x} \\Rightarrow -e^{-u} = \\ln|x| - C \\Rightarrow e^{-u} = C - \\ln|x|.$$\n' +
          'Lấy logarit hai vế (điều kiện $C - \\ln|x| > 0$): $-u = \\ln(C - \\ln|x|) \\Rightarrow y = -x\\ln(C - \\ln|x|)$.\n' +
          '**Kết luận:** $y = -x\\ln(C - \\ln|x|)$ (với $x \\ne 0$ và $C > \\ln|x|$).',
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
      "Nhân cả 2 vế với \"chiếc chìa khóa\" $e^{\\int p(x)\\,dx}$ sẽ ép vế trái thành đạo hàm của đúng một tích $(y\\cdot e^{\\int p})'$ — nhờ vậy ta chỉ cần tích phân một lần là ra nghiệm.",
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
        cue: "Bậc cao theo $y$ nhưng bậc nhất theo $x$ (ví dụ $(e^{2y}+x)y'=1$)",
        action: "Đảo vai trò biến: viết $x'(y) = \\frac{1}{y'}$ rồi giải tuyến tính theo $x(y)$.",
      },
    ],
    formulaItems: [
      {
        label: "Công thức nghiệm Tuyến tính cấp 1 ($y' + p(x)y = q(x)$)",
        content:
          '$$y(x) = e^{-\\int p(x)\\,dx}\\left(\\int q(x) e^{\\int p(x)\\,dx}\\,dx + C\\right)$$',
      },
      {
        label: "Biến đổi Bernoulli ($y' + p(x)y = q(x)y^\\alpha$)",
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
        title: 'Đề cương II.2.4a · Tuyến tính cấp 1',
        body: "Giải $y' - 2xy = 1 - 2x^2$.",
        hint: 'Có $e^{\\int p} = e^{-x^2}$, tách $1 - 2x^2 = 1 + x(-2x)$ để lấy nguyên hàm $xe^{-x^2}$.',
        sol:
          'PT tuyến tính cấp 1 với $p(x) = -2x,\\ q(x) = 1 - 2x^2$.\n' +
          'Tính nhân tử: $\\int p(x)\\,dx = -x^2 \\Rightarrow e^{\\int p} = e^{-x^2},\\ e^{-\\int p} = e^{x^2}$.\n' +
          'Áp dụng công thức nghiệm:\n' +
          '$y = e^{x^2}\\left(\\int (1 - 2x^2)e^{-x^2}\\,dx + C\\right)$.\n' +
          "Nhận xét: $(xe^{-x^2})' = e^{-x^2} + x(-2x)e^{-x^2} = (1 - 2x^2)e^{-x^2}$, nên $\\int (1 - 2x^2)e^{-x^2}\\,dx = xe^{-x^2}$.\n" +
          'Suy ra $y = e^{x^2}(xe^{-x^2} + C) = x + Ce^{x^2}$.\n' +
          '**Kết luận:** Nghiệm tổng quát là $y = x + Ce^{x^2}$ ($C \\in \\mathbb{R}$).',
      },
      {
        title: 'Đề cương II.2.4b · Tuyến tính cấp 1',
        body: "Giải $y' = \\frac{1}{x}(2y + xe^x - 2e^x)$.",
        hint: "Đưa về $y' - \\frac{2}{x}y = e^x - \\frac{2e^x}{x}$. Để ý $\\left(\\frac{e^x}{x^2}\\right)' = \\frac{e^x}{x^2} - \\frac{2e^x}{x^3}$.",
        sol:
          "ĐKXĐ: $x \\ne 0$. Đưa về dạng chuẩn: $y' - \\frac{2}{x}y = e^x - \\frac{2e^x}{x}$.\n" +
          'Có $p(x) = -\\frac{2}{x},\\ q(x) = e^x - \\frac{2e^x}{x}$.\n' +
          'Tính nhân tử: $\\int p(x)\\,dx = -2\\ln|x| = \\ln(x^{-2}) \\Rightarrow e^{\\int p} = \\frac{1}{x^2},\\ e^{-\\int p} = x^2$.\n' +
          'Tính tích phân: $\\int q(x)e^{\\int p}\\,dx = \\int \\left(\\frac{e^x}{x^2} - \\frac{2e^x}{x^3}\\right)dx$.\n' +
          "Nhận xét: $\\left(\\frac{e^x}{x^2}\\right)' = \\frac{e^x x^2 - 2xe^x}{x^4} = \\frac{e^x}{x^2} - \\frac{2e^x}{x^3}$, nên tích phân bằng $\\frac{e^x}{x^2}$.\n" +
          'Lắp vào công thức: $y = x^2\\left(\\frac{e^x}{x^2} + C\\right) = e^x + Cx^2$.\n' +
          '**Kết luận:** Nghiệm tổng quát là $y = e^x + Cx^2$ ($x \\ne 0,\\ C \\in \\mathbb{R}$).',
      },
      {
        title: 'Đề cương II.2.4c · Tuyến tính cấp 1',
        body: "Giải $y' + y\\cos x = \\sin x\\cos x$.",
        hint: 'Có $e^{\\int p} = e^{\\sin x}$. Đặt $t = \\sin x$ trong tích phân $\\int \\sin x\\cos x\\,e^{\\sin x}\\,dx$.',
        sol:
          'PT tuyến tính cấp 1 với $p(x) = \\cos x,\\ q(x) = \\sin x\\cos x$.\n' +
          'Tính nhân tử: $\\int p(x)\\,dx = \\sin x \\Rightarrow e^{\\int p} = e^{\\sin x},\\ e^{-\\int p} = e^{-\\sin x}$.\n' +
          'Tính tích phân (đặt $t = \\sin x \\Rightarrow dt = \\cos x\\,dx$):\n' +
          '$I = \\int \\sin x\\cos x\\,e^{\\sin x}\\,dx = \\int te^t\\,dt = (t - 1)e^t = (\\sin x - 1)e^{\\sin x}$.\n' +
          'Lắp vào công thức: $y = e^{-\\sin x}\\left[(\\sin x - 1)e^{\\sin x} + C\\right] = \\sin x - 1 + Ce^{-\\sin x}$.\n' +
          '**Kết luận:** Nghiệm tổng quát là $y = \\sin x - 1 + Ce^{-\\sin x}$ ($C \\in \\mathbb{R}$).',
      },
      {
        title: 'Đề cương II.2.4d · Tuyến tính cấp 1',
        body: "Giải $y'\\sqrt{1 - x^2} + y = \\arcsin x$.",
        hint: 'Chia cho $\\sqrt{1-x^2}$ để có $e^{\\int p} = e^{\\arcsin x}$, đặt $t = \\arcsin x$.',
        sol:
          "ĐKXĐ: $|x| < 1$. Chia hai vế cho $\\sqrt{1-x^2} > 0$:\n" +
          "$y' + \\frac{1}{\\sqrt{1-x^2}}y = \\frac{\\arcsin x}{\\sqrt{1-x^2}}$.\n" +
          'Tính nhân tử: $\\int p(x)\\,dx = \\int \\frac{dx}{\\sqrt{1-x^2}} = \\arcsin x \\Rightarrow e^{\\int p} = e^{\\arcsin x},\\ e^{-\\int p} = e^{-\\arcsin x}$.\n' +
          'Tính tích phân (đặt $t = \\arcsin x \\Rightarrow dt = \\frac{dx}{\\sqrt{1-x^2}}$):\n' +
          '$I = \\int te^t\\,dt = (t - 1)e^t = (\\arcsin x - 1)e^{\\arcsin x}$.\n' +
          'Lắp vào công thức: $y = e^{-\\arcsin x}\\left[(\\arcsin x - 1)e^{\\arcsin x} + C\\right]$.\n' +
          '**Kết luận:** Nghiệm tổng quát là $y = \\arcsin x - 1 + Ce^{-\\arcsin x}$ ($|x| < 1,\\ C \\in \\mathbb{R}$).',
      },
      {
        title: 'Đề cương II.2.6a · Bernoulli',
        body: "Giải $y' + \\frac{xy}{1 - x^2} = x\\sqrt{y}$.",
        hint: "Xét $y = 0$, chia $\\sqrt{y}$, đặt $u = y^{1/2} \\Rightarrow u' + \\frac{x}{2(1-x^2)}u = \\frac{x}{2}$.",
        sol:
          'ĐKXĐ: $x \\ne \\pm 1,\\ y \\ge 0$.\n' +
          '**Bước 1 (Xét nghiệm kỳ dị):** $y = 0$ thỏa mãn PT gốc $\\Rightarrow$ là nghiệm.\n' +
          '**Bước 2 (Với $y > 0$, chia hai vế cho $\\sqrt{y}$):**\n' +
          "$y^{-1/2}y' + \\frac{x}{1-x^2}y^{1/2} = x$.\n" +
          "Đặt $u = y^{1/2} > 0 \\Rightarrow u' = \\frac{1}{2}y^{-1/2}y' \\Rightarrow y^{-1/2}y' = 2u'$.\n" +
          "Thay vào PT: $2u' + \\frac{x}{1-x^2}u = x \\iff u' + \\frac{x}{2(1-x^2)}u = \\frac{x}{2}$.\n" +
          'Tính nhân tử: $\\int \\frac{x}{2(1-x^2)}\\,dx = -\\frac{1}{4}\\ln|1-x^2| \\Rightarrow e^{\\int p} = |1-x^2|^{-1/4}$.\n' +
          '• **Với $|x| < 1$ ($1-x^2 > 0$):**\n' +
          '$I = \\int \\frac{x}{2}(1-x^2)^{-1/4}\\,dx = -\\frac{1}{4}\\int (1-x^2)^{-1/4}\\,d(1-x^2) = -\\frac{1}{3}(1-x^2)^{3/4}$.\n' +
          '$u = (1-x^2)^{1/4}\\left[-\\frac{1}{3}(1-x^2)^{3/4} + C\\right] = -\\frac{1}{3}(1-x^2) + C\\sqrt[4]{1-x^2}$.\n' +
          '• **Với $|x| > 1$ ($1-x^2 < 0$):** tương tự thu được $u = \\frac{1}{3}(x^2-1) + C\\sqrt[4]{x^2-1} = -\\frac{1}{3}(1-x^2) + C\\sqrt[4]{|1-x^2|}$.\n' +
          '**Kết luận:** $\\sqrt{y} = -\\frac{1}{3}(1-x^2) + C\\sqrt[4]{|1-x^2|}$ (miền mà $VP > 0$) và nghiệm kỳ dị $y = 0$.',
      },
      {
        title: 'Đề cương II.2.6b · Bernoulli',
        body: "Giải $y' + \\frac{y}{x} = x^2 y^2$.",
        hint: "Xét $y = 0$, chia $y^2$, đặt $u = y^{-1} \\Rightarrow u' - \\frac{1}{x}u = -x^2$.",
        sol:
          'ĐKXĐ: $x \\ne 0$.\n' +
          '**Bước 1 (Xét nghiệm kỳ dị):** $y = 0$ thỏa mãn PT gốc $\\Rightarrow$ là nghiệm.\n' +
          '**Bước 2 (Với $y \\ne 0$, chia hai vế cho $y^2$):**\n' +
          "$y^{-2}y' + \\frac{1}{x}y^{-1} = x^2$.\n" +
          "Đặt $u = y^{-1} \\Rightarrow u' = -y^{-2}y'$. PT trở thành tuyến tính cấp 1:\n" +
          "$u' - \\frac{1}{x}u = -x^2$ (với $p(x) = -\\frac{1}{x},\\ q(x) = -x^2$).\n" +
          'Tính nhân tử: $\\int p(x)\\,dx = -\\ln|x| \\Rightarrow e^{\\int p} = \\frac{1}{x},\\ e^{-\\int p} = x$.\n' +
          'Lắp vào công thức: $u = x\\left(\\int (-x^2)\\cdot\\frac{1}{x}\\,dx + C\\right) = x\\left(-\\frac{x^2}{2} + C\\right) = Cx - \\frac{x^3}{2}$.\n' +
          '**Kết luận:** $\\frac{1}{y} = Cx - \\frac{x^3}{2}$ ($x \\ne 0,\\ C \\in \\mathbb{R}$) và nghiệm kỳ dị $y = 0$.',
      },
      {
        title: 'Đề cương II.2.6c · Bernoulli (Đảo biến)',
        body: 'Giải $y\\,dx + (x + x^2 y^2)\\,dy = 0$.',
        hint: "Xét $y=0$, chia cho $y\\,dy$ ra Bernoulli theo $x(y)$: $x' + \\frac{1}{y}x = -y x^2$.",
        sol:
          '**Bước 1 (Xét nghiệm kỳ dị):**\n' +
          '• $y = 0 \\Rightarrow 0 = 0$: là nghiệm.\n' +
          '• $x = 0 \\Rightarrow 0 = 0$: là nghiệm.\n' +
          '**Bước 2 (Đảo biến $x = x(y)$ với $x \\ne 0,\\ y \\ne 0$):**\n' +
          "Chia hai vế cho $y\\,dy$: $\\frac{dx}{dy} + \\frac{1}{y}x = -yx^2$ (PT Bernoulli theo hàm $x(y)$).\n" +
          "Chia cho $x^2$: $x^{-2}x' + \\frac{1}{y}x^{-1} = -y$. Đặt $u = x^{-1} \\Rightarrow u' = -x^{-2}x'$.\n" +
          "PT trở thành tuyến tính: $u' - \\frac{1}{y}u = y$ ($p(y) = -\\frac{1}{y},\\ q(y) = y$).\n" +
          'Tính nhân tử: $e^{\\int p\\,dy} = \\frac{1}{y},\\ e^{-\\int p\\,dy} = y$.\n' +
          'Lắp công thức: $u = y\\left(\\int y\\cdot\\frac{1}{y}\\,dy + C\\right) = y(y + C) = y^2 + Cy$.\n' +
          '**Kết luận:** $\\frac{1}{x} = y^2 + Cy$ ($C \\in \\mathbb{R}$) và các nghiệm kỳ dị $x = 0,\\ y = 0$.',
      },
      {
        title: 'Đề thi CK 2024.3 (Đ2) · Tuyến tính cấp 1',
        body: "Giải phương trình vi phân $y' + \\frac{2y}{x} = 7x^4$.",
        hint: 'Nhân tử tích phân $\\mu(x) = e^{\\int \\frac{2}{x}\\,dx} = x^2$.',
        sol:
          '**Bước 1 ($x \\ne 0$):** Phương trình tuyến tính cấp 1 với $p(x) = \\frac{2}{x}$, $q(x) = 7x^4$.\n' +
          '**Bước 2 (Thừa số tích phân):** $\\mu(x) = e^{\\int \\frac{2}{x}\\,dx} = x^2$. Nhân hai vế với $x^2$:\n' +
          "$$x^2 y' + 2xy = 7x^6 \\iff (x^2 y)' = 7x^6.$$\n" +
          '**Bước 3 (Tích phân):** $x^2 y = x^7 + C \\Rightarrow y = x^5 + \\frac{C}{x^2}$.\n' +
          '**Kết luận:** Nghiệm tổng quát là $y = x^5 + \\frac{C}{x^2}$ ($x \\ne 0,\\ C \\in \\mathbb{R}$).',
      },
      {
        title: 'Đề thi CK 2022.2 (Đ5) · Tuyến tính cấp 1',
        body: "Giải phương trình vi phân $x^2 y' - y = x^2 e^{-1/x}$ ($x \\ne 0$).",
        hint: 'Chia cho $x^2$, sau đó dùng $\\mu(x) = e^{\\int -\\frac{1}{x^2}\\,dx} = e^{1/x}$.',
        sol:
          "**Bước 1:** Chia hai vế cho $x^2 \\ne 0$: $y' - \\frac{1}{x^2}y = e^{-1/x}$.\n" +
          '**Bước 2 (Thừa số tích phân):** $\\mu(x) = e^{\\int -\\frac{1}{x^2}\\,dx} = e^{1/x}$. Nhân hai vế với $e^{1/x}$:\n' +
          "$$\\left(y\\,e^{1/x}\\right)' = e^{1/x} \\cdot e^{-1/x} = 1.$$\n" +
          '**Bước 3 (Tích phân):** $y\\,e^{1/x} = x + C \\Rightarrow y = (x + C)e^{-1/x}$.\n' +
          '**Kết luận:** Nghiệm tổng quát là $y = (x + C)e^{-1/x}$ ($x \\ne 0,\\ C \\in \\mathbb{R}$).',
      },
      {
        title: 'Đề thi CK 2021.2 (Đ1) · Tuyến tính đảo biến $x(y)$',
        body: "Giải phương trình vi phân $(e^{2y} - x)y' = 1$.",
        hint: "Đảo vai trò biến: $y' = \\frac{1}{x'(y)}$ đưa về PT tuyến tính theo $x(y)$: $x' + x = e^{2y}$.",
        sol:
          "**Bước 1 (Đảo biến):** Xem $x$ là hàm theo $y$ ($y' = \\frac{dy}{dx} = \\frac{1}{x'(y)}$). Phương trình trở thành:\n" +
          "$$x'(y) = e^{2y} - x \\iff x'(y) + x = e^{2y}.$$\n" +
          '**Bước 2 (Thừa số tích phân):** $\\mu(y) = e^{\\int 1\\,dy} = e^y$. Nhân hai vế với $e^y$:\n' +
          "$$(x\\,e^y)' = e^{3y} \\Rightarrow x\\,e^y = \\frac{e^{3y}}{3} + C.$$\n" +
          '**Kết luận:** $x = \\frac{e^{2y}}{3} + Ce^{-y}$ ($C \\in \\mathbb{R}$).',
      },
      {
        title: 'Đề thi CK 2017.2 (Đ1) · Bernoulli',
        body: "Giải phương trình vi phân $xy' + y = y^2\\ln x$ ($x > 0$).",
        hint: "Đặt $z = \\frac{1}{y}$ sau khi xét nghiệm kỳ dị $y \\equiv 0$, đưa về $z' - \\frac{z}{x} = -\\frac{\\ln x}{x}$.",
        sol:
          '**Bước 1:** Xét nghiệm kỳ dị $y \\equiv 0$ (thỏa mãn PT). Với $y \\ne 0$, chia cho $xy^2$ ($x > 0$):\n' +
          "$$\\frac{y'}{y^2} + \\frac{1}{xy} = \\frac{\\ln x}{x}.$$\n" +
          "**Bước 2:** Đặt $z = \\frac{1}{y} \\Rightarrow z' = -\\frac{y'}{y^2}$, ta được PT tuyến tính:\n" +
          "$$z' - \\frac{1}{x}z = -\\frac{\\ln x}{x}.$$\n" +
          'Nhân thừa số tích phân $\\mu(x) = e^{\\int -\\frac{1}{x}\\,dx} = \\frac{1}{x}$:\n' +
          "$$\\left(\\frac{z}{x}\\right)' = -\\frac{\\ln x}{x^2}.$$\n" +
          'Tích phân từng phần vế phải ($u = \\ln x, dv = -x^{-2}\\,dx \\Rightarrow v = x^{-1}$):\n' +
          '$$\\frac{z}{x} = \\frac{\\ln x}{x} - \\int \\frac{dx}{x^2} = \\frac{\\ln x + 1}{x} + C \\Rightarrow z = 1 + \\ln x + Cx.$$\n' +
          '**Kết luận:** $y = \\frac{1}{1 + \\ln x + Cx}$ ($x > 0,\\ C \\in \\mathbb{R}$) và nghiệm kỳ dị $y \\equiv 0$.',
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
          "Bước 3 (Nhân $\\mu = x^2$ vào PT): $A = 3x^2 y - 8x\\sin 2y$, $B = x^3 - 8x^2\\cos 2y$ (kiểm tra lại thấy $A'_y = B'_x = 3x^2 - 16x\\cos 2y$, đúng!).",
          "Bước 4 (Tìm $u(x,y)$): Tích phân $u'_x = A$ theo $x$: $u(x,y) = \\int (3x^2 y - 8x\\sin 2y)\\,dx = x^3 y - 4x^2\\sin 2y + C(y)$.",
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
        title: 'Đề cương II.2.7a · Toàn phần',
        body: 'Giải $(x^2 + y)\\,dx + (x - 2y)\\,dy = 0$.',
        hint: "Kiểm tra $P'_y = Q'_x = 1$, rồi tính $u = \\int (x^2+y)\\,dx + C(y)$.",
        sol:
          "Đặt $P = x^2 + y,\\ Q = x - 2y$.\n" +
          "Ta có $P'_y = 1,\\ Q'_x = 1 \\Rightarrow P'_y = Q'_x$, nên đây là PTVP toàn phần.\n" +
          "Tìm hàm $u(x,y)$ thỏa $\\begin{cases} u'_x = x^2 + y \\\\ u'_y = x - 2y \\end{cases}$.\n" +
          "Tích phân PT thứ nhất theo $x$: $u(x,y) = \\int (x^2 + y)\\,dx = \\frac{x^3}{3} + xy + C(y)$.\n" +
          "Đạo hàm theo $y$ rồi cho bằng $Q$: $u'_y = x + C'(y) = x - 2y \\Rightarrow C'(y) = -2y \\Rightarrow C(y) = -y^2$.\n" +
          '**Kết luận:** Nghiệm tổng quát là $\\frac{x^3}{3} + xy - y^2 = C$ ($C \\in \\mathbb{R}$).',
      },
      {
        title: 'Đề cương II.2.7c · Toàn phần',
        body: 'Giải $(e^x + y + \\sin x)\\,dx + (e^y + x + \\cos y)\\,dy = 0$.',
        hint: "Có $P'_y = Q'_x = 1$, tích phân $P$ theo $x$ rồi đối chiếu $Q$.",
        sol:
          "Đặt $P = e^x + y + \\sin x,\\ Q = e^y + x + \\cos y$.\n" +
          "Ta có $P'_y = 1,\\ Q'_x = 1 \\Rightarrow P'_y = Q'_x$ (PTVP toàn phần).\n" +
          "Tìm $u(x,y)$ từ $u'_x = P$: $u(x,y) = \\int (e^x + y + \\sin x)\\,dx = e^x + xy - \\cos x + C(y)$.\n" +
          "Đạo hàm theo $y$ đối chiếu $Q$: $u'_y = x + C'(y) = e^y + x + \\cos y \\Rightarrow C'(y) = e^y + \\cos y \\Rightarrow C(y) = e^y + \\sin y$.\n" +
          '**Kết luận:** Nghiệm tổng quát là $e^x + e^y + xy - \\cos x + \\sin y = C$ ($C \\in \\mathbb{R}$).',
      },
      {
        title: 'Đề cương II.2.7d · Toàn phần',
        body: 'Giải $e^y\\,dx + (xe^y - 2y)\\,dy = 0$.',
        hint: "Có $P'_y = Q'_x = e^y$, tích phân $P$ theo $x$ sẽ rất nhanh.",
        sol:
          "Đặt $P = e^y,\\ Q = xe^y - 2y$.\n" +
          "Ta có $P'_y = e^y,\\ Q'_x = e^y \\Rightarrow P'_y = Q'_x$ (PTVP toàn phần).\n" +
          "Tích phân $u'_x = e^y$ theo $x$: $u(x,y) = xe^y + C(y)$.\n" +
          "Đạo hàm theo $y$ đối chiếu $Q$: $u'_y = xe^y + C'(y) = xe^y - 2y \\Rightarrow C'(y) = -2y \\Rightarrow C(y) = -y^2$.\n" +
          '**Kết luận:** Nghiệm tổng quát là $xe^y - y^2 = C$ ($C \\in \\mathbb{R}$).',
      },
      {
        title: 'Đề cương II.2.8a · Thừa số tích phân $\\mu(y)$',
        body: 'Giải $(8y^2 x - y)\\,dx + x\\,dy = 0$, với $y(1) = 1$.',
        hint: "Tính $\\frac{Q'_x - P'_y}{P} = \\frac{2 - 16xy}{y(8xy-1)} = -\\frac{2}{y} \\Rightarrow \\mu(y) = \\frac{1}{y^2}$.",
        sol:
          "Đặt $P = 8y^2 x - y,\\ Q = x$. Tính $P'_y = 16xy - 1,\\ Q'_x = 1$ (chưa toàn phần).\n" +
          "Xét thừa số tích phân theo $y$: $\\psi(y) = \\frac{Q'_x - P'_y}{P} = \\frac{1 - (16xy - 1)}{y(8xy - 1)} = \\frac{2(1 - 8xy)}{y(8xy - 1)} = -\\frac{2}{y}$.\n" +
          'Suy ra $\\mu(y) = e^{\\int (-2/y)\\,dy} = e^{-2\\ln|y|} = \\frac{1}{y^2}$ ($y \\ne 0$).\n' +
          'Nhân $\\mu(y)$ vào PT gốc: $\\left(8x - \\frac{1}{y}\\right)dx + \\frac{x}{y^2}\\,dy = 0$ (với $A = 8x - \\frac{1}{y},\\ B = \\frac{x}{y^2}$, có $A\'_y = B\'_x = \\frac{1}{y^2}$).\n' +
          "Tìm $u(x,y)$: $u = \\int \\left(8x - \\frac{1}{y}\\right)dx = 4x^2 - \\frac{x}{y} + C(y)$.\n" +
          "Đạo hàm theo $y$: $u'_y = \\frac{x}{y^2} + C'(y) = \\frac{x}{y^2} \\Rightarrow C'(y) = 0 \\Rightarrow C(y) = C_0$.\n" +
          'Vậy $4x^2 - \\frac{x}{y} = C$. Thay $y(1) = 1$: $4(1)^2 - \\frac{1}{1} = C \\Rightarrow C = 3$.\n' +
          '**Kết luận:** Nghiệm riêng là $4x^2 - \\frac{x}{y} = 3$ (lân cận $y > 0$).',
      },
      {
        title: 'Đề cương II.2.8b · Thừa số tích phân $\\mu(x)$',
        body: 'Giải $\\left(\\frac{y}{x} - 1\\right)dx + \\left(\\frac{y}{x} + 1\\right)dy = 0$.',
        hint: "Tính $\\frac{P'_y - Q'_x}{Q} = \\frac{1}{x} \\Rightarrow \\mu(x) = x$.",
        sol:
          "ĐKXĐ: $x \\ne 0$. Đặt $P = \\frac{y}{x} - 1,\\ Q = \\frac{y}{x} + 1$.\n" +
          "Tính $P'_y = \\frac{1}{x},\\ Q'_x = -\\frac{y}{x^2}$ (chưa toàn phần).\n" +
          "Xét thừa số tích phân theo $x$: $\\varphi(x) = \\frac{P'_y - Q'_x}{Q} = \\frac{\\frac{1}{x} + \\frac{y}{x^2}}{\\frac{x+y}{x}} = \\frac{x+y}{x^2}\\cdot\\frac{x}{x+y} = \\frac{1}{x}$.\n" +
          'Suy ra $\\mu(x) = e^{\\int \\frac{1}{x}\\,dx} = |x|$, chọn $\\mu(x) = x$.\n' +
          'Nhân $x$ vào PT gốc: $(y - x)\\,dx + (y + x)\\,dy = 0$ (có $A\'_y = B\'_x = 1$).\n' +
          "Tìm $u(x,y)$: $u = \\int (y - x)\\,dx = xy - \\frac{x^2}{2} + C(y)$.\n" +
          "Đạo hàm theo $y$: $u'_y = x + C'(y) = y + x \\Rightarrow C'(y) = y \\Rightarrow C(y) = \\frac{y^2}{2}$.\n" +
          'Vậy $xy - \\frac{x^2}{2} + \\frac{y^2}{2} = C_1$. Nhân 2 cả hai vế.\n' +
          '**Kết luận:** Nghiệm tổng quát là $y^2 + 2xy - x^2 = C$ ($x \\ne 0,\\ C \\in \\mathbb{R}$).',
      },
      {
        title: 'Đề cương II.2.8c · Thừa số tích phân $\\mu(x)$',
        body: 'Giải $(y + \\cos y)\\,dx + (1 - \\sin y)\\,dy = 0$.',
        hint: "Tính $\\frac{P'_y - Q'_x}{Q} = 1 \\Rightarrow \\mu(x) = e^x$.",
        sol:
          "Đặt $P = y + \\cos y,\\ Q = 1 - \\sin y$.\n" +
          "Tính $P'_y = 1 - \\sin y,\\ Q'_x = 0$ (chưa toàn phần).\n" +
          "Xét thừa số tích phân theo $x$: $\\varphi(x) = \\frac{P'_y - Q'_x}{Q} = \\frac{1 - \\sin y}{1 - \\sin y} = 1$.\n" +
          'Suy ra $\\mu(x) = e^{\\int 1\\,dx} = e^x$.\n' +
          'Nhân $e^x$ vào PT gốc: $e^x(y + \\cos y)\\,dx + e^x(1 - \\sin y)\\,dy = 0$ (có $A\'_y = B\'_x = e^x(1 - \\sin y)$).\n' +
          "Tìm $u(x,y)$: $u = \\int e^x(y + \\cos y)\\,dx = e^x(y + \\cos y) + C(y)$.\n" +
          "Đạo hàm theo $y$: $u'_y = e^x(1 - \\sin y) + C'(y) = e^x(1 - \\sin y) \\Rightarrow C'(y) = 0$.\n" +
          '**Kết luận:** Nghiệm tổng quát là $e^x(y + \\cos y) = C$ ($C \\in \\mathbb{R}$).',
      },
      {
        title: 'Đề cương II.2.8d · Thừa số tích phân $\\mu(y)$',
        body: 'Giải $(2xy^2 - y)\\,dx + (y^2 + x + y)\\,dy = 0$, với $y > 0$.',
        hint: "Tính $\\frac{Q'_x - P'_y}{P} = -\\frac{2}{y} \\Rightarrow \\mu(y) = \\frac{1}{y^2}$.",
        sol:
          "Đặt $P = 2xy^2 - y,\\ Q = y^2 + x + y$.\n" +
          "Tính $P'_y = 4xy - 1,\\ Q'_x = 1$ (chưa toàn phần).\n" +
          "Xét thừa số tích phân theo $y$: $\\psi(y) = \\frac{Q'_x - P'_y}{P} = \\frac{1 - (4xy - 1)}{y(2xy - 1)} = \\frac{2(1 - 2xy)}{y(2xy - 1)} = -\\frac{2}{y}$.\n" +
          'Suy ra $\\mu(y) = e^{\\int (-2/y)\\,dy} = \\frac{1}{y^2}$ (vì $y > 0$).\n' +
          'Nhân $\\frac{1}{y^2}$ vào PT gốc: $\\left(2x - \\frac{1}{y}\\right)dx + \\left(1 + \\frac{x}{y^2} + \\frac{1}{y}\\right)dy = 0$ (có $A\'_y = B\'_x = \\frac{1}{y^2}$).\n' +
          "Tìm $u(x,y)$: $u = \\int \\left(2x - \\frac{1}{y}\\right)dx = x^2 - \\frac{x}{y} + C(y)$.\n" +
          "Đạo hàm theo $y$: $u'_y = \\frac{x}{y^2} + C'(y) = 1 + \\frac{x}{y^2} + \\frac{1}{y} \\Rightarrow C'(y) = 1 + \\frac{1}{y} \\Rightarrow C(y) = y + \\ln y$.\n" +
          '**Kết luận:** Nghiệm tổng quát là $x^2 - \\frac{x}{y} + y + \\ln y = C$ ($y > 0,\\ C \\in \\mathbb{R}$).',
      },
      {
        title: 'Đề cương II.2.7b · Toàn phần',
        body: 'Giải phương trình vi phân $\\left(y + \\frac{2}{x^2}\\right)dx + \\left(x - \\frac{3}{y^2}\\right)dy = 0$.',
        hint: "Kiểm tra $P'_y = Q'_x = 1$, rồi tìm hàm thế vị $U(x, y)$.",
        sol:
          "**Bước 1 (Kiểm tra toàn phần):** Đặt $P = y + \\frac{2}{x^2}$, $Q = x - \\frac{3}{y^2}$ ($x, y \\ne 0$). Ta có $P'_y = 1 = Q'_x$ nên đây là PTVP toàn phần.\n" +
          '**Bước 2 (Tìm hàm thế vị):**\n' +
          '$$U(x, y) = \\int \\left(y + \\frac{2}{x^2}\\right)dx = xy - \\frac{2}{x} + \\varphi(y).$$\n' +
          "Đạo hàm theo $y$: $U'_y = x + \\varphi'(y) = x - \\frac{3}{y^2} \\Rightarrow \\varphi'(y) = -\\frac{3}{y^2} \\Rightarrow \\varphi(y) = \\frac{3}{y}$.\n" +
          '**Kết luận:** Tích phân tổng quát là $xy - \\frac{2}{x} + \\frac{3}{y} = C$ ($x, y \\ne 0$).',
      },
      {
        title: 'Đề thi CK 2023.3 (Đ2) · Toàn phần',
        body: 'Giải phương trình vi phân $e^{x^2}\\,dy + (2xye^{x^2} + 3x)\\,dx = 0$.',
        hint: "Nhận xét $d(ye^{x^2}) = e^{x^2}\\,dy + 2xye^{x^2}\\,dx$ để đọc ngay nghiệm!",
        sol:
          "**Bước 1 (Kiểm tra toàn phần):** Đặt $P = 2xye^{x^2} + 3x$, $Q = e^{x^2}$. Ta có $P'_y = 2xe^{x^2} = Q'_x$ (PTVP toàn phần).\n" +
          '**Bước 2 (Tìm hàm thế vị):**\n' +
          '$$U(x, y) = \\int e^{x^2}\\,dy = ye^{x^2} + \\varphi(x).$$\n' +
          "Đạo hàm theo $x$: $U'_x = 2xye^{x^2} + \\varphi'(x) = 2xye^{x^2} + 3x \\Rightarrow \\varphi'(x) = 3x \\Rightarrow \\varphi(x) = \\frac{3}{2}x^2$.\n" +
          '**Kết luận:** Tích phân tổng quát là $ye^{x^2} + \\frac{3}{2}x^2 = C$, hay $y = \\left(C - \\frac{3}{2}x^2\\right)e^{-x^2}$.',
      },
      {
        title: 'Đề thi CK 2023.2 (Đ3) · Thừa số tích phân $\\mu(y)$',
        body: 'Giải $(y - 8\\cos 2x)\\,dx + \\left(3x - \\frac{8\\sin 2x}{y}\\right)dy = 0$ bằng thừa số tích phân.',
        hint: "Tính $\\frac{Q'_x - P'_y}{P} = \\frac{2}{y} \\Rightarrow \\mu(y) = y^2$.",
        sol:
          "**Bước 1 (Tìm TSTP):** Đặt $P = y - 8\\cos 2x$, $Q = 3x - \\frac{8\\sin 2x}{y}$. Ta có:\n" +
          "$$P'_y = 1, \\quad Q'_x = 3 - \\frac{16\\cos 2x}{y} \\Rightarrow \\frac{Q'_x - P'_y}{P} = \\frac{2 - \\frac{16\\cos 2x}{y}}{y - 8\\cos 2x} = \\frac{2}{y}.$$\n" +
          'Biểu thức chỉ phụ thuộc $y$ nên $\\mu(y) = e^{\\int \\frac{2}{y}\\,dy} = y^2$ ($y \\ne 0$).\n' +
          '**Bước 2 (Giải PTVP toàn phần):** Nhân hai vế với $y^2$:\n' +
          '$$(y^3 - 8y^2\\cos 2x)\\,dx + (3xy^2 - 8y\\sin 2x)\\,dy = 0 \\iff d(xy^3 - 4y^2\\sin 2x) = 0.$$\n' +
          '**Kết luận:** $xy^3 - 4y^2\\sin 2x = C$ ($y \\ne 0$; kiểm tra thêm $y \\equiv 0$ cũng không xác định trong PT gốc).',
      },
      {
        title: 'Đề thi CK 2021.2 (Đ5) · Toàn phần (ĐK đầu)',
        body: 'Giải bài toán Cauchy: $(2xy + \\cos y)\\,dx + (x^2 - x\\sin y)\\,dy = 0$, $y(1) = 0$.',
        hint: "Kiểm tra $P'_y = Q'_x = 2x - \\sin y$ và thay $(1; 0)$ để chốt $C = 1$.",
        sol:
          "**Bước 1:** Đặt $P = 2xy + \\cos y$, $Q = x^2 - x\\sin y$. Ta có $P'_y = 2x - \\sin y = Q'_x$ (PTVP toàn phần).\n" +
          '**Bước 2 (Tìm hàm thế vị):** $U(x, y) = \\int (2xy + \\cos y)\\,dx = x^2 y + x\\cos y + \\varphi(y)$.\n' +
          "Đạo hàm theo $y$: $U'_y = x^2 - x\\sin y + \\varphi'(y) = Q \\Rightarrow \\varphi'(y) = 0 \\Rightarrow \\varphi(y) = \\text{const}$.\n" +
          'Tích phân tổng quát: $x^2 y + x\\cos y = C$.\n' +
          '**Bước 3:** Thay $x = 1, y = 0 \\Rightarrow 0 + 1\\cdot\\cos 0 = C \\Rightarrow C = 1$.\n' +
          '**Kết luận:** Nghiệm riêng là $x^2 y + x\\cos y = 1$.',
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
        cue: 'Khuyết $y$ (không thấy chữ $y$ đứng riêng)',
        action: "Đặt $u(x) = y' \\Rightarrow y'' = u'$ (đạo hàm theo $x$).",
      },
      {
        cue: 'Khuyết $x$ (không thấy chữ $x$)',
        action: "Đặt $u(y) = y' \\Rightarrow y'' = u\\cdot\\frac{du}{dy}$ (**tuyệt đối không viết $u'_y$!**).",
      },
    ],
    formulaItems: [
      {
        label: "Khuyết $y$: $F(x, y', y'') = 0$",
        content: "Đặt $u = y' \\Rightarrow y'' = u'$. Giải $F(x, u, u') = 0$ tìm $u(x)$, rồi tính $y = \\int u(x)\\,dx$.",
      },
      {
        label: "Khuyết $x$: $F(y, y', y'') = 0$",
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
        title: 'Ví dụ 1 · Khuyết $y$ (Đề cương II.3.1d)',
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
        title: 'Ví dụ 2 · Khuyết $x$ (Đề cương II.3.2c)',
        problem: "Giải $2yy'' = (y')^2 + 1$.",
        steps: [
          "Thiếu biến $x \\Rightarrow$ đặt $u = y'(y) \\Rightarrow y'' = u\\frac{du}{dy}$.",
          'Thay vào PT: $2y u\\frac{du}{dy} = u^2 + 1$.',
          'Tách biến theo $(u, y)$: $\\frac{2u\\,du}{u^2 + 1} = \\frac{dy}{y}$.',
          'Nguyên hàm hai vế: $\\ln(u^2 + 1) = \\ln|y| + \\ln|C_1| \\Rightarrow y = C_1(1 + u^2)$ ($C_1 \\ne 0$).',
          'Lấy vi phân $dy = 2C_1 u\\,du$, mà $dx = \\frac{dy}{u} = 2C_1\\,du \\Rightarrow x = 2C_1 u + C_2$.',
          'Rút $u = \\frac{x - C_2}{2C_1}$ thay lại vào $y = C_1(1 + u^2)$.',
        ],
        conclusion: 'Nghiệm: $y = C_1 + \\frac{(x - C_2)^2}{4C_1}$.',
      },
    ],
    skippedNote: "Đã bỏ dạng tham số hóa $F(x, y'') = 0$ để tập trung vào 2 dạng khuyết $y$ và khuyết $x$ cốt lõi.",
    quizzes: [
      {
        q: "Trong PTVP cấp 2 **khuyết $x$** ($F(y, y', y'') = 0$), khi đặt $u = y'$ coi $u$ là hàm của $y$, thì $y''$ bằng:",
        opts: ["$u'_y$", '$u \\cdot \\frac{du}{dy}$', '$\\frac{1}{u}\\frac{du}{dy}$', "$u'_x + u$"],
        ans: 1,
        exp: "Theo đạo hàm hàm hợp: $y'' = \\frac{du}{dx} = \\frac{du}{dy}\\cdot\\frac{dy}{dx} = u\\cdot\\frac{du}{dy}$.",
      },
      {
        q: "Phương trình $y'' + \\frac{2}{x}y' = x$ thuộc dạng nào?",
        opts: ['Khuyết $x$', "Khuyết $y$ (đặt $u(x) = y'$, $y'' = u'$)", 'Hệ số hằng', 'Toàn phần'],
        ans: 1,
        exp: "Phương trình không chứa biến $y$ nên là khuyết $y$: đặt $u = y' \\Rightarrow u' + \\frac{2}{x}u = x$ (tuyến tính cấp 1).",
      },
    ],
    exercises: [
      {
        title: 'Đề cương II.3.1b · Khuyết $y$',
        body: "Giải $xy'' = x^2 - x$, với $y(0) = 0$.",
        hint: "Chia $x$ được $y'' = x - 1$, tích phân trực tiếp 2 lần.",
        sol:
          "Với $x \\ne 0$, chia hai vế cho $x$: $y'' = x - 1$.\n" +
          "Tích phân lần 1: $y' = \\int (x - 1)\\,dx = \\frac{x^2}{2} - x + C_1$.\n" +
          "Tích phân lần 2: $y = \\int \\left(\\frac{x^2}{2} - x + C_1\\right)dx = \\frac{x^3}{6} - \\frac{x^2}{2} + C_1 x + C_2$.\n" +
          'Thay điều kiện $y(0) = 0$: $0 = C_2 \\Rightarrow C_2 = 0$.\n' +
          '**Kết luận:** Nghiệm của bài toán là $y = \\frac{x^3}{6} - \\frac{x^2}{2} + C_1 x$ ($C_1 \\in \\mathbb{R}$).',
      },
      {
        title: 'Đề cương II.3.1d · Khuyết $y$',
        body: "Giải $y'' = y' + x$.",
        hint: "Đặt $u = y' \\Rightarrow u' - u = x$ (tuyến tính cấp 1).",
        sol:
          "Đây là PTVP cấp 2 khuyết $y$. Đặt $u = y'(x) \\Rightarrow y'' = u'$.\n" +
          "PT trở thành tuyến tính cấp 1: $u' - u = x$ ($p(x) = -1,\\ q(x) = x$).\n" +
          'Tính nhân tử: $e^{\\int p\\,dx} = e^{-x},\\ e^{-\\int p\\,dx} = e^x$.\n' +
          'Tính tích phân từng phần: $\\int xe^{-x}\\,dx = (-x - 1)e^{-x}$.\n' +
          'Suy ra $u = e^x\\left[(-x - 1)e^{-x} + C_1\\right] = -x - 1 + C_1 e^x$.\n' +
          "Thay $y' = u$ rồi tích phân lần 2: $y = \\int (-x - 1 + C_1 e^x)\\,dx = -\\frac{x^2}{2} - x + C_1 e^x + C_2$.\n" +
          '**Kết luận:** Nghiệm tổng quát là $y = -\\frac{x^2}{2} - x + C_1 e^x + C_2$ ($C_1, C_2 \\in \\mathbb{R}$).',
      },
      {
        title: 'Đề cương II.3.1f · Khuyết $y$ (Bernoulli)',
        body: "Giải $xy'' + x(y')^2 = y'$, với $y(2) = 2,\\ y'(2) = 1$.",
        hint: "Đặt $u = y' \\Rightarrow u' - \\frac{1}{x}u = -u^2$ (Bernoulli). Đặt $z = u^{-1}$.",
        sol:
          "Đây là PTVP cấp 2 khuyết $y$. Xét lân cận $x > 0$, đặt $u = y'(x) \\Rightarrow y'' = u'$.\n" +
          "Chia cho $x$: $u' - \\frac{1}{x}u = -u^2$ (PT Bernoulli).\n" +
          "Vì $u(2) = y'(2) = 1 \\ne 0$, chia hai vế cho $u^2$: $u^{-2}u' - \\frac{1}{x}u^{-1} = -1$.\n" +
          "Đặt $z = u^{-1} \\Rightarrow z' = -u^{-2}u'$. PT thành tuyến tính: $z' + \\frac{1}{x}z = 1$.\n" +
          'Nhân tử: $e^{\\int \\frac{1}{x}\\,dx} = x$. Suy ra $z = \\frac{1}{x}\\left(\\int x\\,dx + C_1\\right) = \\frac{x}{2} + \\frac{C_1}{x}$.\n' +
          "Thay $x = 2,\\ u = 1 \\Rightarrow z(2) = 1$: $1 = 1 + \\frac{C_1}{2} \\Rightarrow C_1 = 0$.\n" +
          "Vậy $z = \\frac{x}{2} \\Rightarrow y' = u = \\frac{2}{x} \\Rightarrow y = 2\\ln x + C_2$ ($x > 0$).\n" +
          'Thay $y(2) = 2$: $2 = 2\\ln 2 + C_2 \\Rightarrow C_2 = 2 - 2\\ln 2$.\n' +
          '**Kết luận:** Nghiệm riêng là $y = 2\\ln\\frac{x}{2} + 2$ ($x > 0$).',
      },
      {
        title: 'Đề cương II.3.2b · Khuyết $x$',
        body: "Giải $yy'' + (y')^2 = 1$.",
        hint: "Nhận ra $(yy')' = yy'' + (y')^2 = 1$, hoặc đặt $u = y'(y) \\Rightarrow yu\\frac{du}{dy} = 1 - u^2$.",
        sol:
          "Nhận xét đạo hàm tích: $(yy')' = yy'' + (y')^2$.\n" +
          "Do đó PT đã cho viết thành: $(yy')' = 1$.\n" +
          "Tích phân lần 1: $yy' = x + C_1 \\iff y\\,dy = (x + C_1)\\,dx$.\n" +
          'Tích phân lần 2: $\\frac{y^2}{2} = \\frac{x^2}{2} + C_1 x + C_2 \\iff y^2 = x^2 + 2C_1 x + 2C_2$.\n' +
          'Đặt $C = 2C_2 - C_1^2$, ta thu được dạng gọn: $y^2 = (x + C_1)^2 + C$.\n' +
          '**Kết luận:** Nghiệm tổng quát là $y^2 = (x + C_1)^2 + C$ ($C_1, C \\in \\mathbb{R}$).',
      },
      {
        title: 'Đề cương II.3.2c · Khuyết $x$',
        body: "Giải $2yy'' = (y')^2 + 1$.",
        hint: "Đặt $u = y'(y) \\Rightarrow 2yu\\frac{du}{dy} = u^2 + 1$.",
        sol:
          "Đây là PTVP cấp 2 khuyết $x$. Đặt $u = y'(y) \\Rightarrow y'' = u\\frac{du}{dy}$.\n" +
          'Thay vào PT: $2yu\\frac{du}{dy} = u^2 + 1$.\n' +
          '(Lưu ý $y = 0$ không thỏa PT vì $VP = (y\')^2 + 1 \\ge 1 > 0$; $u = 0$ cũng không thỏa vì $VT = 0 \\ne 1$.)\n' +
          'Tách biến: $\\frac{2u\\,du}{u^2 + 1} = \\frac{dy}{y} \\implies \\ln(u^2 + 1) = \\ln|y| + C_0 \\iff y = C_1(1 + u^2)$ ($C_1 \\ne 0$).\n' +
          'Lấy vi phân hai vế: $dy = 2C_1 u\\,du$. Do $u = \\frac{dy}{dx} \\Rightarrow dx = \\frac{dy}{u} = 2C_1\\,du$.\n' +
          'Tích phân tìm $x$: $x = 2C_1 u + C_2 \\iff u = \\frac{x - C_2}{2C_1}$.\n' +
          'Thay $u$ lại vào $y = C_1(1 + u^2)$.\n' +
          '**Kết luận:** Nghiệm tổng quát là $y = C_1 + \\frac{(x - C_2)^2}{4C_1}$ ($C_1 \\ne 0,\\ C_2 \\in \\mathbb{R}$).',
      },
      {
        title: 'Đề cương II.3.2i · Khuyết $x$ (Điều kiện đầu)',
        body: "Giải $1 + yy'' + (y')^2 = 0$, với $y(1) = 0,\\ y'(1) = 1$.",
        hint: "Nhận ra $(yy')' = yy'' + (y')^2 = -1$ để giải cực nhanh trong 3 dòng!",
        sol:
          "Viết lại PT: $yy'' + (y')^2 = -1 \\iff (yy')' = -1$.\n" +
          "Tích phân lần 1: $yy' = -x + C_1$.\n" +
          "Thay điều kiện đầu $x = 1,\\ y = 0,\\ y' = 1$: $0\\cdot 1 = -1 + C_1 \\Rightarrow C_1 = 1$.\n" +
          'Suy ra $yy\' = 1 - x \\iff y\\,dy = (1 - x)\\,dx$.\n' +
          'Tích phân lần 2: $\\frac{y^2}{2} = x - \\frac{x^2}{2} + C_2$.\n' +
          'Thay $x = 1,\\ y = 0$: $0 = 1 - \\frac{1}{2} + C_2 \\Rightarrow C_2 = -\\frac{1}{2}$.\n' +
          'Quy đồng: $y^2 = 2x - x^2 - 1 = -(x - 1)^2 \\iff y^2 + (x - 1)^2 = 0$.\n' +
          '**Kết luận:** Hệ thức nghiệm là $y^2 + (x-1)^2 = 0$ (trên tập số thực chỉ gồm duy nhất điểm $(1;0)$ — khả năng đề cương gốc gõ nhầm dấu ở hằng số $1$ hoặc hạng tử $y\'\'$).',
      },
      {
        title: 'Đề cương II.3.1c · Khuyết $y$',
        body: "Giải phương trình vi phân $(1 - x^2)y'' - xy' = 2$ ($|x| < 1$).",
        hint: "Đặt $p = y'$, nhân thừa số tích phân $\\mu(x) = \\sqrt{1 - x^2}$ để gom thành $(p\\sqrt{1-x^2})'$.",
        sol:
          "**Bước 1 (Hạ bậc):** Đặt $p = y' \\Rightarrow p' = y''$. Phương trình tuyến tính cấp 1 theo $p$:\n" +
          "$$p' - \\frac{x}{1 - x^2}p = \\frac{2}{1 - x^2}.$$\n" +
          'Thừa số tích phân $\\mu(x) = e^{\\int -\\frac{x}{1-x^2}\\,dx} = e^{\\frac{1}{2}\\ln(1-x^2)} = \\sqrt{1 - x^2}$.\n' +
          '**Bước 2:** Nhân hai vế với $\\sqrt{1 - x^2}$:\n' +
          "$$\\left(p\\sqrt{1 - x^2}\\right)' = \\frac{2}{\\sqrt{1 - x^2}} \\Rightarrow p\\sqrt{1 - x^2} = 2\\arcsin x + C_1.$$\n" +
          '**Bước 3 (Tìm $y$):** $y\' = \\frac{2\\arcsin x + C_1}{\\sqrt{1 - x^2}} = (2\\arcsin x + C_1)(\\arcsin x)\'$.\n' +
          '**Kết luận:** $y = (\\arcsin x)^2 + C_1\\arcsin x + C_2$ ($|x| < 1$).',
      },
      {
        title: 'Đề cương II.3.1e · Khuyết $y$',
        body: "Giải phương trình vi phân $2xy'y'' = (y')^2 - 1$.",
        hint: "Đặt $p = y'$, chú ý nghiệm kỳ dị $p = \\pm 1$ trước khi chia cho $p^2 - 1$.",
        sol:
          "**Bước 1 (Hạ bậc):** Đặt $p = y' \\Rightarrow 2xpp' = p^2 - 1$.\n" +
          '**Bước 2:** Xét nghiệm kỳ dị $p = \\pm 1 \\Rightarrow y = \\pm x + C$.\n' +
          'Với $p \\ne \\pm 1$, $x \\ne 0$, tách biến:\n' +
          '$$\\frac{2p\\,dp}{p^2 - 1} = \\frac{dx}{x} \\Rightarrow \\ln|p^2 - 1| = \\ln|x| + \\ln|C_1| \\Rightarrow p^2 - 1 = C_1 x.$$\n' +
          '**Bước 3 (Tìm $y$):** Với $C_1 \\ne 0$, $p = y\' = \\pm\\sqrt{C_1 x + 1}$ ($C_1 x + 1 \\ge 0$):\n' +
          '$$y = \\pm\\frac{2}{3C_1}(C_1 x + 1)^{3/2} + C_2.$$\n' +
          '**Kết luận:** $y = \\pm\\frac{2}{3C_1}(C_1 x + 1)^{3/2} + C_2$ ($C_1 \\ne 0$) và $y = \\pm x + C$.',
      },
      {
        title: 'Đề cương II.3.2e · Khuyết $x$',
        body: "Giải phương trình vi phân $yy'' + 1 = (y')^2$.",
        hint: "Đặt $p(y) = y' \\Rightarrow y'' = p\\frac{dp}{dy}$, đưa về $\\frac{2p\\,dp}{p^2 - 1} = \\frac{2\\,dy}{y}$.",
        sol:
          "**Bước 1 (Hạ bậc):** Đặt $p = y'$ (xem là hàm theo $y$), suy ra $y'' = p\\frac{dp}{dy}$. Thay vào PT:\n" +
          '$$yp\\frac{dp}{dy} = p^2 - 1.$$\n' +
          '**Bước 2:** Nghiệm kỳ dị $p = \\pm 1 \\Rightarrow y = \\pm x + C$. Với $p \\ne \\pm 1, y \\ne 0$, tách biến:\n' +
          '$$\\frac{2p\\,dp}{p^2 - 1} = \\frac{2\\,dy}{y} \\Rightarrow \\ln|p^2 - 1| = \\ln(y^2) + \\ln|C_1| \\Rightarrow p^2 = C_1 y^2 + 1.$$\n' +
          '**Bước 3 (Tách biến lần 2):** $y\' = \\pm\\sqrt{C_1 y^2 + 1} \\Rightarrow \\int \\frac{dy}{\\sqrt{C_1 y^2 + 1}} = \\pm x + C_2$ (chẳng hạn khi $C_1 = a^2 > 0$: $y = \\frac{1}{a}\\sinh(ax + C_2)$).\n' +
          '**Kết luận:** $\\int \\frac{dy}{\\sqrt{C_1 y^2 + 1}} = \\pm x + C_2$ ($C_1 \\in \\mathbb{R}$) và các đường thẳng $y = \\pm x + C$.',
      },
      {
        title: 'Đề thi CK 2016.2 (Đ3) · Khuyết $y$',
        body: "Giải phương trình vi phân $xy'' + 4y' = 0$ ($x \\ne 0$).",
        hint: "Đặt $p = y'$, giải nhanh $p = \\frac{A}{x^4}$ rồi lấy nguyên hàm thêm một lần.",
        sol:
          "**Bước 1 (Hạ bậc):** Đặt $p = y' \\Rightarrow xp' + 4p = 0$.\n" +
          'Nhân $x^3$: $(x^4 p)\' = 0 \\Rightarrow x^4 p = A \\Rightarrow y\' = \\frac{A}{x^4}$ ($A \\in \\mathbb{R}$).\n' +
          '**Bước 2 (Tích phân lần 2):** $y = -\\frac{A}{3x^3} + C_1$. Đặt $C_2 = -\\frac{A}{3}$.\n' +
          '**Kết luận:** $y = C_1 + \\frac{C_2}{x^3}$ ($x \\ne 0,\\ C_1, C_2 \\in \\mathbb{R}$).',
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
          "Thay vào $Y'' + 9Y = 9\\sin 3x$: $6A\\cos 3x - 6B\\sin 3x = 9\\sin 3x$. Đồng nhất: $A = 0, -6B = 9 \\Rightarrow B = -\\frac{3}{2}$.",
        ],
        conclusion: 'Nghiệm tổng quát: $y = C_1\\cos 3x + C_2\\sin 3x - \\frac{3}{2}x\\cos 3x$.',
      },
    ],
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
        title: 'Đề cương II.3.7a · Thuần nhất',
        body: "Giải $y'' - 3y' + 2y = 0$.",
        hint: 'PTĐT: $k^2 - 3k + 2 = 0$.',
        sol:
          'Phương trình đặc trưng: $k^2 - 3k + 2 = 0 \\iff (k - 1)(k - 2) = 0 \\iff k_1 = 1,\\ k_2 = 2$.\n' +
          'Vì có hai nghiệm thực phân biệt:\n' +
          '**Kết luận:** Nghiệm tổng quát là $y = C_1 e^x + C_2 e^{2x}$ ($C_1, C_2 \\in \\mathbb{R}$).',
      },
      {
        title: 'Đề cương II.3.7b · Thuần nhất (Nghiệm kép)',
        body: "Giải $y'' + 4y' + 4y = 0$.",
        hint: 'PTĐT: $(k+2)^2 = 0$.',
        sol:
          'Phương trình đặc trưng: $k^2 + 4k + 4 = 0 \\iff (k + 2)^2 = 0 \\iff k_1 = k_2 = -2$ (nghiệm kép).\n' +
          '**Kết luận:** Nghiệm tổng quát là $y = (C_1 + C_2 x)e^{-2x}$ ($C_1, C_2 \\in \\mathbb{R}$).',
      },
      {
        title: 'Đề cương II.3.7c · Thuần nhất (Nghiệm phức)',
        body: "Giải $y'' + y' + y = 0$.",
        hint: 'PTĐT: $k = -\\frac{1}{2} \\pm \\frac{\\sqrt{3}}{2}i$.',
        sol:
          'Phương trình đặc trưng: $k^2 + k + 1 = 0$. Có $\\Delta = 1 - 4 = -3 < 0$.\n' +
          'Hai nghiệm phức liên hợp: $k = -\\frac{1}{2} \\pm \\frac{\\sqrt{3}}{2}i$ ($\\alpha = -\\frac{1}{2},\\ \\beta = \\frac{\\sqrt{3}}{2}$).\n' +
          '**Kết luận:** Nghiệm tổng quát là $y = e^{-x/2}\\left(C_1\\cos\\frac{\\sqrt{3}x}{2} + C_2\\sin\\frac{\\sqrt{3}x}{2}\\right)$ ($C_1, C_2 \\in \\mathbb{R}$).',
      },
      {
        title: 'Đề cương II.3.8a · Trùng nghiệm kép',
        body: "Giải $y'' + 4y' + 4y = e^{-2x}$.",
        hint: 'PTĐT có $k = -2$ (kép), nên đặt $Y = Ax^2 e^{-2x}$.',
        sol:
          '**1) Giải PT thuần nhất $y\'\' + 4y\' + 4y = 0$:**\n' +
          'PTĐT $(k + 2)^2 = 0 \\Rightarrow k = -2$ (nghiệm kép) $\\Rightarrow \\bar{y} = (C_1 + C_2 x)e^{-2x}$.\n' +
          '**2) Tìm nghiệm riêng $Y$:**\n' +
          'Vế phải $f(x) = e^{-2x}$ có $\\alpha = -2$, trùng nghiệm kép PTĐT ($s = 2$). Đặt $Y = Ax^2 e^{-2x}$.\n' +
          "Tính đạo hàm: $Y' = A(2x - 2x^2)e^{-2x}$; $\\ Y'' = A(2 - 8x + 4x^2)e^{-2x}$.\n" +
          'Thay vào PT gốc (rút gọn $e^{-2x}$):\n' +
          '$A[(2 - 8x + 4x^2) + 4(2x - 2x^2) + 4x^2] = 1 \\iff 2A = 1 \\Rightarrow A = \\frac{1}{2}$.\n' +
          'Vậy $Y = \\frac{1}{2}x^2 e^{-2x}$.\n' +
          '**Kết luận:** Nghiệm tổng quát $y = \\bar{y} + Y = (C_1 + C_2 x)e^{-2x} + \\frac{1}{2}x^2 e^{-2x}$ ($C_1, C_2 \\in \\mathbb{R}$).',
      },
      {
        title: 'Đề cương II.3.8c · Trùng nghiệm đơn',
        body: "Giải $y'' + 3y' + 2y = xe^{-x}$.",
        hint: '$k = -1, -2$; $\\alpha = -1$ là nghiệm đơn nên đặt $Y = x(Ax + B)e^{-x}$.',
        sol:
          '**1) Giải PT thuần nhất $y\'\' + 3y\' + 2y = 0$:**\n' +
          'PTĐT $k^2 + 3k + 2 = 0 \\Rightarrow k_1 = -1,\\ k_2 = -2 \\Rightarrow \\bar{y} = C_1 e^{-x} + C_2 e^{-2x}$.\n' +
          '**2) Tìm nghiệm riêng $Y$:**\n' +
          'Vế phải $f(x) = xe^{-x}$ có $\\alpha = -1$ trùng nghiệm đơn PTĐT ($s = 1$). Đặt $Y = (Ax^2 + Bx)e^{-x}$.\n' +
          "Tính đạo hàm:\n" +
          "$Y' = [-Ax^2 + (2A - B)x + B]e^{-x}$.\n" +
          "$Y'' = [Ax^2 + (-4A + B)x + (2A - 2B)]e^{-x}$.\n" +
          'Thay vào PT gốc (rút gọn $e^{-x}$): $2Ax + (2A + B) = x$.\n' +
          'Đồng nhất hệ số: $\\begin{cases} 2A = 1 \\\\ 2A + B = 0 \\end{cases} \\iff \\begin{cases} A = \\frac{1}{2} \\\\ B = -1 \\end{cases}$.\n' +
          'Vậy $Y = \\left(\\frac{1}{2}x^2 - x\\right)e^{-x}$.\n' +
          '**Kết luận:** $y = C_1 e^{-x} + C_2 e^{-2x} + \\left(\\frac{1}{2}x^2 - x\\right)e^{-x}$ ($C_1, C_2 \\in \\mathbb{R}$).',
      },
      {
        title: 'Đề cương II.3.8f · Nguyên lý chồng chất',
        body: "Giải $y'' + y = xe^x + 3e^{-x}$.",
        hint: 'PTĐT $k = \\pm i$, không trùng: đặt $Y = (Ax+B)e^x + Ce^{-x}$.',
        sol:
          '**1) Giải PT thuần nhất $y\'\' + y = 0$:**\n' +
          'PTĐT $k^2 + 1 = 0 \\Rightarrow k = \\pm i \\Rightarrow \\bar{y} = C_1\\cos x + C_2\\sin x$.\n' +
          '**2) Tìm nghiệm riêng theo nguyên lý chồng chất $Y = Y_1 + Y_2$:**\n' +
          '• **Với $f_1(x) = xe^x$** ($\\alpha = 1$, không trùng): đặt $Y_1 = (Ax + B)e^x$.\n' +
          "Có $Y'_1 = (Ax + A + B)e^x$, $Y''_1 = (Ax + 2A + B)e^x$. Thay vào $Y''_1 + Y_1 = xe^x$:\n" +
          '$[2Ax + (2A + 2B)]e^x = xe^x \\Rightarrow \\begin{cases} 2A = 1 \\\\ 2A + 2B = 0 \\end{cases} \\iff A = \\frac{1}{2},\\ B = -\\frac{1}{2}$.\n' +
          '• **Với $f_2(x) = 3e^{-x}$** ($\\alpha = -1$, không trùng): đặt $Y_2 = Ce^{-x}$.\n' +
          "Thay vào $Y''_2 + Y_2 = 3e^{-x}$: $2Ce^{-x} = 3e^{-x} \\Rightarrow C = \\frac{3}{2}$.\n" +
          '**Kết luận:** $y = C_1\\cos x + C_2\\sin x + \\frac{1}{2}(x - 1)e^x + \\frac{3}{2}e^{-x}$ ($C_1, C_2 \\in \\mathbb{R}$).',
      },
      {
        title: 'Đề cương II.3.9a · Lượng giác trùng nghiệm',
        body: "Giải $y'' + y = 4x\\sin x$.",
        hint: '$k = \\pm i$ trùng $0 \\pm i$, nên đặt $Y = x[(Ax+B)\\cos x + (Cx+D)\\sin x]$.',
        sol:
          '**1) Giải PT thuần nhất $y\'\' + y = 0$:**\n' +
          'PTĐT $k^2 + 1 = 0 \\Rightarrow k = \\pm i \\Rightarrow \\bar{y} = C_1\\cos x + C_2\\sin x$.\n' +
          '**2) Tìm nghiệm riêng $Y$:**\n' +
          'Vế phải có $\\alpha \\pm i\\beta = \\pm i$ trùng nghiệm đơn PTĐT ($s = 1$). Đặt $Y = (Ax^2 + Bx)\\cos x + (Cx^2 + Dx)\\sin x$.\n' +
          'Đặt $P = Ax^2 + Bx,\\ Q = Cx^2 + Dx$. Tính đạo hàm hai lần rồi rút gọn:\n' +
          "$Y'' + Y = (P'' + 2Q')\\cos x + (Q'' - 2P')\\sin x = 4x\\sin x$.\n" +
          'Ta có $P\' = 2Ax + B,\\ P\'\' = 2A,\\ Q\' = 2Cx + D,\\ Q\'\' = 2C$. Đồng nhất hệ số:\n' +
          '• Hệ số $\\cos x$: $4Cx + (2A + 2D) = 0 \\Rightarrow C = 0,\\ A + D = 0$.\n' +
          '• Hệ số $\\sin x$: $-4Ax + (2C - 2B) = 4x \\Rightarrow A = -1,\\ B = 0$.\n' +
          'Từ $A + D = 0 \\Rightarrow D = 1$. Vậy $Y = -x^2\\cos x + x\\sin x$.\n' +
          '**Kết luận:** $y = C_1\\cos x + C_2\\sin x - x^2\\cos x + x\\sin x$ ($C_1, C_2 \\in \\mathbb{R}$).',
      },
      {
        title: 'Đề cương II.3.9c · Lượng giác không trùng',
        body: "Giải $y'' - 3y' + 2y = \\sin x$.",
        hint: 'Đặt $Y = A\\cos x + B\\sin x$.',
        sol:
          '**1) Giải PT thuần nhất $y\'\' - 3y\' + 2y = 0$:**\n' +
          'PTĐT $k^2 - 3k + 2 = 0 \\Rightarrow k_1 = 1,\\ k_2 = 2 \\Rightarrow \\bar{y} = C_1 e^x + C_2 e^{2x}$.\n' +
          '**2) Tìm nghiệm riêng $Y$:**\n' +
          'Vế phải có $\\alpha \\pm i\\beta = \\pm i$, không trùng nghiệm PTĐT ($s = 0$). Đặt $Y = A\\cos x + B\\sin x$.\n' +
          "Tính đạo hàm: $Y' = -A\\sin x + B\\cos x$; $\\ Y'' = -A\\cos x - B\\sin x$.\n" +
          'Thay vào PT gốc: $(A - 3B)\\cos x + (3A + B)\\sin x = \\sin x$.\n' +
          'Đồng nhất hệ số: $\\begin{cases} A - 3B = 0 \\\\ 3A + B = 1 \\end{cases} \\iff \\begin{cases} A = \\frac{3}{10} \\\\ B = \\frac{1}{10} \\end{cases}$.\n' +
          '**Kết luận:** $y = C_1 e^x + C_2 e^{2x} + \\frac{3}{10}\\cos x + \\frac{1}{10}\\sin x$ ($C_1, C_2 \\in \\mathbb{R}$).',
      },
      {
        title: 'Đề cương II.3.10a · Vế phải $e^{\\alpha x}\\sin\\beta x$',
        body: "Giải $y'' - 3y' + 2y = e^x\\sin x$.",
        hint: 'Đặt $Y = e^x(A\\cos x + B\\sin x)$ (không trùng vì $k = 1, 2$).',
        sol:
          '**1) Giải PT thuần nhất $y\'\' - 3y\' + 2y = 0$:**\n' +
          'PTĐT $k^2 - 3k + 2 = 0 \\Rightarrow k_1 = 1,\\ k_2 = 2 \\Rightarrow \\bar{y} = C_1 e^x + C_2 e^{2x}$.\n' +
          '**2) Tìm nghiệm riêng $Y$:**\n' +
          'Vế phải có $\\alpha \\pm i\\beta = 1 \\pm i$, không trùng nghiệm PTĐT ($s = 0$). Đặt $Y = e^x v(x)$ với $v(x) = A\\cos x + B\\sin x$.\n' +
          "Đạo hàm: $Y' = e^x(v' + v)$; $\\ Y'' = e^x(v'' + 2v' + v)$.\n" +
          "Thay vào PT gốc (rút gọn $e^x$): $(v'' + 2v' + v) - 3(v' + v) + 2v = \\sin x \\iff v'' - v' = \\sin x$.\n" +
          "Với $v' = -A\\sin x + B\\cos x$, $v'' = -A\\cos x - B\\sin x$, ta được:\n" +
          '$(-A - B)\\cos x + (A - B)\\sin x = \\sin x$.\n' +
          'Đồng nhất hệ số: $\\begin{cases} -A - B = 0 \\\\ A - B = 1 \\end{cases} \\iff \\begin{cases} A = \\frac{1}{2} \\\\ B = -\\frac{1}{2} \\end{cases}$.\n' +
          '**Kết luận:** $y = C_1 e^x + C_2 e^{2x} + \\frac{1}{2}e^x(\\cos x - \\sin x)$ ($C_1, C_2 \\in \\mathbb{R}$).',
      },
      {
        title: 'Đề thi CK 2024.3 (Đ2) · Vế phải đa thức × mũ',
        body: "Giải phương trình vi phân $y'' + 3y' + 2y = e^x(6x + 17)$.",
        hint: '$\\alpha = 1$ không là nghiệm PTĐT $k^2 + 3k + 2 = 0$, nên thử $Y = (ax + b)e^x$.',
        sol:
          '**Bước 1 (Nghiệm thuần nhất):** PTĐT $k^2 + 3k + 2 = 0 \\iff k = -1, k = -2 \\Rightarrow \\bar{y} = C_1 e^{-x} + C_2 e^{-2x}$.\n' +
          "**Bước 2 (Nghiệm riêng):** $\\alpha = 1$ không trùng nghiệm PTĐT, đặt $Y = (ax + b)e^x$.\n" +
          "Ta có $Y' = (ax + a + b)e^x$, $Y'' = (ax + 2a + b)e^x$. Thay vào PT và rút gọn $e^x$:\n" +
          '$$6ax + (5a + 6b) = 6x + 17 \\Rightarrow \\begin{cases} 6a = 6 \\\\ 5a + 6b = 17 \\end{cases} \\Rightarrow \\begin{cases} a = 1 \\\\ b = 2 \\end{cases}.$$\n' +
          '**Kết luận:** $y = C_1 e^{-x} + C_2 e^{-2x} + (x + 2)e^x$ ($C_1, C_2 \\in \\mathbb{R}$).',
      },
      {
        title: 'Đề thi CK 2023.3 (Đ2) · Nghiệm kép + đa thức',
        body: "Giải phương trình vi phân $y'' - 4y' + 4y = 4x^2 - 8x + 2$.",
        hint: 'PTĐT có nghiệm kép $k = 2$; vế phải là đa thức ($\\alpha = 0$) không trùng nên thử $Y = ax^2 + bx + c$.',
        sol:
          '**Bước 1:** PTĐT $(k - 2)^2 = 0 \\iff k = 2$ (kép) $\\Rightarrow \\bar{y} = (C_1 + C_2 x)e^{2x}$.\n' +
          "**Bước 2:** Thử $Y = ax^2 + bx + c \\Rightarrow Y' = 2ax + b, Y'' = 2a$. Thay vào PT:\n" +
          '$$4ax^2 + (4b - 8a)x + (2a - 4b + 4c) = 4x^2 - 8x + 2.$$\n' +
          'Đồng nhất hệ số: $a = 1$, $4b - 8 = -8 \\Rightarrow b = 0$, $2 + 4c = 2 \\Rightarrow c = 0$. Vậy $Y = x^2$.\n' +
          '**Kết luận:** $y = (C_1 + C_2 x)e^{2x} + x^2$ ($C_1, C_2 \\in \\mathbb{R}$).',
      },
      {
        title: 'Đề thi CK 2023.2 (Đ3) · Cộng hưởng lượng giác',
        body: "Giải phương trình vi phân $y'' + 4y = 4\\cos 2x$.",
        hint: 'PTĐT có nghiệm $\\pm 2i$ trùng $\\alpha \\pm i\\beta = \\pm 2i$, phải nhân thêm $x$: $Y = x(A\\cos 2x + B\\sin 2x)$.',
        sol:
          '**Bước 1:** PTĐT $k^2 + 4 = 0 \\iff k = \\pm 2i \\Rightarrow \\bar{y} = C_1\\cos 2x + C_2\\sin 2x$.\n' +
          '**Bước 2 (Cộng hưởng):** Vì $\\pm 2i$ là nghiệm đơn của PTĐT, thử $Y = x(A\\cos 2x + B\\sin 2x)$.\n' +
          'Tính $Y\'\' = -4x(A\\cos 2x + B\\sin 2x) - 4A\\sin 2x + 4B\\cos 2x$. Thay vào PT:\n' +
          '$$Y\'\' + 4Y = 4B\\cos 2x - 4A\\sin 2x = 4\\cos 2x \\Rightarrow A = 0,\\ B = 1.$$\n' +
          '**Kết luận:** $y = C_1\\cos 2x + C_2\\sin 2x + x\\sin 2x$ ($C_1, C_2 \\in \\mathbb{R}$).',
      },
      {
        title: 'Đề thi CK 2022.2 (Đ5) · Biện luận cộng hưởng theo $m$',
        body: "Giải phương trình vi phân $y'' + m^2 y = 4\\cos 3x$ với tham số $m \\ne 0$.",
        hint: 'Xét hai trường hợp: $|m| \\ne 3$ (không cộng hưởng) và $|m| = 3$ (cộng hưởng, nhân thêm $x$).',
        sol:
          '**Bước 1:** PTĐT $k^2 + m^2 = 0 \\iff k = \\pm |m|i \\Rightarrow \\bar{y} = C_1\\cos(mx) + C_2\\sin(mx)$.\n' +
          '**Bước 2 (Biện luận nghiệm riêng):**\n' +
          '• **TH1 ($|m| \\ne 3$):** Không cộng hưởng, thử $Y = A\\cos 3x \\Rightarrow (m^2 - 9)A\\cos 3x = 4\\cos 3x \\Rightarrow A = \\frac{4}{m^2 - 9}$.\n' +
          'Nghiệm: $y = C_1\\cos(mx) + C_2\\sin(mx) + \\frac{4\\cos 3x}{m^2 - 9}$.\n' +
          '• **TH2 ($|m| = 3$):** Cộng hưởng, thử $Y = x(A\\cos 3x + B\\sin 3x) \\Rightarrow Y\'\' + 9Y = 6B\\cos 3x - 6A\\sin 3x = 4\\cos 3x \\Rightarrow A = 0, B = \\frac{2}{3}$.\n' +
          'Nghiệm: $y = C_1\\cos 3x + C_2\\sin 3x + \\frac{2}{3}x\\sin 3x$.\n' +
          '**Kết luận:** Hai công thức nghiệm như trên tương ứng với $|m| \\ne 3$ và $|m| = 3$.',
      },
    ],
  },
  {
    id: 'c2-var',
    chapter: 'Chương 2 · PTVP',
    short: '2.7 Liouville, Euler, Lagrange & Hệ PTVP',
    priority: 'medium',
    tag: 'Chương 2 · Ôn chắc đạt 7.0+',
    title: 'Liouville, PT Euler, Biến thiên hằng số & Hệ PTVP',
    intuition:
      'Bốn công cụ cốt lõi chốt trọn Chương 2: **Liouville** dùng 1 nghiệm đã biết để tìm nghiệm thứ 2; **Euler** đổi biến $|x|=e^t$ đưa PT có $x^2 y\'\'$ về hệ số hằng; **Biến thiên hằng số Lagrange** thay hằng số $C_1, C_2$ thành hàm $C_1(x), C_2(x)$ để giải vế phải lạ hoặc hệ số biến thiên; **Hệ PTVP** rút 1 biến thế vào PT còn lại (hoặc cộng/trừ khi đối xứng).',
    signs:
      "Đề cho sẵn 1 nghiệm riêng $y_1$, dạng $x^2y'' + axy' + by = f(x)$, PTVP cấp 2 có vế phải lạ ($\\tan x, \\frac{1}{\\cos x}, \\frac{e^x}{x}$), hoặc hệ 2 PTVP cấp 1.",
    decisionGuide: [
      {
        cue: "Cho $y'' + p(x)y' + q(x)y = 0$ và biết sẵn 1 nghiệm $y_1$",
        action: "Chia hệ số trước $y''$ về $1$, rồi dùng công thức **Liouville** tìm $y_2$.",
      },
      {
        cue: "Dạng **Euler** $x^2 y'' + axy' + by = f(x)$",
        action: "Đặt $|x| = e^t \\Rightarrow xy' = y'_t,\\ x^2y'' = y''_t - y'_t$ đưa về hệ số hằng theo $t$ (mục 2.6).",
      },
      {
        cue: "PTVP cấp 2 có vế phải lạ ($\\tan x, \\frac{1}{\\cos x}, \\frac{e^x}{x}$) hoặc hệ số biến thiên sau khi có $y_1, y_2$",
        action: "Chuẩn hóa hệ số trước $y''$ về $1$, rồi dùng **Biến thiên hằng số Lagrange** giải hệ 2 ẩn $C_1'(x), C_2'(x)$.",
      },
      {
        cue: 'Hệ 2 PTVP cấp 1 theo $y(x), z(x)$',
        action: "Từ PT(1) rút $z$ theo $y, y'$, đạo hàm PT(1) rồi thay vào PT(2) để giải $y(x)$ trước (hoặc cộng/trừ khi hệ đối xứng).",
      },
    ],
    formulaItems: [
      {
        label: "Công thức Liouville (phải chia hệ số trước $y''$ về $1$ trước!)",
        content: '$$y_2 = y_1 \\int \\frac{e^{-\\int p(x)\\,dx}}{y_1^2}\\,dx \\implies y = C_1 y_1 + C_2 y_2$$',
      },
      {
        label: 'Phép đổi biến Euler ($|x| = e^t$, trả biến $e^{kt} = |x|^k$)',
        content:
          "Với $x > 0$: $xy' = y'_t$, $\\quad x^2 y'' = y''_t - y'_t$ $\\Rightarrow$ PT đặc trưng nhanh: $k(k-1) + ak + b = 0$.",
      },
      {
        label: 'Biến thiên hằng số Lagrange (tìm nghiệm tổng quát từ $y_1, y_2$)',
        content:
          "Chuẩn hóa PT về $y'' + p(x)y' + q(x)y = f(x)$ (nhớ chia hệ số trước $y''$ về $1$). Đặt $y = C_1(x)y_1 + C_2(x)y_2$, giải hệ:\n" +
          "$$\\begin{cases} C_1' y_1 + C_2' y_2 = 0 \\\\ C_1' y_1' + C_2' y_2' = f(x) \\end{cases} \\implies C_1' = -\\frac{y_2 f(x)}{W},\\quad C_2' = \\frac{y_1 f(x)}{W}$$\n" +
          "với định thức Wronski $W = y_1 y_2' - y_2 y_1' \\ne 0$, rồi lấy nguyên hàm tìm $C_1(x), C_2(x)$ và thay ngược lại vào $y$.",
      },
      {
        label: 'Hệ 2 PTVP tuyến tính cấp 1',
        content:
          'Khử để đưa về 1 PT cấp 2 theo $y(x)$ (nếu hệ đối xứng $y\' = ay+bz, z\' = by+az$ có thể đặt $u = y+z, v = y-z$ để tách ngay). Nghiệm của cả hệ **chỉ có đúng 2 hằng số $C_1, C_2$** dùng chung cho $y$ và $z$.',
      },
    ],
    steps: [
      "Với Liouville: luôn chia hai vế cho hệ số của $y''$ trước khi lấy $p(x)$.",
      'Với Euler: giải PT hệ số hằng theo $t$, rồi đổi ngược $t = \\ln|x|$ ($e^{kt} = |x|^k$).',
      "Với Biến thiên hằng số Lagrange: tìm cặp nghiệm độc lập tuyến tính $y_1, y_2$ của PT thuần nhất, chia hệ số $y''$ về $1$ để lấy đúng $f(x)$, giải hệ tìm $C_1', C_2'$ rồi tích phân thay vào $y = C_1(x)y_1 + C_2(x)y_2$.",
      'Với hệ PTVP: tìm $y(x)$ xong phải **thay ngược** vào biểu thức rút $z$ (không giải riêng sinh thêm $C_3, C_4$).',
    ],
    traps:
      "Hai lỗi hay mất điểm nhất: (1) Quên chia hệ số trước $y''$ khi áp dụng Liouville hoặc Lagrange (phải chia cả vế phải $f(x)$ cho hệ số của $y''$!); (2) Trong hệ PTVP, giải riêng sinh ra 4 hằng số thay vì chỉ 2 hằng số $C_1, C_2$ dùng chung.",
    examples: [
      {
        title: 'Ví dụ 1 · Liouville từng bước (Đề cương II.3.4b)',
        problem: "Giải $x^2 y'' + xy' - y = 0$ ($x > 0$), biết $y_1 = x$.",
        steps: [
          "Chia cả 2 vế cho $x^2$: $y'' + \\frac{1}{x}y' - \\frac{1}{x^2}y = 0 \\Rightarrow p(x) = \\frac{1}{x}$.",
          'Tính tử số Liouville: $e^{-\\int \\frac{1}{x}\\,dx} = e^{-\\ln x} = \\frac{1}{x}$.',
          'Thay vào công thức: $y_2 = x\\int \\frac{1/x}{x^2}\\,dx = x\\int x^{-3}\\,dx = x\\cdot\\left(-\\frac{1}{2x^2}\\right) = -\\frac{1}{2x}$.',
          'Bỏ hằng số $-\\frac{1}{2}$ gộp vào $C_2$, lấy nghiệm $y_2 = \\frac{1}{x}$.',
        ],
        conclusion: 'Nghiệm tổng quát: $y = C_1 x + \\frac{C_2}{x}$.',
      },
      {
        title: 'Ví dụ 2 · Phương trình Euler (Đề CK 2023.2 NN2)',
        problem: "Giải $x^2 y'' + 5xy' - 5y = 0$.",
        steps: [
          "Đặt $|x| = e^t$: $xy' = y'_t$, $x^2 y'' = y''_t - y'_t$.",
          "Thay vào PT: $(y''_t - y'_t) + 5y'_t - 5y = 0 \\iff y''_t + 4y'_t - 5y = 0$.",
          'Giải PTĐT: $k^2 + 4k - 5 = 0 \\Rightarrow k_1 = 1, k_2 = -5$.',
          'Viết nghiệm theo $t$: $y = C_1 e^t + C_2 e^{-5t}$, rồi trả $e^t = |x|$.',
        ],
        conclusion: 'Nghiệm tổng quát: $y = C_1 |x| + C_2 |x|^{-5}$.',
      },
      {
        title: 'Ví dụ 3 · Biến thiên hằng số Lagrange',
        problem: "Giải $y'' + y = \\frac{1}{\\cos x}$ với $x \\in \\left(-\\frac{\\pi}{2};\\, \\frac{\\pi}{2}\\right)$.",
        steps: [
          'Giải PT thuần nhất $k^2 + 1 = 0 \\Rightarrow k = \\pm i$, chọn $y_1 = \\cos x,\\ y_2 = \\sin x$.',
          'Tính định thức Wronski: $W = y_1 y_2\' - y_2 y_1\' = \\cos^2 x + \\sin^2 x = 1$.',
          "Lập hệ Lagrange (hệ số $y''$ đã là $1$): $\\begin{cases} C_1'\\cos x + C_2'\\sin x = 0 \\\\ -C_1'\\sin x + C_2'\\cos x = \\frac{1}{\\cos x} \\end{cases}$.",
          "Giải hệ Cramer: $C_1' = -\\frac{\\sin x}{\\cos x} = -\\tan x \\Rightarrow C_1(x) = \\ln(\\cos x) + K_1$; $C_2' = \\frac{\\cos x}{\\cos x} = 1 \\Rightarrow C_2(x) = x + K_2$.",
          'Thay $C_1(x), C_2(x)$ vào $y = C_1(x)\\cos x + C_2(x)\\sin x$.',
        ],
        conclusion: '$y = K_1\\cos x + K_2\\sin x + \\cos x\\ln(\\cos x) + x\\sin x$ ($K_1, K_2 \\in \\mathbb{R}$).',
      },
      {
        title: 'Ví dụ 4 · Hệ PTVP tuyến tính cấp 1 (Đề CK 2024.2 Đ1)',
        problem: "Giải hệ $\\begin{cases} y' = 3y + 4z \\\\ z' = 4y + 3z \\end{cases}$.",
        steps: [
          "Từ PT(1) rút $z = \\frac{1}{4}(y' - 3y)$, lấy đạo hàm được $z' = \\frac{1}{4}(y'' - 3y')$.",
          "Thay $z$ và $z'$ vào PT(2): $\\frac{1}{4}(y'' - 3y') = 4y + \\frac{3}{4}(y' - 3y) \\iff y'' - 6y' - 7y = 0$.",
          'Giải PTĐT $k^2 - 6k - 7 = 0 \\Rightarrow k = 7,\\ k = -1 \\Rightarrow y = C_1 e^{7x} + C_2 e^{-x}$.',
          "Thay ngược tìm $z = \\frac{1}{4}(y' - 3y) = C_1 e^{7x} - C_2 e^{-x}$ *(Mẹo: hệ đối xứng có thể đặt $u = y+z,\\ v = y-z$ để tách 2 PT riêng cực nhanh)*.",
        ],
        conclusion: '$y = C_1 e^{7x} + C_2 e^{-x},\\ z = C_1 e^{7x} - C_2 e^{-x}$ ($C_1, C_2 \\in \\mathbb{R}$).',
      },
    ],
    skippedNote: 'Đã lược bỏ chứng minh lý thuyết định thức Wronski và giải hệ PTVP bằng trị riêng/vector riêng ma trận (mức 8.5–10đ).',
    quizzes: [
      {
        q: "Áp dụng Liouville cho $x^2 y'' + xy' - y = 0$ (biết $y_1 = x$), hàm $p(x)$ bằng:",
        opts: ['$x$', '$1/x$', '$-1/x^2$', '$x^2$'],
        ans: 1,
        exp: "Phải chia cả hai vế cho $x^2$: $y'' + \\frac{1}{x}y' - \\frac{1}{x^2}y = 0 \\Rightarrow p(x) = \\frac{1}{x}$.",
      },
      {
        q: 'Nghiệm tổng quát của hệ 2 PTVP tuyến tính cấp 1 chứa bao nhiêu hằng số tùy ý?',
        opts: ['1', '2', '3', '4'],
        ans: 1,
        exp: 'Hệ 2 PT cấp 1 tương đương 1 PT cấp 2 nên chỉ có đúng 2 hằng số $C_1, C_2$ dùng chung cho cả $y$ và $z$.',
      },
      {
        q: "Khi dùng biến thiên hằng số Lagrange cho $y'' + p(x)y' + q(x)y = f(x)$ với $y = C_1(x)y_1 + C_2(x)y_2$, hệ phương trình đúng là:",
        opts: [
          "$C_1' y_1 + C_2' y_2 = f(x)$ và $C_1' y_1' + C_2' y_2' = 0$",
          "$C_1' y_1 + C_2' y_2 = 0$ và $C_1' y_1' + C_2' y_2' = f(x)$",
          "$C_1 y_1 + C_2 y_2 = 0$ và $C_1' y_1 + C_2' y_2 = f(x)$",
          "$C_1' y_1' + C_2' y_2' = 0$ và $C_1' y_1'' + C_2' y_2'' = f(x)$",
        ],
        ans: 1,
        exp: "Phương trình đầu đặt bằng $0$ để khử đạo hàm $C_1', C_2'$ khi tính $y'$; phương trình hai bằng $f(x)$ (nhớ chia hệ số trước $y''$ về $1$).",
      },
    ],
    exercises: [
      {
        title: 'Đề cương II.3.3a · Liouville (Tự nhẩm $y_1 = e^x$)',
        body: "Giải $(x + 1)y'' - (2x + 3)y' + (x + 2)y = 0$.",
        hint: 'Tổng hệ số $(x+1) - (2x+3) + (x+2) = 0$ nên có 1 nghiệm $y_1 = e^x$. Chia cho $(x+1)$ rồi dùng Liouville.',
        sol:
          'Nhận xét: tổng các hệ số $(x+1) - (2x+3) + (x+2) = 0$, nên PT có một nghiệm riêng $y_1 = e^x$.\n' +
          'Với $x \\ne -1$, chia hai vế cho $(x+1)$ để đưa về dạng chuẩn:\n' +
          "$y'' - \\frac{2x+3}{x+1}y' + \\frac{x+2}{x+1}y = 0 \\Rightarrow p(x) = -\\frac{2x+3}{x+1} = -2 - \\frac{1}{x+1}$.\n" +
          'Tính tử số công thức Liouville:\n' +
          '$e^{-\\int p(x)\\,dx} = e^{\\int \\left(2 + \\frac{1}{x+1}\\right)dx} = e^{2x + \\ln|x+1|} = |x+1|e^{2x}$ (chọn $(x+1)e^{2x}$).\n' +
          'Tìm nghiệm $y_2$ độc lập tuyến tính với $y_1$:\n' +
          '$y_2 = y_1\\int \\frac{e^{-\\int p\\,dx}}{y_1^2}\\,dx = e^x\\int \\frac{(x+1)e^{2x}}{e^{2x}}\\,dx = e^x\\int (x+1)\\,dx = e^x\\left(\\frac{x^2}{2} + x\\right)$.\n' +
          'Nhân 2 (gộp hằng số vào $C_2$), lấy $y_2 = (x^2 + 2x)e^x$.\n' +
          '**Kết luận:** Nghiệm tổng quát là $y = C_1 e^x + C_2(x^2 + 2x)e^x$ ($x \\ne -1,\\ C_1, C_2 \\in \\mathbb{R}$).',
      },
      {
        title: 'Đề cương II.3.4b · Liouville',
        body: "Giải $x^2 y'' + xy' - y = 0$, biết $y_1 = x$.",
        hint: 'Chia cho $x^2$ lấy $p(x) = 1/x$.',
        sol:
          "Với $x \\ne 0$, chia hai vế cho $x^2$: $y'' + \\frac{1}{x}y' - \\frac{1}{x^2}y = 0 \\Rightarrow p(x) = \\frac{1}{x}$.\n" +
          'Tính $e^{-\\int p(x)\\,dx} = e^{-\\ln|x|} = \\frac{1}{|x|}$ (chọn $\\frac{1}{x}$).\n' +
          'Áp dụng công thức Liouville:\n' +
          '$y_2 = x\\int \\frac{1/x}{x^2}\\,dx = x\\int x^{-3}\\,dx = x\\left(-\\frac{1}{2x^2}\\right) = -\\frac{1}{2x}$.\n' +
          'Gộp hằng số $-\\frac{1}{2}$ vào $C_2$, lấy nghiệm $y_2 = \\frac{1}{x}$.\n' +
          '**Kết luận:** Nghiệm tổng quát là $y = C_1 x + \\frac{C_2}{x}$ ($x \\ne 0,\\ C_1, C_2 \\in \\mathbb{R}$).',
      },
      {
        title: 'Đề cương II.3.11c · Phương trình Euler',
        body: "Giải $x^2 y'' + 2xy' - 6y = 0$.",
        hint: 'PTĐT: $k(k-1) + 2k - 6 = 0$.',
        sol:
          "Đây là PT Euler thuần nhất ($x \\ne 0$). Đặt $|x| = e^t$, ta có $xy' = y'_t$ và $x^2 y'' = y''_t - y'_t$.\n" +
          "Thay vào PT gốc: $(y''_t - y'_t) + 2y'_t - 6y = 0 \\iff y''_t + y'_t - 6y = 0$.\n" +
          'PTĐT: $k^2 + k - 6 = 0 \\iff (k - 2)(k + 3) = 0 \\iff k_1 = 2,\\ k_2 = -3$.\n' +
          'Nghiệm theo $t$: $y = C_1 e^{2t} + C_2 e^{-3t}$.\n' +
          'Trả lại biến $e^t = |x|$ (gộp dấu vào $C_2$ với $|x|^{-3}$).\n' +
          '**Kết luận:** Nghiệm tổng quát là $y = C_1 x^2 + C_2 x^{-3}$ ($x \\ne 0,\\ C_1, C_2 \\in \\mathbb{R}$).',
      },
      {
        title: 'Đề cương II.3.11d · Phương trình Euler',
        body: "Giải $x^2 y'' - 9xy' + 21y = 0$.",
        hint: 'PTĐT: $k(k-1) - 9k + 21 = 0$.',
        sol:
          "Đây là PT Euler thuần nhất ($x \\ne 0$). Đặt $|x| = e^t$, ta có $xy' = y'_t$ và $x^2 y'' = y''_t - y'_t$.\n" +
          "Thay vào PT gốc: $(y''_t - y'_t) - 9y'_t + 21y = 0 \\iff y''_t - 10y'_t + 21y = 0$.\n" +
          'PTĐT: $k^2 - 10k + 21 = 0 \\iff (k - 3)(k - 7) = 0 \\iff k_1 = 3,\\ k_2 = 7$.\n' +
          'Nghiệm theo $t$: $y = C_1 e^{3t} + C_2 e^{7t}$.\n' +
          'Trả lại biến $e^t = |x|$.\n' +
          '**Kết luận:** Nghiệm tổng quát là $y = C_1 |x|^3 + C_2 |x|^7$ ($x \\ne 0,\\ C_1, C_2 \\in \\mathbb{R}$).',
      },
      {
        title: 'Đề cương II.6.1a · Hệ PTVP cơ bản',
        body: "Giải hệ $\\begin{cases} y' = y + z + e^x \\\\ z' = y - z \\end{cases}$.",
        hint: "Từ PT(1) rút $z = y' - y - e^x$, đạo hàm rồi thay vào PT(2).",
        sol:
          "Từ PT(1), rút $z = y' - y - e^x$. Đạo hàm hai vế: $z' = y'' - y' - e^x$.\n" +
          "Thay $z$ và $z'$ vào PT(2): $y'' - y' - e^x = y - (y' - y - e^x) = 2y - y' + e^x$.\n" +
          "Rút gọn được PT cấp 2 theo $y$: $y'' - 2y = 2e^x$.\n" +
          '• **PT thuần nhất:** $k^2 - 2 = 0 \\Rightarrow k = \\pm\\sqrt{2} \\Rightarrow \\bar{y} = C_1 e^{\\sqrt{2}x} + C_2 e^{-\\sqrt{2}x}$.\n' +
          '• **Nghiệm riêng:** đặt $Y = Ae^x \\Rightarrow A - 2A = 2 \\Rightarrow A = -2$.\n' +
          'Do đó: $y = C_1 e^{\\sqrt{2}x} + C_2 e^{-\\sqrt{2}x} - 2e^x$.\n' +
          "Đạo hàm: $y' = \\sqrt{2}C_1 e^{\\sqrt{2}x} - \\sqrt{2}C_2 e^{-\\sqrt{2}x} - 2e^x$.\n" +
          "Thay ngược vào $z = y' - y - e^x$ (lưu ý $-2e^x - (-2e^x) - e^x = -e^x$):\n" +
          '$z = (\\sqrt{2} - 1)C_1 e^{\\sqrt{2}x} - (\\sqrt{2} + 1)C_2 e^{-\\sqrt{2}x} - e^x$.\n' +
          '**Kết luận:** $\\begin{cases} y = C_1 e^{\\sqrt{2}x} + C_2 e^{-\\sqrt{2}x} - 2e^x \\\\ z = (\\sqrt{2}-1)C_1 e^{\\sqrt{2}x} - (\\sqrt{2}+1)C_2 e^{-\\sqrt{2}x} - e^x \\end{cases}$ ($C_1, C_2 \\in \\mathbb{R}$).',
      },
      {
        title: 'Đề cương II.6.2b · Hệ PTVP cơ bản',
        body: "Giải hệ $\\begin{cases} y' = 2y - 5z \\\\ z' = 5y - 6z \\end{cases}$.",
        hint: "Từ PT(1) rút $5z = 2y - y'$, đạo hàm rồi thay vào $5z' = 25y - 30z$.",
        sol:
          "Từ PT(1), rút $5z = 2y - y'$. Đạo hàm hai vế: $5z' = 2y' - y''$.\n" +
          "Nhân PT(2) với $5$: $5z' = 25y - 30z = 25y - 6(2y - y') = 13y + 6y'$.\n" +
          "Suy ra: $2y' - y'' = 13y + 6y' \\iff y'' + 4y' + 13y = 0$.\n" +
          'PTĐT: $k^2 + 4k + 13 = 0 \\iff k = -2 \\pm 3i$.\n' +
          'Vậy: $y = e^{-2x}(C_1\\cos 3x + C_2\\sin 3x)$.\n' +
          "Đạo hàm: $y' = e^{-2x}[(-2C_1 + 3C_2)\\cos 3x + (-3C_1 - 2C_2)\\sin 3x]$.\n" +
          "Thay vào $z = \\frac{1}{5}(2y - y')$:\n" +
          '$z = \\frac{e^{-2x}}{5}[(4C_1 - 3C_2)\\cos 3x + (3C_1 + 4C_2)\\sin 3x]$.\n' +
          '**Kết luận:** $\\begin{cases} y = e^{-2x}(C_1\\cos 3x + C_2\\sin 3x) \\\\ z = \\frac{e^{-2x}}{5}[(4C_1 - 3C_2)\\cos 3x + (3C_1 + 4C_2)\\sin 3x] \\end{cases}$ ($C_1, C_2 \\in \\mathbb{R}$).',
      },
      {
        title: 'Đề cương II.3.11c (BTHS) · Biến thiên hằng số',
        body: "Giải phương trình vi phân $y'' - 2y' + y = \\frac{e^x}{x}$ ($x \\ne 0$).",
        hint: "Vế phải chứa $\\frac{1}{x}$ nên dùng biến thiên hằng số Lagrange với $y_1 = e^x, y_2 = xe^x$.",
        sol:
          '**Bước 1:** PTĐT $(k - 1)^2 = 0 \\Rightarrow y_1 = e^x, y_2 = xe^x$. Nghiệm dạng $y = C_1(x)e^x + C_2(x)xe^x$.\n' +
          '**Bước 2 (Hệ Lagrange):**\n' +
          "$$\\begin{cases} C_1' e^x + C_2' xe^x = 0 \\\\ C_1' e^x + C_2'(x + 1)e^x = \\frac{e^x}{x} \\end{cases} \\iff \\begin{cases} C_2' = \\frac{1}{x} \\\\ C_1' = -1 \\end{cases}.$$\n" +
          '**Bước 3 (Tích phân):** $C_1(x) = -x + K_1$, $C_2(x) = \\ln|x| + K_2$.\n' +
          'Thay lại và gộp $-xe^x$ vào $K_2 xe^x$:\n' +
          '**Kết luận:** $y = (K_1 + K_2 x)e^x + x\\ln|x|\\,e^x$ ($x \\ne 0,\\ K_1, K_2 \\in \\mathbb{R}$).',
      },
      {
        title: 'Đề thi CK 2024.2 (Đ2) · Hệ PTVP đối xứng',
        body: 'Giải hệ phương trình vi phân $\\begin{cases} y\' = 5y + 3z \\\\ z\' = 3y + 5z \\end{cases}$.',
        hint: 'Rút $z$ từ phương trình đầu (hoặc cộng/trừ hai phương trình để tách ngay!).',
        sol:
          '**Cách nhanh (Cộng/trừ):** Đặt $u = y + z$ và $v = y - z$:\n' +
          "• Cộng hai PT: $u' = 8u \\Rightarrow u = 2C_1 e^{8x}$.\n" +
          "• Trừ hai PT: $v' = 2v \\Rightarrow v = 2C_2 e^{2x}$.\n" +
          '**Bước 2 (Giải lại $y, z$):** $y = \\frac{u + v}{2} = C_1 e^{8x} + C_2 e^{2x}$ và $z = \\frac{u - v}{2} = C_1 e^{8x} - C_2 e^{2x}$.\n' +
          '**Kết luận:** $\\begin{cases} y = C_1 e^{8x} + C_2 e^{2x} \\\\ z = C_1 e^{8x} - C_2 e^{2x} \\end{cases}$ ($C_1, C_2 \\in \\mathbb{R}$).',
      },
      {
        title: 'Đề thi CK 2023.2 (Đ5) · Phương trình Euler',
        body: "Giải phương trình Euler $x^2 y'' + 5xy' - 5y = 0$ ($x \\ne 0$).",
        hint: 'Thử $y = x^r$ hoặc đặt $|x| = e^t$ đưa về $r(r - 1) + 5r - 5 = 0$.',
        sol:
          '**Bước 1:** Đặt $|x| = e^t$ ($t = \\ln|x|$), đưa $xy\' = \\dot{y}$, $x^2 y\'\' = \\ddot{y} - \\dot{y}$:\n' +
          '$$(\\ddot{y} - \\dot{y}) + 5\\dot{y} - 5y = 0 \\iff \\ddot{y} + 4\\dot{y} - 5y = 0.$$\n' +
          '**Bước 2:** PTĐT $r^2 + 4r - 5 = 0 \\iff r = 1,\\ r = -5$.\n' +
          'Vậy $y = \\tilde{C}_1 e^t + \\tilde{C}_2 e^{-5t} = \\tilde{C}_1|x| + \\frac{\\tilde{C}_2}{|x|^5}$. Gộp dấu của $x$ vào hằng số.\n' +
          '**Kết luận:** $y = C_1 x + \\frac{C_2}{x^5}$ ($x \\ne 0,\\ C_1, C_2 \\in \\mathbb{R}$).',
      },
      {
        title: 'Đề thi CK 2021.2 (Đ5) · Công thức Liouville',
        body: "Giải $(x^2 + 1)y'' + 2xy' - 2y = 0$, biết một nghiệm riêng $y_1 = x$.",
        hint: "Chia cho $(x^2+1)$ để lấy $p(x) = \\frac{2x}{x^2+1}$, rồi áp dụng $y_2 = y_1\\int \\frac{e^{-\\int p\\,dx}}{y_1^2}\\,dx$.",
        sol:
          "**Bước 1 (Chuẩn hóa hệ số $y''$):** Chia cho $x^2 + 1 > 0$: $y'' + \\frac{2x}{x^2 + 1}y' - \\frac{2}{x^2 + 1}y = 0$, suy ra $p(x) = \\frac{2x}{x^2 + 1}$.\n" +
          '**Bước 2 (Công thức Liouville):** Tính $e^{-\\int p(x)\\,dx} = e^{-\\ln(x^2 + 1)} = \\frac{1}{x^2 + 1}$.\n' +
          '$$y_2 = x\\int \\frac{dx}{x^2(x^2 + 1)} = x\\int \\left(\\frac{1}{x^2} - \\frac{1}{x^2 + 1}\\right)dx = x\\left(-\\frac{1}{x} - \\arctan x\\right) = -(1 + x\\arctan x).$$\n' +
          'Đổi dấu $y_2$ thành $1 + x\\arctan x$ (vẫn đúng với cả $x = 0$).\n' +
          '**Kết luận:** $y = C_1 x + C_2(1 + x\\arctan x)$ ($C_1, C_2 \\in \\mathbb{R}$).',
      },
      {
        title: 'Đề thi CK 2021.2 (Đ7) · Biến thiên hằng số',
        body: "Giải $y'' + 4y = \\frac{4}{\\cos 2x}$ với $x \\in \\left(0;\\, \\frac{\\pi}{4}\\right)$.",
        hint: 'Dùng hệ Lagrange với $y_1 = \\cos 2x, y_2 = \\sin 2x$ (định thức Wronski $W = 2$).',
        sol:
          '**Bước 1:** PTĐT $k^2 + 4 = 0 \\Rightarrow y_1 = \\cos 2x, y_2 = \\sin 2x$. Nghiệm dạng $y = C_1(x)\\cos 2x + C_2(x)\\sin 2x$.\n' +
          '**Bước 2 (Hệ Lagrange):**\n' +
          "$$\\begin{cases} C_1'\\cos 2x + C_2'\\sin 2x = 0 \\\\ -2C_1'\\sin 2x + 2C_2'\\cos 2x = \\frac{4}{\\cos 2x} \\end{cases}.$$\n" +
          'Wronski $W = 2$. Giải hệ:\n' +
          "• $C_1' = \\frac{-4\\sin 2x}{2\\cos 2x} = -2\\tan 2x \\Rightarrow C_1(x) = \\ln(\\cos 2x) + K_1$ (do $\\cos 2x > 0$).\n" +
          "• $C_2' = \\frac{4\\cos 2x}{2\\cos 2x} = 2 \\Rightarrow C_2(x) = 2x + K_2$.\n" +
          '**Kết luận:** $y = K_1\\cos 2x + K_2\\sin 2x + \\cos 2x\\ln(\\cos 2x) + 2x\\sin 2x$.',
      },
    ],
  },

  // ==================== CHƯƠNG 3: LAPLACE (3 DẠNG) ====================
  {
    id: 'c3-fwd',
    chapter: 'Chương 3 · Laplace',
    short: '3.1 Laplace thuận, Hạ bậc & Tịnh tiến',
    priority: 'core',
    tag: 'Chương 3 · 1.0đ dễ ăn (Câu 5a)',
    title: 'Biến đổi Laplace thuận, Biến đổi lượng giác & Phép tịnh tiến',
    intuition:
      'Laplace giống như một "cỗ máy đổi ngôn ngữ": nó biến các hàm theo thời gian $t$ (khó lấy đạo hàm) thành các phân thức đơn giản theo biến $s$.',
    signs:
      'Đề yêu cầu tính $\\mathcal{L}\\{f(t)\\}(s)$ bằng tính chất tuyến tính, hạ bậc/nhân đôi/cộng góc lượng giác, tịnh tiến $s$, nhân $t^n$ hoặc hàm nhánh Heaviside.',
    decisionGuide: [
      {
        cue: 'Gặp $\\sin^2 kt, \\cos^2 kt, \\sin kt\\cos kt, \\sin(kt + \\varphi)$ hoặc $(a + t)^n$',
        action: '**Khai triển / hạ bậc / cộng góc trước**, tách tuyến tính rồi tra bảng 7 công thức gốc.',
      },
      {
        cue: 'Gặp nhân với $e^{at}$',
        action: 'Che $e^{at}$ lại, tính $F(s)$ phần còn lại trước; **bước cuối cùng** thay $s \\to s - a$ (tịnh tiến $s$).',
      },
      {
        cue: 'Gặp nhân với $t$ hoặc $t^n$ (đi kèm $\\sin, \\cos$)',
        action: "Tính $F(s)$ phần còn lại rồi áp $(-1)^n F^{(n)}(s)$ (với $n = 1$: $-F'(s)$).",
      },
      {
        cue: 'Gặp hàm nhánh từng khúc $\\begin{cases}\\dots\\end{cases}$',
        action: 'Chuyển sang hàm Heaviside $u(t - a)$, đổi **mọi** chữ $t$ về cụm $(t - a)$ rồi áp $e^{-as} F(s)$.',
      },
      {
        cue: 'Kết hợp cả $t^n$ và $e^{at}$ (vd: $te^{2t}\\cos 3t$)',
        action: 'Làm theo đúng thứ tự: **Lượng giác → Nhân $t^n$ → Tịnh tiến $s$ cuối cùng**, chốt giao miền $s > \\max(a_i)$.',
      },
    ],
    formulaItems: [
      {
        label: 'Tính chất tuyến tính & Biến đổi sơ cấp (luôn làm trước khi tra bảng)',
        content:
          '• Tuyến tính: $\\mathcal{L}\\{\\alpha f + \\beta g\\} = \\alpha\\mathcal{L}\\{f\\} + \\beta\\mathcal{L}\\{g\\}$ (miền hội tụ: giao các miền $s > \\max$).\n' +
          '• Hạ bậc: $\\sin^2 u = \\frac{1 - \\cos 2u}{2}$, $\\ \\cos^2 u = \\frac{1 + \\cos 2u}{2}$; Nhân đôi: $\\sin u\\cos u = \\frac{1}{2}\\sin 2u$.\n' +
          '• Cộng góc: $\\sin(kt \\pm \\varphi) = \\sin kt\\cos\\varphi \\pm \\cos kt\\sin\\varphi$, $\\ \\cos(kt \\pm \\varphi) = \\cos kt\\cos\\varphi \\mp \\sin kt\\sin\\varphi$.',
      },
      {
        label: 'Tịnh tiến $s$ (gặp $e^{at}$)',
        content: '$\\mathcal{L}\\{e^{at} f(t)\\}(s) = F(s - a)$ (nhớ **làm sau cùng**: thay mọi $s$ thành $s - a$; miền hội tụ dịch sang $s > s_0 + a$).',
      },
      {
        label: 'Nhân với $t^n$',
        content: "$\\mathcal{L}\\{t^n f(t)\\}(s) = (-1)^n F^{(n)}(s)$ (với $n = 1$: $-F'(s)$).",
      },
      {
        label: 'Chuyển hàm từng khúc sang Heaviside $u(t - a)$',
        content:
          '• Bật từ $a$: $f(t) = \\begin{cases} 0, & t < a \\\\ g(t), & t \\ge a \\end{cases} \\implies f(t) = u(t - a)g(t)$.\n' +
          '• Bật trên $[a, b)$: $g(t)$ trên $[a, b)$ và $0$ ngoài đoạn $\\implies g(t)[u(t - a) - u(t - b)]$.',
      },
      {
        label: 'Tịnh tiến $t$ (hàm Heaviside $u(t - a)$)',
        content: '$\\mathcal{L}\\{u(t - a)f(t - a)\\}(s) = e^{-as} F(s)$ (phải đổi **mọi** chữ $t$ trong ngoặc về $(t - a)$!).',
      },
    ],
    quickRef: {
      title: 'Bảng 7 công thức Laplace gốc kèm điều kiện hội tụ $s$',
      rows: [
        ['$\\mathcal{L}\\{1\\} = \\frac{1}{s}$ ($s > 0$)', '$\\mathcal{L}\\{t^n\\} = \\frac{n!}{s^{n+1}}$ ($n \\in \\mathbb{N},\\ s > 0$)'],
        ['$\\mathcal{L}\\{e^{at}\\} = \\frac{1}{s - a}$ ($s > a$)', '$\\mathcal{L}\\{u(t - a)\\} = \\frac{e^{-as}}{s}$ ($s > 0,\\ a > 0$)'],
        ['$\\mathcal{L}\\{\\cos kt\\} = \\frac{s}{s^2 + k^2}$ ($s > 0$)', '$\\mathcal{L}\\{\\sin kt\\} = \\frac{k}{s^2 + k^2}$ ($s > 0$)'],
        ['$\\mathcal{L}\\{e^{at}\\cos kt\\} = \\frac{s - a}{(s - a)^2 + k^2}$ ($s > a$)', '$\\mathcal{L}\\{e^{at}\\sin kt\\} = \\frac{k}{(s - a)^2 + k^2}$ ($s > a$)'],
      ],
    },
    steps: [
      'Khai triển hằng đẳng thức, hạ bậc, nhân đôi hoặc cộng góc lượng giác để tách thành tổng các hàm quen.',
      'Nếu là hàm từng khúc, biểu diễn qua hàm Heaviside $u(t - a)$ và cộng trừ $a$ để ép mọi chữ $t$ thành cụm $(t - a)$.',
      "Tra bảng 7 công thức gốc; nếu có nhân $t^n$ thì áp $(-1)^n F^{(n)}(s)$ (với $n = 1$: $-F'(s)$).",
      'Nếu có nhân $e^{at}$, thay $s \\to s - a$ **ở bước cuối cùng**, rồi ghi rõ giao điều kiện hội tụ ($s > \\max$).',
    ],
    traps:
      'Quên đổi $t$ thành $(t-a) + a$ khi gặp Heaviside: $u(t-2)e^{-t}$ **không phải** $\\frac{e^{-2s}}{s+1}$ mà phải tách $e^{-t} = e^{-2}e^{-(t-2)}$ để ra $\\frac{e^{-2}e^{-2s}}{s+1}$! Ngoài ra, quên ghi giao điều kiện hội tụ (vd: $s > 2$ và $s > 0$ thì lấy $s > 2$) dễ bị trừ điểm trình bày.',
    examples: [
      {
        title: 'Ví dụ 1 · Tuyến tính, Hạ bậc & Nhân đôi lượng giác',
        problem: 'Tính $\\mathcal{L}\\{2\\sin^2 2t + \\sin t\\cos t\\}$.',
        steps: [
          'Dùng hạ bậc $2\\sin^2 2t = 1 - \\cos 4t$ và nhân đôi $\\sin t\\cos t = \\frac{1}{2}\\sin 2t$.',
          'Hàm trở thành: $1 - \\cos 4t + \\frac{1}{2}\\sin 2t$.',
          'Tách tuyến tính và tra bảng gốc ($s > 0$): $\\frac{1}{s} - \\frac{s}{s^2 + 16} + \\frac{1}{2}\\cdot\\frac{2}{s^2 + 4}$.',
        ],
        conclusion: '$F(s) = \\frac{1}{s} - \\frac{s}{s^2 + 16} + \\frac{1}{s^2 + 4}$ ($s > 0$).',
      },
      {
        title: 'Ví dụ 2 · Tịnh tiến $s$ (Đề CK 2023.2 NN1 Kíp 2)',
        problem: 'Tính $\\mathcal{L}\\{(e^{-t}+1)^2 \\sin 3t\\}$.',
        steps: [
          'Khai triển bình phương: $(e^{-t}+1)^2\\sin 3t = e^{-2t}\\sin 3t + 2e^{-t}\\sin 3t + \\sin 3t$.',
          'Nhớ công thức gốc: $\\mathcal{L}\\{\\sin 3t\\} = \\frac{3}{s^2 + 9}$.',
          'Áp tịnh tiến $s$ cho từng số hạng: thay $s \\to s+2$ ở hạng đầu, $s \\to s+1$ ở hạng hai.',
        ],
        conclusion: '$F(s) = \\frac{3}{(s+2)^2+9} + \\frac{6}{(s+1)^2+9} + \\frac{3}{s^2+9}$ ($s > 0$).',
      },
      {
        title: 'Ví dụ 3 · Nhân $t$ kết hợp Tịnh tiến $s$',
        problem: 'Tính $\\mathcal{L}\\{te^{-t}\\sin 2t\\}$.',
        steps: [
          'Che $e^{-t}$ lại, đặt $g(t) = \\sin 2t \\Rightarrow G(s) = \\frac{2}{s^2 + 4}$ ($s > 0$).',
          "Áp tính chất nhân $t$: $\\mathcal{L}\\{t\\sin 2t\\} = -G'(s) = -\\frac{-4s}{(s^2 + 4)^2} = \\frac{4s}{(s^2 + 4)^2}$ ($s > 0$).",
          'Bước cuối cùng: áp tịnh tiến $s \\to s + 1$ (ứng với $e^{-t}$), điều kiện $s + 1 > 0 \\iff s > -1$.',
        ],
        conclusion: '$F(s) = \\frac{4(s + 1)}{[(s + 1)^2 + 4]^2}$ ($s > -1$).',
      },
      {
        title: 'Ví dụ 4 · Hàm từng khúc & Heaviside (Đổi $t$ về $t-a$)',
        problem: 'Tính $\\mathcal{L}\\{g(t)\\}$ với $g(t) = \\begin{cases} 0, & t < 2 \\\\ e^{-t}, & t \\ge 2 \\end{cases}$.',
        steps: [
          'Chuyển sang hàm Heaviside: $g(t) = u(t - 2)e^{-t}$.',
          'Ép $t$ thành $(t - 2)$: viết $t = (t - 2) + 2 \\Rightarrow e^{-t} = e^{-2} \\cdot e^{-(t - 2)}$.',
          'Đưa hằng số $e^{-2}$ ra ngoài: $e^{-2}\\mathcal{L}\\{u(t - 2)e^{-(t - 2)}\\}$.',
          'Áp công thức tịnh tiến $t$ với $f(t) = e^{-t} \\Rightarrow F(s) = \\frac{1}{s + 1}$ ($s > -1$).',
        ],
        conclusion: '$\\mathcal{L}\\{g(t)\\} = e^{-2} \\cdot e^{-2s} \\cdot \\frac{1}{s + 1} = \\frac{e^{-2(s + 1)}}{s + 1}$ ($s > -1$).',
      },
    ],
    skippedNote: 'Đã bỏ công thức chia $t$ ($\\int_s^\\infty F(\\lambda)\\,d\\lambda$) vì ít ra ở mức 7.0 điểm.',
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
        title: 'Đề cương III.1.2c · Hạ bậc lượng giác',
        body: 'Tính $\\mathcal{L}\\{\\sin^2 t\\}$.',
        hint: 'Hạ bậc $\\sin^2 t = \\frac{1 - \\cos 2t}{2}$.',
        sol:
          'Áp dụng công thức hạ bậc: $\\sin^2 t = \\frac{1 - \\cos 2t}{2}$.\n' +
          'Áp dụng tính chất tuyến tính của biến đổi Laplace ($s > 0$):\n' +
          '$\\mathcal{L}\\{\\sin^2 t\\} = \\frac{1}{2}\\left(\\mathcal{L}\\{1\\} - \\mathcal{L}\\{\\cos 2t\\}\\right) = \\frac{1}{2}\\left(\\frac{1}{s} - \\frac{s}{s^2 + 4}\\right)$.\n' +
          'Quy đồng rút gọn: $\\frac{1}{2}\\cdot\\frac{(s^2 + 4) - s^2}{s(s^2 + 4)} = \\frac{2}{s(s^2 + 4)}$.\n' +
          '**Kết luận:** $\\mathcal{L}\\{\\sin^2 t\\} = \\frac{2}{s(s^2 + 4)}$ ($s > 0$).',
      },
      {
        title: 'Đề cương III.1.2h · Tuyến tính & Hạ bậc',
        body: 'Tính $\\mathcal{L}\\{3e^{2t} + 2\\sin^2 3t\\}$.',
        hint: 'Dùng $2\\sin^2 3t = 1 - \\cos 6t$.',
        sol:
          'Áp dụng công thức hạ bậc: $2\\sin^2 3t = 1 - \\cos 6t$.\n' +
          'Hàm số trở thành: $3e^{2t} + 1 - \\cos 6t$.\n' +
          'Áp dụng tính chất tuyến tính và bảng Laplace cơ bản:\n' +
          '$\\mathcal{L}\\{3e^{2t} + 1 - \\cos 6t\\} = 3\\mathcal{L}\\{e^{2t}\\} + \\mathcal{L}\\{1\\} - \\mathcal{L}\\{\\cos 6t\\}$.\n' +
          'Với điều kiện hội tụ giao nhau: $s > 2$ và $s > 0 \\iff s > 2$.\n' +
          '**Kết luận:** $F(s) = \\frac{3}{s - 2} + \\frac{1}{s} - \\frac{s}{s^2 + 36}$ ($s > 2$).',
      },
      {
        title: 'Đề cương III.1.3e · Khai triển hằng đẳng thức',
        body: 'Tính $\\mathcal{L}\\{(1 + t)^3\\}$.',
        hint: 'Khai triển $(1+t)^3 = 1 + 3t + 3t^2 + t^3$.',
        sol:
          'Khai triển hằng đẳng thức: $(1 + t)^3 = 1 + 3t + 3t^2 + t^3$.\n' +
          'Áp dụng $\\mathcal{L}\\{t^n\\} = \\frac{n!}{s^{n+1}}$ ($s > 0$) cho từng số hạng:\n' +
          '$\\mathcal{L}\\{(1+t)^3\\} = \\frac{0!}{s} + 3\\cdot\\frac{1!}{s^2} + 3\\cdot\\frac{2!}{s^3} + \\frac{3!}{s^4}$.\n' +
          '**Kết luận:** $F(s) = \\frac{1}{s} + \\frac{3}{s^2} + \\frac{6}{s^3} + \\frac{6}{s^4}$ ($s > 0$).',
      },
      {
        title: 'Đề cương III.1.3g · Công thức nhân đôi',
        body: 'Tính $\\mathcal{L}\\{\\sin 3t\\cos 3t\\}$.',
        hint: 'Dùng $\\sin 3t\\cos 3t = \\frac{1}{2}\\sin 6t$.',
        sol:
          'Áp dụng công thức nhân đôi: $\\sin 3t\\cos 3t = \\frac{1}{2}\\sin 6t$.\n' +
          'Áp dụng bảng Laplace $\\mathcal{L}\\{\\sin kt\\} = \\frac{k}{s^2 + k^2}$ với $k = 6$ ($s > 0$):\n' +
          '$\\mathcal{L}\\{\\sin 3t\\cos 3t\\} = \\frac{1}{2}\\cdot\\frac{6}{s^2 + 36} = \\frac{3}{s^2 + 36}$.\n' +
          '**Kết luận:** $F(s) = \\frac{3}{s^2 + 36}$ ($s > 0$).',
      },
      {
        title: 'Đề cương III.3.2a · Tịnh tiến $s$',
        body: 'Tính $\\mathcal{L}\\{t^4 e^{\\pi t}\\}$.',
        hint: 'Tính $\\mathcal{L}\\{t^4\\} = \\frac{24}{s^5}$ rồi thay $s \\to s - \\pi$.',
        sol:
          'Ta có $\\mathcal{L}\\{t^4\\} = \\frac{4!}{s^5} = \\frac{24}{s^5}$ ($s > 0$).\n' +
          'Áp dụng định lý tịnh tiến theo $s$: $\\mathcal{L}\\{e^{at} f(t)\\}(s) = F(s - a)$ với $a = \\pi$:\n' +
          'Thay $s$ bằng $s - \\pi$ (điều kiện $s - \\pi > 0 \\iff s > \\pi$).\n' +
          '**Kết luận:** $F(s) = \\frac{24}{(s - \\pi)^5}$ ($s > \\pi$).',
      },
      {
        title: 'Đề cương III.4.4d · Nhân $t$',
        body: 'Tính $\\mathcal{L}\\{t\\sin 3t\\}$.',
        hint: "Áp $\\mathcal{L}\\{tf(t)\\} = -F'(s)$ với $F(s) = \\frac{3}{s^2+9}$.",
        sol:
          'Đặt $f(t) = \\sin 3t \\Rightarrow F(s) = \\mathcal{L}\\{\\sin 3t\\} = \\frac{3}{s^2 + 9}$ ($s > 0$).\n' +
          "Áp dụng tính chất đạo hàm ảnh: $\\mathcal{L}\\{t f(t)\\} = -F'(s)$.\n" +
          "Tính đạo hàm: $F'(s) = \\left(\\frac{3}{s^2 + 9}\\right)' = \\frac{-3\\cdot 2s}{(s^2 + 9)^2} = \\frac{-6s}{(s^2 + 9)^2}$.\n" +
          "Suy ra $-F'(s) = \\frac{6s}{(s^2 + 9)^2}$.\n" +
          '**Kết luận:** $\\mathcal{L}\\{t\\sin 3t\\} = \\frac{6s}{(s^2 + 9)^2}$ ($s > 0$).',
      },
      {
        title: 'Đề cương III.4.8b · Hàm Heaviside',
        body: 'Tính $\\mathcal{L}\\{g(t)\\}$ với $g(t) = \\begin{cases} 0, & t < 3 \\\\ t^2, & t \\ge 3 \\end{cases}$.',
        hint: 'Viết $g(t) = u(t-3)[(t-3)+3]^2 = u(t-3)[(t-3)^2 + 6(t-3) + 9]$.',
        sol:
          'Biểu diễn qua hàm bậc thang đơn vị Heaviside $u(t - 3)$:\n' +
          '$g(t) = u(t - 3)\\cdot t^2$.\n' +
          'Đổi mọi chữ $t$ về cụm $(t - 3)$: $t^2 = [(t - 3) + 3]^2 = (t - 3)^2 + 6(t - 3) + 9$.\n' +
          'Đặt $f(t) = t^2 + 6t + 9$, ta có $g(t) = u(t - 3)f(t - 3)$.\n' +
          'Tính $F(s) = \\mathcal{L}\\{t^2 + 6t + 9\\} = \\frac{2!}{s^3} + 6\\cdot\\frac{1!}{s^2} + \\frac{9}{s} = \\frac{2}{s^3} + \\frac{6}{s^2} + \\frac{9}{s}$ ($s > 0$).\n' +
          'Áp dụng định lý tịnh tiến $t$: $\\mathcal{L}\\{u(t - 3)f(t - 3)\\} = e^{-3s} F(s)$.\n' +
          '**Kết luận:** $\\mathcal{L}\\{g(t)\\} = e^{-3s}\\left(\\frac{2}{s^3} + \\frac{6}{s^2} + \\frac{9}{s}\\right)$ ($s > 0$).',
      },
      {
        title: 'Đề cương III.4.4e · Nhân $t$ & Tịnh tiến $s$',
        body: 'Tính $\\mathcal{L}\\{te^{2t}\\cos 3t\\}$.',
        hint: 'Tính $G(s) = \\mathcal{L}\\{\\cos 3t\\}$, dùng $\\mathcal{L}\\{tg(t)\\} = -G\'(s)$ rồi tịnh tiến $s \\to s - 2$.',
        sol:
          '**Bước 1:** Đặt $g(t) = \\cos 3t \\Rightarrow G(s) = \\frac{s}{s^2 + 9}$ ($s > 0$).\n' +
          "**Bước 2 (Nhân $t$):** $\\mathcal{L}\\{t\\cos 3t\\} = -G'(s) = -\\frac{(s^2 + 9) - 2s^2}{(s^2 + 9)^2} = \\frac{s^2 - 9}{(s^2 + 9)^2}$ ($s > 0$).\n" +
          '**Bước 3 (Tịnh tiến $s \\to s - 2$):**\n' +
          '**Kết luận:** $\\mathcal{L}\\{te^{2t}\\cos 3t\\} = \\frac{(s - 2)^2 - 9}{[(s - 2)^2 + 9]^2}$ ($s > 2$).',
      },
      {
        title: 'Đề thi CK 2024.2 (Đ2) · Hạ bậc & Nhân $t$',
        body: 'Tính $\\mathcal{L}\\{t\\cos^2 t\\}$.',
        hint: 'Hạ bậc $\\cos^2 t = \\frac{1 + \\cos 2t}{2}$ trước khi nhân $t$.',
        sol:
          '**Bước 1 (Hạ bậc):** $t\\cos^2 t = \\frac{t}{2} + \\frac{1}{2}t\\cos 2t$.\n' +
          '**Bước 2:** Tính từng thành phần:\n' +
          '• $\\mathcal{L}\\{t\\} = \\frac{1}{s^2}$ ($s > 0$).\n' +
          '• $\\mathcal{L}\\{t\\cos 2t\\} = -\\frac{d}{ds}\\left(\\frac{s}{s^2 + 4}\\right) = \\frac{s^2 - 4}{(s^2 + 4)^2}$ ($s > 0$).\n' +
          '**Kết luận:** $\\mathcal{L}\\{t\\cos^2 t\\} = \\frac{1}{2s^2} + \\frac{s^2 - 4}{2(s^2 + 4)^2}$ ($s > 0$).',
      },
      {
        title: 'Đề thi CK 2023.2 (Đ5) · Cộng góc & Tịnh tiến $s$',
        body: 'Tính $\\mathcal{L}\\left\\{e^{-5t}\\sin\\left(5t + \\frac{\\pi}{3}\\right)\\right\\}$.',
        hint: 'Dùng công thức cộng góc $\\sin(5t + \\frac{\\pi}{3}) = \\frac{1}{2}\\sin 5t + \\frac{\\sqrt{3}}{2}\\cos 5t$ rồi tịnh tiến $s \\to s + 5$.',
        sol:
          '**Bước 1 (Khai triển lượng giác):** $\\sin\\left(5t + \\frac{\\pi}{3}\\right) = \\frac{1}{2}\\sin 5t + \\frac{\\sqrt{3}}{2}\\cos 5t$.\n' +
          '**Bước 2 (Biến đổi Laplace cơ bản):**\n' +
          '$$\\mathcal{L}\\left\\{\\sin\\left(5t + \\frac{\\pi}{3}\\right)\\right\\} = \\frac{1}{2}\\cdot\\frac{5}{s^2 + 25} + \\frac{\\sqrt{3}}{2}\\cdot\\frac{s}{s^2 + 25} = \\frac{5 + \\sqrt{3}\\,s}{2(s^2 + 25)} \\quad (s > 0).$$\n' +
          '**Bước 3 (Tịnh tiến $s \\to s + 5$):**\n' +
          '**Kết luận:** $\\mathcal{L}\\left\\{e^{-5t}\\sin\\left(5t + \\frac{\\pi}{3}\\right)\\right\\} = \\frac{5 + \\sqrt{3}(s + 5)}{2[(s + 5)^2 + 25]}$ ($s > -5$).',
      },
      {
        title: 'Đề thi CK 2022.2 (Đ5) · Tuyến tính & Tịnh tiến $s$',
        body: 'Tính $\\mathcal{L}\\{7e^{2t}\\sin 3t + t^4 e^{3t}\\}$.',
        hint: 'Tách tuyến tính, nhớ $4! = 24$, và lấy giao miền hội tụ ($s > 3$).',
        sol:
          '**Bước 1:** $\\mathcal{L}\\{7e^{2t}\\sin 3t\\} = 7\\cdot\\frac{3}{(s - 2)^2 + 9} = \\frac{21}{(s - 2)^2 + 9}$ ($s > 2$).\n' +
          '**Bước 2:** $\\mathcal{L}\\{t^4 e^{3t}\\} = \\frac{4!}{(s - 3)^5} = \\frac{24}{(s - 3)^5}$ ($s > 3$).\n' +
          'Lấy giao miền hội tụ: $s > 3$.\n' +
          '**Kết luận:** $\\frac{21}{(s - 2)^2 + 9} + \\frac{24}{(s - 3)^5}$ ($s > 3$).',
      },
      {
        title: 'Đề thi CK 2016.3 (Đ1) · Hàm từng khúc (Heaviside)',
        body: 'Tính $\\mathcal{L}\\{f(t)\\}$ với $f(t) = \\begin{cases} 1, & 0 \\le t < \\frac{\\pi}{2} \\\\ 0, & \\frac{\\pi}{2} \\le t < \\pi \\\\ \\sin 2t, & t \\ge \\pi \\end{cases}$.',
        hint: 'Viết qua hàm Heaviside $u(t - \\frac{\\pi}{2})$ và $u(t - \\pi)$, để ý $\\sin 2t = \\sin 2(t - \\pi)$.',
        sol:
          '**Bước 1 (Biểu diễn qua Heaviside):**\n' +
          '$$f(t) = 1 - u\\left(t - \\frac{\\pi}{2}\\right) + u(t - \\pi)\\sin 2t.$$\n' +
          'Vì $\\sin 2t = \\sin[2(t - \\pi) + 2\\pi] = \\sin[2(t - \\pi)]$, áp dụng định lý tịnh tiến $t$:\n' +
          '**Bước 2:**\n' +
          '$$\\mathcal{L}\\{f(t)\\} = \\frac{1}{s} - \\frac{e^{-\\frac{\\pi}{2}s}}{s} + e^{-\\pi s}\\cdot\\frac{2}{s^2 + 4} \\quad (s > 0).$$\n' +
          '**Kết luận:** $F(s) = \\frac{1 - e^{-\\pi s/2}}{s} + \\frac{2e^{-\\pi s}}{s^2 + 4}$ ($s > 0$).',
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
        cue: 'Mẫu có **nghiệm bội** $(s - a)^2$ hoặc $s^n$',
        action: 'Tách đủ bậc $\\frac{A_1}{s-a} + \\frac{A_2}{(s-a)^2}$; che tay lấy bậc cao nhất $A_2$, rồi đồng nhất hệ số bậc cao nhất ở tử (hoặc thay $s = 0$) lấy $A_1$. Tra ngược $\\frac{1}{(s-a)^{n+1}} \\to \\frac{t^n}{n!}e^{at}$.',
      },
      {
        cue: 'Mẫu bậc 2 vô nghiệm $s^2 + ps + q$',
        action: 'Gom hằng đẳng thức $(s - a)^2 + b^2$, tách tử thành $M(s-a) + N$ để ra $\\cos bt$ và $\\sin bt$.',
      },
      {
        cue: 'Mẫu dạng $\\frac{1}{s(s^2+k^2)}$ hoặc tử dạng $(s+1)^n - s^n$',
        action: 'Dùng **mẹo tách nhanh** tử theo mẫu thay vì lập hệ phương trình dài.',
      },
      {
        cue: 'Có nhân $e^{-as}$ ở tử',
        action: 'Che $e^{-as}$ đi, tìm $f(t)$ trước, xong thay mọi $t \\to (t-a)$ rồi nhân $u(t-a)$.',
      },
    ],
    formulaItems: [
      {
        label: 'Tách phân thức mẫu bậc 1 lặp & công thức tra ngược',
        content:
          '$(s-a)^n \\to \\frac{A_1}{s-a} + \\frac{A_2}{(s-a)^2} + \\dots + \\frac{A_n}{(s-a)^n}$.\n' +
          'Tra ngược từng hạng (nhớ chia $n!$):\n' +
          '$$\\mathcal{L}^{-1}\\left\\{\\frac{1}{(s - a)^{n+1}}\\right\\} = \\frac{t^n}{n!}e^{at} \\quad (n \\in \\mathbb{N})$$',
      },
      {
        label: 'Tách phân thức mẫu bậc 2 vô nghiệm',
        content:
          '$\\frac{Ms+N}{(s-a)^2+b^2} = M\\frac{s-a}{(s-a)^2+b^2} + \\frac{Ma+N}{b}\\cdot\\frac{b}{(s-a)^2+b^2} \\xrightarrow{\\mathcal{L}^{-1}} e^{at}\\left(M\\cos bt + \\frac{Ma+N}{b}\\sin bt\\right)$.',
      },
      {
        label: 'Mẹo tách nhanh không cần giải hệ',
        content:
          '• $\\frac{1}{s(s^2 + k^2)} = \\frac{1}{k^2}\\left(\\frac{1}{s} - \\frac{s}{s^2 + k^2}\\right) \\xrightarrow{\\mathcal{L}^{-1}} \\frac{1 - \\cos kt}{k^2}$.\n' +
          '• Tử dạng hiệu lũy thừa: $\\frac{2s + 1}{(s^2 + s)^2} = \\frac{1}{s^2} - \\frac{1}{(s + 1)^2}$; $\\ \\frac{3s^2 + 3s + 1}{(s^2 + s)^3} = \\frac{1}{s^3} - \\frac{1}{(s + 1)^3}$.',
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
      'Dùng mẹo **Che tay** lấy ngay các hệ số của nghiệm đơn (và bậc cao nhất của nghiệm bội).',
      'Thay $s = 0$ hoặc $s = 1$ (hoặc đồng nhất hệ số) để tìm các hệ số còn lại.',
      'Gom bình phương $(s-a)^2 + b^2$ và kiểm tra kỹ phép chia $b$ trước $\\sin bt$ và chia $n!$ ở lũy thừa $(s-a)^{n+1}$.',
    ],
    traps:
      'Hai lỗi hay mất điểm nhất: (1) Quên chia lại $b$ trước hàm $\\sin bt$ ($\\mathcal{L}^{-1}\\{\\frac{3}{s^2+25}\\} = \\frac{3}{5}\\sin 5t$); (2) Quên chia $n!$ khi lấy ngược $\\frac{1}{(s-a)^{n+1}}$ (vd: $\\mathcal{L}^{-1}\\{\\frac{1}{(s+1)^3}\\} = \\frac{t^2}{2!}e^{-t}$, không phải $t^2 e^{-t}$!).',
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
      {
        title: 'Ví dụ 3 · Mẫu có nghiệm bội $(s - a)^2$',
        problem: 'Tính $\\mathcal{L}^{-1}\\left\\{\\frac{3s - 1}{(s - 1)^2(s + 1)}\\right\\}$.',
        steps: [
          'Đặt dạng tách đủ bậc: $\\frac{3s - 1}{(s - 1)^2(s + 1)} = \\frac{A}{s - 1} + \\frac{B}{(s - 1)^2} + \\frac{C}{s + 1}$.',
          'Che $(s + 1)$, thay $s = -1$: $C = \\frac{3(-1) - 1}{(-1 - 1)^2} = \\frac{-4}{4} = -1$.',
          'Che $(s - 1)^2$, thay $s = 1$: $B = \\frac{3(1) - 1}{1 + 1} = \\frac{2}{2} = 1$.',
          'Đồng nhất hệ số $s^2$ ở tử: $A + C = 0 \\Rightarrow A = -C = 1$.',
          'Lấy Laplace ngược từng mảnh: $\\frac{1}{s-1} + \\frac{1}{(s-1)^2} - \\frac{1}{s+1}$.',
        ],
        conclusion: '$f(t) = e^t + te^t - e^{-t}$.',
      },
    ],
    skippedNote: 'Đã bỏ Tích chập (Convolution) và Laplace ngược hàm $\\ln, \\arctan$ để tập trung mức 7.0 điểm.',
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
        title: 'Đề cương III.1.4d · Laplace ngược cơ bản',
        body: 'Tìm $\\mathcal{L}^{-1}\\left\\{\\frac{5 - 3s}{s^2 + 9}\\right\\}(t)$.',
        hint: 'Tách thành $\\frac{5}{3}\\cdot\\frac{3}{s^2+9} - 3\\cdot\\frac{s}{s^2+9}$.',
        sol:
          'Tách tuyến tính và cân bằng hệ số $k = 3$ cho hàm $\\sin 3t$:\n' +
          '$F(s) = \\frac{5}{s^2 + 3^2} - \\frac{3s}{s^2 + 3^2} = \\frac{5}{3}\\cdot\\frac{3}{s^2 + 3^2} - 3\\cdot\\frac{s}{s^2 + 3^2}$.\n' +
          'Áp dụng biến đổi Laplace ngược từng số hạng:\n' +
          '**Kết luận:** $f(t) = \\frac{5}{3}\\sin 3t - 3\\cos 3t$.',
      },
      {
        title: 'Đề cương III.1.4f · Tịnh tiến $t$',
        body: 'Tìm $\\mathcal{L}^{-1}\\left\\{2s^{-1} e^{-3s}\\right\\}(t)$.',
        hint: 'Nhớ $\\mathcal{L}\\{u(t-a)\\} = \\frac{e^{-as}}{s}$.',
        sol:
          'Viết lại: $F(s) = 2\\cdot e^{-3s}\\cdot\\frac{1}{s}$.\n' +
          'Áp dụng $\\mathcal{L}^{-1}\\left\\{\\frac{e^{-as}}{s}\\right\\} = u(t - a)$ với $a = 3$.\n' +
          '**Kết luận:** $f(t) = 2u(t - 3) = \\begin{cases} 0, & 0 \\le t < 3 \\\\ 2, & t \\ge 3 \\end{cases}$.',
      },
      {
        title: 'Đề cương III.3.3b · Tịnh tiến $s$',
        body: 'Tìm $\\mathcal{L}^{-1}\\left\\{\\frac{1}{s^2 + 4s + 4}\\right\\}(t)$.',
        hint: 'Viết mẫu thành $(s+2)^2$.',
        sol:
          'Gom hằng đẳng thức ở mẫu: $F(s) = \\frac{1}{(s + 2)^2}$.\n' +
          'Có $\\mathcal{L}^{-1}\\left\\{\\frac{1}{s^2}\\right\\} = t$. Áp dụng tịnh tiến $s \\to s + 2$ ($a = -2$):\n' +
          '**Kết luận:** $f(t) = t e^{-2t}$.',
      },
      {
        title: 'Đề cương III.3.3c · Gom bình phương',
        body: 'Tìm $\\mathcal{L}^{-1}\\left\\{\\frac{3s + 5}{s^2 - 6s + 25}\\right\\}(t)$.',
        hint: 'Mẫu là $(s-3)^2 + 4^2$; viết tử $3s + 5 = 3(s-3) + 14$.',
        sol:
          'Gom bình phương ở mẫu: $s^2 - 6s + 25 = (s - 3)^2 + 16 = (s - 3)^2 + 4^2$.\n' +
          'Tách tử theo $(s - 3)$: $3s + 5 = 3(s - 3) + 14$.\n' +
          'Do đó: $F(s) = 3\\cdot\\frac{s - 3}{(s - 3)^2 + 4^2} + \\frac{14}{4}\\cdot\\frac{4}{(s - 3)^2 + 4^2}$.\n' +
          'Áp dụng công thức $\\mathcal{L}^{-1}$ có tịnh tiến $e^{3t}$ (với $a = 3,\\ b = 4$):\n' +
          '**Kết luận:** $f(t) = e^{3t}\\left(3\\cos 4t + \\frac{7}{2}\\sin 4t\\right)$.',
      },
      {
        title: 'Đề cương III.3.4a · Che tay 3 nghiệm đơn',
        body: 'Tìm $\\mathcal{L}^{-1}\\left\\{\\frac{s^2 + 1}{s^3 - 2s^2 - 8s}\\right\\}(t)$.',
        hint: 'Phân tích mẫu $s(s-4)(s+2)$ rồi dùng Che tay tại $s = 0, 4, -2$.',
        sol:
          'Phân tích mẫu: $s^3 - 2s^2 - 8s = s(s^2 - 2s - 8) = s(s - 4)(s + 2)$.\n' +
          'Tách phân thức: $\\frac{s^2 + 1}{s(s - 4)(s + 2)} = \\frac{A}{s} + \\frac{B}{s - 4} + \\frac{C}{s + 2}$.\n' +
          'Dùng mẹo Che tay tìm từng hệ số:\n' +
          '• $A = \\left.\\frac{s^2 + 1}{(s - 4)(s + 2)}\\right|_{s=0} = \\frac{1}{(-4)(2)} = -\\frac{1}{8}$.\n' +
          '• $B = \\left.\\frac{s^2 + 1}{s(s + 2)}\\right|_{s=4} = \\frac{17}{4\\cdot 6} = \\frac{17}{24}$.\n' +
          '• $C = \\left.\\frac{s^2 + 1}{s(s - 4)}\\right|_{s=-2} = \\frac{5}{(-2)(-6)} = \\frac{5}{12}$.\n' +
          'Lấy biến đổi Laplace ngược từng phân thức:\n' +
          '**Kết luận:** $f(t) = -\\frac{1}{8} + \\frac{17}{24}e^{4t} + \\frac{5}{12}e^{-2t}$.',
      },
      {
        title: 'Đề cương III.3.6b · Che tay 2 nghiệm đơn',
        body: 'Tìm $\\mathcal{L}^{-1}\\left\\{\\frac{5 - 2s}{s^2 + 7s + 10}\\right\\}(t)$.',
        hint: 'Mẫu là $(s+2)(s+5)$, che tay tại $s = -2$ và $s = -5$.',
        sol:
          'Phân tích mẫu: $s^2 + 7s + 10 = (s + 2)(s + 5)$.\n' +
          'Tách phân thức: $\\frac{5 - 2s}{(s + 2)(s + 5)} = \\frac{A}{s + 2} + \\frac{B}{s + 5}$.\n' +
          'Dùng mẹo Che tay:\n' +
          '• $A = \\left.\\frac{5 - 2s}{s + 5}\\right|_{s=-2} = \\frac{5 + 4}{3} = 3$.\n' +
          '• $B = \\left.\\frac{5 - 2s}{s + 2}\\right|_{s=-5} = \\frac{5 + 10}{-3} = -5$.\n' +
          'Do đó $F(s) = \\frac{3}{s + 2} - \\frac{5}{s + 5}$. Lấy $\\mathcal{L}^{-1}$:\n' +
          '**Kết luận:** $f(t) = 3e^{-2t} - 5e^{-5t}$.',
      },
      {
        title: 'Đề cương III.3.6c · Nghiệm kép $s^2$',
        body: 'Tìm $\\mathcal{L}^{-1}\\left\\{\\frac{1}{s^3 - 5s^2}\\right\\}(t)$.',
        hint: 'Tách $\\frac{1}{s^2(s-5)} = \\frac{A}{s} + \\frac{B}{s^2} + \\frac{C}{s-5}$.',
        sol:
          'Phân tích mẫu: $s^3 - 5s^2 = s^2(s - 5)$.\n' +
          'Đặt dạng tách: $\\frac{1}{s^2(s - 5)} = \\frac{A}{s} + \\frac{B}{s^2} + \\frac{C}{s - 5}$.\n' +
          'Tìm hệ số:\n' +
          '• Che $(s - 5)$, thay $s = 5$: $C = \\frac{1}{5^2} = \\frac{1}{25}$.\n' +
          '• Che $s^2$, thay $s = 0$: $B = \\frac{1}{0 - 5} = -\\frac{1}{5}$.\n' +
          '• Quy đồng đồng nhất hệ số $s^2$: $0 = A + C \\Rightarrow A = -C = -\\frac{1}{25}$.\n' +
          'Do đó $F(s) = -\\frac{1}{25s} - \\frac{1}{5s^2} + \\frac{1}{25(s - 5)}$. Lấy $\\mathcal{L}^{-1}$:\n' +
          '**Kết luận:** $f(t) = -\\frac{1}{25} - \\frac{t}{5} + \\frac{1}{25}e^{5t}$.',
      },
      {
        title: 'Đề cương III.4.1a · Mẫu tích bậc 1 và bậc 2',
        body: 'Tìm $\\mathcal{L}^{-1}\\left\\{\\frac{2}{(s-1)(s^2+4)}\\right\\}(t)$.',
        hint: 'Đặt $\\frac{A}{s-1} + \\frac{Bs+C}{s^2+4}$, che tay lấy $A = \\frac{2}{5}$.',
        sol:
          'Đặt dạng tách: $\\frac{2}{(s - 1)(s^2 + 4)} = \\frac{A}{s - 1} + \\frac{Bs + C}{s^2 + 4}$.\n' +
          'Che $(s - 1)$, thay $s = 1$: $A = \\frac{2}{1^2 + 4} = \\frac{2}{5}$.\n' +
          'Quy đồng tử: $2 = \\frac{2}{5}(s^2 + 4) + (Bs + C)(s - 1)$.\n' +
          'Đồng nhất hệ số:\n' +
          '• Hệ số $s^2$: $0 = \\frac{2}{5} + B \\Rightarrow B = -\\frac{2}{5}$.\n' +
          '• Thay $s = 0$: $2 = \\frac{8}{5} - C \\Rightarrow C = -\\frac{2}{5}$.\n' +
          'Do đó: $F(s) = \\frac{2}{5}\\left(\\frac{1}{s - 1} - \\frac{s}{s^2 + 2^2} - \\frac{1}{2}\\cdot\\frac{2}{s^2 + 2^2}\\right)$. Lấy $\\mathcal{L}^{-1}$:\n' +
          '**Kết luận:** $f(t) = \\frac{2}{5}\\left(e^t - \\cos 2t - \\frac{1}{2}\\sin 2t\\right)$.',
      },
      {
        title: 'Đề cương III.4.1b · Phân thức tích bậc 1 và bậc 2',
        body: 'Tìm $\\mathcal{L}^{-1}\\left\\{\\frac{1}{s(s^2 + 4)}\\right\\}(t)$.',
        hint: 'Mẹo nhanh: $\\frac{1}{s(s^2 + 4)} = \\frac{1}{4}\\left(\\frac{1}{s} - \\frac{s}{s^2 + 4}\\right)$ (hoặc dùng tích phân $\\int_0^t \\frac{1}{2}\\sin 2\\tau\\,d\\tau$).',
        sol:
          '**Bước 1 (Tách phân thức):**\n' +
          '$$\\frac{1}{s(s^2 + 4)} = \\frac{1}{4}\\cdot\\frac{(s^2 + 4) - s^2}{s(s^2 + 4)} = \\frac{1}{4}\\left(\\frac{1}{s} - \\frac{s}{s^2 + 2^2}\\right).$$\n' +
          '**Bước 2 (Laplace ngược):**\n' +
          '**Kết luận:** $f(t) = \\frac{1 - \\cos 2t}{4}$.',
      },
      {
        title: 'Đề thi CK 2023.3 (Đ2) · Mẹo tách lũy thừa',
        body: 'Tìm $\\mathcal{L}^{-1}\\left\\{\\frac{3s^2 + 3s + 1}{(s^2 + s)^3}\\right\\}(t)$.',
        hint: 'Để ý tử số $3s^2 + 3s + 1 = (s + 1)^3 - s^3$!',
        sol:
          '**Bước 1 (Biến đổi tử số):** Viết $(s^2 + s)^3 = s^3(s + 1)^3$ và $(s + 1)^3 - s^3 = 3s^2 + 3s + 1$:\n' +
          '$$\\frac{3s^2 + 3s + 1}{s^3(s + 1)^3} = \\frac{(s + 1)^3 - s^3}{s^3(s + 1)^3} = \\frac{1}{s^3} - \\frac{1}{(s + 1)^3}.$$\n' +
          '**Bước 2 (Laplace ngược):** Dùng $\\mathcal{L}^{-1}\\left\\{\\frac{2!}{s^3}\\right\\} = t^2$ và tịnh tiến $s \\to s + 1$:\n' +
          '$$f(t) = \\frac{t^2}{2} - \\frac{t^2}{2}e^{-t} = \\frac{t^2}{2}(1 - e^{-t}).$$\n' +
          '**Kết luận:** $f(t) = \\frac{t^2}{2}(1 - e^{-t})$.',
      },
      {
        title: 'Đề thi CK 2023.2 (Đ8) · Gom bình phương',
        body: 'Tìm $\\mathcal{L}^{-1}\\left\\{\\frac{s + 2024}{s^2 - 2s + 2}\\right\\}(t)$.',
        hint: 'Gom mẫu $(s - 1)^2 + 1$, rồi tách tử số thành $(s - 1) + 2025$.',
        sol:
          '**Bước 1:** Gom bình phương mẫu số: $s^2 - 2s + 2 = (s - 1)^2 + 1$.\n' +
          '**Bước 2:** Tách tử theo $(s - 1)$:\n' +
          '$$\\frac{s + 2024}{(s - 1)^2 + 1} = \\frac{s - 1}{(s - 1)^2 + 1} + 2025\\cdot\\frac{1}{(s - 1)^2 + 1}.$$\n' +
          '**Bước 3 (Tịnh tiến $s \\to s - 1$):**\n' +
          '**Kết luận:** $f(t) = e^t(\\cos t + 2025\\sin t)$.',
      },
      {
        title: 'Đề thi CK 2017.2 (Đ1) · Nghiệm bội bậc 2',
        body: 'Tìm $\\mathcal{L}^{-1}\\left\\{\\frac{s}{(s - 2)^2(s + 1)}\\right\\}(t)$.',
        hint: 'Phân tích $\\frac{A}{s - 2} + \\frac{B}{(s - 2)^2} + \\frac{C}{s + 1}$. Che tay tìm $B$ và $C$ trước.',
        sol:
          '**Bước 1 (Phân tích phân thức):**\n' +
          '$$\\frac{s}{(s - 2)^2(s + 1)} = \\frac{A}{s - 2} + \\frac{B}{(s - 2)^2} + \\frac{C}{s + 1}.$$\n' +
          '• Che $(s + 1)$, thay $s = -1$: $C = \\frac{-1}{(-3)^2} = -\\frac{1}{9}$.\n' +
          '• Che $(s - 2)^2$, thay $s = 2$: $B = \\frac{2}{3}$.\n' +
          '• Hệ số $s^2$ ở tử: $A + C = 0 \\Rightarrow A = -C = \\frac{1}{9}$.\n' +
          '**Bước 2 (Laplace ngược):**\n' +
          '**Kết luận:** $f(t) = \\frac{1}{9}e^{2t} + \\frac{2}{3}te^{2t} - \\frac{1}{9}e^{-t}$.',
      },
      {
        title: 'Đề thi CK 2015.3 (Đ1) · Tịnh tiến $t$ (Heaviside)',
        body: 'Tìm $\\mathcal{L}^{-1}\\left\\{\\frac{e^{-2s}}{s^2 - 2s + 5}\\right\\}(t)$.',
        hint: 'Tìm gốc $g(t)$ của $\\frac{1}{(s - 1)^2 + 4}$, rồi áp dụng $\\mathcal{L}^{-1}\\{e^{-2s} G(s)\\} = u(t - 2)g(t - 2)$.',
        sol:
          '**Bước 1:** Đặt $G(s) = \\frac{1}{s^2 - 2s + 5} = \\frac{1}{2}\\cdot\\frac{2}{(s - 1)^2 + 2^2}$.\n' +
          'Tìm gốc: $g(t) = \\mathcal{L}^{-1}\\{G(s)\\} = \\frac{1}{2}e^t\\sin 2t$.\n' +
          '**Bước 2 (Định lý tịnh tiến $t$):** Nhân thêm $e^{-2s}$ tương ứng trễ $t \\to t - 2$ và nhân $u(t - 2)$:\n' +
          '**Kết luận:** $f(t) = \\frac{1}{2}u(t - 2)e^{t - 2}\\sin[2(t - 2)]$.',
      },
    ],
  },
  {
    id: 'c3-ode',
    chapter: 'Chương 3 · Laplace',
    short: '3.3 Giải PTVP & Hệ bằng Laplace',
    priority: 'core',
    tag: 'Chương 3 · 1.0–1.5đ chắc chắn',
    title: 'Giải PTVP & Hệ PTVP bằng biến đổi Laplace',
    intuition:
      'Laplace biến phép đạo hàm khó chịu thành phép nhân với $s$: từ một phương trình vi phân, ta chỉ cần giải phương trình đại số tìm $X(s)$ rồi tra ngược lại là ra luôn nghiệm riêng (không cần tìm $C_1, C_2$!).',
    signs: "Đề cho PTVP cấp 1–3 hệ số hằng kèm điều kiện đầu $x(0), x'(0), \\dots$, hoặc hệ 2 PTVP tuyến tính kèm điều kiện đầu $x(0), y(0)$, và yêu cầu giải bằng Laplace.",
    decisionGuide: [
      {
        cue: '1 PTVP cấp 1–3, vế phải sơ cấp ($1, t, e^{at}, \\sin kt, \\cos kt$)',
        action: 'Lấy $\\mathcal{L}$ cả 2 vế, thay đúng ĐK đầu, rút $X(s)$ rồi tách phân thức (mục 3.2).',
      },
      {
        cue: '1 PTVP cấp 2–3, vế phải là **hàm nhánh từng khúc**',
        action: 'Viết $f(t)$ qua Heaviside $u(t - a)$ (mục 3.1), **giữ nguyên $e^{-as}$ ở ngoài** khi tách phân thức rồi mới dịch $t \\to t - a$.',
      },
      {
        cue: '**Hệ 2 PTVP** theo $x(t), y(t)$ kèm ĐK đầu',
        action: 'Lấy $\\mathcal{L}$ cả 2 PT thành hệ đại số theo $X(s), Y(s)$, giải bằng **Cramer** rồi lấy $\\mathcal{L}^{-1}$.',
      },
    ],
    formulaItems: [
      {
        label: 'Sơ đồ 3 bước giải & Mẹo tách mẫu bậc 4',
        content:
          '$$\\text{PTVP} \\xrightarrow{\\mathcal{L}} \\text{PT đại số} \\xrightarrow{\\text{Rút } X(s)} X(s) = \\frac{P(s)}{Q(s)} \\xrightarrow{\\mathcal{L}^{-1}} x(t)$$\n' +
          'Mẹo tách nhanh khi vế phải $\\sin/\\cos$ hoặc hệ cấp 2 ($a \\ne b$):\n' +
          '$$\\frac{1}{(s^2 + a^2)(s^2 + b^2)} = \\frac{1}{b^2 - a^2}\\left(\\frac{1}{s^2 + a^2} - \\frac{1}{s^2 + b^2}\\right)$$',
      },
      {
        label: 'Công thức biến đổi đạo hàm (thay đúng điều kiện đầu)',
        content:
          "• $\\mathcal{L}\\{x'\\} = sX(s) - x(0)$\n" +
          "• $\\mathcal{L}\\{x''\\} = s^2 X(s) - sx(0) - x'(0)$\n" +
          "• $\\mathcal{L}\\{x'''\\} = s^3 X(s) - s^2 x(0) - sx'(0) - x''(0)$",
      },
      {
        label: 'Giải hệ 2 PTVP bằng Laplace (Cramer theo $X(s), Y(s)$)',
        content:
          'Biến đổi Laplace cả 2 phương trình về hệ đại số tuyến tính:\n' +
          '$$\\begin{cases} A(s)X + B(s)Y = P(s) \\\\ C(s)X + D(s)Y = Q(s) \\end{cases}$$\n' +
          'Tính định thức $\\Delta = AD - BC$, suy ra $X(s) = \\frac{PD - BQ}{\\Delta}$, $Y(s) = \\frac{AQ - PC}{\\Delta}$, tách phân thức rồi lấy $\\mathcal{L}^{-1}$.',
      },
    ],
    steps: [
      'Đặt $X(s) = \\mathcal{L}\\{x(t)\\}$, tác động $\\mathcal{L}$ vào cả 2 vế và thay điều kiện đầu.',
      'Gom tất cả số hạng có $X(s)$ sang vế trái, chuyển số hạng còn lại sang vế phải.',
      'Chia để rút $X(s) = \\frac{P(s)}{Q(s)}$ (với hệ 2 PT thì dùng định thức Cramer tìm $X(s), Y(s)$).',
      'Tách phân thức (dùng mẹo Che tay mục 3.2) rồi lấy $\\mathcal{L}^{-1}$ ra nghiệm $x(t)$ (và $y(t)$).',
    ],
    traps:
      "Cẩn thận 2 lỗi hay mất điểm nhất: (1) Sai dấu khi thay điều kiện đầu âm ($x'(0) = -3 \\Rightarrow -x'(0) = +3$); (2) Quên nhân hệ số trước $x''$ vào cả cụm điều kiện đầu ($4x'' \\to 4[s^2 X - sx(0) - x'(0)]$).",
    examples: [
      {
        title: 'Ví dụ 1 · PTVP cấp 2 thuần nhất (Ví dụ 3.7 - CLB HTHT)',
        problem: "Giải $x'' + 8x' + 15x = 0$, với $x(0) = 2,\\ x'(0) = -3$.",
        steps: [
          "Lấy Laplace hai vế: $[s^2 X - sx(0) - x'(0)] + 8[sX - x(0)] + 15X = 0$.",
          "Thay $x(0)=2, x'(0)=-3$ (chú ý dấu $-(-3) = +3$): $[s^2 X - 2s + 3] + 8[sX - 2] + 15X = 0$.",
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
      {
        title: 'Ví dụ 3 · Giải hệ PTVP bằng Laplace',
        problem: "Giải hệ $\\begin{cases} x' = y \\\\ y' = -x \\end{cases}$ với $x(0) = 1,\\ y(0) = 0$.",
        steps: [
          'Biến đổi Laplace hai phương trình: $\\begin{cases} sX - 1 = Y \\\\ sY = -X \\end{cases} \\iff \\begin{cases} sX - Y = 1 \\\\ X + sY = 0 \\end{cases}$.',
          'Tính định thức: $\\Delta = s\\cdot s - (-1)\\cdot 1 = s^2 + 1$.',
          'Áp dụng quy tắc Cramer: $X(s) = \\frac{1\\cdot s - (-1)\\cdot 0}{s^2 + 1} = \\frac{s}{s^2 + 1}$; $Y(s) = \\frac{s\\cdot 0 - 1\\cdot 1}{s^2 + 1} = \\frac{-1}{s^2 + 1}$.',
          'Lấy biến đổi Laplace ngược từng hàm.',
        ],
        conclusion: '$x(t) = \\cos t,\\ y(t) = -\\sin t$.',
      },
      {
        title: 'Ví dụ 4 · PTVP có vế phải hàm nhánh Heaviside',
        problem: "Giải $x'' + x = f(t)$, $x(0) = x'(0) = 0$, với $f(t) = \\begin{cases} 1, & 0 \\le t < 2 \\\\ 0, & t \\ge 2 \\end{cases}$.",
        steps: [
          'Biểu diễn vế phải qua Heaviside: $f(t) = 1 - u(t - 2) \\implies F(s) = \\frac{1 - e^{-2s}}{s}$.',
          'Lấy Laplace hai vế (ĐK đầu $0$): $(s^2 + 1)X(s) = \\frac{1 - e^{-2s}}{s} \\implies X(s) = (1 - e^{-2s})\\cdot\\frac{1}{s(s^2 + 1)}$.',
          'Đặt $G(s) = \\frac{1}{s(s^2 + 1)} = \\frac{1}{s} - \\frac{s}{s^2 + 1}$, lấy ngược được $g(t) = 1 - \\cos t$.',
          'Mở $(1 - e^{-2s})$: áp định lý tịnh tiến $t$ cho phần $-e^{-2s}G(s)$ (dịch $t \\to t - 2$).',
        ],
        conclusion: '$x(t) = (1 - \\cos t) - u(t - 2)[1 - \\cos(t - 2)]$.',
      },
    ],
    skippedNote: 'Đã bỏ dạng PTVP hệ số chứa $t$ ($\\mathcal{L}\\{tx^{(n)}\\}$ — mức 9–10 điểm).',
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
        title: 'Đề cương III.2.1a · Cấp 2 vế phải sin',
        body: "Giải $x'' + 4x = \\sin 3t$, $x(0) = x'(0) = 0$.",
        hint: 'Thu được $X(s) = \\frac{3}{(s^2+4)(s^2+9)}$, tách theo $u = s^2$: $\\frac{3}{5}\\left(\\frac{1}{s^2+4} - \\frac{1}{s^2+9}\\right)$.',
        sol:
          'Đặt $X(s) = \\mathcal{L}\\{x(t)\\}$. Lấy biến đổi Laplace hai vế:\n' +
          "$[s^2 X(s) - sx(0) - x'(0)] + 4X(s) = \\frac{3}{s^2 + 9}$.\n" +
          'Thay $x(0) = x\'(0) = 0$: $(s^2 + 4)X(s) = \\frac{3}{s^2 + 9} \\Rightarrow X(s) = \\frac{3}{(s^2 + 4)(s^2 + 9)}$.\n' +
          'Tách phân thức theo $s^2$: $\\frac{1}{(s^2+4)(s^2+9)} = \\frac{1}{5}\\left(\\frac{1}{s^2+4} - \\frac{1}{s^2+9}\\right)$.\n' +
          'Do đó: $X(s) = \\frac{3}{5}\\left(\\frac{1}{2}\\cdot\\frac{2}{s^2+2^2} - \\frac{1}{3}\\cdot\\frac{3}{s^2+3^2}\\right) = \\frac{3}{10}\\cdot\\frac{2}{s^2+4} - \\frac{1}{5}\\cdot\\frac{3}{s^2+9}$.\n' +
          'Lấy biến đổi Laplace ngược:\n' +
          '**Kết luận:** $x(t) = \\frac{3}{10}\\sin 2t - \\frac{1}{5}\\sin 3t$.',
      },
      {
        title: 'Đề cương III.2.1e · Cấp 2 vế phải hằng',
        body: "Giải $x'' + 4x' + 3x = 1$, $x(0) = x'(0) = 0$.",
        hint: 'Thu được $X(s) = \\frac{1}{s(s+1)(s+3)}$, dùng Che tay tại $s = 0, -1, -3$.',
        sol:
          'Đặt $X(s) = \\mathcal{L}\\{x(t)\\}$. Tác động $\\mathcal{L}$ hai vế và thay $x(0) = x\'(0) = 0$:\n' +
          '$(s^2 + 4s + 3)X(s) = \\frac{1}{s} \\Rightarrow X(s) = \\frac{1}{s(s + 1)(s + 3)}$.\n' +
          'Tách phân thức: $X(s) = \\frac{A}{s} + \\frac{B}{s + 1} + \\frac{C}{s + 3}$.\n' +
          'Dùng mẹo Che tay:\n' +
          '• $A = \\frac{1}{1\\cdot 3} = \\frac{1}{3}$; $\\ B = \\frac{1}{(-1)(2)} = -\\frac{1}{2}$; $\\ C = \\frac{1}{(-3)(-2)} = \\frac{1}{6}$.\n' +
          'Do đó: $X(s) = \\frac{1}{3s} - \\frac{1}{2(s + 1)} + \\frac{1}{6(s + 3)}$. Lấy $\\mathcal{L}^{-1}$:\n' +
          '**Kết luận:** $x(t) = \\frac{1}{3} - \\frac{1}{2}e^{-t} + \\frac{1}{6}e^{-3t}$.',
      },
      {
        title: 'Đề cương III.2.1f · Cấp 2 thuần nhất',
        body: "Giải $x'' - x' - 2x = 0$, $x(0) = 0,\\ x'(0) = 2$.",
        hint: 'Thu được $X(s) = \\frac{2}{(s-2)(s+1)}$.',
        sol:
          'Đặt $X(s) = \\mathcal{L}\\{x(t)\\}$. Tác động $\\mathcal{L}$ hai vế:\n' +
          "$[s^2 X - sx(0) - x'(0)] - [sX - x(0)] - 2X = 0$.\n" +
          "Thay $x(0) = 0,\\ x'(0) = 2$: $(s^2 - s - 2)X(s) - 2 = 0 \\Rightarrow X(s) = \\frac{2}{(s - 2)(s + 1)}$.\n" +
          'Tách phân thức (Che tay tại $s = 2$ và $s = -1$):\n' +
          '$A = \\frac{2}{2 + 1} = \\frac{2}{3}$; $\\ B = \\frac{2}{-1 - 2} = -\\frac{2}{3}$.\n' +
          'Do đó: $X(s) = \\frac{2}{3}\\left(\\frac{1}{s - 2} - \\frac{1}{s + 1}\\right)$. Lấy $\\mathcal{L}^{-1}$:\n' +
          '**Kết luận:** $x(t) = \\frac{2}{3}(e^{2t} - e^{-t})$.',
      },
      {
        title: 'Đề cương III.2.1h · Cấp 2 vế phải $t$',
        body: "Giải $x'' + 3x' + 2x = t$, $x(0) = 0,\\ x'(0) = 2$.",
        hint: 'Thu được $X(s) = \\frac{2s^2+1}{s^2(s+1)(s+2)}$.',
        sol:
          'Đặt $X(s) = \\mathcal{L}\\{x(t)\\}$. Tác động $\\mathcal{L}$ hai vế và thay $x(0) = 0,\\ x\'(0) = 2$:\n' +
          '$(s^2 + 3s + 2)X(s) - 2 = \\frac{1}{s^2} \\Rightarrow (s + 1)(s + 2)X(s) = 2 + \\frac{1}{s^2} = \\frac{2s^2 + 1}{s^2}$.\n' +
          'Do đó: $X(s) = \\frac{2s^2 + 1}{s^2(s + 1)(s + 2)} = \\frac{A}{s} + \\frac{B}{s^2} + \\frac{C}{s + 1} + \\frac{D}{s + 2}$.\n' +
          'Tìm hệ số:\n' +
          '• Che $s^2$, thay $s = 0$: $B = \\frac{1}{1\\cdot 2} = \\frac{1}{2}$.\n' +
          '• Che $(s+1)$, thay $s = -1$: $C = \\frac{2 + 1}{(-1)^2\\cdot 1} = 3$.\n' +
          '• Che $(s+2)$, thay $s = -2$: $D = \\frac{8 + 1}{(-2)^2(-1)} = -\\frac{9}{4}$.\n' +
          '• Đồng nhất hệ số $s^3$ ở tử: $A + C + D = 0 \\Rightarrow A = -3 + \\frac{9}{4} = -\\frac{3}{4}$.\n' +
          'Vậy $X(s) = -\\frac{3}{4s} + \\frac{1}{2s^2} + \\frac{3}{s + 1} - \\frac{9}{4(s + 2)}$. Lấy $\\mathcal{L}^{-1}$:\n' +
          '**Kết luận:** $x(t) = -\\frac{3}{4} + \\frac{t}{2} + 3e^{-t} - \\frac{9}{4}e^{-2t}$.',
      },
      {
        title: 'Đề cương III.3.5a · Cấp 2 vế phải hằng',
        body: "Giải $x'' - 6x' + 8x = 2$, $x(0) = x'(0) = 0$.",
        hint: 'Thu được $X(s) = \\frac{2}{s(s-2)(s-4)}$, Che tay tại $s = 0, 2, 4$.',
        sol:
          'Đặt $X(s) = \\mathcal{L}\\{x(t)\\}$. Tác động $\\mathcal{L}$ hai vế và thay $x(0) = x\'(0) = 0$:\n' +
          '$(s^2 - 6s + 8)X(s) = \\frac{2}{s} \\Rightarrow X(s) = \\frac{2}{s(s - 2)(s - 4)}$.\n' +
          'Tách phân thức: $X(s) = \\frac{A}{s} + \\frac{B}{s - 2} + \\frac{C}{s - 4}$.\n' +
          'Dùng mẹo Che tay:\n' +
          '• $A = \\frac{2}{(-2)(-4)} = \\frac{1}{4}$; $\\ B = \\frac{2}{2(-2)} = -\\frac{1}{2}$; $\\ C = \\frac{2}{4\\cdot 2} = \\frac{1}{4}$.\n' +
          'Do đó: $X(s) = \\frac{1}{4s} - \\frac{1}{2(s - 2)} + \\frac{1}{4(s - 4)}$. Lấy $\\mathcal{L}^{-1}$:\n' +
          '**Kết luận:** $x(t) = \\frac{1}{4} - \\frac{1}{2}e^{2t} + \\frac{1}{4}e^{4t}$.',
      },
      {
        title: 'Đề cương III.3.5b · Cấp 2 mẫu bậc 2 vô nghiệm',
        body: "Giải $x'' + 4x' + 8x = e^{-t}$, $x(0) = x'(0) = 0$.",
        hint: 'Thu được $X(s) = \\frac{1}{(s+1)[(s+2)^2+4]}$. Che tay lấy $A = \\frac{1}{5}$.',
        sol:
          'Đặt $X(s) = \\mathcal{L}\\{x(t)\\}$. Tác động $\\mathcal{L}$ hai vế và thay $x(0) = x\'(0) = 0$:\n' +
          '$(s^2 + 4s + 8)X(s) = \\frac{1}{s + 1} \\Rightarrow X(s) = \\frac{1}{(s + 1)(s^2 + 4s + 8)}$.\n' +
          'Đặt dạng tách: $X(s) = \\frac{A}{s + 1} + \\frac{Bs + C}{s^2 + 4s + 8}$.\n' +
          '• Che $(s + 1)$, thay $s = -1$: $A = \\frac{1}{1 - 4 + 8} = \\frac{1}{5}$.\n' +
          '• Quy đồng tử: $1 = \\frac{1}{5}(s^2 + 4s + 8) + (Bs + C)(s + 1)$.\n' +
          '• Hệ số $s^2$: $0 = \\frac{1}{5} + B \\Rightarrow B = -\\frac{1}{5}$. Thay $s = 0$: $1 = \\frac{8}{5} + C \\Rightarrow C = -\\frac{3}{5}$.\n' +
          'Gom bình phương mẫu $s^2 + 4s + 8 = (s + 2)^2 + 2^2$ và tách tử $-s - 3 = -(s + 2) - 1$:\n' +
          '$X(s) = \\frac{1}{5(s + 1)} - \\frac{1}{5}\\cdot\\frac{s + 2}{(s + 2)^2 + 2^2} - \\frac{1}{10}\\cdot\\frac{2}{(s + 2)^2 + 2^2}$. Lấy $\\mathcal{L}^{-1}$:\n' +
          '**Kết luận:** $x(t) = \\frac{1}{5}e^{-t} - \\frac{1}{5}e^{-2t}\\left(\\cos 2t + \\frac{1}{2}\\sin 2t\\right)$.',
      },
      {
        title: 'Đề cương III.4.9a · Hàm nhánh Heaviside',
        body: "Giải $x'' + 4x = f(t)$, $x(0) = x'(0) = 0$, với $f(t) = \\begin{cases} 1, & 0 \\le t < \\pi \\\\ 0, & t \\ge \\pi \\end{cases}$.",
        hint: 'Viết $f(t) = 1 - u(t-\\pi) \\Rightarrow F(s) = \\frac{1 - e^{-\\pi s}}{s}$.',
        sol:
          'Biểu diễn vế phải bằng hàm Heaviside: $f(t) = 1 - u(t - \\pi)$.\n' +
          'Lấy biến đổi Laplace hai vế (thay $x(0) = x\'(0) = 0$):\n' +
          '$(s^2 + 4)X(s) = \\frac{1 - e^{-\\pi s}}{s} \\Rightarrow X(s) = (1 - e^{-\\pi s})\\cdot\\frac{1}{s(s^2 + 4)}$.\n' +
          'Đặt $G(s) = \\frac{1}{s(s^2 + 4)} = \\frac{1}{4}\\left(\\frac{1}{s} - \\frac{s}{s^2 + 2^2}\\right)$.\n' +
          'Suy ra gốc $g(t) = \\mathcal{L}^{-1}\\{G(s)\\} = \\frac{1}{4}(1 - \\cos 2t)$.\n' +
          'Áp dụng định lý tịnh tiến $t$ (lưu ý $\\cos[2(t - \\pi)] = \\cos(2t - 2\\pi) = \\cos 2t$):\n' +
          '$x(t) = g(t) - u(t - \\pi)g(t - \\pi) = \\frac{1}{4}(1 - \\cos 2t) - \\frac{1}{4}u(t - \\pi)(1 - \\cos 2t)$.\n' +
          '**Kết luận:** $x(t) = \\frac{1}{4}(1 - \\cos 2t)[1 - u(t - \\pi)] = \\begin{cases} \\frac{1}{4}(1 - \\cos 2t), & 0 \\le t < \\pi \\\\ 0, & t \\ge \\pi \\end{cases}$.',
      },
      {
        title: 'Đề cương III.2.2c · Hệ PTVP cấp 1 bằng Laplace',
        body: 'Dùng Laplace giải hệ $\\begin{cases} x\' = 2x + y \\\\ y\' = 6x + 3y \\end{cases}$ với $x(0) = 1,\\ y(0) = -2$.',
        hint: 'Biến đổi hệ đại số theo $X(s), Y(s)$ rồi rút gọn — kết quả là nghiệm dừng cực đẹp!',
        sol:
          '**Bước 1 (Biến đổi Laplace):** Đặt $X = \\mathcal{L}\\{x\\}, Y = \\mathcal{L}\\{y\\}$. Hệ trở thành:\n' +
          '$$\\begin{cases} (s - 2)X - Y = 1 \\\\ -6X + (s - 3)Y = -2 \\end{cases}.$$\n' +
          '**Bước 2 (Giải bằng Cramer):** Định thức $\\Delta = (s - 2)(s - 3) - 6 = s^2 - 5s = s(s - 5)$.\n' +
          '• $X(s) = \\frac{(s - 3) - 2}{s(s - 5)} = \\frac{s - 5}{s(s - 5)} = \\frac{1}{s} \\Rightarrow x(t) = 1$.\n' +
          '• $Y(s) = \\frac{-2(s - 2) + 6}{s(s - 5)} = \\frac{-2(s - 5)}{s(s - 5)} = -\\frac{2}{s} \\Rightarrow y(t) = -2$.\n' +
          '**Kết luận:** $x(t) = 1,\\ y(t) = -2$ ($\\forall t \\ge 0$).',
      },
      {
        title: 'Đề thi CK 2023.2 (Đ3) · Cấp 3 với Heaviside',
        body: "Dùng Laplace giải $y''' - 3y'' + 3y' - y = f(t)$, $y(0) = y'(0) = y''(0) = 0$, với $f(t) = \\begin{cases} 0, & 0 \\le t < 2 \\\\ (t - 2)e^t, & t \\ge 2 \\end{cases}$.",
        hint: 'Viết $f(t) = e^2 u(t - 2)(t - 2)e^{t - 2}$ rồi dùng tịnh tiến $t$ và $s$.',
        sol:
          '**Bước 1 (Biến đổi vế phải):** Tách $e^t = e^2 e^{t - 2}$:\n' +
          '$$f(t) = e^2 u(t - 2)(t - 2)e^{t - 2} \\Rightarrow F(s) = e^2 e^{-2s} \\cdot \\frac{1}{(s - 1)^2}.$$\n' +
          '**Bước 2 (Tìm $Y(s)$):** Vì mọi điều kiện đầu bằng $0$ và $s^3 - 3s^2 + 3s - 1 = (s - 1)^3$:\n' +
          '$$(s - 1)^3 Y(s) = \\frac{e^2 e^{-2s}}{(s - 1)^2} \\Rightarrow Y(s) = e^2 e^{-2s} \\cdot \\frac{1}{(s - 1)^5}.$$\n' +
          '**Bước 3 (Laplace ngược):** Vì $\\mathcal{L}^{-1}\\left\\{\\frac{1}{(s - 1)^5}\\right\\} = \\frac{t^4}{4!}e^t$, áp dụng định lý tịnh tiến $t$:\n' +
          '$$y(t) = e^2 u(t - 2)\\frac{(t - 2)^4}{24}e^{t - 2} = u(t - 2)\\frac{(t - 2)^4 e^t}{24}.$$\n' +
          '**Kết luận:** $y(t) = \\begin{cases} 0, & 0 \\le t < 2 \\\\ \\frac{(t - 2)^4 e^t}{24}, & t \\ge 2 \\end{cases}$.',
      },
      {
        title: 'Đề thi CK 2022.2 (Đ5) · Cấp 3 nghiệm bội ba',
        body: "Dùng Laplace giải $y''' + 6y'' + 12y' + 8y = 0$, với $y(0) = 0,\\ y'(0) = 1,\\ y''(0) = 0$.",
        hint: 'Mẫu số là $(s + 2)^3$, tách tử $s + 6 = (s + 2) + 4$ để lấy ngược ngay!',
        sol:
          '**Bước 1 (Biến đổi Laplace):** Thay $y(0) = 0, y\'(0) = 1, y\'\'(0) = 0$:\n' +
          '$$(s^3 Y - s) + 6(s^2 Y - 1) + 12sY + 8Y = 0 \\iff (s + 2)^3 Y(s) = s + 6.$$\n' +
          '**Bước 2 (Tách phân thức):**\n' +
          '$$Y(s) = \\frac{(s + 2) + 4}{(s + 2)^3} = \\frac{1}{(s + 2)^2} + 4\\cdot\\frac{1}{(s + 2)^3}.$$\n' +
          '**Bước 3 (Laplace ngược):**\n' +
          '**Kết luận:** $y(t) = (t + 2t^2)e^{-2t}$.',
      },
      {
        title: 'Đề thi CK 2021.2 (Đ5) · Hệ PTVP cấp 2 bằng Laplace',
        body: "Dùng Laplace giải hệ $\\begin{cases} x'' = -3x + 2y \\\\ y'' = x - 2y \\end{cases}$ với $x(0) = y(0) = 0,\\ x'(0) = 2,\\ y'(0) = 1$.",
        hint: 'Định thức $\\Delta = (s^2 + 3)(s^2 + 2) - 2 = (s^2 + 1)(s^2 + 4)$.',
        sol:
          '**Bước 1 (Biến đổi Laplace):**\n' +
          '$$\\begin{cases} (s^2 + 3)X - 2Y = 2 \\\\ -X + (s^2 + 2)Y = 1 \\end{cases}.$$\n' +
          '**Bước 2 (Cramer):** $\\Delta = (s^2 + 3)(s^2 + 2) - 2 = s^4 + 5s^2 + 4 = (s^2 + 1)(s^2 + 4)$.\n' +
          '• $X(s) = \\frac{2(s^2 + 2) + 2}{(s^2 + 1)(s^2 + 4)} = \\frac{2s^2 + 6}{(s^2 + 1)(s^2 + 4)} = \\frac{4/3}{s^2 + 1} + \\frac{2/3}{s^2 + 4}$.\n' +
          '• $Y(s) = \\frac{(s^2 + 3) + 2}{(s^2 + 1)(s^2 + 4)} = \\frac{s^2 + 5}{(s^2 + 1)(s^2 + 4)} = \\frac{4/3}{s^2 + 1} - \\frac{1/3}{s^2 + 4}$.\n' +
          '**Bước 3 (Laplace ngược):**\n' +
          '**Kết luận:** $x(t) = \\frac{4}{3}\\sin t + \\frac{1}{3}\\sin 2t,\\quad y(t) = \\frac{4}{3}\\sin t - \\frac{1}{6}\\sin 2t$.',
      },
      {
        title: 'Đề thi CK 2017.2 (Đ1) · Hệ PTVP không thuần nhất',
        body: "Dùng Laplace giải hệ $\\begin{cases} x' - 2y = 1 \\\\ y' + 2x = t \\end{cases}$ với $x(0) = y(0) = 0$.",
        hint: 'Định thức $\\Delta = s^2 + 4$, giải $X(s)$ và $Y(s)$ rồi tách phân thức đơn giản.',
        sol:
          '**Bước 1 (Biến đổi Laplace):**\n' +
          '$$\\begin{cases} sX - 2Y = \\frac{1}{s} \\\\ 2X + sY = \\frac{1}{s^2} \\end{cases}.$$\n' +
          '**Bước 2 (Cramer):** $\\Delta = s^2 + 4$.\n' +
          '• $X(s) = \\frac{1 + \\frac{2}{s^2}}{s^2 + 4} = \\frac{s^2 + 2}{s^2(s^2 + 4)} = \\frac{1}{2}\\left(\\frac{1}{s^2} + \\frac{1}{s^2 + 4}\\right) \\Rightarrow x(t) = \\frac{t}{2} + \\frac{\\sin 2t}{4}$.\n' +
          '• $Y(s) = \\frac{\\frac{1}{s} - \\frac{2}{s}}{s^2 + 4} = \\frac{-1}{s(s^2 + 4)} = \\frac{1}{4}\\left(\\frac{s}{s^2 + 4} - \\frac{1}{s}\\right) \\Rightarrow y(t) = \\frac{\\cos 2t - 1}{4}$.\n' +
          '**Kết luận:** $x(t) = \\frac{t}{2} + \\frac{\\sin 2t}{4},\\quad y(t) = \\frac{\\cos 2t - 1}{4}$.',
      },
    ],
  },
];
