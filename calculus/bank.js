const bank=[
 {
  "id": "1-1",
  "set": 1,
  "ch": 0,
  "page": "1",
  "part": "第 1 题",
  "point": "复合函数的拆分",
  "q": "拆分复合函数 $y=(3-2x)^{20}$。",
  "a": "u=3-2x,\\quad y=u^{20}",
  "steps": [
   "$\\text{令 }u=3-2x$",
   "$y=u^{20}$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "1-2",
  "set": 1,
  "ch": 0,
  "page": "1",
  "part": "第 2 题",
  "point": "三角函数的复合",
  "q": "拆分复合函数 $y=\\sin\\frac{x}{2}$。",
  "a": "u=\\frac{x}{2},\\quad y=\\sin u",
  "steps": [
   "$\\text{令 }u=\\frac{x}{2}$",
   "$y=\\sin u$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "1-3",
  "set": 1,
  "ch": 0,
  "page": "1",
  "part": "第 3 题",
  "point": "对数函数的复合",
  "q": "拆分复合函数 $y=\\ln(1-3x)$。",
  "a": "u=1-3x,\\quad y=\\ln u",
  "steps": [
   "$\\text{令 }u=1-3x\\quad(x<\\frac13)$",
   "$y=\\ln u$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "1-4",
  "set": 1,
  "ch": 0,
  "page": "1",
  "part": "第 4 题",
  "point": "指数函数的复合",
  "q": "拆分复合函数 $Q=\\frac1{e^p}$。",
  "a": "u=e^p,\\quad Q=\\frac{1}{u}",
  "steps": [
   "$\\text{令 }u=e^p$",
   "$Q=\\frac1u$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "1-5",
  "set": 1,
  "ch": 0,
  "page": "1",
  "part": "第 5 题",
  "point": "三角函数的复合",
  "q": "拆分复合函数 $y=\\tan(2-x)$。",
  "a": "u=2-x,\\quad y=\\tan u",
  "steps": [
   "$\\text{令 }u=2-x$",
   "$y=\\tan u$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "1-6",
  "set": 1,
  "ch": 0,
  "page": "1",
  "part": "第 6 题",
  "point": "多层复合函数",
  "q": "拆分复合函数 $y=\\sqrt{1+4\\sin x}$。",
  "a": "v=\\sin x,\\ u=1+4v,\\ y=\\sqrt u",
  "steps": [
   "$\\text{令 }v=\\sin x,\\quad u=1+4v$",
   "$y=\\sqrt u$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "1-7",
  "set": 1,
  "ch": 0,
  "page": "1",
  "part": "第 7 题",
  "point": "三角函数的幂",
  "q": "拆分复合函数 $y=\\cos^2(3x+1)$。",
  "a": "v=3x+1,\\ u=\\cos v,\\ y=u^2",
  "steps": [
   "$\\text{令 }v=3x+1,\\quad u=\\cos v$",
   "$y=u^2$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "1-8",
  "set": 1,
  "ch": 0,
  "page": "1",
  "part": "第 8 题",
  "point": "对数与幂的复合",
  "q": "拆分复合函数 $y=[\\ln(1-3x)]^5$。",
  "a": "v=1-3x,\\ u=\\ln v,\\ y=u^5",
  "steps": [
   "$\\text{令 }v=1-3x,\\quad u=\\ln v$",
   "$y=u^5$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "1-9",
  "set": 1,
  "ch": 0,
  "page": "2",
  "part": "第 1 题",
  "point": "左右极限",
  "q": "设 $f(x)=\\begin{cases}e^x&x<0\\\\1+x&x>0\\end{cases}$，判断 $x\\to0$ 时极限是否存在，并说明理由。",
  "a": "1",
  "steps": [
   "$\\lim_{x\\to0^-}f(x)=e^0=1$",
   "$\\lim_{x\\to0^+}f(x)=1+0=1$",
   "左右极限相等，故 $\\lim_{x\\to0}f(x)=1$。"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "1-10",
  "set": 1,
  "ch": 0,
  "page": "2",
  "part": "第 2 题",
  "point": "分段函数的极限",
  "q": "设 $f(x)=\\begin{cases}x&x<1\\\\2&x=1\\\\\\ln x&x>1\\end{cases}$，判断 $x\\to1$ 时极限是否存在，并说明理由。",
  "a": "\\text{不存在}",
  "steps": [
   "$\\lim_{x\\to1^-}f(x)=\\lim_{x\\to1^-}x=1$",
   "$\\lim_{x\\to1^+}f(x)=\\ln1=0$",
   "左右极限不相等，故 $\\lim_{x\\to1}f(x)$ 不存在。"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "1-11",
  "set": 1,
  "ch": 0,
  "page": "2",
  "part": "第 3 题",
  "point": "利用极限存在求参数",
  "q": "设 $f(x)=\\begin{cases}2+x&x<0\\\\a+e^x&x\\ge0\\end{cases}$，若 $x\\to0$ 时极限存在，求 $a$。",
  "a": "a=1",
  "steps": [
   "$\\lim_{x\\to0^-}f(x)=2,\\quad \\lim_{x\\to0^+}f(x)=a+1$",
   "由极限存在得 $a+1=2$，解得 $a=1$。"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "1-12",
  "set": 1,
  "ch": 0,
  "page": "2",
  "part": "第 4 题",
  "point": "无穷远处的极限",
  "q": "判断 $e^x$ 与 $e^{-x^2}$ 在 $x\\to\\infty$ 时是否存在极限（考虑正负两个方向）。",
  "a": "e^x:\\text{不存在},\\quad e^{-x^2}\\to0",
  "steps": [
   "$\\lim_{x\\to+\\infty}e^x=+\\infty,\\quad\\lim_{x\\to-\\infty}e^x=0$",
   "两方向极限不同，故 $e^x$ 的双向极限不存在。",
   "$x\\to\\pm\\infty\\Rightarrow -x^2\\to-\\infty$",
   "$\\therefore\\ \\lim_{x\\to\\infty}e^{-x^2}=0$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "2-1",
  "set": 2,
  "ch": 0,
  "page": "1",
  "part": "极限的计算 · 第 1 题",
  "point": "因式分解消去零因子",
  "q": "写出计算过程，求极限 $\\lim_{x\\to 2}\\frac{x^2-4}{x-2}$。",
  "a": "4",
  "steps": [
   "$x^2-4=(x-2)(x+2)$",
   "$\\text{原式}=\\lim_{x\\to2}(x+2)=4$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "2-2",
  "set": 2,
  "ch": 0,
  "page": "1",
  "part": "极限的计算 · 第 2 题",
  "point": "分母有理式分解",
  "q": "写出计算过程，求极限 $\\lim_{x\\to 5}\\frac{x-5}{x^2-25}$。",
  "a": "\\frac1{10}",
  "steps": [
   "$x^2-25=(x-5)(x+5)$",
   "$\\text{原式}=\\lim_{x\\to5}\\frac1{x+5}=\\frac1{10}$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "2-3",
  "set": 2,
  "ch": 0,
  "page": "1",
  "part": "极限的计算 · 第 3 题",
  "point": "平方差公式",
  "q": "写出计算过程，求极限 $\\lim_{x\\to 8}\\frac{x-8}{x^2-64}$。",
  "a": "\\frac1{16}",
  "steps": [
   "$x^2-64=(x-8)(x+8)$",
   "$\\text{原式}=\\lim_{x\\to8}\\frac1{x+8}=\\frac1{16}$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "2-4",
  "set": 2,
  "ch": 0,
  "page": "1",
  "part": "极限的计算 · 第 4 题",
  "point": "无穷大量之差",
  "q": "写出计算过程，求极限 $\\lim_{x\\to 2}\\left(\\frac1{x-2}-\\frac4{x^2-4}\\right)$。",
  "a": "\\frac14",
  "steps": [
   "$\\text{原式}=\\lim_{x\\to2}\\frac{x+2-4}{(x-2)(x+2)}$",
   "$=\\lim_{x\\to2}\\frac1{x+2}=\\frac14$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "2-5",
  "set": 2,
  "ch": 0,
  "page": "1",
  "part": "第一极限 · 第 1 题",
  "point": "第一个重要极限",
  "q": "求极限 $\\lim_{x\\to 0}\\frac{\\sin5x}{x}$。",
  "a": "5",
  "steps": [
   "$\\text{令 }t=5x,\\quad x\\to0\\Rightarrow t\\to0$",
   "$\\text{原式}=5\\lim_{t\\to0}\\frac{\\sin t}t=5$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "2-6",
  "set": 2,
  "ch": 0,
  "page": "1",
  "part": "第一极限 · 第 2 题",
  "point": "第一个重要极限",
  "q": "求极限 $\\lim_{x\\to 0}\\frac{3x}{\\sin2x}$。",
  "a": "\\frac32",
  "steps": [
   "$\\text{原式}=\\frac32\\lim_{x\\to0}\\frac{2x}{\\sin2x}$",
   "$=\\frac32\\cdot1=\\frac32$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "2-7",
  "set": 2,
  "ch": 0,
  "page": "1",
  "part": "第一极限 · 第 3 题",
  "point": "正切的等价无穷小",
  "q": "求极限 $\\lim_{x\\to 0}\\frac{\\tan3x}{x}$。",
  "a": "3",
  "steps": [
   "$\\text{原式}=3\\lim_{x\\to0}\\frac{\\sin3x}{3x}\\cdot\\frac1{\\cos3x}$",
   "$=3\\cdot1\\cdot1=3$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "2-8",
  "set": 2,
  "ch": 0,
  "page": "1",
  "part": "第一极限 · 第 4 题",
  "point": "无穷远处换元",
  "q": "求极限 $\\lim_{x\\to \\infty}x^2\\sin\\frac4{x^2}$。",
  "a": "4",
  "steps": [
   "$\\text{令 }t=\\frac4{x^2},\\quad x\\to\\infty\\Rightarrow t\\to0^+$",
   "$\\text{原式}=4\\lim_{t\\to0^+}\\frac{\\sin t}t=4$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "2-9",
  "set": 2,
  "ch": 0,
  "page": "2",
  "part": "一 · 第 1 题",
  "point": "第二个重要极限",
  "q": "求极限 $\\lim_{x\\to \\infty}\\left(1-\\frac2x\\right)^{\\normalsize\\textstyle \\frac{x}{4}-1}$。",
  "a": "e^{\\normalsize\\textstyle -\\frac{1}{2}}",
  "steps": [
   "设 $y$ 为极限号内的式子。$\\ln y=\\left(\\frac x4-1\\right)\\ln\\left(1-\\frac2x\\right)$",
   "$\\sim\\left(\\frac x4-1\\right)\\left(-\\frac2x\\right)\\to-\\frac12$",
   "$\\therefore\\ \\lim_{x\\to\\infty}y=e^{\\normalsize\\textstyle -\\frac12}$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "2-10",
  "set": 2,
  "ch": 0,
  "page": "2",
  "part": "一 · 第 2 题",
  "point": "第二个重要极限",
  "q": "求极限 $\\lim_{x\\to 0}(1+2x)^{\\normalsize\\textstyle \\frac{1}{x}+3}$。",
  "a": "e^2",
  "steps": [
   "设 $y$ 为极限号内的式子。$\\ln y=\\left(\\frac1x+3\\right)\\ln(1+2x)$",
   "$\\sim\\left(\\frac1x+3\\right)2x\\to2$",
   "$\\therefore\\ \\lim_{x\\to0}y=e^2$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "2-11",
  "set": 2,
  "ch": 0,
  "page": "2",
  "part": "一 · 第 3 题",
  "point": "分式底数的幂极限",
  "q": "求极限 $\\lim_{x\\to \\infty}\\left(\\frac{x+2}{x-1}\\right)^x$。",
  "a": "e^3",
  "steps": [
   "设 $y$ 为极限号内的式子。$\\ln y=x\\ln\\left(1+\\frac3{x-1}\\right)$",
   "$\\sim\\frac{3x}{x-1}\\to3$",
   "$\\therefore\\ \\lim_{x\\to\\infty}y=e^3$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "2-12",
  "set": 2,
  "ch": 0,
  "page": "2",
  "part": "一 · 第 4 题",
  "point": "分式底数的幂极限",
  "q": "求极限 $\\lim_{x\\to \\infty}\\left(\\frac{2x+1}{2x+3}\\right)^x$。",
  "a": "e^{-1}",
  "steps": [
   "设 $y$ 为极限号内的式子。$\\ln y=x\\ln\\left(1-\\frac2{2x+3}\\right)$",
   "$\\sim-\\frac{2x}{2x+3}\\to-1$",
   "$\\therefore\\ \\lim_{x\\to\\infty}y=e^{-1}$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "2-13",
  "set": 2,
  "ch": 0,
  "page": "2",
  "part": "一 · 第 5 题",
  "point": "第二个重要极限",
  "q": "求极限 $\\lim_{x\\to 0}\\left(\\frac{1+2x}{1-2x}\\right)^{\\normalsize\\textstyle \\frac{1}{x}}$。",
  "a": "e^4",
  "steps": [
   "设 $y$ 为极限号内的式子。$\\ln y=\\frac1x\\ln\\left(1+\\frac{4x}{1-2x}\\right)$",
   "$\\sim\\frac{4}{1-2x}\\to4$",
   "$\\therefore\\ \\lim_{x\\to0}y=e^4$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "2-14",
  "set": 2,
  "ch": 0,
  "page": "2",
  "part": "一 · 第 6 题",
  "point": "第二个重要极限",
  "q": "求极限 $\\lim_{x\\to 0}\\left(\\frac{2+x}{2-x}\\right)^{\\normalsize\\textstyle \\frac{1}{x}}$。",
  "a": "e",
  "steps": [
   "设 $y$ 为极限号内的式子。$\\ln y=\\frac1x\\ln\\left(1+\\frac{2x}{2-x}\\right)$",
   "$\\sim\\frac2{2-x}\\to1$",
   "$\\therefore\\ \\lim_{x\\to0}y=e$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "2-15",
  "set": 2,
  "ch": 0,
  "page": "2",
  "part": "第二大题",
  "point": "幂极限反求参数",
  "q": "已知 $\\lim_{x\\to0}(1+kx)^{\\normalsize\\textstyle \\frac{3}{x}}=e^{-6}$，求 $k$。",
  "a": "k=-2",
  "steps": [
   "等式两边取对数，得 $\\lim_{x\\to0}\\frac{3\\ln(1+kx)}x=-6$。",
   "$\\lim_{x\\to0}\\frac{3\\ln(1+kx)}x\\overset{\\text{洛}}{=}\\lim_{x\\to0}\\frac{3k}{1+kx}=3k$",
   "$3k=-6\\Rightarrow k=-2$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "3-1",
  "set": 3,
  "ch": 0,
  "page": "1",
  "part": "第 1 题",
  "point": "对数与正弦的等价替换",
  "q": "用等价无穷小代换求极限 $\\lim_{x\\to 0}\\frac{\\ln(1+x^2)}{x\\sin2x}$。",
  "a": "\\frac12",
  "steps": [
   "$\\ln(1+x^2)\\sim x^2,\\quad\\sin2x\\sim2x$",
   "$\\text{原式}=\\lim_{x\\to0}\\frac{x^2}{2x^2}=\\frac12$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "3-2",
  "set": 3,
  "ch": 0,
  "page": "1",
  "part": "第 2 题",
  "point": "指数与正切的等价替换",
  "q": "用等价无穷小代换求极限 $\\lim_{x\\to 0}\\frac{1-e^{x^2}}{x\\tan3x}$。",
  "a": "-\\frac13",
  "steps": [
   "$1-e^{x^2}\\sim-x^2,\\quad\\tan3x\\sim3x$",
   "$\\text{原式}=\\lim_{x\\to0}\\frac{-x^2}{3x^2}=-\\frac13$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "3-3",
  "set": 3,
  "ch": 0,
  "page": "1",
  "part": "第 3 题",
  "point": "余弦差的等价替换",
  "q": "用等价无穷小代换求极限 $\\lim_{x\\to 0}\\frac{x\\ln(1-5x)}{1-\\cos x}$。",
  "a": "-10",
  "steps": [
   "$\\ln(1-5x)\\sim-5x,\\quad1-\\cos x\\sim\\frac{x^2}2$",
   "$\\text{原式}=\\lim_{x\\to0}\\frac{-5x^2}{\\frac12x^2}=-10$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "3-4",
  "set": 3,
  "ch": 0,
  "page": "1",
  "part": "第 4 题",
  "point": "正弦的小量替换",
  "q": "用等价无穷小代换求极限 $\\lim_{x\\to \\infty}x^2\\sin\\frac3{x^3}$。",
  "a": "0",
  "steps": [
   "$x\\to\\infty,\\quad \\sin\\frac3{x^3}\\sim\\frac3{x^3}$",
   "$\\text{原式}=\\lim_{x\\to\\infty}\\frac3x=0$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "3-5",
  "set": 3,
  "ch": 0,
  "page": "1",
  "part": "第 5 题",
  "point": "非零点的等价替换",
  "q": "用等价无穷小代换求极限 $\\lim_{x\\to 5}\\frac{x-5}{\\sin(x^2-25)}$。",
  "a": "\\frac1{10}",
  "steps": [
   "$\\sin(x^2-25)\\sim(x-5)(x+5)$",
   "$\\text{原式}=\\lim_{x\\to5}\\frac1{x+5}=\\frac1{10}$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "3-6",
  "set": 3,
  "ch": 0,
  "page": "2",
  "part": "第 1 题",
  "point": "可去间断点",
  "q": "设 $f(x)=\\begin{cases}\\dfrac{x^2-4}{x-2}&x\\ne2\\\\3&x=2\\end{cases}$，讨论在 $x=2$ 处的连续性。",
  "a": "\\text{可去间断点}",
  "steps": [
   "$\\lim_{x\\to2}f(x)=\\lim_{x\\to2}(x+2)=4$",
   "因 $4\\ne f(2)=3$，故 $x=2$ 是可去间断点。"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "3-7",
  "set": 3,
  "ch": 0,
  "page": "2",
  "part": "第 2 题",
  "point": "连续条件求参数",
  "q": "设 $x\\ne0$ 时 $f(x)=\\frac{\\sin3x}{x}$，且 $f(0)=a$。求使其在零点连续的 $a$。",
  "a": "a=3",
  "steps": [
   "$\\lim_{x\\to0}f(x)=3\\lim_{x\\to0}\\frac{\\sin3x}{3x}=3$",
   "连续当且仅当 $a=f(0)=3$。"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "3-8",
  "set": 3,
  "ch": 0,
  "page": "2",
  "part": "第 3 题",
  "point": "分段函数连续",
  "q": "若 $f(x)=\\begin{cases}1+a&x<0\\\\b-2&x=0\\\\3x+2&x>0\\end{cases}$ 在实数轴上连续，求 $a,b$。",
  "a": "a=1,\\ b=4",
  "steps": [
   "$f(0^-)=1+a,\\quad f(0^+)=2$",
   "零点处连续要求 $1+a=b-2=2$。",
   "$\\therefore\\ a=1,\\quad b=4$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "3-9",
  "set": 3,
  "ch": 0,
  "page": "2",
  "part": "第 4 题",
  "point": "左右极限与连续性",
  "q": "设 $f(x)=\\begin{cases}\\dfrac{\\sin x}x+b&x<0\\\\a&x=0\\\\\\dfrac{\\tan x}x&x>0\\end{cases}$，求零点左右极限和连续条件。",
  "a": "f(0^-)=1+b,\\ f(0^+)=1;\\quad a=1,\\ b=0",
  "steps": [
   "$f(0^-)=\\lim_{x\\to0^-}\\frac{\\sin x}{x}+b=1+b$",
   "$f(0^+)=\\lim_{x\\to0^+}\\frac{\\sin x}{x\\cos x}=1$",
   "连续要求 $1+b=a=1$，故 $a=1,\\ b=0$。"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "4-1",
  "set": 4,
  "ch": 1,
  "page": "1",
  "part": "第 1 题",
  "point": "导数定义",
  "q": "已知 $f'(2)$ 存在，求 $\\lim_{x\\to2}\\frac{f(x)-f(2)}{x-2}$。",
  "a": "f'(2)",
  "steps": [
   "$h=x-2,\\quad x\\to2\\Rightarrow h\\to0$",
   "$\\text{原式}=\\lim_{h\\to0}\\frac{f(2+h)-f(2)}h=f'(2)$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "4-2",
  "set": 4,
  "ch": 1,
  "page": "1",
  "part": "第 2 题",
  "point": "差商的常数因子",
  "q": "已知 $f'(x_0)$ 存在，求 $\\lim_{x\\to x_0}\\frac{f(x)-f(x_0)}{2(x-x_0)}$。",
  "a": "\\frac12 f'(x_0)",
  "steps": [
   "$\\text{原式}=\\frac12\\lim_{x\\to x_0}\\frac{f(x)-f(x_0)}{x-x_0}$",
   "$=\\frac12f'(x_0)$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "4-3",
  "set": 4,
  "ch": 1,
  "page": "1",
  "part": "第 3 题",
  "point": "增量换元",
  "q": "已知 $f'(x_0)$ 存在，求 $\\lim_{h\\to0}\\frac{f(x_0+2h)-f(x_0)}h$。",
  "a": "2f'(x_0)",
  "steps": [
   "$\\text{令 }t=2h,\\quad h=\\frac t2$",
   "$\\text{原式}=2\\lim_{t\\to0}\\frac{f(x_0+t)-f(x_0)}t=2f'(x_0)$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "4-4",
  "set": 4,
  "ch": 1,
  "page": "1",
  "part": "第 4 题",
  "point": "负增量的差商",
  "q": "已知 $f'(x_0)$ 存在，求 $\\lim_{h\\to0}\\frac{f(x_0)-f(x_0-3h)}h$。",
  "a": "3f'(x_0)",
  "steps": [
   "$\\text{令 }t=-3h,\\quad h=-\\frac t3$",
   "$\\text{原式}=3\\lim_{t\\to0}\\frac{f(x_0+t)-f(x_0)}t=3f'(x_0)$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "4-5",
  "set": 4,
  "ch": 1,
  "page": "1",
  "part": "第 5 题",
  "point": "差商的符号",
  "q": "已知 $f'(x)$ 存在，求 $\\lim_{h\\to0}\\frac{f(x)-f(x+h)}{3h}$。",
  "a": "-\\frac13f'(x)",
  "steps": [
   "$\\text{原式}=-\\frac13\\lim_{h\\to0}\\frac{f(x+h)-f(x)}h$",
   "$=-\\frac13f'(x)$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "4-6",
  "set": 4,
  "ch": 1,
  "page": "2",
  "part": "第 1 题",
  "point": "和差求导",
  "q": "求函数 $y=\\sin x+e^x-x^4$ 的导数。",
  "a": "\\cos x+e^x-4x^3",
  "steps": [
   "$y'=(\\sin x)'+(e^x)'-(x^4)'$",
   "$=\\cos x+e^x-4x^3$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "4-7",
  "set": 4,
  "ch": 1,
  "page": "2",
  "part": "第 2 题",
  "point": "负指数求导",
  "q": "求函数 $y=5+3x^4-\\frac1x$ 的导数。",
  "a": "12x^3+\\frac1{x^2}",
  "steps": [
   "$y'=(5+3x^4-x^{-1})'$",
   "$=12x^3+x^{-2}=12x^3+\\frac1{x^2}$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "4-8",
  "set": 4,
  "ch": 1,
  "page": "2",
  "part": "第 3 题",
  "point": "乘积法则",
  "q": "求函数 $y=(x^4+5)e^x$ 的导数。",
  "a": "(4x^3+x^4+5)e^x",
  "steps": [
   "$y'=4x^3e^x+(x^4+5)e^x$",
   "$=(4x^3+x^4+5)e^x$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "4-9",
  "set": 4,
  "ch": 1,
  "page": "2",
  "part": "第 4 题",
  "point": "三因子乘积",
  "q": "求函数 $y=x^2\\ln x\\cos x$ 的导数。",
  "a": "(2x\\ln x+x)\\cos x-x^2\\ln x\\sin x",
  "steps": [
   "$(x^2\\ln x)'=2x\\ln x+x$",
   "$y'=(x^2\\ln x)'\\cos x-x^2\\ln x\\sin x$",
   "$=(2x\\ln x+x)\\cos x-x^2\\ln x\\sin x$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "4-10",
  "set": 4,
  "ch": 1,
  "page": "2",
  "part": "第 5 题",
  "point": "商法则",
  "q": "求函数 $y=\\frac{\\ln x}{x}$ 的导数。",
  "a": "\\frac{1-\\ln x}{x^2}",
  "steps": [
   "$y'=\\frac{\\frac1x\\cdot x-\\ln x}{x^2}$",
   "$=\\frac{1-\\ln x}{x^2}$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "4-11",
  "set": 4,
  "ch": 1,
  "page": "2",
  "part": "第 6 题",
  "point": "商法则",
  "q": "求函数 $y=\\frac{e^x}{2x+1}$ 的导数。",
  "a": "\\frac{(2x-1)e^x}{(2x+1)^2}",
  "steps": [
   "$y'=\\frac{e^x(2x+1)-2e^x}{(2x+1)^2}$",
   "$=\\frac{(2x-1)e^x}{(2x+1)^2}$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "4-12",
  "set": 4,
  "ch": 1,
  "page": "2",
  "part": "第 7 题",
  "point": "对数与商法则",
  "q": "求函数 $y=\\frac{1+\\ln x}{x^2}$ 的导数。",
  "a": "-\\frac{1+2\\ln x}{x^3}",
  "steps": [
   "$y'=\\frac{x^2\\cdot\\frac1x-2x(1+\\ln x)}{x^4}$",
   "$=\\frac{-x-2x\\ln x}{x^4}=-\\frac{1+2\\ln x}{x^3}$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "4-13",
  "set": 4,
  "ch": 1,
  "page": "2",
  "part": "第 8 题",
  "point": "商法则",
  "q": "求函数 $y=\\frac{\\cos x}{1+x^2}$ 的导数。",
  "a": "\\frac{-(1+x^2)\\sin x-2x\\cos x}{(1+x^2)^2}",
  "steps": [
   "$y'=\\frac{(\\cos x)'(1+x^2)-\\cos x\\,(1+x^2)'}{(1+x^2)^2}$",
   "$=\\frac{-(1+x^2)\\sin x-2x\\cos x}{(1+x^2)^2}$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "5-1",
  "set": 5,
  "ch": 1,
  "page": "1",
  "part": "一 · 第 1 题",
  "point": "链式法则",
  "q": "求函数 $y=\\ln^3 x$ 的导数。",
  "a": "\\frac{3\\ln^2x}{x}",
  "steps": [
   "$y'=3(\\ln x)^2(\\ln x)'$",
   "$=\\frac{3\\ln^2x}{x}$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "5-2",
  "set": 5,
  "ch": 1,
  "page": "1",
  "part": "一 · 第 2 题",
  "point": "复合幂函数",
  "q": "求函数 $y=(2x+1)^5$ 的导数。",
  "a": "10(2x+1)^4",
  "steps": [
   "$y'=5(2x+1)^4\\cdot2$",
   "$=10(2x+1)^4$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "5-3",
  "set": 5,
  "ch": 1,
  "page": "1",
  "part": "一 · 第 3 题",
  "point": "复合根式",
  "q": "求函数 $y=\\sqrt{3x-1}$ 的导数。",
  "a": "\\frac3{2\\sqrt{3x-1}}",
  "steps": [
   "$y'=\\frac12(3x-1)^{\\normalsize\\textstyle -\\frac12}\\cdot3$",
   "$=\\frac3{2\\sqrt{3x-1}}$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "5-4",
  "set": 5,
  "ch": 1,
  "page": "1",
  "part": "一 · 第 4 题",
  "point": "复合指数函数",
  "q": "求函数 $y=e^{(2x+1)^4}$ 的导数。",
  "a": "8(2x+1)^3 e^{(2x+1)^4}",
  "steps": [
   "$u=(2x+1)^4,\\quad u'=8(2x+1)^3$",
   "$y'=e^u u'=8(2x+1)^3 e^{(2x+1)^4}$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "5-5",
  "set": 5,
  "ch": 1,
  "page": "1",
  "part": "一 · 第 5 题",
  "point": "复合对数函数",
  "q": "求函数 $y=\\ln\\cos x$ 的导数。",
  "a": "-\\tan x",
  "steps": [
   "$y'=\\frac{(\\cos x)'}{\\cos x}$",
   "$=-\\frac{\\sin x}{\\cos x}=-\\tan x$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "5-6",
  "set": 5,
  "ch": 1,
  "page": "1",
  "part": "一 · 第 6 题",
  "point": "多层链式法则",
  "q": "求函数 $y=e^{\\sqrt{1-x^2}}$ 的导数。",
  "a": "-\\frac{xe^{\\sqrt{1-x^2}}}{\\sqrt{1-x^2}}",
  "steps": [
   "$u=\\sqrt{1-x^2},\\quad u'=\\frac{-2x}{2\\sqrt{1-x^2}}$",
   "$y'=e^u u'=-\\frac{xe^{\\sqrt{1-x^2}}}{\\sqrt{1-x^2}}$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "5-7",
  "set": 5,
  "ch": 1,
  "page": "1",
  "part": "一 · 第 7 题",
  "point": "乘积与链式法则",
  "q": "求函数 $y=e^{\\normalsize\\textstyle -\\frac{x}{2}}\\cos3x$ 的导数。",
  "a": "-e^{\\normalsize\\textstyle -\\frac{x}{2}}\\left(\\frac12\\cos3x+3\\sin3x\\right)",
  "steps": [
   "$y'=-\\frac12e^{\\normalsize\\textstyle -\\frac x2}\\cos3x-3e^{\\normalsize\\textstyle -\\frac x2}\\sin3x$",
   "$=-e^{\\normalsize\\textstyle -\\frac{x}{2}}\\left(\\frac12\\cos3x+3\\sin3x\\right)$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "5-8",
  "set": 5,
  "ch": 1,
  "page": "1",
  "part": "一 · 第 8 题",
  "point": "乘积与链式法则",
  "q": "求函数 $y=e^{-x}\\ln(2x+1)$ 的导数。",
  "a": "e^{-x}\\left(\\frac2{2x+1}-\\ln(2x+1)\\right)",
  "steps": [
   "$y'=-e^{-x}\\ln(2x+1)+e^{-x}\\frac2{2x+1}$",
   "$=e^{-x}\\left(\\frac2{2x+1}-\\ln(2x+1)\\right)$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "5-9",
  "set": 5,
  "ch": 1,
  "page": "1",
  "part": "二 · 第 1 题",
  "point": "收入变化率",
  "q": "收入函数为 $R=10Qe^{-2Q}$，求收入对销量的变化率。",
  "a": "R'=10e^{-2Q}(1-2Q)",
  "steps": [
   "$R'(Q)=10[e^{-2Q}+Q(-2)e^{-2Q}]$",
   "$=10e^{-2Q}(1-2Q)$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "5-10",
  "set": 5,
  "ch": 1,
  "page": "1",
  "part": "二 · 第 2 题",
  "point": "需求变化率",
  "q": "已知 $Q=100e^{-0.02p}$，求 $\\frac{dQ}{dp}$。",
  "a": "-2e^{-0.02p}",
  "steps": [
   "$\\frac{dQ}{dp}=100e^{-0.02p}(-0.02)$",
   "$=-2e^{-0.02p}$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "5-11",
  "set": 5,
  "ch": 1,
  "page": "2",
  "part": "第 1 题",
  "point": "隐函数求导",
  "q": "求方程 $x^2+y^2-xy=0$ 所确定的隐函数的导数 $\\frac{dy}{dx}$。",
  "a": "\\text{仅有孤立实点 }(0,0)\\text{，导数不存在}",
  "steps": [
   "$x^2-xy+y^2=\\left(x-\\frac y2\\right)^2+\\frac34y^2=0$",
   "实数解只有 $(0,0)$，在原点附近不能由该方程确定实值函数 $y=f(x)$。",
   "形式求导得 $2x+2yy'-y-xy'=0$，即 $(2y-x)y'=y-2x$。代入原点只得 $0=0$，不能求出导数。"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "5-12",
  "set": 5,
  "ch": 1,
  "page": "2",
  "part": "第 2 题",
  "point": "隐函数与对数",
  "q": "求方程 $y=\\cos x+\\ln y$ 所确定的隐函数的导数 $\\frac{dy}{dx}$。",
  "a": "\\frac{y\\sin x}{1-y}",
  "steps": [
   "$y'=-\\sin x+\\frac{y'}y$",
   "$(y-1)y'=-y\\sin x$",
   "$\\therefore\\ y'=\\frac{y\\sin x}{1-y}\\quad(y\\ne1)$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "5-13",
  "set": 5,
  "ch": 1,
  "page": "2",
  "part": "第 3 题",
  "point": "隐函数与乘积",
  "q": "求方程 $x^2-2xy+y^3+5x=0$ 所确定的隐函数的导数 $\\frac{dy}{dx}$。",
  "a": "\\frac{2y-2x-5}{3y^2-2x}",
  "steps": [
   "$2x-2(y+xy')+3y^2y'+5=0$",
   "$(3y^2-2x)y'=2y-2x-5$",
   "$\\therefore\\ y'=\\frac{2y-2x-5}{3y^2-2x}$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "5-14",
  "set": 5,
  "ch": 1,
  "page": "2",
  "part": "第 4 题",
  "point": "指数型隐函数",
  "q": "求方程 $xy=e^{x+y}$ 所确定的隐函数的导数 $\\frac{dy}{dx}$。",
  "a": "\\frac{e^{x+y}-y}{x-e^{x+y}}",
  "steps": [
   "$y+xy'=e^{x+y}(1+y')$",
   "$(x-e^{x+y})y'=e^{x+y}-y$",
   "$\\therefore\\ y'=\\frac{e^{x+y}-y}{x-e^{x+y}}$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "5-15",
  "set": 5,
  "ch": 1,
  "page": "2",
  "part": "第 5 题",
  "point": "对数型隐函数",
  "q": "求方程 $x+\\sin y=\\ln x-\\ln y$ 所确定的隐函数的导数 $\\frac{dy}{dx}$。",
  "a": "\\frac{y(1-x)}{x(1+y\\cos y)}",
  "steps": [
   "$1+y'\\cos y=\\frac1x-\\frac{y'}y$",
   "$\\left(\\cos y+\\frac1y\\right)y'=\\frac1x-1$",
   "$\\therefore\\ y'=\\frac{y(1-x)}{x(1+y\\cos y)}$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "6-1",
  "set": 6,
  "ch": 1,
  "page": "1",
  "part": "一 · 第 1 题",
  "point": "二阶导数",
  "q": "求 $y=xe^x$ 的二阶导数。",
  "a": "y''=(x+2)e^x",
  "steps": [
   "$y'=e^x+xe^x=(1+x)e^x$",
   "$y''=e^x+(1+x)e^x=(x+2)e^x$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "6-2",
  "set": 6,
  "ch": 1,
  "page": "1",
  "part": "一 · 第 2 题",
  "point": "二阶导数与点值",
  "q": "设 $y=\\ln(1+x^2)$，求 $y''$ 及 $y''(0)$。",
  "a": "y''=\\frac{2(1-x^2)}{(1+x^2)^2},\\quad y''(0)=2",
  "steps": [
   "$y'=\\frac{2x}{1+x^2}$",
   "$y''=\\frac{2(1+x^2)-4x^2}{(1+x^2)^2}=\\frac{2(1-x^2)}{(1+x^2)^2}$",
   "$y''(0)=2$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "6-3",
  "set": 6,
  "ch": 1,
  "page": "1",
  "part": "一 · 第 3 题",
  "point": "指数乘积的二阶导数",
  "q": "设 $R=pe^{-p}$，求 $\\frac{d^2R}{dp^2}$。",
  "a": "(p-2)e^{-p}",
  "steps": [
   "$R'=e^{-p}-pe^{-p}=(1-p)e^{-p}$",
   "$R''=-e^{-p}-(1-p)e^{-p}=(p-2)e^{-p}$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "6-4",
  "set": 6,
  "ch": 1,
  "page": "1",
  "part": "一 · 第 4 题",
  "point": "三角函数的二阶导数",
  "q": "已知 $y=e^{-t}\\sin t$，求 $y''$ 及 $y''(0)$。",
  "a": "y''=-2e^{-t}\\cos t,\\quad y''(0)=-2",
  "steps": [
   "$y'=e^{-t}(\\cos t-\\sin t)$",
   "$y''=e^{-t}[-\\cos t+\\sin t-\\sin t-\\cos t]$",
   "$=-2e^{-t}\\cos t,\\quad y''(0)=-2$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "6-5",
  "set": 6,
  "ch": 1,
  "page": "1",
  "part": "二 · 第 1 题",
  "point": "多项式的高阶导数",
  "q": "若 $f(x)=x^4-2x^3+x^2-6$，求四阶、五阶导数。",
  "a": "f^{(4)}=24,\\quad f^{(5)}=0",
  "steps": [
   "$f'(x)=4x^3-6x^2+2x$",
   "$f''(x)=12x^2-12x+2,\\quad f'''(x)=24x-12$",
   "$f^{(4)}(x)=24,\\quad f^{(5)}(x)=0$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "6-6",
  "set": 6,
  "ch": 1,
  "page": "1",
  "part": "二 · 第 2 题",
  "point": "导数阶数递推",
  "q": "已知 $f^{(n-2)}(x)=x^2\\ln x$，求 $f^{(n)}(x)$。",
  "a": "2\\ln x+3",
  "steps": [
   "$f^{(n-1)}(x)=(x^2\\ln x)'=2x\\ln x+x$",
   "$f^{(n)}(x)=2\\ln x+2+1=2\\ln x+3$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "6-7",
  "set": 6,
  "ch": 1,
  "page": "1",
  "part": "二 · 第 3 题",
  "point": "复合函数的二阶导数",
  "q": "已知 $y=e^{f(x)}$，且 $f$ 二阶可导，求 $y''$。",
  "a": "e^{f(x)}[(f'(x))^2+f''(x)]",
  "steps": [
   "$y'=e^{f(x)}f'(x)$",
   "$y''=e^{f(x)}f'(x)f'(x)+e^{f(x)}f''(x)$",
   "$=e^{f(x)}[(f'(x))^2+f''(x)]$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "6-8",
  "set": 6,
  "ch": 1,
  "page": "2",
  "part": "第 1 题",
  "point": "微分与乘积",
  "q": "求 $y=x^3\\ln x$ 的微分。",
  "a": "dy=x^2(3\\ln x+1)\\,dx",
  "steps": [
   "$y'=3x^2\\ln x+x^3\\cdot\\frac1x$",
   "$dy=x^2(3\\ln x+1)\\,dx$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "6-9",
  "set": 6,
  "ch": 1,
  "page": "2",
  "part": "第 2 题",
  "point": "微分与商",
  "q": "求 $y=\\frac{e^x}x$ 的微分。",
  "a": "dy=\\frac{(x-1)e^x}{x^2}\\,dx",
  "steps": [
   "$y'=\\frac{xe^x-e^x}{x^2}$",
   "$dy=\\frac{(x-1)e^x}{x^2}\\,dx$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "6-10",
  "set": 6,
  "ch": 1,
  "page": "2",
  "part": "第 3 题",
  "point": "对数微分",
  "q": "求 $y=\\ln(2x+1)$ 的微分。",
  "a": "dy=\\frac2{2x+1}\\,dx",
  "steps": [
   "$y'=\\frac{(2x+1)'}{2x+1}=\\frac2{2x+1}$",
   "$dy=\\frac2{2x+1}\\,dx$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "6-11",
  "set": 6,
  "ch": 1,
  "page": "2",
  "part": "第 4 题",
  "point": "复合函数微分",
  "q": "求 $y=\\sin\\sqrt{\\sin x}$ 的微分。",
  "a": "dy=\\frac{\\cos\\sqrt{\\sin x}\\cos x}{2\\sqrt{\\sin x}}\\,dx",
  "steps": [
   "$(\\sqrt{\\sin x})'=\\frac{\\cos x}{2\\sqrt{\\sin x}}$",
   "$dy=\\cos\\sqrt{\\sin x}\\cdot\\frac{\\cos x}{2\\sqrt{\\sin x}}\\,dx$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "6-12",
  "set": 6,
  "ch": 1,
  "page": "2",
  "part": "第 5 题",
  "point": "乘积的微分",
  "q": "求 $y=x^2\\ln(3-x)$ 的微分。",
  "a": "dy=(2x\\ln(3-x)-\\frac{x^2}{3-x})\\,dx",
  "steps": [
   "$y'=2x\\ln(3-x)+x^2\\cdot\\frac{-1}{3-x}$",
   "$dy=(2x\\ln(3-x)-\\frac{x^2}{3-x})\\,dx$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "6-13",
  "set": 6,
  "ch": 1,
  "page": "2",
  "part": "第 6 题",
  "point": "经济函数的微分",
  "q": "设 $R=pe^{-3p}$，求 $dR$。",
  "a": "dR=(1-3p)e^{-3p}\\,dp",
  "steps": [
   "$R'=e^{-3p}-3pe^{-3p}$",
   "$dR=(1-3p)e^{-3p}\\,dp$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "7-1",
  "set": 7,
  "ch": 2,
  "page": "1",
  "part": "第 1 题",
  "point": "洛必达法则",
  "q": "用洛必达法则求极限 $\\lim_{x\\to 1}\\frac{x^6-1}{x^2-1}$。",
  "a": "3",
  "steps": [
   "$\\text{原式}\\overset{\\text{洛}}{=}\\lim_{x\\to1}\\frac{6x^5}{2x}$",
   "$=\\lim_{x\\to1}3x^4=3$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "7-2",
  "set": 7,
  "ch": 2,
  "page": "1",
  "part": "第 2 题",
  "point": "无穷比无穷",
  "q": "用洛必达法则求极限 $\\lim_{x\\to +\\infty}\\frac{x^2+1}{e^x}$。",
  "a": "0",
  "steps": [
   "$\\text{原式}\\overset{\\text{洛}}{=}\\lim_{x\\to+\\infty}\\frac{2x}{e^x}$",
   "$\\overset{\\text{洛}}{=}\\lim_{x\\to+\\infty}\\frac2{e^x}=0$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "7-3",
  "set": 7,
  "ch": 2,
  "page": "1",
  "part": "第 3 题",
  "point": "连续使用洛必达法则",
  "q": "用洛必达法则求极限 $\\lim_{x\\to 1}\\frac{x^3-3x+2}{x^3-x^2-x+1}$。",
  "a": "\\frac32",
  "steps": [
   "$\\text{原式}\\overset{\\text{洛}}{=}\\lim_{x\\to1}\\frac{3x^2-3}{3x^2-2x-1}$",
   "$\\overset{\\text{洛}}{=}\\lim_{x\\to1}\\frac{6x}{6x-2}=\\frac64=\\frac32$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "7-4",
  "set": 7,
  "ch": 2,
  "page": "1",
  "part": "第 4 题",
  "point": "对数极限",
  "q": "用洛必达法则求极限 $\\lim_{x\\to 1}\\frac{\\ln x}{x-1}$。",
  "a": "1",
  "steps": [
   "分子和分母都趋于零，可用洛必达法则。",
   "$\\text{原式}\\overset{\\text{洛}}{=}\\lim_{x\\to1}\\frac{1}{x}=1$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "7-5",
  "set": 7,
  "ch": 2,
  "page": "1",
  "part": "第 5 题",
  "point": "复合对数极限",
  "q": "用洛必达法则求极限 $\\lim_{x\\to 0}\\frac{\\ln(1+5x)}{2x}$。",
  "a": "\\frac52",
  "steps": [
   "分子和分母都趋于零，可用洛必达法则。",
   "$\\text{原式}\\overset{\\text{洛}}{=}\\lim_{x\\to0}\\frac{5}{2(1+5x)}=\\frac52$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "7-6",
  "set": 7,
  "ch": 2,
  "page": "1",
  "part": "第 6 题",
  "point": "高阶无穷小之比",
  "q": "用洛必达法则求极限 $\\lim_{x\\to 0}\\frac{e^x-x-1}{x^2}$。",
  "a": "\\frac12",
  "steps": [
   "$\\text{原式}\\overset{\\text{洛}}{=}\\lim_{x\\to0}\\frac{e^x-1}{2x}$",
   "$\\overset{\\text{洛}}{=}\\lim_{x\\to0}\\frac{e^x}2=\\frac12$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "7-7",
  "set": 7,
  "ch": 2,
  "page": "1",
  "part": "第 7 题",
  "point": "连续使用洛必达法则",
  "q": "用洛必达法则求极限 $\\lim_{x\\to 0}\\frac{e^x-e^{-x}-2x}{x^2}$。",
  "a": "0",
  "steps": [
   "$\\text{原式}\\overset{\\text{洛}}{=}\\lim_{x\\to0}\\frac{e^x+e^{-x}-2}{2x}$",
   "$\\overset{\\text{洛}}{=}\\lim_{x\\to0}\\frac{e^x-e^{-x}}2=0$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "7-8",
  "set": 7,
  "ch": 2,
  "page": "1",
  "part": "第 8 题",
  "point": "含参数的极限",
  "q": "用洛必达法则求极限 $\\lim_{x\\to a}\\frac{\\sin x-\\sin a}{x-a}$。",
  "a": "\\cos a",
  "steps": [
   "$\\text{原式}\\overset{\\text{洛}}{=}\\lim_{x\\to a}\\frac{\\cos x}{1}$",
   "$=\\cos a$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "7-9",
  "set": 7,
  "ch": 2,
  "page": "2",
  "part": "第 9 题",
  "point": "指数与正弦极限",
  "q": "用洛必达法则求极限 $\\lim_{x\\to 0}\\frac{e^x-e^{-x}}{\\sin x}$。",
  "a": "2",
  "steps": [
   "$\\text{原式}\\overset{\\text{洛}}{=}\\lim_{x\\to0}\\frac{e^x+e^{-x}}{\\cos x}$",
   "$=\\frac{1+1}{1}=2$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "7-10",
  "set": 7,
  "ch": 2,
  "page": "2",
  "part": "第 10 题",
  "point": "无穷减无穷",
  "q": "用洛必达法则求极限 $\\lim_{x\\to 0}\\left(\\frac1{e^x-1}-\\frac1x\\right)$。",
  "a": "-\\frac12",
  "steps": [
   "$\\text{原式}=\\lim_{x\\to0}\\frac{x-e^x+1}{x(e^x-1)}$",
   "$\\overset{\\text{洛}}{=}\\lim_{x\\to0}\\frac{1-e^x}{e^x-1+xe^x}$",
   "$\\overset{\\text{洛}}{=}\\lim_{x\\to0}\\frac{-e^x}{(2+x)e^x}=-\\frac12$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "7-11",
  "set": 7,
  "ch": 2,
  "page": "2",
  "part": "第 11 题",
  "point": "复合函数极限",
  "q": "用洛必达法则求极限 $\\lim_{x\\to 0}\\frac{e^x+\\sin x-1}{\\ln(1+x)}$。",
  "a": "2",
  "steps": [
   "$\\text{原式}\\overset{\\text{洛}}{=}\\lim_{x\\to0}\\frac{e^x+\\cos x}{\\frac1{1+x}}$",
   "$=\\lim_{x\\to0}(1+x)(e^x+\\cos x)=2$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "8-1",
  "set": 8,
  "ch": 2,
  "page": "1",
  "part": "第 1 题",
  "point": "单调区间与极值",
  "q": "求 $y=x^3-3x$ 的单调区间与极值。",
  "a": "y_{\\max,\\text{局部}}=2,\\quad y_{\\min,\\text{局部}}=-2",
  "steps": [
   "$y'=3x^2-3=3(x-1)(x+1)$",
   "当 $x<-1$ 或 $x>1$ 时，$y'>0$，故在 $(-\\infty,-1)$ 和 $(1,+\\infty)$ 上递增。",
   "当 $-1<x<1$ 时，$y'<0$，故在 $(-1,1)$ 上递减。",
   "导数先由正变负，再由负变正，故极大值为 $y(-1)=2$，极小值为 $y(1)=-2$。"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "8-2",
  "set": 8,
  "ch": 2,
  "page": "1",
  "part": "第 2 题",
  "point": "定义域与极值",
  "q": "求 $y=x-\\ln(1+x)$ 的单调区间与极值。",
  "a": "y_{\\min}=0,\\quad x=0",
  "steps": [
   "$x>-1,\\quad y'=1-\\frac1{1+x}=\\frac{x}{1+x}$",
   "在 $(-1,0)$ 上 $y'<0$，函数递减。在 $(0,+\\infty)$ 上 $y'>0$，函数递增。",
   "故 $y(0)=0$ 为极小值，无极大值。"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "8-3",
  "set": 8,
  "ch": 2,
  "page": "1",
  "part": "第 3 题",
  "point": "驻点与导数变号",
  "q": "求 $y=3x^4-8x^3+6x^2+1$ 的单调区间与极值。",
  "a": "y_{\\min}=1,\\quad x=0",
  "steps": [
   "$y'=12x^3-24x^2+12x=12x(x-1)^2$",
   "在 $(-\\infty,0)$ 上导数为负，函数递减。在 $(0,+\\infty)$ 上导数非负且仅在 $1$ 处为零，函数严格递增。",
   "故极小值为 $y(0)=1$。$x=1$ 两侧导数不变号，无极大值。"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "8-4",
  "set": 8,
  "ch": 2,
  "page": "1",
  "part": "第 4 题",
  "point": "不可导点的极值",
  "q": "求 $y=x-\\frac32 x^{\\normalsize\\textstyle \\frac{2}{3}}$ 的单调区间与极值。",
  "a": "y_{\\text{极大}}=0,\\quad y_{\\text{极小}}=-\\frac{1}{2}",
  "steps": [
   "$y'=1-\\frac1{\\sqrt[3]x}\\quad(x\\ne0)$",
   "$x=0$ 处不可导，令 $y'=0$ 得 $x=1$。",
   "在 $(-\\infty,0)$、$(1,+\\infty)$ 上 $y'>0$，函数递增。在 $(0,1)$ 上 $y'<0$，函数递减。",
   "故极大值为 $y(0)=0$，极小值为 $y(1)=1-\\frac32=-\\frac12$。"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "8-5",
  "set": 8,
  "ch": 2,
  "page": "2",
  "part": "一 · 第 1 题",
  "point": "凹凸性与拐点",
  "q": "求曲线 $y=x^4-2x^3+1$ 的凹凸区间与拐点。",
  "a": "(0,1),\\ (1,0)",
  "steps": [
   "$y'=4x^3-6x^2,\\quad y''=12x(x-1)$",
   "在 $(-\\infty,0)$、$(1,+\\infty)$ 上 $y''>0$，曲线向上弯。在 $(0,1)$ 上 $y''<0$，曲线向下弯。",
   "在 $0,1$ 两侧凹凸性均改变，代入得拐点 $(0,1)$ 和 $(1,0)$。"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "8-6",
  "set": 8,
  "ch": 2,
  "page": "2",
  "part": "一 · 第 2 题",
  "point": "凹凸性与拐点",
  "q": "求曲线 $y=xe^{-x}$ 的凹凸区间与拐点。",
  "a": "(2,2e^{-2})",
  "steps": [
   "$y'=(1-x)e^{-x},\\quad y''=(x-2)e^{-x}$",
   "因 $e^{-x}>0$，在 $(-\\infty,2)$ 上 $y''<0$，向下弯。在 $(2,+\\infty)$ 上 $y''>0$，向上弯。",
   "由 $y(2)=2e^{-2}$ 得拐点 $(2,2e^{-2})$。"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "8-7",
  "set": 8,
  "ch": 2,
  "page": "2",
  "part": "一 · 第 3 题",
  "point": "二阶导数不存在的拐点",
  "q": "求曲线 $y=x^{\\normalsize\\textstyle \\frac{5}{3}}$ 的凹凸区间与拐点。",
  "a": "(0,0)",
  "steps": [
   "$y'=\\frac53x^{\\normalsize\\textstyle \\frac23},\\quad y''=\\frac{10}{9\\sqrt[3]x}\\quad(x\\ne0)$",
   "在 $(-\\infty,0)$ 上 $y''<0$，向下弯。在 $(0,+\\infty)$ 上 $y''>0$，向上弯。",
   "原函数在零点连续，凹凸性改变，故拐点为 $(0,0)$。"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "8-8",
  "set": 8,
  "ch": 2,
  "page": "2",
  "part": "第二大题",
  "point": "由拐点求参数",
  "q": "若 $(1,3)$ 是曲线 $y=ax^3+bx^2$ 的拐点，求 $a,b$。",
  "a": "a=-\\frac32,\\quad b=\\frac92",
  "steps": [
   "$y'=3ax^2+2bx,\\quad y''=6ax+2b$",
   "$\\begin{cases}y(1)=a+b=3\\\\y''(1)=6a+2b=0\\end{cases}$",
   "$\\Rightarrow\\ a=-\\frac32,\\quad b=\\frac92$",
   "此时 $y''=9(1-x)$ 在 $x=1$ 两侧变号，符合拐点条件。"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "9-1",
  "set": 9,
  "ch": 2,
  "page": "1",
  "part": "第 1 题",
  "point": "边际成本与实际增量",
  "q": "每周生产 $x$ 件电视机的总成本为 $C(x)=10000+200x-0.1x^2$。求边际成本函数、产量为 100 时的边际成本及再生产一件的实际成本增量，并解释两者关系。",
  "a": "C'=200-0.2x,\\quad C'(100)=180,\\quad \\Delta C=179.9",
  "steps": [
   "$(1)\\quad C'(x)=200-0.2x$",
   "$(2)\\quad C'(100)=200-20=180$",
   "每周产量为 100 件时，增产一件的成本约为 180 元。",
   "$(3)\\quad\\Delta C=C(101)-C(100)$",
   "$=200-0.1(101^2-100^2)=179.9$",
   "实际增加 179.9 元，比估计值少 0.1 元。故边际成本可近似表示增产一件的成本增量。"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "9-2",
  "set": 9,
  "ch": 2,
  "page": "1",
  "part": "第 2 题",
  "point": "边际利润",
  "q": "总利润 $L(Q)=250Q-5Q^2$，求月产量为 20、25、35 吨时的边际利润并解释。",
  "a": "50,\\quad 0,\\quad -100",
  "steps": [
   "$L'(Q)=250-10Q$",
   "$L'(20)=50,\\quad L'(25)=0,\\quad L'(35)=-100$",
   "产量为 20 吨和 35 吨时，每增加一吨，利润分别约增加 50 元和减少 100 元。产量为 25 吨时边际利润为零，且 $L''=-10<0$，总利润达到最大。"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "9-3",
  "set": 9,
  "ch": 2,
  "page": "2",
  "part": "第 3 题",
  "point": "需求价格弹性",
  "q": "设需求量 $Q=e^{\\normalsize\\textstyle -\\frac{P}{4}}$，求 $P=3,4,5$ 时的需求价格弹性并解释。",
  "a": "-\\frac34,\\quad -1,\\quad -\\frac54",
  "steps": [
   "$Q'(P)=-\\frac14 e^{\\normalsize\\textstyle -\\frac P4}=-\\frac14Q$",
   "$E_Q=\\frac{P Q'(P)}{Q(P)}=-\\frac P4$",
   "$E_Q(3)=-\\frac34,\\quad E_Q(4)=-1,\\quad E_Q(5)=-\\frac54$",
   "三个价格下，价格各上涨 1%，需求量分别约下降 0.75%、1% 和 1.25%。"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "9-4",
  "set": 9,
  "ch": 2,
  "page": "2",
  "part": "第 4 题",
  "point": "需求与收益弹性",
  "q": "已知 $Q(P)=75-P^2$，求 $P=4$ 时的需求弹性并解释其经济意义。价格上涨 1% 时，$P=4$ 和 $P=6$ 处的总收益分别约变化多少？",
  "a": "-\\frac{32}{59},\\quad +0.46\\%,\\quad -0.85\\%",
  "steps": [
   "$(1)\\quad E_Q=\\frac{PQ'}Q=-\\frac{2P^2}{75-P^2}$",
   "$E_Q(4)=-\\frac{32}{59}\\approx-0.5424$",
   "价格为 4 时，价格上涨 1%，需求量约下降 0.54%。",
   "$R=PQ=75P-P^3,\\quad R'=75-3P^2$",
   "$E_R=\\frac{PR'}R=\\frac{75-3P^2}{75-P^2}$",
   "$(2)\\quad E_R(4)=\\frac{27}{59}\\approx0.4576$",
   "$(3)\\quad E_R(6)=-\\frac{33}{39}\\approx-0.8462$",
   "由 $\\frac{\\Delta R}{R}\\approx E_R\\frac{\\Delta P}{P}$，价格上涨 1% 时，两处总收益分别约上升 0.46% 和下降 0.85%。"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "10-1",
  "set": 10,
  "ch": 3,
  "page": "1",
  "part": "一 · 第 1 题",
  "point": "指数与幂的积分",
  "q": "计算不定积分 $\\int (3^x+x^3+3^3)\\,dx$。",
  "a": "\\frac{3^x}{\\ln3}+\\frac{x^4}4+27x+C",
  "steps": [
   "$\\text{原式}=\\int3^x\\,dx+\\int x^3\\,dx+27\\int dx$",
   "$=\\frac{3^x}{\\ln3}+\\frac{x^4}4+27x+C$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "10-2",
  "set": 10,
  "ch": 3,
  "page": "1",
  "part": "一 · 第 2 题",
  "point": "展开后积分",
  "q": "计算不定积分 $\\int (x+1)(x^2-3)\\,dx$。",
  "a": "\\frac{x^4}4+\\frac{x^3}3-\\frac32x^2-3x+C",
  "steps": [
   "$\\text{原式}=\\int(x^3+x^2-3x-3)\\,dx$",
   "$=\\frac{x^4}4+\\frac{x^3}3-\\frac32x^2-3x+C$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "10-3",
  "set": 10,
  "ch": 3,
  "page": "1",
  "part": "一 · 第 3 题",
  "point": "有理式化简",
  "q": "计算不定积分 $\\int \\frac{(x+1)(x-2)}x\\,dx$。",
  "a": "\\frac{x^2}2-x-2\\ln|x|+C",
  "steps": [
   "$\\text{原式}=\\int\\left(x-1-\\frac2x\\right)dx$",
   "$=\\frac{x^2}2-x-2\\ln|x|+C$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "10-4",
  "set": 10,
  "ch": 3,
  "page": "1",
  "part": "一 · 第 4 题",
  "point": "负幂积分",
  "q": "计算不定积分 $\\int \\frac{(x^2+1)^2}{x^2}\\,dx$。",
  "a": "\\frac{x^3}3+2x-\\frac1x+C",
  "steps": [
   "$\\text{原式}=\\int(x^2+2+x^{-2})\\,dx$",
   "$=\\frac{x^3}3+2x-\\frac1x+C$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "10-5",
  "set": 10,
  "ch": 3,
  "page": "1",
  "part": "一 · 第 5 题",
  "point": "同指数相乘",
  "q": "计算不定积分 $\\int 3^x5^x\\,dx$。",
  "a": "\\frac{15^x}{\\ln15}+C",
  "steps": [
   "$\\text{原式}=\\int(3\\cdot5)^x\\,dx$",
   "$=\\int15^x\\,dx=\\frac{15^x}{\\ln15}+C$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "10-6",
  "set": 10,
  "ch": 3,
  "page": "1",
  "part": "一 · 第 6 题",
  "point": "三角函数积分",
  "q": "计算不定积分 $\\int (\\sin x+5\\cos x)\\,dx$。",
  "a": "-\\cos x+5\\sin x+C",
  "steps": [
   "$\\text{原式}=\\int\\sin x\\,dx+5\\int\\cos x\\,dx$",
   "$=-\\cos x+5\\sin x+C$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "10-7",
  "set": 10,
  "ch": 3,
  "page": "1",
  "part": "二 · 第 1 题",
  "point": "由斜率求曲线",
  "q": "曲线的切线斜率为 $y'=x^2$，且过 $(3,8)$，求曲线方程。",
  "a": "y=\\frac{x^3}3-1",
  "steps": [
   "$y=\\int x^2\\,dx=\\frac{x^3}3+C$",
   "$8=\\frac{3^3}3+C\\Rightarrow C=-1$",
   "$\\therefore\\ y=\\frac{x^3}3-1$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "10-8",
  "set": 10,
  "ch": 3,
  "page": "1",
  "part": "二 · 第 2 题",
  "point": "初值确定积分常数",
  "q": "曲线的切线斜率为 $8x^3+1$，且过 $(1,5)$，求曲线方程。",
  "a": "y=2x^4+x+2",
  "steps": [
   "$y=\\int(8x^3+1)\\,dx=2x^4+x+C$",
   "$5=2+1+C\\Rightarrow C=2$",
   "$\\therefore\\ y=2x^4+x+2$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "10-9",
  "set": 10,
  "ch": 3,
  "page": "2",
  "part": "一 · 第 1 题",
  "point": "线性换元",
  "q": "计算不定积分 $\\int (1-2x)^{10}\\,dx$。",
  "a": "-\\frac{(1-2x)^{11}}{22}+C",
  "steps": [
   "$u=1-2x,\\quad du=-2\\,dx$",
   "$\\text{原式}=-\\frac12\\int u^{10}\\,du=-\\frac{u^{11}}{22}+C$",
   "$=-\\frac{(1-2x)^{11}}{22}+C$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "10-10",
  "set": 10,
  "ch": 3,
  "page": "2",
  "part": "一 · 第 2 题",
  "point": "对数型积分",
  "q": "计算不定积分 $\\int \\frac1{9+4x}\\,dx$。",
  "a": "\\frac14\\ln|9+4x|+C",
  "steps": [
   "$u=9+4x,\\quad du=4\\,dx$",
   "$\\text{原式}=\\frac14\\int\\frac{du}u=\\frac14\\ln|u|+C$",
   "$=\\frac14\\ln|9+4x|+C$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "10-11",
  "set": 10,
  "ch": 3,
  "page": "2",
  "part": "一 · 第 3 题",
  "point": "指数函数换元",
  "q": "计算不定积分 $\\int e^{-3x+2}\\,dx$。",
  "a": "-\\frac13e^{-3x+2}+C",
  "steps": [
   "$u=-3x+2,\\quad du=-3\\,dx$",
   "$\\text{原式}=-\\frac13\\int e^u\\,du=-\\frac13e^{-3x+2}+C$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "10-12",
  "set": 10,
  "ch": 3,
  "page": "2",
  "part": "一 · 第 4 题",
  "point": "三角函数换元",
  "q": "计算不定积分 $\\int \\sin\\frac x2\\,dx$。",
  "a": "-2\\cos\\frac x2+C",
  "steps": [
   "$u=\\frac x2,\\quad dx=2\\,du$",
   "$\\text{原式}=2\\int\\sin u\\,du=-2\\cos u+C$",
   "$=-2\\cos\\frac x2+C$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "10-13",
  "set": 10,
  "ch": 3,
  "page": "2",
  "part": "一 · 第 5 题",
  "point": "幂函数凑微分",
  "q": "计算不定积分 $\\int x(3-5x^2)^{10}\\,dx$。",
  "a": "-\\frac{(3-5x^2)^{11}}{110}+C",
  "steps": [
   "$u=3-5x^2,\\quad du=-10x\\,dx$",
   "$\\text{原式}=-\\frac1{10}\\int u^{10}du=-\\frac{u^{11}}{110}+C$",
   "$=-\\frac{(3-5x^2)^{11}}{110}+C$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "10-14",
  "set": 10,
  "ch": 3,
  "page": "2",
  "part": "一 · 第 6 题",
  "point": "指数凑微分",
  "q": "计算不定积分 $\\int x^2e^{1-x^3}\\,dx$。",
  "a": "-\\frac13e^{1-x^3}+C",
  "steps": [
   "$u=1-x^3,\\quad du=-3x^2\\,dx$",
   "$\\text{原式}=-\\frac13\\int e^u\\,du=-\\frac13e^{1-x^3}+C$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "10-15",
  "set": 10,
  "ch": 3,
  "page": "2",
  "part": "一 · 第 7 题",
  "point": "分母凑微分",
  "q": "计算不定积分 $\\int \\frac{x^5}{3-2x^6}\\,dx$。",
  "a": "-\\frac1{12}\\ln|3-2x^6|+C",
  "steps": [
   "$u=3-2x^6,\\quad du=-12x^5\\,dx$",
   "$\\text{原式}=-\\frac1{12}\\int\\frac{du}u$",
   "$=-\\frac1{12}\\ln|3-2x^6|+C$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "10-16",
  "set": 10,
  "ch": 3,
  "page": "2",
  "part": "一 · 第 8 题",
  "point": "余弦凑微分",
  "q": "计算不定积分 $\\int x\\cos(x^2+4)\\,dx$。",
  "a": "\\frac12\\sin(x^2+4)+C",
  "steps": [
   "$u=x^2+4,\\quad du=2x\\,dx$",
   "$\\text{原式}=\\frac12\\int\\cos u\\,du=\\frac12\\sin(x^2+4)+C$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "10-17",
  "set": 10,
  "ch": 3,
  "page": "2",
  "part": "一 · 第 9 题",
  "point": "倒数换元",
  "q": "计算不定积分 $\\int \\frac1{x^2}e^{\\normalsize\\textstyle \\frac{1}{x}}\\,dx$。",
  "a": "-e^{\\normalsize\\textstyle \\frac{1}{x}}+C",
  "steps": [
   "$u=\\frac1x,\\quad du=-\\frac1{x^2}\\,dx$",
   "$\\text{原式}=-\\int e^u\\,du=-e^{\\normalsize\\textstyle \\frac{1}{x}}+C$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "10-18",
  "set": 10,
  "ch": 3,
  "page": "2",
  "part": "一 · 第 10 题",
  "point": "嵌套对数",
  "q": "计算不定积分 $\\int \\frac1{x(1-\\ln x)}\\,dx$。",
  "a": "-\\ln|1-\\ln x|+C",
  "steps": [
   "$u=1-\\ln x,\\quad du=-\\frac{dx}x$",
   "$\\text{原式}=-\\int\\frac{du}u=-\\ln|u|+C$",
   "$=-\\ln|1-\\ln x|+C$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "10-19",
  "set": 10,
  "ch": 3,
  "page": "2",
  "part": "一 · 第 11 题",
  "point": "三角复合换元",
  "q": "计算不定积分 $\\int (2-3\\sin x)^4\\cos x\\,dx$。",
  "a": "-\\frac1{15}(2-3\\sin x)^5+C",
  "steps": [
   "$u=2-3\\sin x,\\quad du=-3\\cos x\\,dx$",
   "$\\text{原式}=-\\frac13\\int u^4\\,du=-\\frac{u^5}{15}+C$",
   "$=-\\frac1{15}(2-3\\sin x)^5+C$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "10-20",
  "set": 10,
  "ch": 3,
  "page": "2",
  "part": "一 · 第 12 题",
  "point": "指数复合换元",
  "q": "计算不定积分 $\\int e^{-x}(2+e^{-x})^5\\,dx$。",
  "a": "-\\frac16(2+e^{-x})^6+C",
  "steps": [
   "$u=2+e^{-x},\\quad du=-e^{-x}dx$",
   "$\\text{原式}=-\\int u^5\\,du=-\\frac{u^6}{6}+C$",
   "$=-\\frac16(2+e^{-x})^6+C$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "10-21",
  "set": 10,
  "ch": 3,
  "page": "2",
  "part": "二 · 第 1 题",
  "point": "由边际利润求利润",
  "q": "边际利润 $L'(Q)=10e^{2Q+1}$，固定成本为 100，求利润函数。",
  "a": "L(Q)=5e^{2Q+1}-5e-100",
  "steps": [
   "$L(Q)=\\int 10e^{2Q+1}dQ=5e^{2Q+1}+C$",
   "零销量时，$L(0)=-100$，故 $5e+C=-100$。",
   "$\\therefore\\ L(Q)=5e^{2Q+1}-5e-100$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "10-22",
  "set": 10,
  "ch": 3,
  "page": "2",
  "part": "二 · 第 2 题",
  "point": "由边际成本求成本",
  "q": "边际成本 $MC(Q)=\\frac{150Q^2}{5Q^3+3}$，固定成本为 50，求总成本。",
  "a": "C(Q)=10\\ln\\frac{5Q^3+3}{3}+50",
  "steps": [
   "$C(Q)=10\\int\\frac{d(5Q^3+3)}{5Q^3+3}$",
   "$=10\\ln(5Q^3+3)+C_0$",
   "$C(0)=50\\Rightarrow C_0=50-10\\ln3$",
   "$\\therefore\\ C(Q)=10\\ln\\frac{5Q^3+3}{3}+50$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "11-1",
  "set": 11,
  "ch": 3,
  "page": "1",
  "part": "第 1 题",
  "point": "根式换元",
  "q": "计算不定积分 $\\int x\\sqrt{x-1}\\,dx$。",
  "a": "\\frac25(x-1)^{\\normalsize\\textstyle \\frac{5}{2}}+\\frac23(x-1)^{\\normalsize\\textstyle \\frac{3}{2}}+C",
  "steps": [
   "$t=\\sqrt{x-1},\\quad x=t^2+1,\\quad dx=2t\\,dt$",
   "$\\text{原式}=2\\int(t^4+t^2)\\,dt$",
   "$=\\frac25t^5+\\frac23t^3+C$",
   "$=\\frac25(x-1)^{\\normalsize\\textstyle \\frac{5}{2}}+\\frac23(x-1)^{\\normalsize\\textstyle \\frac{3}{2}}+C$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "11-2",
  "set": 11,
  "ch": 3,
  "page": "1",
  "part": "第 2 题",
  "point": "根式换元",
  "q": "计算不定积分 $\\int \\frac1{\\sqrt x+1}\\,dx$。",
  "a": "2\\sqrt x-2\\ln(1+\\sqrt x)+C",
  "steps": [
   "$t=\\sqrt x,\\quad x=t^2,\\quad dx=2t\\,dt$",
   "$\\text{原式}=2\\int\\frac{t}{1+t}\\,dt$",
   "$=2\\int\\left(1-\\frac1{1+t}\\right)dt$",
   "$=2\\sqrt x-2\\ln(1+\\sqrt x)+C$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "11-3",
  "set": 11,
  "ch": 3,
  "page": "1",
  "part": "第 3 题",
  "point": "根式与多项式除法",
  "q": "计算不定积分 $\\int \\frac{\\sqrt{x+2}}{1+\\sqrt{x+2}}\\,dx$。",
  "a": "x-2\\sqrt{x+2}+2\\ln(1+\\sqrt{x+2})+C",
  "steps": [
   "$t=\\sqrt{x+2},\\quad x=t^2-2,\\quad dx=2t\\,dt$",
   "$\\text{原式}=2\\int\\frac{t^2}{1+t}\\,dt$",
   "$=2\\int\\left(t-1+\\frac1{1+t}\\right)dt$",
   "$=t^2-2t+2\\ln(1+t)+C_1$",
   "$=x-2\\sqrt{x+2}+2\\ln(1+\\sqrt{x+2})+C$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "11-4",
  "set": 11,
  "ch": 3,
  "page": "1",
  "part": "第 4 题",
  "point": "立方根换元",
  "q": "计算不定积分 $\\int \\frac{x}{\\sqrt[3]{x+1}}\\,dx$。",
  "a": "\\frac35(x+1)^{\\normalsize\\textstyle \\frac{5}{3}}-\\frac32(x+1)^{\\normalsize\\textstyle \\frac{2}{3}}+C",
  "steps": [
   "$t=\\sqrt[3]{x+1},\\quad x=t^3-1,\\quad dx=3t^2\\,dt$",
   "$\\text{原式}=3\\int(t^4-t)\\,dt$",
   "$=\\frac35 t^5-\\frac32t^2+C$",
   "$=\\frac35(x+1)^{\\normalsize\\textstyle \\frac{5}{3}}-\\frac32(x+1)^{\\normalsize\\textstyle \\frac{2}{3}}+C$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "11-5",
  "set": 11,
  "ch": 3,
  "page": "2",
  "part": "第 1 题",
  "point": "分部积分",
  "q": "计算不定积分 $\\int xe^x\\,dx$。",
  "a": "(x-1)e^x+C",
  "steps": [
   "$\\text{原式}=\\int x\\,d(e^x)$",
   "$=xe^x-\\int e^x\\,dx=(x-1)e^x+C$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "11-6",
  "set": 11,
  "ch": 3,
  "page": "2",
  "part": "第 2 题",
  "point": "对数分部积分",
  "q": "计算不定积分 $\\int x\\ln x\\,dx$。",
  "a": "\\frac{x^2}2\\ln x-\\frac{x^2}4+C",
  "steps": [
   "$\\text{原式}=\\int\\ln x\\,d\\left(\\frac{x^2}2\\right)$",
   "$=\\frac{x^2}2\\ln x-\\frac12\\int x\\,dx$",
   "$=\\frac{x^2}2\\ln x-\\frac{x^2}4+C$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "11-7",
  "set": 11,
  "ch": 3,
  "page": "2",
  "part": "第 3 题",
  "point": "对数分部积分",
  "q": "计算不定积分 $\\int x^2\\ln x\\,dx$。",
  "a": "\\frac{x^3}3\\ln x-\\frac{x^3}9+C",
  "steps": [
   "$\\text{原式}=\\int\\ln x\\,d\\left(\\frac{x^3}3\\right)$",
   "$=\\frac{x^3}3\\ln x-\\frac13\\int x^2\\,dx$",
   "$=\\frac{x^3}3\\ln x-\\frac{x^3}9+C$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "11-8",
  "set": 11,
  "ch": 3,
  "page": "2",
  "part": "第 4 题",
  "point": "三角分部积分",
  "q": "计算不定积分 $\\int x\\sin2x\\,dx$。",
  "a": "-\\frac x2\\cos2x+\\frac14\\sin2x+C",
  "steps": [
   "$\\text{原式}=-\\frac12\\int x\\,d(\\cos2x)$",
   "$=-\\frac x2\\cos2x+\\frac12\\int\\cos2x\\,dx$",
   "$=-\\frac x2\\cos2x+\\frac14\\sin2x+C$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "11-9",
  "set": 11,
  "ch": 3,
  "page": "2",
  "part": "第 5 题",
  "point": "两次分部积分",
  "q": "计算不定积分 $\\int x^2\\cos x\\,dx$。",
  "a": "x^2\\sin x+2x\\cos x-2\\sin x+C",
  "steps": [
   "$\\text{原式}=x^2\\sin x-2\\int x\\sin x\\,dx$",
   "$=x^2\\sin x+2x\\cos x-2\\int\\cos x\\,dx$",
   "$=x^2\\sin x+2x\\cos x-2\\sin x+C$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "11-10",
  "set": 11,
  "ch": 3,
  "page": "2",
  "part": "第 6 题",
  "point": "两次分部积分",
  "q": "计算不定积分 $\\int x^2e^x\\,dx$。",
  "a": "(x^2-2x+2)e^x+C",
  "steps": [
   "$\\text{原式}=x^2e^x-2\\int xe^x\\,dx$",
   "$=x^2e^x-2xe^x+2\\int e^x\\,dx$",
   "$=(x^2-2x+2)e^x+C$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "12-1",
  "set": 12,
  "ch": 4,
  "page": "1",
  "part": "第 1 题",
  "point": "变上限积分与洛必达",
  "q": "求极限 $\\lim_{x\\to 0}\\frac{\\int_0^x\\ln(1+2t)\\,dt}{x^2}$。",
  "a": "1",
  "steps": [
   "$\\frac{d}{dx}\\int_0^x\\ln(1+2t)\\,dt=\\ln(1+2x)$",
   "$\\text{原式}\\overset{\\text{洛}}{=}\\lim_{x\\to0}\\frac{\\ln(1+2x)}{2x}$",
   "$=1$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "12-2",
  "set": 12,
  "ch": 4,
  "page": "1",
  "part": "第 2 题",
  "point": "牛顿–莱布尼茨公式",
  "q": "计算定积分 $\\int_{0}^{1} (x^2+2x)\\,dx$。",
  "a": "\\frac43",
  "steps": [
   "$\\text{原式}=\\left[\\frac{x^3}3+x^2\\right]_0^1$",
   "$=\\frac13+1=\\frac43$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "12-3",
  "set": 12,
  "ch": 4,
  "page": "1",
  "part": "第 3 题",
  "point": "由积分求参数",
  "q": "若 $\\int_0^1(2x+k)\\,dx=2$，求 $k$。",
  "a": "k=1",
  "steps": [
   "$\\left[x^2+kx\\right]_0^1=2$",
   "$1+k=2\\Rightarrow k=1$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "12-4",
  "set": 12,
  "ch": 4,
  "page": "1",
  "part": "第 4 题",
  "point": "由积分求上限",
  "q": "若 $\\int_1^a(2x+1)\\,dx=4$，求 $a$。",
  "a": "a=-3\\ \\text{或}\\ 2",
  "steps": [
   "$[x^2+x]_1^a=a^2+a-2=4$",
   "$(a+3)(a-2)=0$",
   "$\\therefore\\ a=-3\\ \\text{或}\\ 2$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "12-5",
  "set": 12,
  "ch": 4,
  "page": "1",
  "part": "第 5 题",
  "point": "分段函数积分",
  "q": "已知 $f(x)=\\begin{cases}2x&x<0\\\\3x^2+1&x\\ge0\\end{cases}$，求 $\\int_{-1}^2 f(x)\\,dx$。",
  "a": "9",
  "steps": [
   "$\\text{原式}=\\int_{-1}^0 2x\\,dx+\\int_0^2(3x^2+1)\\,dx$",
   "$=[x^2]_{-1}^0+[x^3+x]_0^2$",
   "$=-1+8+2=9$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "12-6",
  "set": 12,
  "ch": 4,
  "page": "1",
  "part": "第 6 题",
  "point": "绝对值积分",
  "q": "计算定积分 $\\int_{0}^{4} |x-1|\\,dx$。",
  "a": "5",
  "steps": [
   "$\\text{原式}=\\int_0^1(1-x)\\,dx+\\int_1^4(x-1)\\,dx$",
   "$=\\left[x-\\frac{x^2}2\\right]_0^1+\\left[\\frac{(x-1)^2}2\\right]_1^4$",
   "$=\\frac12+\\frac92=5$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "12-7",
  "set": 12,
  "ch": 4,
  "page": "2",
  "part": "第 1 题",
  "point": "线性换元",
  "q": "计算定积分 $\\int_{0}^{1} \\frac1{3x+1}\\,dx$。",
  "a": "\\frac{\\ln4}3",
  "steps": [
   "$u=3x+1,\\quad du=3\\,dx$",
   "$\\text{原式}=\\frac13\\int_1^4\\frac{du}u$",
   "$=\\frac13[\\ln u]_1^4=\\frac{\\ln4}3$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "12-8",
  "set": 12,
  "ch": 4,
  "page": "2",
  "part": "第 2 题",
  "point": "指数积分",
  "q": "计算定积分 $\\int_{-1}^{2} e^{-3x}\\,dx$。",
  "a": "\\frac{e^3-e^{-6}}3",
  "steps": [
   "$\\text{原式}=\\left[-\\frac13 e^{-3x}\\right]_{-1}^2$",
   "$=-\\frac13(e^{-6}-e^3)=\\frac{e^3-e^{-6}}3$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "12-9",
  "set": 12,
  "ch": 4,
  "page": "2",
  "part": "第 3 题",
  "point": "三角函数积分",
  "q": "计算定积分 $\\int_{0}^{\\normalsize\\textstyle \\frac{\\pi}{6}} \\sin\\left(x+\\frac\\pi3\\right)\\,dx$。",
  "a": "\\frac12",
  "steps": [
   "$\\text{原式}=\\left[-\\cos\\left(x+\\frac\\pi3\\right)\\right]_0^{\\normalsize\\textstyle \\frac\\pi6}$",
   "$=-\\cos\\frac\\pi2+\\cos\\frac\\pi3=\\frac12$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "12-10",
  "set": 12,
  "ch": 4,
  "page": "2",
  "part": "第 4 题",
  "point": "换元与偶函数",
  "q": "计算定积分 $\\int_{0}^{1} (2x-1)^{10}\\,dx$。",
  "a": "\\frac1{11}",
  "steps": [
   "$u=2x-1,\\quad du=2\\,dx$",
   "$\\text{原式}=\\frac12\\int_{-1}^1u^{10}\\,du$",
   "$=\\left[\\frac{u^{11}}{22}\\right]_{-1}^1=\\frac1{11}$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "12-11",
  "set": 12,
  "ch": 4,
  "page": "2",
  "part": "第 5 题",
  "point": "幂函数凑微分",
  "q": "计算定积分 $\\int_{0}^{1} x(x^2+1)^4\\,dx$。",
  "a": "\\frac{31}{10}",
  "steps": [
   "$u=x^2+1,\\quad du=2x\\,dx$",
   "$\\text{原式}=\\frac12\\int_1^2u^4\\,du$",
   "$=\\left[\\frac{u^5}{10}\\right]_1^2=\\frac{32-1}{10}=\\frac{31}{10}$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "12-12",
  "set": 12,
  "ch": 4,
  "page": "2",
  "part": "第 6 题",
  "point": "对数型定积分",
  "q": "计算定积分 $\\int_{0}^{1} \\frac{x}{x^2+1}\\,dx$。",
  "a": "\\frac{\\ln2}2",
  "steps": [
   "$u=x^2+1,\\quad du=2x\\,dx$",
   "$\\text{原式}=\\frac12\\int_1^2\\frac{du}{u}$",
   "$=\\frac12[\\ln u]_1^2=\\frac{\\ln2}2$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "12-13",
  "set": 12,
  "ch": 4,
  "page": "2",
  "part": "第 7 题",
  "point": "指数凑微分",
  "q": "计算定积分 $\\int_{1}^{2} xe^{-x^2+1}\\,dx$。",
  "a": "\\frac{1-e^{-3}}2",
  "steps": [
   "$u=1-x^2,\\quad du=-2x\\,dx$",
   "$\\text{原式}=-\\frac12\\int_0^{-3} e^u\\,du$",
   "$=-\\frac12[e^u]_0^{-3}=\\frac{1-e^{-3}}2$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "12-14",
  "set": 12,
  "ch": 4,
  "page": "2",
  "part": "第 8 题",
  "point": "余弦换元",
  "q": "求定积分 $\\int_0^{\\normalsize\\textstyle \\frac{\\pi}{2}}\\sin\\phi\\cos^3\\phi\\,d\\phi$。",
  "a": "\\frac14",
  "steps": [
   "$u=\\cos\\phi,\\quad du=-\\sin\\phi\\,d\\phi$",
   "$\\text{原式}=-\\int_1^0u^3\\,du$",
   "$=\\left[\\frac{u^4}4\\right]_0^1=\\frac14$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "12-15",
  "set": 12,
  "ch": 4,
  "page": "2",
  "part": "第 9 题",
  "point": "倒数换元",
  "q": "计算定积分 $\\int_{1}^{2} \\frac1{x^2}e^{\\normalsize\\textstyle \\frac{1}{x}}\\,dx$。",
  "a": "e-\\sqrt e",
  "steps": [
   "$u=\\frac1x,\\quad du=-\\frac{dx}{x^2}$",
   "$\\text{原式}=-\\int_1^{\\normalsize\\textstyle \\frac12}e^u\\,du$",
   "$=[e^u]_{\\normalsize\\textstyle \\frac12}^1=e-\\sqrt e$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "12-16",
  "set": 12,
  "ch": 4,
  "page": "2",
  "part": "第 10 题",
  "point": "对数换元",
  "q": "计算定积分 $\\int_{1}^{e} \\frac1x(1+\\ln x)^3\\,dx$。",
  "a": "\\frac{15}4",
  "steps": [
   "$u=1+\\ln x,\\quad du=\\frac{dx}x$",
   "$\\text{原式}=\\int_1^2 u^3\\,du=\\left[\\frac{u^4}4\\right]_1^2$",
   "$=\\frac{16-1}4=\\frac{15}4$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "12-17",
  "set": 12,
  "ch": 4,
  "page": "2",
  "part": "第 11 题",
  "point": "对数型定积分",
  "q": "计算定积分 $\\int_{0}^{1} \\frac{e^x}{e^x+1}\\,dx$。",
  "a": "\\ln\\frac{e+1}2",
  "steps": [
   "$u=e^x+1,\\quad du=e^x\\,dx$",
   "$\\text{原式}=\\int_2^{e+1}\\frac{du}u$",
   "$=\\ln(e+1)-\\ln2=\\ln\\frac{e+1}2$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "12-18",
  "set": 12,
  "ch": 4,
  "page": "2",
  "part": "第 12 题",
  "point": "奇偶性和几何意义",
  "q": "计算定积分 $\\int_{-1}^{1} [x^2+x^3\\cos(x^4)-\\sqrt{1-x^2}]\\,dx$。",
  "a": "\\frac23-\\frac\\pi2",
  "steps": [
   "$x^3\\cos(x^4)$ 为奇函数，在 $[-1,1]$ 上的积分为零。",
   "$y=\\sqrt{1-x^2}$ 的图形为半径为 1 的上半圆。",
   "$\\text{原式}=2\\int_0^1 x^2\\,dx-\\frac{\\pi}2$",
   "$=\\left[\\frac{2x^3}3\\right]_0^1-\\frac\\pi2=\\frac23-\\frac\\pi2$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "13-1",
  "set": 13,
  "ch": 4,
  "page": "1",
  "part": "第 1 题",
  "point": "根式换元",
  "q": "计算定积分 $\\int_{0}^{4} x\\sqrt{2x+1}\\,dx$。",
  "a": "\\frac{298}{15}",
  "steps": [
   "$t=\\sqrt{2x+1},\\quad x=\\frac{t^2-1}2,\\quad dx=t\\,dt$",
   "$\\text{原式}=\\frac12\\int_1^3(t^4-t^2)\\,dt$",
   "$=\\left[\\frac{t^5}{10}-\\frac{t^3}6\\right]_1^3$",
   "$=\\frac{243-1}{10}-\\frac{27-1}6=\\frac{298}{15}$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "13-2",
  "set": 13,
  "ch": 4,
  "page": "1",
  "part": "第 2 题",
  "point": "根式换元",
  "q": "计算定积分 $\\int_{0}^{4} \\frac{x}{\\sqrt{2x+1}}\\,dx$。",
  "a": "\\frac{10}3",
  "steps": [
   "$t=\\sqrt{2x+1},\\quad x=\\frac{t^2-1}2,\\quad dx=t\\,dt$",
   "$\\text{原式}=\\frac12\\int_1^3(t^2-1)\\,dt$",
   "$=\\frac12\\left[\\frac{t^3}3-t\\right]_1^3$",
   "$=\\frac12\\left(\\frac{26}3-2\\right)=\\frac{10}3$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "13-3",
  "set": 13,
  "ch": 4,
  "page": "1",
  "part": "第 3 题",
  "point": "平方根换元",
  "q": "计算定积分 $\\int_{1}^{4} \\frac{e^{\\sqrt x}}{\\sqrt x}\\,dx$。",
  "a": "2(e^2-e)",
  "steps": [
   "$t=\\sqrt x,\\quad x=t^2,\\quad dx=2t\\,dt$",
   "$\\text{原式}=\\int_1^2\\frac{e^t}t\\cdot2t\\,dt$",
   "$=2[e^t]_1^2=2(e^2-e)$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "13-4",
  "set": 13,
  "ch": 4,
  "page": "1",
  "part": "第 4 题",
  "point": "根式与有理式",
  "q": "计算定积分 $\\int_{0}^{4} \\frac1{1+\\sqrt x}\\,dx$。",
  "a": "4-2\\ln3",
  "steps": [
   "$t=\\sqrt x,\\quad dx=2t\\,dt$",
   "$\\text{原式}=\\int_0^2\\frac{2t}{1+t}\\,dt$",
   "$=2\\int_0^2\\left(1-\\frac1{1+t}\\right)dt$",
   "$=2[t-\\ln(1+t)]_0^2=4-2\\ln3$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "13-5",
  "set": 13,
  "ch": 4,
  "page": "2",
  "part": "一 · 第 1 题",
  "point": "分部积分",
  "q": "计算定积分 $\\int_{0}^{1} xe^x\\,dx$。",
  "a": "1",
  "steps": [
   "$\\text{原式}=[xe^x]_0^1-\\int_0^1 e^x\\,dx$",
   "$=e-(e-1)=1$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "13-6",
  "set": 13,
  "ch": 4,
  "page": "2",
  "part": "一 · 第 2 题",
  "point": "对数分部积分",
  "q": "计算定积分 $\\int_{1}^{e} x^2\\ln x\\,dx$。",
  "a": "\\frac{2e^3+1}9",
  "steps": [
   "$\\text{原式}=\\left[\\frac{x^3}3\\ln x\\right]_1^e-\\frac13\\int_1^e x^2\\,dx$",
   "$=\\frac{e^3}3-\\left[\\frac{x^3}9\\right]_1^e$",
   "$=\\frac{e^3}3-\\frac{e^3-1}9=\\frac{2e^3+1}9$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "13-7",
  "set": 13,
  "ch": 4,
  "page": "2",
  "part": "一 · 第 3 题",
  "point": "三角分部积分",
  "q": "计算定积分 $\\int_{0}^{\\normalsize\\textstyle \\frac{\\pi}{2}} x\\cos x\\,dx$。",
  "a": "\\frac\\pi2-1",
  "steps": [
   "$\\text{原式}=[x\\sin x]_0^{\\normalsize\\textstyle \\frac\\pi2}-\\int_0^{\\normalsize\\textstyle \\frac\\pi2}\\sin x\\,dx$",
   "$=\\frac\\pi2+[\\cos x]_0^{\\normalsize\\textstyle \\frac\\pi2}=\\frac\\pi2-1$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "13-8",
  "set": 13,
  "ch": 4,
  "page": "2",
  "part": "一 · 第 4 题",
  "point": "换元与分部积分",
  "q": "计算定积分 $\\int_{0}^{1} e^{\\sqrt x}\\,dx$。",
  "a": "2",
  "steps": [
   "$t=\\sqrt x,\\quad dx=2t\\,dt$",
   "$\\text{原式}=2\\int_0^1 t e^t\\,dt$",
   "$=2\\left([te^t]_0^1-\\int_0^1e^t\\,dt\\right)$",
   "$=2[e-(e-1)]=2$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "13-9",
  "set": 13,
  "ch": 4,
  "page": "2",
  "part": "二 · 第 1 题",
  "point": "原函数与分部积分",
  "q": "已知 $\\sqrt{1+x^2}$ 是 $f(x)$ 的一个原函数，求 $\\int_0^{\\sqrt3}xf'(x)\\,dx$。",
  "a": "\\frac12",
  "steps": [
   "$f(x)=(\\sqrt{1+x^2})'=\\frac x{\\sqrt{1+x^2}}$",
   "$\\text{原式}=[xf(x)]_0^{\\sqrt3}-\\int_0^{\\sqrt3}f(x)\\,dx$",
   "$=\\left[\\frac{x^2}{\\sqrt{1+x^2}}-\\sqrt{1+x^2}\\right]_0^{\\sqrt3}$",
   "$=\\frac32-2+1=\\frac12$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "13-10",
  "set": 13,
  "ch": 4,
  "page": "2",
  "part": "二 · 第 2 题",
  "point": "复合导数分部积分",
  "q": "已知 $f(0)=1,f(2)=3,f'(2)=5$，求 $\\int_0^1xf''(2x)\\,dx$（按题意假设所需区间上二阶导数连续）。",
  "a": "2",
  "steps": [
   "$d[f'(2x)]=2f''(2x)\\,dx$",
   "$\\text{原式}=\\left[\\frac x2f'(2x)\\right]_0^1-\\frac12\\int_0^1 f'(2x)\\,dx$",
   "$=\\frac12f'(2)-\\frac14[f(2)-f(0)]$",
   "$=\\frac52-\\frac14(3-1)=2$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "14-1",
  "set": 14,
  "ch": 0,
  "page": "1",
  "part": "一 · 第 1 题",
  "point": "定义域的交集",
  "q": "函数 $y=\\frac{x-1}{\\ln x}-\\sqrt{16-x^2}$ 的定义域为（用区间表示）",
  "a": "(0,1)\\cup(1,4]",
  "steps": [
   "$\\ln x\\ne0,\\quad x>0\\Rightarrow x>0,\\ x\\ne1$",
   "$16-x^2\\ge0\\Rightarrow -4\\le x\\le4$",
   "$D=\\big((0,+\\infty)\\setminus\\{1\\}\\big)\\cap[-4,4]$",
   "$=(0,1)\\cup(1,4]$"
  ],
  "type": 1,
  "opts": null,
  "accept": "(0,1)∪(1,4]"
 },
 {
  "id": "14-2",
  "set": 14,
  "ch": 0,
  "page": "1",
  "part": "一 · 第 2 题",
  "point": "分解复合函数",
  "q": "把 $y=[\\ln(1-3x)]^5$ 分解为三个简单函数。",
  "a": "v=1-3x,\\ u=\\ln v,\\ y=u^5",
  "steps": [
   "$v=1-3x,\\quad u=\\ln v$",
   "$y=u^5$"
  ],
  "type": 1,
  "opts": null
 },
 {
  "id": "14-3",
  "set": 14,
  "ch": 0,
  "page": "1",
  "part": "一 · 第 3 题",
  "point": "指数极限",
  "q": "依次填出 $e^x$ 在 $x\\to+\\infty,-\\infty,\\infty$ 时的极限（最后一空考虑两个方向）。",
  "a": "+\\infty,\\ 0,\\ \\text{不存在}",
  "steps": [
   "$\\lim_{x\\to+\\infty}e^x=+\\infty$",
   "$\\lim_{x\\to-\\infty}e^x=\\lim_{x\\to-\\infty}\\frac1{e^{-x}}=0$",
   "正负两个方向的极限不同，故双向极限不存在。"
  ],
  "type": 1,
  "opts": null
 },
 {
  "id": "14-4",
  "set": 14,
  "ch": 0,
  "page": "1",
  "part": "一 · 第 4 题",
  "point": "指数函数的连续性",
  "q": "依次求 $\\lim_{x\\to0}e^x$ 与 $\\lim_{x\\to+\\infty}e^{-x}$。",
  "a": "1,\\ 0",
  "steps": [
   "$\\lim_{x\\to0} e^x=e^0=1$",
   "$\\lim_{x\\to+\\infty}e^{-x}=\\lim_{x\\to+\\infty}\\frac1{e^x}=0$"
  ],
  "type": 1,
  "opts": null,
  "accept": "1,0"
 },
 {
  "id": "14-5",
  "set": 14,
  "ch": 0,
  "page": "1",
  "part": "一 · 第 5 题",
  "point": "振荡极限",
  "q": "依次求 $\\lim_{x\\to0}\\sin x$ 与 $\\lim_{x\\to0}\\cos\\frac1x$。",
  "a": "0,\\ \\text{不存在}",
  "steps": [
   "$\\lim_{x\\to0}\\sin x=\\sin0=0$",
   "$x_n=\\frac1{2n\\pi}\\to0,\\quad\\cos\\frac1{x_n}=1$",
   "$t_n=\\frac1{(2n+1)\\pi}\\to0,\\quad\\cos\\frac1{t_n}=-1$",
   "沿两列自变量得到不同的极限，故第二个极限不存在。"
  ],
  "type": 1,
  "opts": null,
  "accept": "0,不存在"
 },
 {
  "id": "14-6",
  "set": 14,
  "ch": 0,
  "page": "1",
  "part": "一 · 第 6 题",
  "point": "约分与有理化",
  "q": "依次求 $\\lim_{x\\to3}\\frac{x-3}{x^2-9}$ 与 $\\lim_{x\\to3}\\frac{\\sqrt{1+x}-2}{x-3}$。",
  "a": "\\frac16,\\ \\frac14",
  "steps": [
   "$(1)\\quad \\lim_{x\\to3}\\frac{x-3}{(x-3)(x+3)}$",
   "$=\\lim_{x\\to3}\\frac1{x+3}=\\frac16$",
   "$(2)\\quad \\lim_{x\\to3}\\frac{(1+x)-4}{(x-3)(\\sqrt{1+x}+2)}$",
   "$=\\lim_{x\\to3}\\frac1{\\sqrt{1+x}+2}=\\frac14$"
  ],
  "type": 1,
  "opts": null,
  "accept": "1/6,1/4"
 },
 {
  "id": "14-7",
  "set": 14,
  "ch": 0,
  "page": "1",
  "part": "一 · 第 7 题",
  "point": "第一个重要极限",
  "q": "依次求 $\\lim_{x\\to0}\\frac{\\sin x}{x}$ 与 $\\lim_{x\\to\\infty}x^2\\sin\\frac1{x^2}$。",
  "a": "1,\\ 1",
  "steps": [
   "$(1)\\quad\\lim_{x\\to0}\\frac{\\sin x}x=1$",
   "$(2)\\quad t=\\frac1{x^2}\\to0^+$",
   "$\\lim_{x\\to\\infty}x^2\\sin\\frac1{x^2}=\\lim_{t\\to0^+}\\frac{\\sin t}t=1$"
  ],
  "type": 1,
  "opts": null,
  "accept": "1,1"
 },
 {
  "id": "14-8",
  "set": 14,
  "ch": 0,
  "page": "1",
  "part": "一 · 第 8 题",
  "point": "幂极限",
  "q": "求 $\\lim_{x\\to\\infty}\\left(1-\\frac{1}{x}\\right)^x$ 和 $\\lim_{x\\to0}(1-2x)^{\\normalsize\\textstyle \\frac{1}{x}}$。若 $\\lim_{x\\to\\infty}\\left(1-\\frac{k}{x}\\right)^x=e^3$，再求 $k$。",
  "a": "e^{-1},\\ e^{-2},\\ -3",
  "steps": [
   "用 $\\ln(1+u)\\sim u$（$u\\to0$）求各幂式的对数极限。",
   "$\\lim_{x\\to\\infty}x\\ln\\left(1-\\frac1x\\right)=-1$",
   "$\\lim_{x\\to0}\\frac{\\ln(1-2x)}x=-2$",
   "因此前两式分别为 $e^{-1},e^{-2}$。",
   "$\\lim_{x\\to\\infty}x\\ln\\left(1-\\frac{k}{x}\\right)=-k=3$",
   "$\\therefore\\ k=-3$"
  ],
  "type": 1,
  "opts": null,
  "accept": "e^-1,e^-2,-3"
 },
 {
  "id": "14-9",
  "set": 14,
  "ch": 0,
  "page": "1",
  "part": "一 · 第 9 题",
  "point": "有理函数的极限",
  "q": "依次求 $x\\to\\infty$ 时 $\\frac{3x^2+2x-1}{4x^2-5x+9}$、$\\frac{3x^4+2x-1}{4x^2-5x+9}$、$\\frac{3x^2+2x-1}{4x^3-5x+9}$ 的极限，以及第一式在 $x\\to0$ 时的极限。",
  "a": "\\frac34,\\ +\\infty,\\ 0,\\ -\\frac19",
  "steps": [
   "当 $x\\to\\infty$ 时，分别取分子、分母的最高次项。",
   "$(1)\\quad \\lim_{x\\to\\infty}\\frac{3x^2}{4x^2}=\\frac34$",
   "$(2)\\quad \\lim_{x\\to\\infty}\\frac34x^2=+\\infty$",
   "$(3)\\quad \\lim_{x\\to\\infty}\\frac3{4x}=0$",
   "$(4)\\quad \\lim_{x\\to0}\\frac{3x^2+2x-1}{4x^2-5x+9}=\\frac{0+0-1}{0-0+9}=-\\frac19$"
  ],
  "type": 1,
  "opts": null,
  "accept": "3/4,+∞,0,-1/9"
 },
 {
  "id": "14-10",
  "set": 14,
  "ch": 0,
  "page": "1",
  "part": "一 · 第 10 题",
  "point": "间断点",
  "q": "函数 $f(x)=\\frac{x^2-1}{x^2-3x+2}$ 有几个间断点？其中可去间断点在哪里？",
  "a": "2\\text{ 个，可去间断点为 }x=1",
  "steps": [
   "$f(x)=\\frac{(x-1)(x+1)}{(x-1)(x-2)}=\\frac{x+1}{x-2}\\quad(x\\ne1,2)$",
   "$\\lim_{x\\to1}f(x)=-2,\\quad\\lim_{x\\to2}|f(x)|=+\\infty$",
   "两个间断点分别为 $x=1$ 和 $x=2$，只有 $x=1$ 是可去间断点。"
  ],
  "type": 1,
  "opts": null,
  "accept": "2,1"
 },
 {
  "id": "14-11",
  "set": 14,
  "ch": 0,
  "page": "1",
  "part": "二 · 第 1 题",
  "point": "双向极限",
  "q": "下列极限中，哪一个存在？（$\\infty$ 表示双向无穷）",
  "a": "A",
  "steps": [
   "A 约分后为 $1+\\frac{1}{x}\\to1$。",
   "B 的分母趋零且变号，C 的左右极限不同，D 在正负无穷处分别趋于 $1,-1$。"
  ],
  "type": 0,
  "opts": [
   "$\\lim_{x\\to\\infty}\\frac{x^2(x+1)}{x^3}$",
   "$\\lim_{x\\to0}\\frac1{2^x-1}$",
   "$\\lim_{x\\to0}e^{\\normalsize\\textstyle \\frac{1}{x}}$",
   "$\\lim_{x\\to\\infty}\\frac{\\sqrt{x^2+1}}x$"
  ]
 },
 {
  "id": "14-12",
  "set": 14,
  "ch": 0,
  "page": "1",
  "part": "二 · 第 2 题",
  "point": "指数极限判断",
  "q": "下列关于极限的说法正确的是（$\\infty$ 表示双向无穷）",
  "a": "A",
  "steps": [
   "$e^x$ 在正负无穷处的行为不同。",
   "B、D 中指数趋零，极限为 1。C 化成 $1-\\frac{1}{x}$，极限也为 1。"
  ],
  "type": 0,
  "opts": [
   "$\\lim_{x\\to\\infty}e^x$ 不存在",
   "$\\lim_{x\\to\\infty}e^{\\normalsize\\textstyle \\frac{1}{x}}=0$",
   "$\\lim_{x\\to\\infty}\\frac{x-1}{x}=0$",
   "$\\lim_{x\\to+\\infty}e^{\\normalsize\\textstyle -\\frac{1}{x}}=0$"
  ]
 },
 {
  "id": "14-13",
  "set": 14,
  "ch": 0,
  "page": "1",
  "part": "二 · 第 3 题",
  "point": "极限与点值",
  "q": "若 $\\lim_{x\\to x_0} f(x)=A$，下列说法中错误的是",
  "a": "C",
  "steps": [
   "极限取决于去心邻域，不要求该点有定义。",
   "左右极限都等于 $A$，也可以写成常数加无穷小。点值等于极限还需连续条件。"
  ],
  "type": 0,
  "opts": [
   "$f(x_0^-)=f(x_0^+)=A$",
   "$A$ 与 $f(x_0)$ 是否存在无关",
   "$f(x_0)=A$",
   "$f(x)=A+\\alpha$，其中 $\\alpha\\to0$"
  ]
 },
 {
  "id": "14-14",
  "set": 14,
  "ch": 0,
  "page": "1",
  "part": "二 · 第 4 题",
  "point": "重要极限判断",
  "q": "下列极限正确的是",
  "a": "B",
  "steps": [
   "$\\left(1+\\frac{1}{x}\\right)^x$ 是第二个重要极限的标准形式。",
   "C 用洛必达法则得 0，D 趋向 $e$。"
  ],
  "type": 0,
  "opts": [
   "$\\lim_{x\\to\\infty}\\left(1+\\frac{1}{x}\\right)^x=1$",
   "$\\lim_{x\\to\\infty}\\left(1+\\frac{1}{x}\\right)^x=e$",
   "$\\lim_{x\\to+\\infty}\\frac{\\ln x}x=1$",
   "$\\lim_{x\\to0}(1+x)^{\\normalsize\\textstyle \\frac{1}{x}}=1$"
  ]
 },
 {
  "id": "14-15",
  "set": 14,
  "ch": 0,
  "page": "2",
  "part": "二 · 第 5 题",
  "point": "幂极限求参数",
  "q": "若 $\\lim_{x\\to0}\\left(1-\\frac{x}{k}\\right)^{\\normalsize\\textstyle \\frac{1}{x}}=e^2$，则 $k$ 等于",
  "a": "A",
  "steps": [
   "底数增量与指数相乘为 $-\\frac{1}{k}$。",
   "比较指数得 $-\\frac{1}{k}=2$，所以 $k=-\\frac{1}{2}$。"
  ],
  "type": 0,
  "opts": [
   "$-\\frac12$",
   "$\\frac12$",
   "$-2$",
   "$2$"
  ]
 },
 {
  "id": "14-16",
  "set": 14,
  "ch": 0,
  "page": "2",
  "part": "二 · 第 6 题",
  "point": "对数函数的间断点",
  "q": "函数 $y=\\frac1{\\ln|x-4|}$ 的间断点有几个？",
  "a": "C",
  "steps": [
   "真数为零给出 $x=4$。",
   "对数为零时 $|x-4|=1$，又有 $3,5$ 两点，共三点。"
  ],
  "type": 0,
  "opts": [
   "$1$",
   "$2$",
   "$3$",
   "$4$"
  ]
 },
 {
  "id": "14-17",
  "set": 14,
  "ch": 0,
  "page": "2",
  "part": "三 · 第 1 题",
  "point": "幂极限",
  "q": "求极限 $\\lim_{x\\to 0}\\left(1+\\frac{4x}3\\right)^{\\normalsize\\textstyle \\frac{2}{x}+1}$。",
  "a": "e^{\\normalsize\\textstyle \\frac{8}{3}}",
  "steps": [
   "设 $y$ 为极限号内的式子。$\\ln y=\\left(\\frac2x+1\\right)\\ln\\left(1+\\frac{4x}3\\right)$",
   "$\\sim\\left(\\frac2x+1\\right)\\frac{4x}3\\to\\frac83$",
   "$\\therefore\\ \\lim_{x\\to0}y=e^{\\normalsize\\textstyle \\frac83}$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "14-18",
  "set": 14,
  "ch": 0,
  "page": "2",
  "part": "三 · 第 2 题",
  "point": "幂极限",
  "q": "求极限 $\\lim_{x\\to \\infty}\\left(1-\\frac5{2x}\\right)^{\\normalsize\\textstyle \\frac{x}{3}}$。",
  "a": "e^{\\normalsize\\textstyle -\\frac{5}{6}}",
  "steps": [
   "设 $y$ 为极限号内的式子。$\\ln y=\\frac x3\\ln\\left(1-\\frac5{2x}\\right)$",
   "$\\sim\\frac x3\\left(-\\frac5{2x}\\right)=-\\frac56$",
   "$\\therefore\\ \\lim_{x\\to\\infty}y=e^{\\normalsize\\textstyle -\\frac56}$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "14-19",
  "set": 14,
  "ch": 0,
  "page": "2",
  "part": "三 · 第 3 题",
  "point": "分式幂极限",
  "q": "求极限 $\\lim_{x\\to \\infty}\\left(\\frac{2x+3}{2x-3}\\right)^x$。",
  "a": "e^3",
  "steps": [
   "设 $y$ 为极限号内的式子。$\\ln y=x\\ln\\left(1+\\frac6{2x-3}\\right)$",
   "$\\sim\\frac{6x}{2x-3}\\to3$",
   "$\\therefore\\ \\lim_{x\\to\\infty}y=e^3$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "14-20",
  "set": 14,
  "ch": 0,
  "page": "2",
  "part": "三 · 第 4 题",
  "point": "等价无穷小",
  "q": "求极限 $\\lim_{x\\to 0}\\frac{\\ln(1-2x)}{e^{3x}-1}$。",
  "a": "-\\frac23",
  "steps": [
   "$\\ln(1-2x)\\sim-2x,\\quad e^{3x}-1\\sim3x$",
   "$\\text{原式}=\\lim_{x\\to0}\\frac{-2x}{3x}=-\\frac23$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "14-21",
  "set": 14,
  "ch": 0,
  "page": "2",
  "part": "第四大题",
  "point": "分段函数的连续性",
  "q": "设 $f(x)=\\begin{cases}x\\sin x+b&x<0\\\\a+1&x=0\\\\\\dfrac{2\\ln(1+x)}x&x>0\\end{cases}$，求零点左右极限及连续条件。",
  "a": "f(0^-)=b,\\ f(0^+)=2;\\ a=1,\\ b=2",
  "steps": [
   "$f(0^-)=\\lim_{x\\to0^-}(x\\sin x+b)=b$",
   "$f(0^+)=2\\lim_{x\\to0^+}\\frac{\\ln(1+x)}x=2$",
   "连续当且仅当 $b=a+1=2$，故 $a=1,\\ b=2$。"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "15-1",
  "set": 15,
  "ch": 1,
  "page": "1",
  "part": "一 · 第 1 题",
  "point": "导数定义的变形",
  "q": "已知相应导数存在，依次求 $\\lim_{h\\to0}\\frac{f(x_0-3h)-f(x_0)}h$、$\\lim_{x\\to0}\\frac{f(x)}x$（$f(0)=0$）与 $\\lim_{h\\to0}\\frac{f(x_0+h)-f(x_0-h)}h$。",
  "a": "-3f'(x_0),\\ f'(0),\\ 2f'(x_0)",
  "steps": [
   "$(1)\\quad-3\\lim_{h\\to0}\\frac{f(x_0-3h)-f(x_0)}{-3h}=-3f'(x_0)$",
   "$(2)\\quad\\lim_{x\\to0}\\frac{f(x)-f(0)}{x-0}=f'(0)$",
   "$(3)\\quad \\lim_{h\\to0}\\frac{f(x_0+h)-f(x_0)}h$",
   "$+\\lim_{h\\to0}\\frac{f(x_0-h)-f(x_0)}{-h}$",
   "$=f'(x_0)+f'(x_0)=2f'(x_0)$"
  ],
  "type": 1,
  "opts": null
 },
 {
  "id": "15-2",
  "set": 15,
  "ch": 1,
  "page": "1",
  "part": "一 · 第 2 题",
  "point": "幂与指数求导",
  "q": "依次求 $3x^2-\\frac1{x^2}+5$、$x^9+9^x+\\ln9$ 的导数。",
  "a": "6x+\\frac2{x^3},\\quad9x^8+9^x\\ln9",
  "steps": [
   "$(1)\\quad y'=6x-(-2)x^{-3}=6x+\\frac2{x^3}$",
   "$(2)\\quad y^\\prime=(x^9)^\\prime+(9^x)^\\prime+(\\ln9)^\\prime=9x^8+9^x\\ln9$"
  ],
  "type": 1,
  "opts": null
 },
 {
  "id": "15-3",
  "set": 15,
  "ch": 1,
  "page": "1",
  "part": "一 · 第 3 题",
  "point": "乘积与商求导",
  "q": "依次求 $x\\ln x$ 和 $\\frac{1+\\cos x}{\\sin x}$ 的导数。",
  "a": "\\ln x+1,\\quad \\frac1{\\cos x-1}",
  "steps": [
   "$(1)\\quad y'=\\ln x+x\\cdot\\frac1x=\\ln x+1$",
   "$(2)\\quad y'=\\frac{-\\sin^2x-(1+\\cos x)\\cos x}{\\sin^2x}$",
   "$=\\frac{-(1+\\cos x)}{(1-\\cos x)(1+\\cos x)}=\\frac1{\\cos x-1}$"
  ],
  "type": 1,
  "opts": null
 },
 {
  "id": "15-4",
  "set": 15,
  "ch": 1,
  "page": "1",
  "part": "一 · 第 4 题",
  "point": "链式法则",
  "q": "依次求 $e^{-x^2+2x-1}$ 和 $\\sqrt{3x-1}$ 的导数。",
  "a": "2(1-x)e^{-x^2+2x-1},\\quad \\frac3{2\\sqrt{3x-1}}",
  "steps": [
   "$(1)\\quad y'=e^{-x^2+2x-1}(-2x+2)$",
   "$=2(1-x)e^{-x^2+2x-1}$",
   "$(2)\\quad y'=\\frac{(3x-1)'}{2\\sqrt{3x-1}}=\\frac3{2\\sqrt{3x-1}}$"
  ],
  "type": 1,
  "opts": null
 },
 {
  "id": "15-5",
  "set": 15,
  "ch": 1,
  "page": "1",
  "part": "一 · 第 5 题",
  "point": "复合函数求导",
  "q": "依次求 $\\ln(2-x)$ 与 $\\cos(x^2+5)$ 的导数。",
  "a": "-\\frac1{2-x},\\quad-2x\\sin(x^2+5)",
  "steps": [
   "$(1)\\quad y'=\\frac{(2-x)'}{2-x}=-\\frac1{2-x}$",
   "$(2)\\quad y'=-\\sin(x^2+5)\\,(x^2+5)'$",
   "$=-2x\\sin(x^2+5)$"
  ],
  "type": 1,
  "opts": null
 },
 {
  "id": "15-6",
  "set": 15,
  "ch": 1,
  "page": "1",
  "part": "一 · 第 6 题",
  "point": "二阶导数",
  "q": "设 $y=2x^2+\\ln x$，求 $y''$ 及 $y''(1)$。",
  "a": "4-\\frac1{x^2},\\quad3",
  "steps": [
   "$y'=4x+\\frac1x,\\quad y''=4-\\frac1{x^2}$",
   "$y''(1)=4-1=3$"
  ],
  "type": 1,
  "opts": null,
  "accept": "4-1/x^2,3"
 },
 {
  "id": "15-7",
  "set": 15,
  "ch": 1,
  "page": "1",
  "part": "一 · 第 7 题",
  "point": "指数函数高阶导数",
  "q": "设 $f(x)=a^x$，$a>0$，求 $f^{(n)}(x)$。",
  "a": "a^x(\\ln a)^n",
  "steps": [
   "$f'=a^x\\ln a,\\quad f''=a^x(\\ln a)^2$",
   "每求导一次多乘一个常数 $\\ln a$，故 $f^{(n)}(x)=a^x(\\ln a)^n$。"
  ],
  "type": 1,
  "opts": null
 },
 {
  "id": "15-8",
  "set": 15,
  "ch": 1,
  "page": "1",
  "part": "一 · 第 8 题",
  "point": "多项式高阶导数",
  "q": "设 $y=8x^7-5x^4+3x-1$，求 $y^{(8)}$。",
  "a": "0",
  "steps": [
   "$y^{(7)}=8\\cdot7!$",
   "$y^{(8)}=(8\\cdot7!)'=0$"
  ],
  "type": 1,
  "opts": null,
  "accept": "0"
 },
 {
  "id": "15-9",
  "set": 15,
  "ch": 1,
  "page": "1",
  "part": "一 · 第 9 题",
  "point": "微分",
  "q": "设 $y=\\frac{1}{x}+2\\sqrt x$，求 $dy$ 以及 $x=1$ 时的微分。",
  "a": "\\left(-\\frac1{x^2}+\\frac1{\\sqrt{x}}\\right)\\,dx,\\quad0",
  "steps": [
   "$y'=-x^{-2}+2\\cdot\\frac12x^{\\normalsize\\textstyle -\\frac12}$",
   "$dy=\\left(-\\frac1{x^2}+\\frac1{\\sqrt x}\\right)dx$",
   "$dy\\big|_{x=1}=(-1+1)dx=0$"
  ],
  "type": 1,
  "opts": null
 },
 {
  "id": "15-10",
  "set": 15,
  "ch": 1,
  "page": "1",
  "part": "一 · 第 10 题",
  "point": "切线斜率",
  "q": "曲线 $y=x+e^x$ 在 $(0,1)$ 处的切线斜率和切线方程分别为",
  "a": "2,\\quad y=2x+1",
  "steps": [
   "$y'=1+e^x,\\quad k=y'(0)=2$",
   "$y-1=2(x-0)\\Rightarrow y=2x+1$"
  ],
  "type": 1,
  "opts": null,
  "accept": "2,y=2x+1"
 },
 {
  "id": "15-11",
  "set": 15,
  "ch": 1,
  "page": "1",
  "part": "二 · 第 1 题",
  "point": "差商极限",
  "q": "设 $f(x)=\\cos x$，求 $\\lim_{h\\to0}\\frac{f(a)-f(a-h)}h$。",
  "a": "B",
  "steps": [
   "同时反转分子、分母符号，以 $-h$ 为增量。",
   "差商趋向 $f'(a)=-\\sin a$。"
  ],
  "type": 0,
  "opts": [
   "$\\sin a$",
   "$-\\sin a$",
   "$\\cos a$",
   "$-\\cos a$"
  ]
 },
 {
  "id": "15-12",
  "set": 15,
  "ch": 1,
  "page": "1",
  "part": "二 · 第 2 题",
  "point": "可导与连续",
  "q": "函数在一点可导是它在该点连续的什么条件？",
  "a": "C",
  "steps": [
   "可导必连续。",
   "反例 $|x|$ 在零点连续却不可导，逆命题不成立。"
  ],
  "type": 0,
  "opts": [
   "必要条件",
   "充分必要条件",
   "充分条件",
   "无关条件"
  ]
 },
 {
  "id": "15-13",
  "set": 15,
  "ch": 1,
  "page": "1",
  "part": "二 · 第 3 题",
  "point": "可导的必要条件",
  "q": "设 $f(x)$ 在 $x_0$ 处不连续，则",
  "a": "B",
  "steps": [
   "由可导必连续的逆否命题得不可导。",
   "间断点的极限可能存在，也可能不存在。"
  ],
  "type": 0,
  "opts": [
   "$f'(x_0)$ 必存在",
   "$f'(x_0)$ 必不存在",
   "极限必存在",
   "极限必不存在"
  ]
 },
 {
  "id": "15-14",
  "set": 15,
  "ch": 1,
  "page": "1",
  "part": "二 · 第 4 题",
  "point": "尖点处的可导性",
  "q": "函数 $y=|x+3|$ 在 $x=-3$ 处",
  "a": "C",
  "steps": [
   "该点左右极限和函数值都为零。",
   "左右导数为 $-1$ 与 $1$，故不可导。"
  ],
  "type": 0,
  "opts": [
   "无极限",
   "有极限但不连续",
   "连续但不可导",
   "可导且可微"
  ]
 },
 {
  "id": "15-15",
  "set": 15,
  "ch": 1,
  "page": "1",
  "part": "二 · 第 5 题",
  "point": "可导与可微",
  "q": "一元函数在一点可导是它在该点可微的什么条件？",
  "a": "B",
  "steps": [
   "一元函数可导时，增量可写为 $f'(x_0)h+o(h)$。",
   "反之除以 $h$ 再取极限得到导数，故二者等价。"
  ],
  "type": 0,
  "opts": [
   "必要条件",
   "充分必要条件",
   "充分条件",
   "无关条件"
  ]
 },
 {
  "id": "15-16",
  "set": 15,
  "ch": 1,
  "page": "1",
  "part": "二 · 第 6 题",
  "point": "连续的充分条件",
  "q": "以下哪一项不是 $f$ 在 $x_0$ 处连续的充分条件？",
  "a": "A",
  "steps": [
   "极限存在还要与函数值相同才能连续。",
   "可微、可导均推出连续，最后一项是连续的定义。"
  ],
  "type": 0,
  "opts": [
   "$\\lim_{x\\to x_0}f(x)$ 存在",
   "$f'(x_0)$ 存在",
   "$f$ 在 $x_0$ 可微",
   "$\\lim_{x\\to x_0}f(x)=f(x_0)$"
  ]
 },
 {
  "id": "15-17",
  "set": 15,
  "ch": 1,
  "page": "2",
  "part": "二 · 第 7 题",
  "point": "单侧导数",
  "q": "函数在 $x=0$ 处可导的充要条件是",
  "a": "B",
  "steps": [
   "可导等价于差商的双侧极限存在且有限。",
   "因此左右导数必须存在且相等，只存在还不够。"
  ],
  "type": 0,
  "opts": [
   "在零点连续",
   "左右导数都存在且相等",
   "左右导数都存在",
   "$\\lim_{x\\to0}f'(x)$ 存在"
  ]
 },
 {
  "id": "15-18",
  "set": 15,
  "ch": 1,
  "page": "2",
  "part": "二 · 第 8 题",
  "point": "已知切线斜率求点",
  "q": "曲线 $y=x^2+2x-3$ 上切线斜率为 6 的点是",
  "a": "C",
  "steps": [
   "令导数 $2x+2=6$，解得 $x=2$。",
   "代入原函数得 $y=4+4-3=5$。"
  ],
  "type": 0,
  "opts": [
   "$(1,0)$",
   "$(-3,0)$",
   "$(2,5)$",
   "$(-2,-3)$"
  ]
 },
 {
  "id": "15-19",
  "set": 15,
  "ch": 1,
  "page": "2",
  "part": "二 · 第 9 题",
  "point": "对数曲线的切线",
  "q": "曲线 $y=\\ln x$ 在与 $x=e$ 的交点处的切线是",
  "a": "A",
  "steps": [
   "交点为 $(e,1)$，斜率为 $\\frac{1}{e}$。",
   "由 $y-1=\\frac{x-e}e$ 整理得 $x-ey=0$。"
  ],
  "type": 0,
  "opts": [
   "$x-ey=0$",
   "$x-ey-2=0$",
   "$ex-y=0$",
   "$ex-y-e=0$"
  ]
 },
 {
  "id": "15-20",
  "set": 15,
  "ch": 1,
  "page": "2",
  "part": "二 · 第 10 题",
  "point": "复合微分",
  "q": "设 $y=\\cos^2 2x$，则 $dy$ 为",
  "a": "D",
  "steps": [
   "令 $u=\\cos2x$，由 $d(u^2)=2u\\,du$ 得 D。",
   "完全展开为 $-4\\cos2x\\sin2x\\,dx$，注意内层因子 2。"
  ],
  "type": 0,
  "opts": [
   "$(\\cos^2 2x)'(2x)'dx$",
   "$(\\cos^2 2x)'d\\cos2x$",
   "$-2\\cos2x\\sin2x\\,dx$",
   "$2\\cos2x\\,d\\cos2x$"
  ]
 },
 {
  "id": "15-21",
  "set": 15,
  "ch": 1,
  "page": "2",
  "part": "三 · 第 1 题",
  "point": "导数与点值",
  "q": "设 $y=4x^6-\\frac{2}{x}+7\\ln x+21$，求 $y'$ 和 $y'(1)$。",
  "a": "y'=24x^5+\\frac2{x^2}+\\frac{7}{x},\\quad y'(1)=33",
  "steps": [
   "$y'=24x^5-2(-x^{-2})+\\frac7x$",
   "$=24x^5+\\frac2{x^2}+\\frac7x$",
   "$y'(1)=24+2+7=33$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "15-22",
  "set": 15,
  "ch": 1,
  "page": "2",
  "part": "三 · 第 2 题",
  "point": "指数与三角乘积",
  "q": "求函数 $y=3e^{-3x}\\cos2x$ 的导数。",
  "a": "-3e^{-3x}(3\\cos2x+2\\sin2x)",
  "steps": [
   "$y'=3[-3e^{-3x}\\cos2x-2e^{-3x}\\sin2x]$",
   "$=-3e^{-3x}(3\\cos2x+2\\sin2x)$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "15-23",
  "set": 15,
  "ch": 1,
  "page": "2",
  "part": "三 · 第 3 题",
  "point": "二阶导数",
  "q": "设 $y=(1+x^2)\\ln(1+x^2)$，求 $y''$。",
  "a": "2\\ln(1+x^2)+2+\\frac{4x^2}{1+x^2}",
  "steps": [
   "$y'=2x\\ln(1+x^2)+(1+x^2)\\frac{2x}{1+x^2}$",
   "$=2x\\ln(1+x^2)+2x$",
   "$y''=2\\ln(1+x^2)+2x\\frac{2x}{1+x^2}+2$",
   "$=2\\ln(1+x^2)+2+\\frac{4x^2}{1+x^2}$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "15-24",
  "set": 15,
  "ch": 1,
  "page": "2",
  "part": "三 · 第 4 题",
  "point": "隐函数求导",
  "q": "求方程 $y=1-xe^y$ 所确定的隐函数的导数 $\\frac{dy}{dx}$。",
  "a": "-\\frac{e^y}{1+xe^y}",
  "steps": [
   "$y'=-e^y-xe^yy'$",
   "$(1+xe^y)y'=-e^y$",
   "$\\therefore\\ y'=-\\frac{e^y}{1+xe^y}$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "15-25",
  "set": 15,
  "ch": 1,
  "page": "2",
  "part": "三 · 第 5 题",
  "point": "隐函数切线",
  "q": "求曲线 $x^2+xy+y^2=4$ 在 $(2,-2)$ 处的切线方程。",
  "a": "y=x-4",
  "steps": [
   "$2x+y+xy'+2yy'=0$",
   "$y'=-\\frac{2x+y}{x+2y},\\quad k=-\\frac{4-2}{2-4}=1$",
   "$y+2=x-2\\Rightarrow y=x-4$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "16-1",
  "set": 16,
  "ch": 2,
  "page": "1",
  "part": "一 · 第 1 题",
  "point": "单调性判别",
  "q": "在区间内可导，若 $f'<0$、$f'>0$，函数分别怎样变化？",
  "a": "\\text{单调递减，单调递增}",
  "steps": [
   "任取 $a<x_1<x_2<b$。由拉格朗日中值定理，存在 $\\xi\\in(x_1,x_2)$ 使",
   "$f(x_2)-f(x_1)=f'(\\xi)(x_2-x_1)$",
   "当 $f'<0$ 时上式为负，故单调递减。当 $f'>0$ 时上式为正，故单调递增。"
  ],
  "type": 1,
  "opts": null,
  "accept": "单调递减,单调递增"
 },
 {
  "id": "16-2",
  "set": 16,
  "ch": 2,
  "page": "1",
  "part": "一 · 第 2 题",
  "point": "极值点与极值",
  "q": "连续函数在 $(a,b),(b,c),(c,d)$ 上依次递增、递减、递增。依次写出极大值点、极大值、极小值点、极小值。",
  "a": "b,\\ f(b),\\ c,\\ f(c)",
  "steps": [
   "在 $b$ 处由递增转为递减，极大值点为 $b$，极大值为 $f(b)$。",
   "在 $c$ 处由递减转为递增，极小值点为 $c$，极小值为 $f(c)$。"
  ],
  "type": 1,
  "opts": null,
  "accept": "b,f(b),c,f(c)"
 },
 {
  "id": "16-3",
  "set": 16,
  "ch": 2,
  "page": "1",
  "part": "一 · 第 3 题",
  "point": "凹凸性判别",
  "q": "二阶可导函数在区间内满足 $f''<0$ 或 $f''>0$ 时，分别判断凹凸性（按教材约定）。",
  "a": "\\text{凸，凹}",
  "steps": [
   "$f''<0$ 时，$f'$ 递减，曲线向下弯，按教材记为凸。",
   "$f''>0$ 时，$f'$ 递增，曲线向上弯，按教材记为凹。"
  ],
  "type": 1,
  "opts": null,
  "accept": "凸,凹"
 },
 {
  "id": "16-4",
  "set": 16,
  "ch": 2,
  "page": "1",
  "part": "一 · 第 4 题",
  "point": "平均成本和边际成本",
  "q": "钻头总成本为 $C(Q)=1000+25Q-0.1Q^2$（百元）。写出平均成本、边际成本函数及两者在产量 10 时的值，解释含义。",
  "a": "\\bar C(Q)=\\frac{1000}Q+25-0.1Q,\\quad\\bar C(10)=124,\\quad C^\\prime(Q)=25-0.2Q,\\quad C^\\prime(10)=23",
  "steps": [
   "$\\bar C(Q)=\\frac{C(Q)}Q=\\frac{1000}Q+25-0.1Q$",
   "$\\bar C(10)=100+25-1=124$",
   "生产 10 个时，每个钻头平均成本为 124 百元。",
   "$C'(Q)=25-0.2Q,\\quad C'(10)=25-2=23$",
   "产量为 10 个时，再生产一个钻头的总成本增量约为 23 百元。"
  ],
  "type": 1,
  "opts": null
 },
 {
  "id": "16-5",
  "set": 16,
  "ch": 2,
  "page": "1",
  "part": "一 · 第 5 题",
  "point": "价格弹性",
  "q": "需求函数 $Q=1000-20p$。求弹性函数和 $p=10$ 时的弹性，判断弹性高低及提高收益的调价方向。",
  "a": "E=\\frac p{p-50},\\quad E(10)=-0.25,\\quad\\text{低弹性，宜提价}",
  "steps": [
   "$E(p)=\\frac{pQ'(p)}{Q(p)}=\\frac{-20p}{1000-20p}=\\frac p{p-50}$",
   "$E(10)=\\frac{10}{10-50}=-0.25$",
   "价格上涨 1%，需求量约下降 0.25%。$|E(10)|<1$，为低弹性。",
   "$R'(10)=Q(10)[1+E(10)]=800(1-0.25)=600>0$",
   "故在此价格附近，适当提价可增加总收益。"
  ],
  "type": 1,
  "opts": null
 },
 {
  "id": "16-6",
  "set": 16,
  "ch": 2,
  "page": "1",
  "part": "二 · 第 1 题",
  "point": "单调性与导数",
  "q": "可导函数在区间内单调增加，是该区间内处处 $f'(x)>0$ 的什么条件？",
  "a": "A",
  "steps": [
   "导数恒正一定推出严格递增。",
   "$x^3$ 严格递增，但在零点导数为零，故反向不成立。"
  ],
  "type": 0,
  "opts": [
   "必要条件",
   "充分条件",
   "充分必要条件",
   "以上都不对"
  ]
 },
 {
  "id": "16-7",
  "set": 16,
  "ch": 2,
  "page": "1",
  "part": "二 · 第 2 题",
  "point": "极值候选点",
  "q": "函数在区间内部所有可能的极值点是",
  "a": "C",
  "steps": [
   "在可导的内点取得极值时，导数必为零。",
   "像 $|x|$ 的原点一样，不可导点也可能取到极值。"
  ],
  "type": 0,
  "opts": [
   "驻点",
   "一阶不可导点",
   "驻点和一阶不可导点",
   "不确定"
  ]
 },
 {
  "id": "16-8",
  "set": 16,
  "ch": 2,
  "page": "1",
  "part": "二 · 第 3 题",
  "point": "单调性与凹凸性",
  "q": "若区间内 $f'>0$ 且 $f''<0$，则曲线如何变化？",
  "a": "B",
  "steps": [
   "一阶导数为正，函数递增。",
   "二阶导数为负，斜率变小，曲线向下弯。"
  ],
  "type": 0,
  "opts": [
   "递增且向上弯",
   "递增且向下弯",
   "递减且向上弯",
   "递减且向下弯"
  ]
 },
 {
  "id": "16-9",
  "set": 16,
  "ch": 2,
  "page": "1",
  "part": "二 · 第 4 题",
  "point": "由曲线判断导数符号",
  "q": "原图中的需求曲线随价格增加而下降，并且越来越平缓。它的导数符号是",
  "a": "C",
  "steps": [
   "向右下降说明切线斜率为负。",
   "由陡变缓表示斜率从更负的值逐渐增大，故二阶导数为正。"
  ],
  "type": 0,
  "opts": [
   "$f'>0,\\ f''>0$",
   "$f'>0,\\ f''<0$",
   "$f'<0,\\ f''>0$",
   "$f'<0,\\ f''<0$"
  ]
 },
 {
  "id": "16-10",
  "set": 16,
  "ch": 2,
  "page": "2",
  "part": "二 · 第 5 题",
  "point": "极值的条件",
  "q": "$f'(x_0)=0$ 是函数在 $x_0$ 取得极值的什么条件（未假设函数处处可导）？",
  "a": "D",
  "steps": [
   "$x^3$ 在零点导数为零却没有极值，所以不充分。",
   "$|x|$ 在零点有极小值却不可导，所以也不必要。"
  ],
  "type": 0,
  "opts": [
   "必要条件",
   "充分条件",
   "充分必要条件",
   "以上都不对"
  ]
 },
 {
  "id": "16-11",
  "set": 16,
  "ch": 2,
  "page": "2",
  "part": "二 · 第 6 题",
  "point": "变化速度",
  "q": "在区间内 $f'<0$，$f''>0$，则函数",
  "a": "D",
  "steps": [
   "一阶导数为负，函数递减。",
   "二阶导数为正，斜率上升并趋向不那么负的值，下降速度变慢。"
  ],
  "type": 0,
  "opts": [
   "越增越快",
   "越增越慢",
   "越减越快",
   "越减越慢"
  ]
 },
 {
  "id": "16-12",
  "set": 16,
  "ch": 2,
  "page": "2",
  "part": "二 · 第 7 题",
  "point": "含参单调性",
  "q": "函数 $y=ax^2$ 在 $(0,+\\infty)$ 内严格单调递增，$a$ 应满足",
  "a": "B",
  "steps": [
   "当 $x>0$ 时，导数 $2ax$ 与 $a$ 同号。",
   "$a=0$ 会得到常函数，故只能取正数。"
  ],
  "type": 0,
  "opts": [
   "$a<0$",
   "$a>0$",
   "$a\\le0$",
   "$a\\ge0$"
  ]
 },
 {
  "id": "16-13",
  "set": 16,
  "ch": 2,
  "page": "2",
  "part": "二 · 第 8 题",
  "point": "边际收入的含义",
  "q": "边际收入 $MR(46)=20$ 元每件，其经济含义是",
  "a": "D",
  "steps": [
   "边际收入表示在当前销量基础上增加单位销量的近似收入增量。",
   "从 46 到 47 增加的是第 47 件的收入。"
  ],
  "type": 0,
  "opts": [
   "销售 46 件的总收入约为 20 元",
   "第 46 件的收入约为 20 元",
   "销售 47 件的总收入约为 20 元",
   "第 47 件的收入约为 20 元"
  ]
 },
 {
  "id": "16-14",
  "set": 16,
  "ch": 2,
  "page": "2",
  "part": "二 · 第 9 题",
  "point": "边际利润估算",
  "q": "产量 50 件时总利润为 10000 元，边际利润为 $-100$ 元每件。产量 51 件时总利润约为多少元？",
  "a": "D",
  "steps": [
   "用线性近似 $\\Delta L\\approx L'(50)\\Delta Q$。",
   "增加一件后，总利润约为 $10000-100=9900$ 元。"
  ],
  "type": 0,
  "opts": [
   "$100$",
   "$-100$",
   "$10100$",
   "$9900$"
  ]
 },
 {
  "id": "16-15",
  "set": 16,
  "ch": 2,
  "page": "2",
  "part": "二 · 第 10 题",
  "point": "需求量的相对变化",
  "q": "需求函数为 $Q=100e^{-0.003p}$，价格从 100 元升到 101 元，需求量约怎样变化？",
  "a": "B",
  "steps": [
   "相对变化量近似为 $(\\frac{Q'}Q)\\Delta p$。",
   "代入增量 1 得 $-0.003=-0.3\\%$。"
  ],
  "type": 0,
  "opts": [
   "上升 0.3%",
   "下降 0.3%",
   "上升 30%",
   "下降 30%"
  ]
 },
 {
  "id": "16-16",
  "set": 16,
  "ch": 2,
  "page": "2",
  "part": "三 · 第 1 题",
  "point": "差商极限",
  "q": "求极限 $\\lim_{x\\to a}\\frac{\\sin x-\\sin a}{x-a}$。",
  "a": "\\cos a",
  "steps": [
   "令 $h=x-a$，原式为 $\\lim_{h\\to0}\\frac{\\sin(a+h)-\\sin a}{h}$。",
   "$\\text{原式}=(\\sin x)^\\prime\\big|_{x=a}=\\cos a$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "16-17",
  "set": 16,
  "ch": 2,
  "page": "2",
  "part": "三 · 第 2 题",
  "point": "通分与洛必达",
  "q": "求极限 $\\lim_{x\\to 0}\\left(\\frac1{1-e^x}+\\frac1x\\right)$。",
  "a": "\\frac12",
  "steps": [
   "$\\text{原式}=\\lim_{x\\to0}\\frac{x+1-e^x}{x(1-e^x)}$",
   "$\\overset{\\text{洛}}{=}\\lim_{x\\to0}\\frac{1-e^x}{1-e^x-xe^x}$",
   "$\\overset{\\text{洛}}{=}\\lim_{x\\to0}\\frac{-e^x}{-(2+x)e^x}=\\frac12$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "16-18",
  "set": 16,
  "ch": 2,
  "page": "2",
  "part": "三 · 第 3 题",
  "point": "等价无穷小",
  "q": "求极限 $\\lim_{x\\to 0}\\frac{1-\\cos x}{x\\sin x}$。",
  "a": "\\frac12",
  "steps": [
   "$1-\\cos x\\sim\\frac{x^2}2,\\quad x\\sin x\\sim x^2$",
   "$\\text{原式}=\\lim_{x\\to0}\\frac{\\frac12x^2}{x^2}=\\frac12$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "16-19",
  "set": 16,
  "ch": 2,
  "page": "3",
  "part": "三 · 第 4 题",
  "point": "三角函数换元极限",
  "q": "求极限 $\\lim_{x\\to \\normalsize\\textstyle\\frac{\\pi}{2}}\\frac{\\ln\\sin x}{(\\pi-2x)^2}$。",
  "a": "-\\frac18",
  "steps": [
   "$h=x-\\frac\\pi2,\\quad \\sin x=\\cos h,\\quad \\pi-2x=-2h$",
   "$\\ln\\cos h\\sim\\cos h-1\\sim-\\frac{h^2}2$",
   "$\\text{原式}=\\lim_{h\\to0}\\frac{-h^2}{8h^2}=-\\frac18$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "16-20",
  "set": 16,
  "ch": 2,
  "page": "3",
  "part": "四 · 第 1 题",
  "point": "单调性与极值",
  "q": "求 $y=xe^{-x}$ 的单调区间与极值。",
  "a": "y_{\\max}=\\frac{1}{e},\\quad x=1",
  "steps": [
   "$y'=e^{-x}-xe^{-x}=(1-x)e^{-x}$",
   "当 $x<1$ 时，$y'>0$，故在 $(-\\infty,1)$ 递增。当 $x>1$ 时，$y'<0$，故在 $(1,+\\infty)$ 递减。",
   "所以 $y(1)=\\frac1e$ 是极大值，无极小值。"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "16-21",
  "set": 16,
  "ch": 2,
  "page": "3",
  "part": "四 · 第 2 题",
  "point": "曲线弯曲方向",
  "q": "求曲线 $y=\\frac32x^{\\normalsize\\textstyle \\frac{2}{3}}-x$ 的凹凸区间与拐点。",
  "a": "\\text{无拐点}",
  "steps": [
   "$y'=x^{\\normalsize\\textstyle -\\frac13}-1,\\quad y''=-\\frac1{3x^{\\normalsize\\textstyle \\frac43}}\\quad(x\\ne0)$",
   "在 $(-\\infty,0)$ 和 $(0,+\\infty)$ 上 $y''<0$，曲线均向下弯。零点两侧凹凸性不变，故无拐点。"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "16-22",
  "set": 16,
  "ch": 2,
  "page": "3",
  "part": "四 · 第 3 题",
  "point": "利润与生产策略",
  "q": "利润 $L(Q)=500Q-5Q^2-100$。求产量 20、50、60 时的总利润和边际利润，并据此确定生产策略。",
  "a": "(7900,300),\\ (12400,0),\\ (11900,-100)",
  "steps": [
   "$L(Q)=12400-5(Q-50)^2$",
   "$L'(Q)=500-10Q$",
   "$L(20)=7900,\\quad L'(20)=300$",
   "$L(50)=12400,\\quad L'(50)=0$",
   "$L(60)=11900,\\quad L'(60)=-100$",
   "产量为 20 时增产有利，为 60 时减产有利。产量为 50 时边际利润为零，总利润最大，为 12400，故宜按 50 生产。"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "16-23",
  "set": 16,
  "ch": 2,
  "page": "4",
  "part": "四 · 第 4 题",
  "point": "需求弹性与定价",
  "q": "需求函数 $Q=100e^{-0.75p}$，求价格弹性及 $p=1,\\frac{4}{3},4$ 时的数值，解释调价方向。",
  "a": "E=-0.75p;\\quad-0.75,\\ -1,\\ -3",
  "steps": [
   "$Q'=-0.75Q,\\quad E(p)=\\frac{pQ'}Q=-0.75p$",
   "$E(1)=-0.75,\\quad E\\left(\\frac43\\right)=-1,\\quad E(4)=-3$",
   "价格各上涨 1%，相应需求量约下降 0.75%、1%、3%。",
   "$R'(p)=Q+pQ'=Q(1-0.75p)$",
   "当 $p=1$ 时宜提价，$p=4$ 时宜降价。$p=\\frac43$ 时收益导数由正变负，收益最大，宜保持原价。"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "16-24",
  "set": 16,
  "ch": 2,
  "page": "4",
  "part": "四 · 第 5 题",
  "point": "收益函数的极值与拐点",
  "q": "需求函数为 $Q=e^{-2p}$，价格非负。写出收入函数，分析单调性、极值、凹凸性与拐点。",
  "a": "R=pe^{-2p},\\ R_{\\max}=\\frac1{2e},\\quad (1,e^{-2})",
  "steps": [
   "$R(p)=pQ=pe^{-2p},\\quad p\\ge0$",
   "$R'(p)=(1-2p)e^{-2p}$",
   "在 $(0,\\frac12)$ 递增，在 $(\\frac12,+\\infty)$ 递减，故 $R(\\frac12)=\\frac1{2e}$ 为最大值。端点 $R(0)=0$ 为最小值。",
   "$R''(p)=-2e^{-2p}-2(1-2p)e^{-2p}$",
   "$=4(p-1)e^{-2p}$",
   "在 $(0,1)$ 向下弯，在 $(1,+\\infty)$ 向上弯。$R(1)=e^{-2}$，故拐点为 $(1,e^{-2})$。"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "17-1",
  "set": 17,
  "ch": 3,
  "page": "1",
  "part": "一 · 第 1 题",
  "point": "原函数的定义",
  "q": "若 $F'=f$，则 $F$ 是 $f$ 的什么函数？任意两个这样的函数有什么关系？带任意常数的原函数叫什么，如何记？",
  "a": "\\text{原函数},\\quad\\text{相差常数},\\quad\\text{不定积分},\\quad\\int f(x)\\,dx",
  "steps": [
   "由 $F'(x)=f(x)$，知 $F(x)$ 为 $f(x)$ 的一个原函数。",
   "若 $\\Phi'(x)=f(x)$，则 $(F-\\Phi)'=0$，所以在该区间上 $F-\\Phi=C$。",
   "全体原函数组成不定积分，记为 $\\int f(x)\\,dx=F(x)+C$。"
  ],
  "type": 1,
  "opts": null
 },
 {
  "id": "17-2",
  "set": 17,
  "ch": 3,
  "page": "1",
  "part": "一 · 第 2 题",
  "point": "原函数与导数",
  "q": "若 $x^5$ 是 $f(x)$ 的一个原函数，依次写出 $f(x),f'(x),\\int f(x)\\,dx$。",
  "a": "5x^4,\\ 20x^3,\\ x^5+C",
  "steps": [
   "$f(x)=(x^5)'=5x^4$",
   "$f'(x)=(5x^4)'=20x^3$",
   "$\\int f(x)\\,dx=\\int5x^4\\,dx=x^5+C$"
  ],
  "type": 1,
  "opts": null,
  "accept": "5x^4,20x^3,x^5+C"
 },
 {
  "id": "17-3",
  "set": 17,
  "ch": 3,
  "page": "1",
  "part": "一 · 第 3 题",
  "point": "由原函数求被积函数",
  "q": "已知 $\\int f(x)\\,dx=x^2e^{-x}+C$，求 $f(x)$。",
  "a": "(2x-x^2)e^{-x}",
  "steps": [
   "$f(x)=(x^2e^{-x}+C)'$",
   "$=2xe^{-x}-x^2e^{-x}=(2x-x^2)e^{-x}$"
  ],
  "type": 1,
  "opts": null
 },
 {
  "id": "17-4",
  "set": 17,
  "ch": 3,
  "page": "1",
  "part": "一 · 第 4 题",
  "point": "积分与求导互逆",
  "q": "若 $f(x)=\\frac{\\sin x}x$，则 $(\\int f(x)\\,dx)'$ 等于",
  "a": "\\frac{\\sin x}x",
  "steps": [
   "令 $F'(x)=f(x)$，则 $\\int f(x)\\,dx=F(x)+C$。",
   "$(F(x)+C)'=f(x)=\\frac{\\sin x}x\\quad(x\\ne0)$"
  ],
  "type": 1,
  "opts": null,
  "accept": "sinx/x"
 },
 {
  "id": "17-5",
  "set": 17,
  "ch": 3,
  "page": "1",
  "part": "一 · 第 5 题",
  "point": "由切线斜率求曲线",
  "q": "曲线的切线斜率是横坐标的倒数，且过 $(e^2,3)$，求曲线方程。",
  "a": "y=\\ln x+1",
  "steps": [
   "$y'=\\frac1x,\\quad y=\\ln |x|+C$",
   "$3=\\ln(e^2)+C=2+C\\Rightarrow C=1$",
   "经过给定点的分支满足 $x>0$，故 $y=\\ln x+1$。"
  ],
  "type": 1,
  "opts": null,
  "accept": "y=lnx+1"
 },
 {
  "id": "17-6",
  "set": 17,
  "ch": 3,
  "page": "1",
  "part": "一 · 第 6 题",
  "point": "总成本函数",
  "q": "固定成本为 100 元，边际成本 $C'(x)=5$，求 $C(x)$。",
  "a": "5x+100",
  "steps": [
   "$C(x)=\\int5\\,dx=5x+C_0$",
   "$C(0)=100\\Rightarrow C_0=100$",
   "$\\therefore\\ C(x)=5x+100$"
  ],
  "type": 1,
  "opts": null,
  "accept": "5x+100"
 },
 {
  "id": "17-7",
  "set": 17,
  "ch": 3,
  "page": "1",
  "part": "一 · 第 7 题",
  "point": "总收益函数",
  "q": "边际收益 $R'(x)=8-0.02x$，求总收益函数。",
  "a": "8x-0.01x^2",
  "steps": [
   "$R(x)=\\int(8-0.02x)\\,dx=8x-0.01x^2+C$",
   "零销量时 $R(0)=0$，故 $C=0$，即 $R(x)=8x-0.01x^2$。"
  ],
  "type": 1,
  "opts": null,
  "accept": "8x-0.01x^2"
 },
 {
  "id": "17-8",
  "set": 17,
  "ch": 3,
  "page": "1",
  "part": "一 · 第 8 题",
  "point": "边际量与总量",
  "q": "边际收益是总收益的什么？反过来，总收益是边际收益的什么？",
  "a": "\\text{导数，原函数}",
  "steps": [
   "由 $MR(Q)=R'(Q)$，边际收益是总收益对销量的导数。",
   "反过来，$\\int MR(Q)\\,dQ=R(Q)+C$，总收益是边际收益的一个原函数。"
  ],
  "type": 1,
  "opts": null,
  "accept": "导数,原函数"
 },
 {
  "id": "17-9",
  "set": 17,
  "ch": 3,
  "page": "1",
  "part": "一 · 第 9 题",
  "point": "凑微分系数",
  "q": "写出 $dx$ 对 $d(ax)$、$dx$ 对 $d(ax+b)$、$x\\,dx$ 对 $d(1-x^2)$、$x^2dx$ 对 $d(1+x^3)$ 的比例系数，$a\\ne0$。",
  "a": "\\frac{1}{a},\\ \\frac{1}{a},\\ -\\frac{1}{2},\\ \\frac{1}{3}",
  "steps": [
   "$d(ax)=d(ax+b)=a\\,dx$",
   "$\\Rightarrow dx=\\frac1a\\,d(ax)=\\frac1a\\,d(ax+b)$",
   "$d(1-x^2)=-2x\\,dx\\Rightarrow x\\,dx=-\\frac12\\,d(1-x^2)$",
   "$d(1+x^3)=3x^2\\,dx\\Rightarrow x^2\\,dx=\\frac13\\,d(1+x^3)$"
  ],
  "type": 1,
  "opts": null,
  "accept": "1/a,1/a,-1/2,1/3"
 },
 {
  "id": "17-10",
  "set": 17,
  "ch": 3,
  "page": "1",
  "part": "一 · 第 10 题",
  "point": "凑微分系数",
  "q": "依次填系数。$\\frac{dx}x=\\square\\,d(3-5\\ln x)$，$\\frac{dx}{x^2}=\\square\\,d(\\frac{1}{x})$，$\\frac{dx}{\\sqrt{x}}=\\square\\,d(\\sqrt x)$。",
  "a": "-\\frac{1}{5},\\ -1,\\ 2",
  "steps": [
   "$d(3-5\\ln x)=-5\\frac{dx}x\\Rightarrow\\frac{dx}x=-\\frac15\\,d(3-5\\ln x)$",
   "$d\\left(\\frac1x\\right)=-\\frac{dx}{x^2}\\Rightarrow\\frac{dx}{x^2}=-d\\left(\\frac1x\\right)$",
   "$d(\\sqrt x)=\\frac{dx}{2\\sqrt x}\\Rightarrow\\frac{dx}{\\sqrt x}=2\\,d(\\sqrt x)$"
  ],
  "type": 1,
  "opts": null,
  "accept": "-1/5,-1,2"
 },
 {
  "id": "17-11",
  "set": 17,
  "ch": 3,
  "page": "1",
  "part": "一 · 第 11 题",
  "point": "凑微分系数",
  "q": "依次填系数。$e^{-x}dx=\\square\\,d(e^{-x})$，$\\sin3x\\,dx=\\square\\,d(\\cos3x)$，$\\cos2x\\,dx=\\square\\,d(\\sin2x)$。",
  "a": "-1,\\ -\\frac{1}{3},\\ \\frac{1}{2}",
  "steps": [
   "$d(e^{-x})=-e^{-x}dx\\Rightarrow e^{-x}dx=-d(e^{-x})$",
   "$d(\\cos3x)=-3\\sin3x\\,dx\\Rightarrow\\sin3x\\,dx=-\\frac13d(\\cos3x)$",
   "$d(\\sin2x)=2\\cos2x\\,dx\\Rightarrow\\cos2x\\,dx=\\frac12d(\\sin2x)$"
  ],
  "type": 1,
  "opts": null,
  "accept": "-1,-1/3,1/2"
 },
 {
  "id": "17-12",
  "set": 17,
  "ch": 3,
  "page": "1",
  "part": "一 · 第 12 题",
  "point": "凑微分",
  "q": "设 $f(x)$ 为连续函数，计算 $\\int f^2(x)\\,df(x)$。",
  "a": "\\frac13f^3(x)+C",
  "steps": [
   "$u=f(x),\\quad du=df(x)$",
   "$\\text{原式}=\\int u^2\\,du=\\frac{u^3}3+C=\\frac{f^3(x)}3+C$"
  ],
  "type": 1,
  "opts": null
 },
 {
  "id": "17-13",
  "set": 17,
  "ch": 3,
  "page": "1",
  "part": "一 · 第 13 题",
  "point": "线性换元",
  "q": "若 $\\int f(u)\\,du=u^2+C$，求 $\\int f(ax+b)\\,dx$，其中 $a\\ne0$。",
  "a": "\\frac{(ax+b)^2}a+C",
  "steps": [
   "$u=ax+b,\\quad du=a\\,dx$",
   "$\\text{原式}=\\frac1a\\int f(u)\\,du=\\frac{u^2}a+C$",
   "$=\\frac{(ax+b)^2}a+C$"
  ],
  "type": 1,
  "opts": null
 },
 {
  "id": "17-14",
  "set": 17,
  "ch": 3,
  "page": "2",
  "part": "二 · 第 1 题",
  "point": "不定积分的定义",
  "q": "$C$ 为任意常数，且 $F'=f$，下列等式成立的是",
  "a": "B",
  "steps": [
   "$F$ 是 $f$ 的一个原函数。",
   "加上任意常数即可得到所有原函数。"
  ],
  "type": 0,
  "opts": [
   "$\\int F'(x)dx=f(x)+C$",
   "$\\int f(x)dx=F(x)+C$",
   "$\\int F(x)dx=F'(x)+C$",
   "$\\int f'(x)dx=F(x)+C$"
  ]
 },
 {
  "id": "17-15",
  "set": 17,
  "ch": 3,
  "page": "2",
  "part": "二 · 第 2 题",
  "point": "求被积函数",
  "q": "设 $f(x)$ 的一个原函数是 $\\sqrt{1+2x}$，则 $f(x)$ 等于",
  "a": "C",
  "steps": [
   "对已知原函数求导。",
   "外层系数 $\\frac{1}{2}$ 与内层导数 2 抵消。"
  ],
  "type": 0,
  "opts": [
   "$\\frac1{1+2x}$",
   "$\\frac1{2\\sqrt{1+2x}}$",
   "$\\frac1{\\sqrt{1+2x}}$",
   "$2\\sqrt{1+2x}$"
  ]
 },
 {
  "id": "17-16",
  "set": 17,
  "ch": 3,
  "page": "2",
  "part": "二 · 第 3 题",
  "point": "由不定积分求导数",
  "q": "若 $\\int f(x)dx=x^2e^x+C$，则 $f'(x)$ 等于",
  "a": "C",
  "steps": [
   "第一次求导得 $f=(x^2+2x)e^x$。",
   "题目要求的是 $f'$，再求导一次，合并得 $(x^2+4x+2)e^x$。"
  ],
  "type": 0,
  "opts": [
   "$2xe^x$",
   "$(x^2+2x)e^x$",
   "$(x^2+4x+2)e^x$",
   "$x^2e^x$"
  ]
 },
 {
  "id": "17-17",
  "set": 17,
  "ch": 3,
  "page": "2",
  "part": "二 · 第 4 题",
  "point": "由初值求积分常数",
  "q": "过 $(1,2)$ 且切线斜率为 $2x$ 的曲线方程是",
  "a": "B",
  "steps": [
   "对 $2x$ 积分得 $x^2+C$。",
   "代入点坐标得 $C=1$。"
  ],
  "type": 0,
  "opts": [
   "$y=x^2+2$",
   "$y=x^2+1$",
   "$y=x+2$",
   "$y=2$"
  ]
 },
 {
  "id": "17-18",
  "set": 17,
  "ch": 3,
  "page": "2",
  "part": "二 · 第 5 题",
  "point": "识别积分变量",
  "q": "求 $\\int(\\frac1{\\cos^2x}-1)\\,d\\cos x$。",
  "a": "D",
  "steps": [
   "令 $u=\\cos x$，则积分为 $\\int(u^{-2}-1)du$。",
   "逐项积分得 $-\\frac{1}{u}-u+C$。"
  ],
  "type": 0,
  "opts": [
   "$\\tan x-x+C$",
   "$\\tan x-\\cot x+C$",
   "$-\\frac1{\\cos x}-x+C$",
   "$-\\frac1{\\cos x}-\\cos x+C$"
  ]
 },
 {
  "id": "17-19",
  "set": 17,
  "ch": 3,
  "page": "2",
  "part": "二 · 第 6 题",
  "point": "积分和微分互逆",
  "q": "下列积分正确的是",
  "a": "D",
  "steps": [
   "对微分直接积分，得到原来的函数加常数。",
   "前两项均漏掉了系数 $\\frac{1}{2}$，第三项误认了积分变量。"
  ],
  "type": 0,
  "opts": [
   "$\\int\\cos2x\\,dx=\\sin2x+C$",
   "$\\int e^{2x}dx=e^{2x}+C$",
   "$\\int d\\sin x=x+C$",
   "$\\int d\\sin x=\\sin x+C$"
  ]
 },
 {
  "id": "17-20",
  "set": 17,
  "ch": 3,
  "page": "2",
  "part": "二 · 第 7 题",
  "point": "对数换元",
  "q": "求 $\\int \\frac{f'(\\ln x)}x\\,dx$。",
  "a": "B",
  "steps": [
   "令 $u=\\ln x$，则 $du=\\frac{dx}x$。",
   "积分为 $\\int f'(u)du=f(u)+C$，再回代。"
  ],
  "type": 0,
  "opts": [
   "$f'(\\ln x)+C$",
   "$f(\\ln x)+C$",
   "$f'(x)+C$",
   "$f(x)+C$"
  ]
 },
 {
  "id": "17-21",
  "set": 17,
  "ch": 3,
  "page": "2",
  "part": "二 · 第 8 题",
  "point": "对数分部积分",
  "q": "求 $\\int\\ln x\\,dx$。",
  "a": "A",
  "steps": [
   "取 $u=\\ln x$，$dv=dx$。",
   "得到 $x\\ln x-\\int dx=x(\\ln x-1)+C$。"
  ],
  "type": 0,
  "opts": [
   "$x(\\ln x-1)+C$",
   "$x\\ln x+C$",
   "$\\ln x+x+C$",
   "$\\ln x-x+C$"
  ]
 },
 {
  "id": "17-22",
  "set": 17,
  "ch": 3,
  "page": "3",
  "part": "三 · 第 1(1) 题",
  "point": "线性换元",
  "q": "用第一换元积分法计算不定积分 $\\int \\left(\\frac1{1-x}+\\frac1{(1+x)^2}\\right)\\,dx$。",
  "a": "-\\ln|1-x|-\\frac1{1+x}+C",
  "steps": [
   "$\\text{原式}=-\\int\\frac{d(1-x)}{1-x}+\\int(1+x)^{-2}d(1+x)$",
   "$=-\\ln|1-x|-\\frac1{1+x}+C$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "17-23",
  "set": 17,
  "ch": 3,
  "page": "3",
  "part": "三 · 第 1(2) 题",
  "point": "根式凑微分",
  "q": "用第一换元积分法计算不定积分 $\\int x\\sqrt{x^2+1}\\,dx$。",
  "a": "\\frac13(x^2+1)^{\\normalsize\\textstyle \\frac{3}{2}}+C",
  "steps": [
   "$u=x^2+1,\\quad du=2x\\,dx$",
   "$\\text{原式}=\\frac12\\int u^{\\normalsize\\textstyle \\frac12}du=\\frac13u^{\\normalsize\\textstyle \\frac32}+C$",
   "$=\\frac13(x^2+1)^{\\normalsize\\textstyle \\frac{3}{2}}+C$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "17-24",
  "set": 17,
  "ch": 3,
  "page": "3",
  "part": "三 · 第 1(3) 题",
  "point": "对数换元",
  "q": "用第一换元积分法计算不定积分 $\\int \\frac{1+\\ln x}x\\,dx$。",
  "a": "\\frac12(1+\\ln x)^2+C",
  "steps": [
   "$u=1+\\ln x,\\quad du=\\frac{dx}x$",
   "$\\text{原式}=\\int u\\,du=\\frac12u^2+C$",
   "$=\\frac12(1+\\ln x)^2+C$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "17-25",
  "set": 17,
  "ch": 3,
  "page": "3",
  "part": "三 · 第 1(4) 题",
  "point": "三角换元",
  "q": "用第一换元积分法计算不定积分 $\\int \\sin x\\cos^3x\\,dx$。",
  "a": "-\\frac14\\cos^4x+C",
  "steps": [
   "$u=\\cos x,\\quad du=-\\sin x\\,dx$",
   "$\\text{原式}=-\\int u^3\\,du=-\\frac14u^4+C$",
   "$=-\\frac14\\cos^4x+C$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "17-26",
  "set": 17,
  "ch": 3,
  "page": "3",
  "part": "三 · 第 1(5) 题",
  "point": "部分分式",
  "q": "用第一换元积分法计算不定积分 $\\int \\frac1{9-4x^2}\\,dx$。",
  "a": "\\frac1{12}\\ln\\left|\\frac{3+2x}{3-2x}\\right|+C",
  "steps": [
   "$\\frac1{9-4x^2}=\\frac16\\left(\\frac1{3-2x}+\\frac1{3+2x}\\right)$",
   "$\\text{原式}=\\frac1{12}\\big(\\ln|3+2x|-\\ln|3-2x|\\big)+C$",
   "$=\\frac1{12}\\ln\\left|\\frac{3+2x}{3-2x}\\right|+C$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "17-27",
  "set": 17,
  "ch": 3,
  "page": "3",
  "part": "三 · 第 1(6) 题",
  "point": "指数换元",
  "q": "用第一换元积分法计算不定积分 $\\int \\frac1{1+e^{-x}}\\,dx$。",
  "a": "\\ln(1+e^x)+C",
  "steps": [
   "$\\text{原式}=\\int\\frac{e^x}{1+e^x}\\,dx$",
   "$=\\int\\frac{d(1+e^x)}{1+e^x}=\\ln(1+e^x)+C$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "17-28",
  "set": 17,
  "ch": 3,
  "page": "3",
  "part": "三 · 第 2 题",
  "point": "第二换元法",
  "q": "用第二换元积分法计算不定积分 $\\int \\frac1{1+\\sqrt x}\\,dx$。",
  "a": "2\\sqrt x-2\\ln(1+\\sqrt x)+C",
  "steps": [
   "$t=\\sqrt x,\\quad x=t^2,\\quad dx=2t\\,dt$",
   "$\\text{原式}=2\\int\\frac t{1+t}\\,dt$",
   "$=2\\int\\left(1-\\frac1{1+t}\\right)dt$",
   "$=2t-2\\ln(1+t)+C$",
   "$=2\\sqrt x-2\\ln(1+\\sqrt x)+C$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "17-29",
  "set": 17,
  "ch": 3,
  "page": "3",
  "part": "三 · 第 3(1) 题",
  "point": "分部积分",
  "q": "用分部积分法计算不定积分 $\\int x^3\\ln x\\,dx$。",
  "a": "\\frac{x^4}4\\ln x-\\frac{x^4}{16}+C",
  "steps": [
   "$\\text{原式}=\\int\\ln x\\,d\\left(\\frac{x^4}4\\right)$",
   "$=\\frac{x^4}4\\ln x-\\frac14\\int x^3\\,dx$",
   "$=\\frac{x^4}4\\ln x-\\frac{x^4}{16}+C$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "17-30",
  "set": 17,
  "ch": 3,
  "page": "3",
  "part": "三 · 第 3(2) 题",
  "point": "分部积分",
  "q": "用分部积分法计算不定积分 $\\int x\\cos x\\,dx$。",
  "a": "x\\sin x+\\cos x+C",
  "steps": [
   "$\\text{原式}=\\int x\\,d(\\sin x)$",
   "$=x\\sin x-\\int\\sin x\\,dx$",
   "$=x\\sin x+\\cos x+C$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "17-31",
  "set": 17,
  "ch": 3,
  "page": "3",
  "part": "三 · 第 3(3) 题",
  "point": "分部积分",
  "q": "用分部积分法计算不定积分 $\\int xe^{-x}\\,dx$。",
  "a": "-(x+1)e^{-x}+C",
  "steps": [
   "$\\text{原式}=-\\int x\\,d(e^{-x})$",
   "$=-xe^{-x}+\\int e^{-x}\\,dx$",
   "$=-(x+1)e^{-x}+C$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "17-32",
  "set": 17,
  "ch": 3,
  "page": "4",
  "part": "四 · 第 1 题",
  "point": "已知原函数的分部积分",
  "q": "若 $\\frac{\\ln x}x$ 是 $f(x)$ 的一个原函数，求 $\\int xf(x)\\,dx$。",
  "a": "\\ln x-\\frac12\\ln^2x+C",
  "steps": [
   "$f(x)\\,dx=d\\left(\\frac{\\ln x}x\\right)$",
   "$\\text{原式}=x\\cdot\\frac{\\ln x}x-\\int\\frac{\\ln x}x\\,dx$",
   "$=\\ln x-\\int\\ln x\\,d(\\ln x)$",
   "$=\\ln x-\\frac12\\ln^2x+C$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "17-33",
  "set": 17,
  "ch": 3,
  "page": "4",
  "part": "五 · 第 1 题",
  "point": "成本函数",
  "q": "边际成本 $MC(Q)=\\frac{150Q^2}{5Q^3+3}$，固定成本为 50，求总成本。",
  "a": "C(Q)=50+10\\ln\\frac{5Q^3+3}3",
  "steps": [
   "$C(Q)=10\\int\\frac{d(5Q^3+3)}{5Q^3+3}$",
   "$=10\\ln(5Q^3+3)+C_0$",
   "$C(0)=50\\Rightarrow C_0=50-10\\ln3$",
   "$\\therefore\\ C(Q)=50+10\\ln\\frac{5Q^3+3}3$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "17-34",
  "set": 17,
  "ch": 3,
  "page": "4",
  "part": "五 · 第 2 题",
  "point": "供给函数",
  "q": "边际供给 $MQ(p)=\\frac{30}{3p+e^3-3e^2}$，价格超过 $e^2$ 才供货，求供给函数。",
  "a": "Q(p)=\\begin{cases}0&p\\le e^2\\\\10\\ln\\dfrac{3p+e^3-3e^2}{e^3}&p>e^2\\end{cases}",
  "steps": [
   "当 $p\\le e^2$ 时，$Q(p)=0$。当 $p>e^2$ 时，由 $Q(e^2)=0$ 得",
   "$Q(p)=\\int_{e^2}^p\\frac{30}{3t+e^3-3e^2}\\,dt$",
   "$=10[\\ln(3t+e^3-3e^2)]_{e^2}^p$",
   "$=10\\ln\\frac{3p+e^3-3e^2}{e^3}$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "18-1",
  "set": 18,
  "ch": 4,
  "page": "1",
  "part": "一 · 第 1 题",
  "point": "定积分基本性质",
  "q": "依次求 $\\int_a^a f(x)\\,dx$ 和 $\\int_a^b dx$。",
  "a": "0,\\ b-a",
  "steps": [
   "由积分上下限相同，$\\int_a^a f(x)\\,dx=0$。",
   "$\\int_a^b dx=[x]_a^b=b-a$"
  ],
  "type": 1,
  "opts": null,
  "accept": "0,b-a"
 },
 {
  "id": "18-2",
  "set": 18,
  "ch": 4,
  "page": "1",
  "part": "一 · 第 2 题",
  "point": "积分方向",
  "q": "若 $f$ 连续，求 $\\int_a^b f(x)dx+\\int_b^a f(t)dt$。",
  "a": "0",
  "steps": [
   "$\\int_b^a f(t)\\,dt=-\\int_a^b f(t)\\,dt$",
   "$\\text{原式}=\\int_a^bf(x)\\,dx-\\int_a^bf(x)\\,dx=0$"
  ],
  "type": 1,
  "opts": null,
  "accept": "0"
 },
 {
  "id": "18-3",
  "set": 18,
  "ch": 4,
  "page": "1",
  "part": "一 · 第 3 题",
  "point": "定积分的几何意义",
  "q": "依次求 $\\int_{-a}^a\\sqrt{a^2-x^2}dx$（$a>0$）、$\\int_0^3\\sqrt{9-x^2}dx$、$\\int_{-\\pi}^\\pi\\sin x\\,dx$。最后填出 $\\int_{\\normalsize\\textstyle -\\frac{\\pi}{2}}^{\\normalsize\\textstyle \\frac{\\pi}{2}}\\cos x\\,dx$ 是 $\\int_0^{\\normalsize\\textstyle \\frac{\\pi}{2}}\\cos x\\,dx$ 的几倍。",
  "a": "\\frac{\\pi a^2}2,\\ \\frac{9\\pi}4,\\ 0,\\ 2",
  "steps": [
   "第一项为半径 $a$ 的上半圆面积，得 $\\frac12\\pi a^2$。",
   "第二项为半径 $3$ 的四分之一圆面积，得 $\\frac14\\pi\\cdot3^2=\\frac{9\\pi}4$。",
   "正弦为奇函数，故 $\\int_{-\\pi}^{\\pi}\\sin x\\,dx=0$。",
   "余弦为偶函数，故 $\\int_{\\normalsize\\textstyle -\\frac\\pi2}^{\\normalsize\\textstyle \\frac\\pi2}\\cos x\\,dx=2\\int_0^{\\normalsize\\textstyle \\frac\\pi2}\\cos x\\,dx$，倍数为 $2$。"
  ],
  "type": 1,
  "opts": null,
  "accept": "πa^2/2,9π/4,0,2"
 },
 {
  "id": "18-4",
  "set": 18,
  "ch": 4,
  "page": "1",
  "part": "一 · 第 4 题",
  "point": "积分比较定理",
  "q": "在 $[0,1]$ 上，依次比较 $x$ 与 $x^8$ 的积分、$e^x$ 与 $e^{x^2}$ 的积分，填入两个比较符号。",
  "a": ">,\\ >",
  "steps": [
   "当 $0<x<1$ 时，$x>x^8$，故 $\\int_0^1x\\,dx>\\int_0^1x^8\\,dx$。",
   "又因 $x>x^2$ 且指数函数递增，故 $\\int_0^1e^x\\,dx>\\int_0^1e^{x^2}\\,dx$。"
  ],
  "type": 1,
  "opts": null,
  "accept": ">,>"
 },
 {
  "id": "18-5",
  "set": 18,
  "ch": 4,
  "page": "1",
  "part": "一 · 第 5 题",
  "point": "变上限求导",
  "q": "依次对以下四项求 $x$ 的导数。$\\int_a^x f(t)dt$，$\\int_a^b f(x)dx$，$\\int_0^{\\normalsize\\textstyle \\frac{\\pi}{2}}\\sin(x^2)dx$，$\\int_0^x\\sin(t^2)dt$。",
  "a": "f(x),\\ 0,\\ 0,\\ \\sin(x^2)",
  "steps": [
   "$(1)\\quad\\frac{d}{dx}\\int_a^xf(t)\\,dt=f(x)$",
   "第（2）、（3）项上下限均为常数，积分变量改记为 $t$ 后，积分值与 $x$ 无关。",
   "$(2)\\quad\\frac{d}{dx}\\int_a^b f(t)\\,dt=0$",
   "$(3)\\quad\\frac{d}{dx}\\int_0^{\\normalsize\\textstyle \\frac\\pi2}\\sin(t^2)\\,dt=0$",
   "$(4)\\quad\\frac{d}{dx}\\int_0^x\\sin(t^2)\\,dt=\\sin(x^2)$"
  ],
  "type": 1,
  "opts": null,
  "accept": "f(x),0,0,sin(x^2)"
 },
 {
  "id": "18-6",
  "set": 18,
  "ch": 4,
  "page": "1",
  "part": "一 · 第 6 题",
  "point": "对称区间的积分",
  "q": "依次求 $\\int_{-\\pi}^\\pi x^4\\sin x\\,dx$、$\\int_{-5}^5\\frac{x^3\\sin^2x}{x^4+2x^2+1}dx$、$\\int_{-2}^2(x+\\sqrt{4-x^2})^2dx$。",
  "a": "0,\\ 0,\\ 16",
  "steps": [
   "第（1）项是偶函数 $x^4$ 与奇函数 $\\sin x$ 的乘积，故在对称区间上积分为 $0$。",
   "第（2）项分子为奇函数，分母为非零偶函数，商为奇函数，故积分为 $0$。",
   "$(3)\\quad(x+\\sqrt{4-x^2})^2=4+2x\\sqrt{4-x^2}$",
   "$\\int_{-2}^2(4+2x\\sqrt{4-x^2})\\,dx=4\\cdot4+0=16$"
  ],
  "type": 1,
  "opts": null,
  "accept": "0,0,16"
 },
 {
  "id": "18-7",
  "set": 18,
  "ch": 4,
  "page": "1",
  "part": "一 · 第 7 题",
  "point": "构造奇函数",
  "q": "设 $f$ 在 $[-a,a]$ 连续，求 $\\int_{-a}^a x^2[f(x)-f(-x)]dx$。",
  "a": "0",
  "steps": [
   "$g(x)=x^2[f(x)-f(-x)]$",
   "$g(-x)=x^2[f(-x)-f(x)]=-g(x)$",
   "故 $g$ 是奇函数，$\\int_{-a}^ag(x)\\,dx=0$。"
  ],
  "type": 1,
  "opts": null,
  "accept": "0"
 },
 {
  "id": "18-8",
  "set": 18,
  "ch": 4,
  "page": "1",
  "part": "一 · 第 8 题",
  "point": "分段积分",
  "q": "若 $f(x)=\\begin{cases}x^2&0\\le x\\le1\\\\2-x&1<x\\le2\\end{cases}$，求 $\\int_0^2f(x)dx$。",
  "a": "\\frac56",
  "steps": [
   "$\\text{原式}=\\int_0^1 x^2dx+\\int_1^2(2-x)\\,dx$",
   "$=\\left[\\frac{x^3}3\\right]_0^1+\\left[2x-\\frac{x^2}2\\right]_1^2$",
   "$=\\frac13+\\frac12=\\frac56$"
  ],
  "type": 1,
  "opts": null,
  "accept": "5/6"
 },
 {
  "id": "18-9",
  "set": 18,
  "ch": 4,
  "page": "1",
  "part": "一 · 第 9 题",
  "point": "边际成本",
  "q": "已知固定成本为 100 元，边际成本 $C'(x)=5$，求总成本。",
  "a": "C(x)=5x+100",
  "steps": [
   "$C(x)=C(0)+\\int_0^x C'(t)\\,dt$",
   "$=100+\\int_0^x5\\,dt=100+5x$"
  ],
  "type": 1,
  "opts": null,
  "accept": "5x+100"
 },
 {
  "id": "18-10",
  "set": 18,
  "ch": 4,
  "page": "1",
  "part": "一 · 第 10 题",
  "point": "边际收益",
  "q": "边际收益为 $R'(x)=8-0.02x$，求总收益。",
  "a": "R(x)=8x-0.01x^2",
  "steps": [
   "$R(0)=0,\\quad R(x)=\\int_0^x(8-0.02t)\\,dt$",
   "$=[8t-0.01t^2]_0^x=8x-0.01x^2$"
  ],
  "type": 1,
  "opts": null,
  "accept": "8x-0.01x^2"
 },
 {
  "id": "18-11",
  "set": 18,
  "ch": 4,
  "page": "1",
  "part": "二 · 第 1 题",
  "point": "积分变量",
  "q": "若 $f$ 在 $[a,b]$ 上连续，则 $\\int_a^bf(x)dx-\\int_a^bf(t)dt$ 的值",
  "a": "B",
  "steps": [
   "积分上下限和被积函数相同，变量名不影响定积分。",
   "两个相同数相减为零。"
  ],
  "type": 0,
  "opts": [
   "小于零",
   "等于零",
   "大于零",
   "不能确定"
  ]
 },
 {
  "id": "18-12",
  "set": 18,
  "ch": 4,
  "page": "1",
  "part": "二 · 第 2 题",
  "point": "绝对值拆分",
  "q": "$\\int_{\\normalsize\\textstyle \\frac{1}{2}}^2|\\ln x|dx$ 可以写成哪一项？",
  "a": "C",
  "steps": [
   "当 $x<1$ 时对数为负，在 $(1,2]$ 为正。",
   "在 1 处分段，第一段加负号，第二段保留。"
  ],
  "type": 0,
  "opts": [
   "$\\int_{\\normalsize\\textstyle \\frac{1}{2}}^1\\ln x\\,dx-\\int_1^2\\ln x\\,dx$",
   "$\\int_{\\normalsize\\textstyle \\frac{1}{2}}^1\\ln x\\,dx+\\int_1^2\\ln x\\,dx$",
   "$-\\int_{\\normalsize\\textstyle \\frac{1}{2}}^1\\ln x\\,dx+\\int_1^2\\ln x\\,dx$",
   "$-\\int_{\\normalsize\\textstyle \\frac{1}{2}}^1\\ln x\\,dx-\\int_1^2\\ln x\\,dx$"
  ]
 },
 {
  "id": "18-13",
  "set": 18,
  "ch": 4,
  "page": "1",
  "part": "二 · 第 3 题",
  "point": "奇偶性判断",
  "q": "下列定积分中不等于零的是",
  "a": "D",
  "steps": [
   "A 被积函数为零，B 上下限相同，C 为奇函数在对称区间积分。",
   "D 的奇函数部分抵消，绝对值部分积分为 1。"
  ],
  "type": 0,
  "opts": [
   "$\\int_a^b0\\,dx$",
   "$\\int_1^1\\ln x\\,dx$",
   "$\\int_{-1}^1x^5e^{x^2}dx$",
   "$\\int_{-1}^1(|x|+x^3)dx$"
  ]
 },
 {
  "id": "18-14",
  "set": 18,
  "ch": 4,
  "page": "2",
  "part": "二 · 第 4 题",
  "point": "对称区间拆分",
  "q": "若 $f$ 在 $[-a,a]$ 连续，$\\int_{-a}^af(x)dx$ 一定等于",
  "a": "C",
  "steps": [
   "以零为分点，将负半轴积分令 $x=-t$。",
   "负半轴变成 $\\int_0^a f(-t)dt$，与正半轴相加即可。"
  ],
  "type": 0,
  "opts": [
   "$0$",
   "$2\\int_0^af(x)dx$",
   "$\\int_0^a[f(x)+f(-x)]dx$",
   "$\\int_0^a[f(x)-f(-x)]dx$"
  ]
 },
 {
  "id": "18-15",
  "set": 18,
  "ch": 4,
  "page": "2",
  "part": "二 · 第 5 题",
  "point": "复合导数的积分",
  "q": "计算 $\\int_a^b f'(2x)dx$。",
  "a": "C",
  "steps": [
   "令 $u=2x$，微分带来 $\\frac{1}{2}$。",
   "上下限分别变成 $2a,2b$，代入原函数。"
  ],
  "type": 0,
  "opts": [
   "$f(b)-f(a)$",
   "$f(2b)-f(2a)$",
   "$\\frac12[f(2b)-f(2a)]$",
   "$2[f(2b)-f(2a)]$"
  ]
 },
 {
  "id": "18-16",
  "set": 18,
  "ch": 4,
  "page": "2",
  "part": "二 · 第 6 题",
  "point": "积分变量与参数",
  "q": "设 $f$ 连续，$a,b$ 为常数。下列说法中不正确的是",
  "a": "D",
  "steps": [
   "A 为固定上下限的积分，B 中 $x$ 是参数，C 中 $x$ 是上限。",
   "D 中 $t$ 已经被积分消去，结果不再依赖 $t$。"
  ],
  "type": 0,
  "opts": [
   "$\\int_a^b f(x)dx$ 是常数",
   "$\\int_a^b xf(t)dt$ 是 $x$ 的函数",
   "$\\int_a^x f(t)dt$ 是 $x$ 的函数",
   "$\\int_0^{\\normalsize\\textstyle \\frac{b}{x}} xf(tx)dt$ 是 $x,t$ 的函数"
  ]
 },
 {
  "id": "18-17",
  "set": 18,
  "ch": 4,
  "page": "2",
  "part": "二 · 第 7 题",
  "point": "微积分基本定理",
  "q": "设 $f$ 连续，下列等式正确的是",
  "a": "A",
  "steps": [
   "变上限积分求导，得到上限处的被积函数。",
   "B 多了常数，C 左边为零，D 是不定积分，缺少常数。"
  ],
  "type": 0,
  "opts": [
   "$\\frac d{dx}\\int_a^x f(t)dt=f(x)$",
   "$\\frac d{dx}\\int f(x)dx=f(x)+C$",
   "$\\frac d{dx}\\int_a^b f(x)dx=f(x)$",
   "$\\int f'(x)dx=f(x)$"
  ]
 },
 {
  "id": "18-18",
  "set": 18,
  "ch": 4,
  "page": "2",
  "part": "三 · 第 1 题",
  "point": "利用奇偶性",
  "q": "计算定积分 $\\int_{-1}^{1} (x^3-3x^2)\\,dx$。",
  "a": "-2",
  "steps": [
   "在对称区间上，$x^3$ 为奇函数，$x^2$ 为偶函数。",
   "$\\text{原式}=0-6\\int_0^1x^2\\,dx=-6\\left[\\frac{x^3}3\\right]_0^1=-2$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "18-19",
  "set": 18,
  "ch": 4,
  "page": "2",
  "part": "三 · 第 2 题",
  "point": "绝对值与周期",
  "q": "计算定积分 $\\int_{0}^{2\\pi} |\\sin x|\\,dx$。",
  "a": "4",
  "steps": [
   "$\\text{原式}=\\int_0^\\pi\\sin x\\,dx-\\int_\\pi^{2\\pi}\\sin x\\,dx$",
   "$=2\\int_0^\\pi\\sin x\\,dx=2[-\\cos x]_0^\\pi=4$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "18-20",
  "set": 18,
  "ch": 4,
  "page": "2",
  "part": "三 · 第 3 题",
  "point": "分段与换元",
  "q": "计算定积分 $\\int_{-2}^{2} \\frac{x+|x|}{2+x^2}\\,dx$。",
  "a": "\\ln3",
  "steps": [
   "$x+|x|=\\begin{cases}0&x<0\\\\2x&x\\ge0\\end{cases}$",
   "$\\text{原式}=\\int_0^2\\frac{2x}{2+x^2}\\,dx$",
   "$=[\\ln(2+x^2)]_0^2=\\ln6-\\ln2=\\ln3$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "18-21",
  "set": 18,
  "ch": 4,
  "page": "2",
  "part": "三 · 第 4 题",
  "point": "线性换元",
  "q": "计算定积分 $\\int_{-2}^{3} (x-1)^3\\,dx$。",
  "a": "-\\frac{65}4",
  "steps": [
   "$u=x-1,\\quad du=dx$",
   "$\\text{原式}=\\int_{-3}^2 u^3\\,du=\\left[\\frac{u^4}4\\right]_{-3}^2$",
   "$=\\frac{16-81}4=-\\frac{65}4$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "18-22",
  "set": 18,
  "ch": 4,
  "page": "2",
  "part": "三 · 第 5 题",
  "point": "指数换元",
  "q": "计算定积分 $\\int_{0}^{\\ln2} e^x(1+e^x)^2\\,dx$。",
  "a": "\\frac{19}3",
  "steps": [
   "$u=1+e^x,\\quad du=e^x\\,dx$",
   "$\\text{原式}=\\int_2^3 u^2\\,du=\\left[\\frac{u^3}3\\right]_2^3$",
   "$=\\frac{27-8}3=\\frac{19}3$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "18-23",
  "set": 18,
  "ch": 4,
  "page": "2",
  "part": "三 · 第 6 题",
  "point": "根式换元",
  "q": "计算定积分 $\\int_{2}^{5} \\frac{x}{\\sqrt{x-1}}\\,dx$。",
  "a": "\\frac{20}3",
  "steps": [
   "$t=\\sqrt{x-1},\\quad x=t^2+1,\\quad dx=2t\\,dt$",
   "$\\text{原式}=2\\int_1^2(t^2+1)\\,dt$",
   "$=2\\left[\\frac{t^3}3+t\\right]_1^2=2\\left(\\frac73+1\\right)=\\frac{20}3$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "18-24",
  "set": 18,
  "ch": 4,
  "page": "2",
  "part": "三 · 第 7 题",
  "point": "分部积分",
  "q": "计算定积分 $\\int_{1}^{e} \\ln x\\,dx$。",
  "a": "1",
  "steps": [
   "$\\text{原式}=[x\\ln x]_1^e-\\int_1^e x\\cdot\\frac1x\\,dx$",
   "$=e-(e-1)=1$"
  ],
  "type": 2,
  "opts": null
 },
 {
  "id": "18-25",
  "set": 18,
  "ch": 4,
  "page": "2",
  "part": "三 · 第 8 题",
  "point": "分部积分",
  "q": "计算定积分 $\\int_{0}^{1} xe^{-x}\\,dx$。",
  "a": "1-\\frac2e",
  "steps": [
   "$\\text{原式}=[-xe^{-x}]_0^1+\\int_0^1 e^{-x}\\,dx$",
   "$=-\\frac1e+[-e^{-x}]_0^1$",
   "$=-\\frac1e+1-\\frac1e=1-\\frac2e$"
  ],
  "type": 2,
  "opts": null
 }
];
