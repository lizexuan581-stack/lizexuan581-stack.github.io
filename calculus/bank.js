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
   "先计算括号里的线性式，再对整体取二十次幂。",
   "代回 $u$，检查指数作用于整个括号。"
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
  "a": "u=x/2,\\quad y=\\sin u",
  "steps": [
   "先将自变量减半，再取正弦。",
   "注意 $\\sin(x/2)$ 与 $(\\sin x)/2$ 的运算次序不同。"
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
   "把真数整体记为 $u$，最外层是自然对数。",
   "真数为正要求 $x<1/3$。"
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
  "a": "u=e^p,\\quad Q=1/u",
  "steps": [
   "先求 $e^p$，再取倒数。",
   "也可先令 $u=-p$，再写成 $Q=e^u$。"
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
   "正切作用于整个 $2-x$。",
   "先求差，再取正切，检查代回后与原式相同。"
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
   "由外向内识别平方根、线性式和正弦。",
   "由内向外依次代入，注意 $1+4\\sin x\\ge0$。"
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
   "先求角度，再取余弦。",
   "平方作用于余弦值，不作用于角度。"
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
   "先求真数，再取对数，最后取五次幂。",
   "把 $v$ 和 $u$ 依次代回即可验证。"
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
  "q": "设 $f(x)=\\begin{cases}e^x&x<0\\\\1+x&x\\ge0\\end{cases}$，判断 $x\\to0$ 时极限是否存在。",
  "a": "1",
  "steps": [
   "左侧代入指数式得 $e^0=1$。",
   "右侧代入线性式得 $1+0=1$，两侧相等，极限存在。"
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
  "q": "设 $f(x)=\\begin{cases}x&x<1\\\\2&x=1\\\\\\ln x&x>1\\end{cases}$，判断 $x\\to1$ 时极限是否存在。",
  "a": "\\text{不存在}",
  "steps": [
   "左极限为 $1$，右极限为 $\\ln 1=0$。",
   "两侧不同，单点函数值 $2$ 不能改变极限。"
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
   "左极限是 $2$，右极限是 $a+1$。",
   "令 $a+1=2$，解得 $a=1$。"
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
   "指数函数在正无穷处趋向正无穷，在负无穷处趋向零。",
   "无论从哪个方向，$-x^2\\to-\\infty$，故第二式趋向零。"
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
  "q": "求极限 $\\displaystyle\\lim_{x\\to 2}\\frac{x^2-4}{x-2}$。",
  "a": "4",
  "steps": [
   "直接代入为 $0/0$，先用平方差公式分解。",
   "在 $x\\ne2$ 时约去 $x-2$，余下 $x+2\\to4$。"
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
  "q": "求极限 $\\displaystyle\\lim_{x\\to 5}\\frac{x-5}{x^2-25}$。",
  "a": "\\frac1{10}",
  "steps": [
   "分母写成 $(x-5)(x+5)$。",
   "约分后取极限 $1/(5+5)=1/10$。"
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
  "q": "求极限 $\\displaystyle\\lim_{x\\to 8}\\frac{x-8}{x^2-64}$。",
  "a": "\\frac1{16}",
  "steps": [
   "由 $x^2-64=(x-8)(x+8)$ 消去公因子。",
   "令 $x\\to8$，得到 $1/(8+8)$。"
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
  "q": "求极限 $\\displaystyle\\lim_{x\\to 2}\\left(\\frac1{x-2}-\\frac4{x^2-4}\\right)$。",
  "a": "\\frac14",
  "steps": [
   "通分后分子为 $x+2-4=x-2$。",
   "约去公因子得 $1/(x+2)$，再代入 $2$。"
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
  "q": "求极限 $\\displaystyle\\lim_{x\\to 0}\\frac{\\sin5x}{x}$。",
  "a": "5",
  "steps": [
   "令 $u=5x$，则 $u\\to0$。",
   "原式为 $5\\lim_{u\\to0}\\sin u/u=5$。"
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
  "q": "求极限 $\\displaystyle\\lim_{x\\to 0}\\frac{3x}{\\sin2x}$。",
  "a": "\\frac32",
  "steps": [
   "分子凑出 $2x$，提出常数 $3/2$。",
   "由 $2x/\\sin2x\\to1$ 得结果。"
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
  "q": "求极限 $\\displaystyle\\lim_{x\\to 0}\\frac{\\tan3x}{x}$。",
  "a": "3",
  "steps": [
   "写成 $3\\cdot\\frac{\\sin3x}{3x}\\cdot\\frac1{\\cos3x}$。",
   "后两个因子都趋于 $1$。"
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
  "q": "求极限 $\\displaystyle\\lim_{x\\to \\infty}x^2\\sin\\frac4{x^2}$。",
  "a": "4",
  "steps": [
   "令 $u=4/x^2$，则 $u\\to0$。",
   "代回得到 $4\\sin u/u\\to4$。"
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
  "q": "求极限 $\\displaystyle\\lim_{x\\to \\infty}\\left(1-\\frac2x\\right)^{x/4-1}$。",
  "a": "e^{-1/2}",
  "steps": [
   "识别 $1^\\infty$ 型，计算增量与指数的乘积。",
   "$(-2/x)(x/4-1)\\to-1/2$，再取指数。"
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
  "q": "求极限 $\\displaystyle\\lim_{x\\to 0}(1+2x)^{1/x+3}$。",
  "a": "e^2",
  "steps": [
   "底数增量为 $2x$，趋向于零。",
   "用 $2x(1/x+3)\\to2$ 得原式趋向 $e^2$。"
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
  "q": "求极限 $\\displaystyle\\lim_{x\\to \\infty}\\left(\\frac{x+2}{x-1}\\right)^x$。",
  "a": "e^3",
  "steps": [
   "底数改写为 $1+3/(x-1)$。",
   "指数乘以增量得 $3x/(x-1)\\to3$。"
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
  "q": "求极限 $\\displaystyle\\lim_{x\\to \\infty}\\left(\\frac{2x+1}{2x+3}\\right)^x$。",
  "a": "e^{-1}",
  "steps": [
   "将底数写成 $1-2/(2x+3)$。",
   "因 $-2x/(2x+3)\\to-1$，取指数得 $e^{-1}$。"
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
  "q": "求极限 $\\displaystyle\\lim_{x\\to 0}\\left(\\frac{1+2x}{1-2x}\\right)^{1/x}$。",
  "a": "e^4",
  "steps": [
   "底数减一得 $4x/(1-2x)$。",
   "乘以 $1/x$ 后趋于 $4$，故结果是 $e^4$。"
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
  "q": "求极限 $\\displaystyle\\lim_{x\\to 0}\\left(\\frac{2+x}{2-x}\\right)^{1/x}$。",
  "a": "e",
  "steps": [
   "分子与分母相差 $2x$。",
   "底数增量乘指数为 $2/(2-x)\\to1$。"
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
  "q": "已知 $\\lim_{x\\to0}(1+kx)^{3/x}=e^{-6}$，求 $k$。",
  "a": "k=-2",
  "steps": [
   "当 $x\\to0$ 时，增量与指数之积为 $3k$。",
   "由 $e^{3k}=e^{-6}$ 得 $3k=-6$。"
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
  "q": "求极限 $\\displaystyle\\lim_{x\\to 0}\\frac{\\ln(1+x^2)}{x\\sin2x}$。",
  "a": "\\frac12",
  "steps": [
   "分子等价于 $x^2$，分母中 $\\sin2x\\sim2x$。",
   "相除得到 $x^2/(2x^2)=1/2$。"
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
  "q": "求极限 $\\displaystyle\\lim_{x\\to 0}\\frac{1-e^{x^2}}{x\\tan3x}$。",
  "a": "-\\frac13",
  "steps": [
   "利用 $e^u-1\\sim u$，分子等价于 $-x^2$。",
   "分母等价于 $3x^2$，注意负号。"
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
  "q": "求极限 $\\displaystyle\\lim_{x\\to 0}\\frac{x\\ln(1-5x)}{1-\\cos x}$。",
  "a": "-10",
  "steps": [
   "利用 $\\ln(1-5x)\\sim-5x$。",
   "分母 $1-\\cos x\\sim x^2/2$，两式相除得 $-10$。"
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
  "q": "求极限 $\\displaystyle\\lim_{x\\to \\infty}x^2\\sin\\frac3{x^3}$。",
  "a": "0",
  "steps": [
   "因 $3/x^3\\to0$，可将正弦换为其自变量。",
   "化为 $3/x\\to0$。"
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
  "q": "求极限 $\\displaystyle\\lim_{x\\to 5}\\frac{x-5}{\\sin(x^2-25)}$。",
  "a": "\\frac1{10}",
  "steps": [
   "当 $x\\to5$，正弦的自变量趋零。",
   "用 $(x-5)(x+5)$ 替换分母后约分。"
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
  "q": "设 $f(x)=\\begin{cases}(x^2-4)/(x-2)&x\\ne2\\\\3&x=2\\end{cases}$，讨论在 $x=2$ 处的连续性。",
  "a": "\\text{可去间断点}",
  "steps": [
   "约分得极限为 $\\lim_{x\\to2}(x+2)=4$。",
   "函数值为 $3$，与极限不同。把该值改为 $4$ 即可连续。"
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
   "凑出 $\\sin3x/(3x)$，得到极限为 $3$。",
   "连续要求点值等于极限，故 $a=3$。"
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
   "各段内均连续，只需检查零点。",
   "左极限、点值、右极限满足 $1+a=b-2=2$，分别解出参数。"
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
  "q": "设 $f(x)=\\begin{cases}\\sin x/x+b&x<0\\\\a&x=0\\\\\\tan x/x&x>0\\end{cases}$，求零点左右极限和连续条件。",
  "a": "f(0^-)=1+b,\\ f(0^+)=1;\\quad a=1,\\ b=0",
  "steps": [
   "正弦和正切都与 $x$ 等价，因此两侧分别趋于 $1+b$ 和 $1$。",
   "令两者与点值 $a$ 相等即可。"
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
   "分子是函数增量，分母是自变量增量。",
   "取基点 $2$，差商极限就是该点导数。"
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
   "将分母中的 $2$ 以倒数形式提出。",
   "剩余差商极限等于 $f'(x_0)$。"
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
   "实际增量是 $2h$，令 $u=2h$。",
   "分母换成 $u/2$，差商外要乘 $2$。"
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
   "调换分子相减次序，引入负号。",
   "以 $-3h$ 为增量，两个负号抵消，得到三倍导数。"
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
   "分子是标准函数增量的相反数。",
   "提出 $-1/3$ 后应用导数定义。"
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
   "逐项求导，正弦变余弦，指数函数保持不变。",
   "幂函数指数降一，保留原来的减号。"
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
   "常数导数为零，把最后一项改写成 $-x^{-1}$。",
   "用幂法则得 $-(-1)x^{-2}=x^{-2}$。"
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
   "用 $(uv)'=u'v+uv'$。",
   "两项分别为 $4x^3e^x$ 和 $(x^4+5)e^x$，提出公因子。"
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
   "先求 $(x^2\\ln x)'=2x\\ln x+x$。",
   "再与余弦使用乘积法则，注意余弦导数为负正弦。"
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
   "分子为 $(1/x)x-\\ln x$。",
   "分母是原分母的平方 $x^2$。"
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
   "分子求导乘分母，减去分子乘分母导数。",
   "分子化为 $e^x(2x+1)-2e^x$，再合并。"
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
   "商法则给出分子 $x-2x(1+\\ln x)$。",
   "除以 $x^4$，约去 $x$ 并整理。"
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
   "分子导数为 $-\\sin x$，分母导数为 $2x$。",
   "按上导下减上下导的次序相减，再除以分母平方。"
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
   "将 $\\ln x$ 看作整体，先对立方求导。",
   "再乘内层导数 $1/x$。"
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
   "对外层幂求导得 $5(2x+1)^4$。",
   "再乘 $2x+1$ 的导数 $2$。"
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
   "把根式写为二分之一次幂。",
   "外层导数为 $1/(2\\sqrt{3x-1})$，内层导数为 $3$。"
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
   "指数函数求导后保留自身。",
   "指数的导数为 $4(2x+1)^3\\cdot2$，将两者相乘。"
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
   "在 $\\cos x>0$ 的区间取对数导数。",
   "由 $-\\sin x/\\cos x$ 化简为负正切。"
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
   "根号内导数为 $-2x$，根式导数为 $-x/\\sqrt{1-x^2}$。",
   "乘上原指数函数，要求 $-1<x<1$。"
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
  "q": "求函数 $y=e^{-x/2}\\cos3x$ 的导数。",
  "a": "-e^{-x/2}(\\tfrac12\\cos3x+3\\sin3x)",
  "steps": [
   "两因子的导数分别为 $-e^{-x/2}/2$ 和 $-3\\sin3x$。",
   "用乘积法则相加并提出公共因子。"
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
   "指数因子求导产生负号，对数因子求导产生 $2/(2x+1)$。",
   "用乘积法则并提取 $e^{-x}$。"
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
   "对销量 $Q$ 求导，指数因子的导数是 $-2e^{-2Q}$。",
   "展开为 $10e^{-2Q}-20Qe^{-2Q}$，合并同类因子。"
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
   "指数对价格的导数为 $-0.02$。",
   "原函数乘以该系数，负号表示需求随价格上升而下降。"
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
  "a": "\\frac{y-2x}{2y-x}",
  "steps": [
   "两边求导得 $2x+2yy'-y-xy'=0$。",
   "整理为 $(2y-x)y'=y-2x$。原方程在实数域仅有原点，所得形式在该点无定义，不能据此给出实函数的导数。"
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
   "求导得 $y'=-\\sin x+y'/y$。",
   "移项并乘 $y$ 得 $(y-1)y'=-y\\sin x$，在 $y\\ne1$ 时化简。"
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
   "求导得 $2x-2y-2xy'+3y^2y'+5=0$。",
   "把含 $y'$ 的项移到一边，除以 $3y^2-2x$。"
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
   "左边用乘积法则得 $y+xy'$。",
   "右边为 $e^{x+y}(1+y')$，收集 $y'$ 项并相除。"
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
  "a": "\\frac{1/x-1}{\\cos y+1/y}",
  "steps": [
   "对等式求导得 $1+y'\\cos y=1/x-y'/y$。",
   "含 $y'$ 的两项合并，再除以系数。"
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
   "一次求导得 $(1+x)e^x$。",
   "再次运用乘积法则得 $e^x+(1+x)e^x$。"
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
   "先求 $y'=2x/(1+x^2)$。",
   "用商法则，分子为 $2(1+x^2)-4x^2$。化简后再代零。"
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
   "一次求导得 $(1-p)e^{-p}$。",
   "再次求导得 $-e^{-p}-(1-p)e^{-p}$。"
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
   "先得 $y'=e^{-t}(\\cos t-\\sin t)$。",
   "再求导时正弦项相消，令 $t=0$ 即得点值。"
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
   "四次求导以后仅最高次项贡献 $4!=24$。",
   "常数再求导为零。"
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
   "只需在已知基础上再求两次导数。",
   "先得 $2x\\ln x+x$，再得 $2\\ln x+2+1$。"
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
   "由链式法则得 $y'=e^{f(x)}f'(x)$。",
   "再次用乘积法则，分别对两个因子求导后合并。"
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
   "先求 $y'=3x^2\\ln x+x^2$。",
   "提取 $x^2$，再乘 $dx$。"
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
  "q": "求 $y=e^x/x$ 的微分。",
  "a": "dy=\\frac{(x-1)e^x}{x^2}\\,dx",
  "steps": [
   "商法则给出 $y'=(xe^x-e^x)/x^2$。",
   "微分等于导数乘以 $dx$。"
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
   "取真数的倒数并乘内层导数 $2$。",
   "导数后补上 $dx$。"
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
   "按正弦、平方根、正弦的次序逐层求导。",
   "把三层导数相乘，再乘 $dx$。"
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
   "对 $x^2$ 求导得到 $2x$。",
   "第二项中的对数求导有负号，两项相加后乘 $dx$。"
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
   "用乘积法则得 $R'=e^{-3p}-3pe^{-3p}$。",
   "此处自变量为 $p$，微分末尾是 $dp$。"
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
  "q": "求极限 $\\displaystyle\\lim_{x\\to 1}\\frac{x^6-1}{x^2-1}$。",
  "a": "3",
  "steps": [
   "代入得到 $0/0$，对分子分母分别求导。",
   "化为 $6x^5/(2x)=3x^4$，代入 $1$。"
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
  "q": "求极限 $\\displaystyle\\lim_{x\\to +\\infty}\\frac{x^2+1}{e^x}$。",
  "a": "0",
  "steps": [
   "第一次使用洛必达法则得 $2x/e^x$，仍为无穷比无穷。",
   "再次求导后得到 $2/e^x\\to0$。"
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
  "q": "求极限 $\\displaystyle\\lim_{x\\to 1}\\frac{x^3-3x+2}{x^3-x^2-x+1}$。",
  "a": "\\frac32",
  "steps": [
   "求导后得 $(3x^2-3)/(3x^2-2x-1)$，仍为 $0/0$。",
   "第二次得到 $6x/(6x-2)$，代入得 $6/4$。"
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
  "q": "求极限 $\\displaystyle\\lim_{x\\to 1}\\frac{\\ln x}{x-1}$。",
  "a": "1",
  "steps": [
   "在 $1$ 处是 $0/0$ 型。",
   "分别求导得 $1/x$，再令 $x\\to1$。"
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
  "q": "求极限 $\\displaystyle\\lim_{x\\to 0}\\frac{\\ln(1+5x)}{2x}$。",
  "a": "\\frac52",
  "steps": [
   "分子求导要乘内层导数。",
   "得到 $5/[2(1+5x)]$，代入零即可。"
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
  "q": "求极限 $\\displaystyle\\lim_{x\\to 0}\\frac{e^x-x-1}{x^2}$。",
  "a": "\\frac12",
  "steps": [
   "第一次求导后为 $(e^x-1)/(2x)$，仍为 $0/0$。",
   "第二次化成 $e^x/2$。"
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
  "q": "求极限 $\\displaystyle\\lim_{x\\to 0}\\frac{e^x-e^{-x}-2x}{x^2}$。",
  "a": "0",
  "steps": [
   "第一次求导得 $(e^x+e^{-x}-2)/(2x)$。",
   "第二次化为 $(e^x-e^{-x})/2$，代零得零。"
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
  "q": "求极限 $\\displaystyle\\lim_{x\\to a}\\frac{\\sin x-\\sin a}{x-a}$。",
  "a": "\\cos a",
  "steps": [
   "把 $a$ 看作常数，原式为 $0/0$ 型。",
   "上下分别求导得 $\\cos x$，再令 $x\\to a$。"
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
  "q": "求极限 $\\displaystyle\\lim_{x\\to 0}\\frac{e^x-e^{-x}}{\\sin x}$。",
  "a": "2",
  "steps": [
   "分子求导得到 $e^x+e^{-x}$，注意双重负号。",
   "分母求导为 $\\cos x$，代入零得 $2/1$。"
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
  "q": "求极限 $\\displaystyle\\lim_{x\\to 0}\\left(\\frac1{e^x-1}-\\frac1x\\right)$。",
  "a": "-\\frac12",
  "steps": [
   "先通分为 $(x-e^x+1)/(xe^x-x)$。",
   "一次求导得 $(1-e^x)/(e^x+xe^x-1)$，再求导得 $-e^x/[(2+x)e^x]$。"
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
  "q": "求极限 $\\displaystyle\\lim_{x\\to 0}\\frac{e^x+\\sin x-1}{\\ln(1+x)}$。",
  "a": "2",
  "steps": [
   "代入为 $0/0$，上下分别求导。",
   "得到 $(e^x+\\cos x)(1+x)$，令 $x\\to0$。"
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
   "求导得 $3(x-1)(x+1)$，驻点为 $-1,1$。",
   "在 $(-\\infty,-1)$、$(1,+\\infty)$ 递增，在 $(-1,1)$ 递减。",
   "代回原式，$x=-1$ 处取极大值，$x=1$ 处取极小值。"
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
   "定义域 $x>-1$，导数为 $x/(1+x)$。",
   "在 $(-1,0)$ 递减，在 $(0,+\\infty)$ 递增。代入零得极小值，无极大值。"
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
   "导数为 $12x(x-1)^2$。",
   "在 $(-\\infty,0)$ 递减，在 $(0,+\\infty)$ 递增。",
   "零点处极小，$x=1$ 左右导数同号，没有极值。"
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
  "q": "求 $y=x-\\frac32 x^{2/3}$ 的单调区间与极值。",
  "a": "y_{\\text{极大}}=0,\\quad y_{\\text{极小}}=-1/2",
  "steps": [
   "导数为 $1-x^{-1/3}$，在零点不存在，在 $1$ 处为零。",
   "在 $(-\\infty,0)$ 和 $(1,+\\infty)$ 递增，在 $(0,1)$ 递减。",
   "故 $0$ 处取极大值，$1$ 处取极小值。"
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
   "二阶导数为 $12x(x-1)$。",
   "在 $(-\\infty,0)$ 与 $(1,+\\infty)$ 为正，曲线向上弯。在 $(0,1)$ 为负，曲线向下弯。",
   "零点与 $1$ 两侧均变号，代回求纵坐标。"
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
   "先求 $y'=(1-x)e^{-x}$，再得 $y''=(x-2)e^{-x}$。",
   "在 $(-\\infty,2)$ 向下弯，在 $(2,+\\infty)$ 向上弯，故横坐标为 $2$。"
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
  "q": "求曲线 $y=x^{5/3}$ 的凹凸区间与拐点。",
  "a": "(0,0)",
  "steps": [
   "在非零处 $y''=10/(9\\sqrt[3]x)$。",
   "负半轴向下弯，正半轴向上弯。原函数在零点连续，凹凸性改变，故原点为拐点。"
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
   "代入点坐标得 $a+b=3$，二阶导数为 $6ax+2b$。",
   "令 $6a+2b=0$ 并联立求解。",
   "此时二阶导数为 $9(1-x)$，在 $1$ 两侧确实变号。"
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
   "对成本求导后代入 $100$，预计多生产一件约增加 180 元。",
   "实际增量是 $C(101)-C(100)=200-0.1(101^2-100^2)$。",
   "两者相差 0.1 元，边际成本给出实际增量的近似值。"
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
   "边际利润 $L'(Q)=250-10Q$，单位为元每吨。",
   "依次代入三个产量。继续小幅增产时，利润先增加，在 25 吨处瞬时变化率为零，到 35 吨处随增产而减少。"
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
  "q": "设需求量 $Q=e^{-P/4}$，求 $P=3,4,5$ 时的需求价格弹性并解释。",
  "a": "-\\frac34,\\quad -1,\\quad -\\frac54",
  "steps": [
   "由 $Q'=-Q/4$ 得带符号的需求弹性 $E=PQ'/Q=-P/4$。",
   "对应价格上涨 1% 时，需求量约下降 0.75%、1%、1.25%。"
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
  "q": "已知 $Q(P)=75-P^2$，求 $P=4$ 时的需求弹性。价格上涨 1% 时，$P=4$ 和 $P=6$ 处的总收益分别约变化多少？",
  "a": "-\\frac{32}{59},\\quad +0.46\\%,\\quad -0.85\\%",
  "steps": [
   "由 $E_Q=-2P^2/(75-P^2)$，得价格为 4 时需求约下降 0.54%。",
   "收益 $R=PQ$，故 $E_R=1+E_Q$。",
   "分别代入得 $27/59$ 与 $-33/39$，再各乘 1% 即得收益变化率。"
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
  "q": "计算不定积分 $\\displaystyle\\int (3^x+x^3+3^3)\\,dx$。",
  "a": "\\frac{3^x}{\\ln3}+\\frac{x^4}4+27x+C",
  "steps": [
   "把三项分别积分，注意 $3^3=27$ 是常数。",
   "指数函数除以底数的自然对数，幂函数升幂后除以新指数。"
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
  "q": "计算不定积分 $\\displaystyle\\int (x+1)(x^2-3)\\,dx$。",
  "a": "\\frac{x^4}4+\\frac{x^3}3-\\frac32x^2-3x+C",
  "steps": [
   "先展开成 $x^3+x^2-3x-3$。",
   "对各项分别应用幂函数积分公式。"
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
  "q": "计算不定积分 $\\displaystyle\\int \\frac{(x+1)(x-2)}x\\,dx$。",
  "a": "\\frac{x^2}2-x-2\\ln|x|+C",
  "steps": [
   "先除以 $x$ 得 $x-1-2/x$。",
   "最后一项用 $\\int dx/x=\\ln|x|+C$。"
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
  "q": "计算不定积分 $\\displaystyle\\int \\frac{(x^2+1)^2}{x^2}\\,dx$。",
  "a": "\\frac{x^3}3+2x-\\frac1x+C",
  "steps": [
   "展开后约分得 $x^2+2+x^{-2}$。",
   "负二次幂积分后变成 $-x^{-1}$。"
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
  "q": "计算不定积分 $\\displaystyle\\int 3^x5^x\\,dx$。",
  "a": "\\frac{15^x}{\\ln15}+C",
  "steps": [
   "同指数幂相乘可以合并底数，得到 $15^x$。",
   "用 $\\int a^x dx=a^x/\\ln a+C$。"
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
  "q": "计算不定积分 $\\displaystyle\\int (\\sin x+5\\cos x)\\,dx$。",
  "a": "-\\cos x+5\\sin x+C",
  "steps": [
   "分别找正弦、余弦的原函数。",
   "对结果求导，$(-\\cos x)'=\\sin x$，验证符号。"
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
  "a": "y=x^3/3-1",
  "steps": [
   "对斜率积分得 $y=x^3/3+C$。",
   "代入点坐标得 $8=9+C$，所以 $C=-1$。"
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
   "积分得 $y=2x^4+x+C$。",
   "由 $5=2+1+C$ 解得 $C=2$。"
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
  "q": "计算不定积分 $\\displaystyle\\int (1-2x)^{10}\\,dx$。",
  "a": "-\\frac{(1-2x)^{11}}{22}+C",
  "steps": [
   "令 $u=1-2x$，则 $dx=-du/2$。",
   "积分变成 $-\\frac12\\int u^{10}du$，升幂并回代。"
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
  "q": "计算不定积分 $\\displaystyle\\int \\frac1{9+4x}\\,dx$。",
  "a": "\\frac14\\ln|9+4x|+C",
  "steps": [
   "令 $u=9+4x$，则 $du=4dx$。",
   "原式化为 $\\frac14\\int du/u$，注意绝对值。"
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
  "q": "计算不定积分 $\\displaystyle\\int e^{-3x+2}\\,dx$。",
  "a": "-\\frac13e^{-3x+2}+C",
  "steps": [
   "指数的微分为 $-3dx$。",
   "在积分外补 $-1/3$，再对指数函数直接积分。"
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
  "q": "计算不定积分 $\\displaystyle\\int \\sin\\frac x2\\,dx$。",
  "a": "-2\\cos\\frac x2+C",
  "steps": [
   "令 $u=x/2$，则 $dx=2du$。",
   "用正弦的原函数 $-\\cos u$，再回代。"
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
  "q": "计算不定积分 $\\displaystyle\\int x(3-5x^2)^{10}\\,dx$。",
  "a": "-\\frac{(3-5x^2)^{11}}{110}+C",
  "steps": [
   "取 $u=3-5x^2$，故 $x\\,dx=-du/10$。",
   "对 $u^{10}$ 积分再乘 $-1/10$。"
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
  "q": "计算不定积分 $\\displaystyle\\int x^2e^{1-x^3}\\,dx$。",
  "a": "-\\frac13e^{1-x^3}+C",
  "steps": [
   "取 $u=1-x^3$，则 $du=-3x^2dx$。",
   "原式变成 $-\\frac13\\int e^u du$。"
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
  "q": "计算不定积分 $\\displaystyle\\int \\frac{x^5}{3-2x^6}\\,dx$。",
  "a": "-\\frac1{12}\\ln|3-2x^6|+C",
  "steps": [
   "分母微分为 $-12x^5dx$。",
   "补足系数后转化为对数积分。"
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
  "q": "计算不定积分 $\\displaystyle\\int x\\cos(x^2+4)\\,dx$。",
  "a": "\\frac12\\sin(x^2+4)+C",
  "steps": [
   "令 $u=x^2+4$，有 $du=2x\\,dx$。",
   "原式为 $\\frac12\\int\\cos u\\,du$。"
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
  "q": "计算不定积分 $\\displaystyle\\int \\frac1{x^2}e^{1/x}\\,dx$。",
  "a": "-e^{1/x}+C",
  "steps": [
   "令 $u=1/x$，得到 $du=-dx/x^2$。",
   "负号提出，积分后回代。"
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
  "q": "计算不定积分 $\\displaystyle\\int \\frac1{x(1-\\ln x)}\\,dx$。",
  "a": "-\\ln|1-\\ln x|+C",
  "steps": [
   "令 $u=1-\\ln x$，则 $du=-dx/x$。",
   "积分变成 $-\\int du/u$，在定义区间内回代。"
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
  "q": "计算不定积分 $\\displaystyle\\int (2-3\\sin x)^4\\cos x\\,dx$。",
  "a": "-\\frac1{15}(2-3\\sin x)^5+C",
  "steps": [
   "令 $u=2-3\\sin x$，微分为 $-3\\cos x\\,dx$。",
   "积分变成 $-\\frac13\\int u^4du$，再回代。"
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
  "q": "计算不定积分 $\\displaystyle\\int e^{-x}(2+e^{-x})^5\\,dx$。",
  "a": "-\\frac16(2+e^{-x})^6+C",
  "steps": [
   "令 $u=2+e^{-x}$，则 $du=-e^{-x}dx$。",
   "原式化成 $-\\int u^5du$。"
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
   "积分得 $L(Q)=5e^{2Q+1}+C$。",
   "零销量时收入为零，利润为 $-100$，故 $C=-100-5e$。"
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
   "分母微分为 $15Q^2dQ$，积分得 $10\\ln(5Q^3+3)+C_0$。",
   "代入 $C(0)=50$ 确定常数，再利用对数减法合并。"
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
  "q": "计算不定积分 $\\displaystyle\\int x\\sqrt{x-1}\\,dx$。",
  "a": "\\frac25(x-1)^{5/2}+\\frac23(x-1)^{3/2}+C",
  "steps": [
   "令 $t=\\sqrt{x-1}$，则 $x=t^2+1$，$dx=2t\\,dt$。",
   "积分化为 $2\\int(t^4+t^2)dt$，逐项积分再还原。"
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
  "q": "计算不定积分 $\\displaystyle\\int \\frac1{\\sqrt x+1}\\,dx$。",
  "a": "2\\sqrt x-2\\ln(1+\\sqrt x)+C",
  "steps": [
   "令 $t=\\sqrt x$，则 $dx=2t\\,dt$。",
   "用 $2t/(t+1)=2-2/(t+1)$，积分后还原。"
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
  "q": "计算不定积分 $\\displaystyle\\int \\frac{\\sqrt{x+2}}{1+\\sqrt{x+2}}\\,dx$。",
  "a": "x-2\\sqrt{x+2}+2\\ln(1+\\sqrt{x+2})+C",
  "steps": [
   "令 $t=\\sqrt{x+2}$，则 $dx=2t\\,dt$。",
   "因 $t^2/(1+t)=t-1+1/(1+t)$，积分得 $t^2-2t+2\\ln(1+t)$，常数并入 $C$。"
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
  "q": "计算不定积分 $\\displaystyle\\int \\frac{x}{\\sqrt[3]{x+1}}\\,dx$。",
  "a": "\\frac35(x+1)^{5/3}-\\frac32(x+1)^{2/3}+C",
  "steps": [
   "令 $t=\\sqrt[3]{x+1}$，则 $x=t^3-1$。",
   "乘 $dx=3t^2dt$ 后为 $3\\int(t^4-t)dt$。"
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
  "q": "计算不定积分 $\\displaystyle\\int xe^x\\,dx$。",
  "a": "(x-1)e^x+C",
  "steps": [
   "取 $u=x$，$dv=e^xdx$，得到 $du=dx$，$v=e^x$。",
   "用 $\\int u\\,dv=uv-\\int v\\,du$ 得 $xe^x-e^x$。"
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
  "q": "计算不定积分 $\\displaystyle\\int x\\ln x\\,dx$。",
  "a": "\\frac{x^2}2\\ln x-\\frac{x^2}4+C",
  "steps": [
   "令 $u=\\ln x$，$dv=x\\,dx$。",
   "得到 $\\frac{x^2}2\\ln x-\\frac12\\int x\\,dx$。"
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
  "q": "计算不定积分 $\\displaystyle\\int x^2\\ln x\\,dx$。",
  "a": "\\frac{x^3}3\\ln x-\\frac{x^3}9+C",
  "steps": [
   "取 $u=\\ln x$，$v=x^3/3$。",
   "减去的积分为 $\\frac13\\int x^2dx$。"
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
  "q": "计算不定积分 $\\displaystyle\\int x\\sin2x\\,dx$。",
  "a": "-\\frac x2\\cos2x+\\frac14\\sin2x+C",
  "steps": [
   "令 $u=x$，$dv=\\sin2x\\,dx$，故 $v=-\\cos2x/2$。",
   "余项为 $\\frac12\\int\\cos2x\\,dx$，再补一个 $1/2$。"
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
  "q": "计算不定积分 $\\displaystyle\\int x^2\\cos x\\,dx$。",
  "a": "x^2\\sin x+2x\\cos x-2\\sin x+C",
  "steps": [
   "第一次得到 $x^2\\sin x-2\\int x\\sin x\\,dx$。",
   "第二次用 $\\int x\\sin x\\,dx=-x\\cos x+\\sin x+C$。"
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
  "q": "计算不定积分 $\\displaystyle\\int x^2e^x\\,dx$。",
  "a": "(x^2-2x+2)e^x+C",
  "steps": [
   "让多项式逐次求导，指数逐次积分。",
   "得到 $x^2e^x-2\\int xe^xdx$，后一个原函数为 $(x-1)e^x$。"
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
  "q": "求极限 $\\displaystyle\\lim_{x\\to 0}\\frac{\\int_0^x\\ln(1+2t)\\,dt}{x^2}$。",
  "a": "1",
  "steps": [
   "原式为 $0/0$ 型。分子按微积分基本定理求导，分母求导为 $2x$。",
   "由 $\\ln(1+2x)\\sim2x$ 得极限为 1。"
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
  "q": "计算定积分 $\\displaystyle\\int_{0}^{1} (x^2+2x)\\,dx$。",
  "a": "\\frac43",
  "steps": [
   "原函数为 $x^3/3+x^2$。",
   "上限代入得 $1/3+1$，下限代入为零。"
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
   "原函数为 $x^2+kx$。",
   "上下限代入相减得 $1+k=2$。"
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
   "代入上下限得 $a^2+a-2=4$。",
   "分解得 $(a+3)(a-2)=0$，上限也可小于下限。"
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
   "在零点拆开，左段积分为 $[x^2]_{-1}^0=-1$。",
   "右段积分为 $[x^3+x]_0^2=10$，相加得 9。"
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
  "q": "计算定积分 $\\displaystyle\\int_{0}^{4} |x-1|\\,dx$。",
  "a": "5",
  "steps": [
   "在 $1$ 左侧用 $1-x$，右侧用 $x-1$。",
   "两段三角形面积分别为 $1/2$ 和 $9/2$，相加。"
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
  "q": "计算定积分 $\\displaystyle\\int_{0}^{1} \\frac1{3x+1}\\,dx$。",
  "a": "\\frac{\\ln4}3",
  "steps": [
   "令 $u=3x+1$，上下限变为 $1,4$。",
   "得到 $\\frac13[\\ln u]_1^4$。"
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
  "q": "计算定积分 $\\displaystyle\\int_{-1}^{2} e^{-3x}\\,dx$。",
  "a": "\\frac{e^3-e^{-6}}3",
  "steps": [
   "原函数为 $-e^{-3x}/3$。",
   "代入上限 $2$ 再减去下限 $-1$ 的值。"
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
  "q": "计算定积分 $\\displaystyle\\int_{0}^{\\pi/6} \\sin(x+\\tfrac\\pi3)\\,dx$。",
  "a": "\\frac12",
  "steps": [
   "原函数为 $-\\cos(x+\\pi/3)$。",
   "得 $-\\cos(\\pi/2)+\\cos(\\pi/3)$。"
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
  "q": "计算定积分 $\\displaystyle\\int_{0}^{1} (2x-1)^{10}\\,dx$。",
  "a": "\\frac1{11}",
  "steps": [
   "令 $u=2x-1$，原式为 $\\frac12\\int_{-1}^1u^{10}du$。",
   "偶函数使系数抵消，得到 $\\int_0^1u^{10}du$。"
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
  "q": "计算定积分 $\\displaystyle\\int_{0}^{1} x(x^2+1)^4\\,dx$。",
  "a": "\\frac{31}{10}",
  "steps": [
   "取 $u=x^2+1$，上下限从 $0,1$ 变为 $1,2$。",
   "计算 $[u^5/10]_1^2=(32-1)/10$。"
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
  "q": "计算定积分 $\\displaystyle\\int_{0}^{1} \\frac{x}{x^2+1}\\,dx$。",
  "a": "\\frac{\\ln2}2",
  "steps": [
   "分母微分为 $2x\\,dx$。",
   "原式为 $\\frac12[\\ln(x^2+1)]_0^1$。"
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
  "q": "计算定积分 $\\displaystyle\\int_{1}^{2} xe^{-x^2+1}\\,dx$。",
  "a": "\\frac{1-e^{-3}}2",
  "steps": [
   "令 $u=1-x^2$，有 $du=-2x\\,dx$。",
   "上下限为 $0,-3$，故结果为 $-\\frac12[e^u]_0^{-3}$。"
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
  "q": "求定积分 $\\int_0^{\\pi/2}\\sin\\phi\\cos^3\\phi\\,d\\phi$。",
  "a": "\\frac14",
  "steps": [
   "令 $u=\\cos\\phi$，有 $du=-\\sin\\phi\\,d\\phi$。",
   "反转上下限消去负号，得到 $\\int_0^1u^3du$。"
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
  "q": "计算定积分 $\\displaystyle\\int_{1}^{2} \\frac1{x^2}e^{1/x}\\,dx$。",
  "a": "e-\\sqrt e",
  "steps": [
   "令 $u=1/x$，上下限变为 $1,1/2$。",
   "因 $du=-dx/x^2$，结果为 $-[e^u]_1^{1/2}$。"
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
  "q": "计算定积分 $\\displaystyle\\int_{1}^{e} \\frac1x(1+\\ln x)^3\\,dx$。",
  "a": "\\frac{15}4",
  "steps": [
   "令 $u=1+\\ln x$，有 $du=dx/x$。",
   "计算 $[u^4/4]_1^2=(16-1)/4$。"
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
  "q": "计算定积分 $\\displaystyle\\int_{0}^{1} \\frac{e^x}{e^x+1}\\,dx$。",
  "a": "\\ln\\frac{e+1}2",
  "steps": [
   "分子是分母的导数，故原函数为 $\\ln(e^x+1)$。",
   "代入上下限，得到 $\\ln(e+1)-\\ln2$。"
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
  "q": "计算定积分 $\\displaystyle\\int_{-1}^{1} [x^2+x^3\\cos(x^4)-\\sqrt{1-x^2}]\\,dx$。",
  "a": "\\frac23-\\frac\\pi2",
  "steps": [
   "中间一项为奇函数，在对称区间上积分为零。",
   "第一项积分为 $2/3$，末项对应单位圆上半圆面积，须减去 $\\pi/2$。"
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
  "q": "计算定积分 $\\displaystyle\\int_{0}^{4} x\\sqrt{2x+1}\\,dx$。",
  "a": "\\frac{298}{15}",
  "steps": [
   "令 $t=\\sqrt{2x+1}$，则 $x=(t^2-1)/2$，$dx=t\\,dt$。",
   "换限得 $\\frac12\\int_1^3(t^4-t^2)dt$，代入 $[t^5/10-t^3/6]_1^3$。"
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
  "q": "计算定积分 $\\displaystyle\\int_{0}^{4} \\frac{x}{\\sqrt{2x+1}}\\,dx$。",
  "a": "\\frac{10}3",
  "steps": [
   "设 $t=\\sqrt{2x+1}$，则 $dx=t\\,dt$ 抵消分母。",
   "计算 $\\frac12[t^3/3-t]_1^3$。"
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
  "q": "计算定积分 $\\displaystyle\\int_{1}^{4} \\frac{e^{\\sqrt x}}{\\sqrt x}\\,dx$。",
  "a": "2(e^2-e)",
  "steps": [
   "令 $t=\\sqrt x$，则 $dx=2t\\,dt$。",
   "积分化为 $2\\int_1^2 e^tdt$。"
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
  "q": "计算定积分 $\\displaystyle\\int_{0}^{4} \\frac1{1+\\sqrt x}\\,dx$。",
  "a": "4-2\\ln3",
  "steps": [
   "令 $t=\\sqrt x$，原式变成 $\\int_0^2 2t/(1+t)\\,dt$。",
   "拆成 $2-2/(1+t)$，代入上下限。"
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
  "q": "计算定积分 $\\displaystyle\\int_{0}^{1} xe^x\\,dx$。",
  "a": "1",
  "steps": [
   "令 $u=x$，$dv=e^x dx$。",
   "计算 $[xe^x]_0^1-[e^x]_0^1=e-(e-1)$。"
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
  "q": "计算定积分 $\\displaystyle\\int_{1}^{e} x^2\\ln x\\,dx$。",
  "a": "\\frac{2e^3+1}9",
  "steps": [
   "让对数求导，幂函数积分得 $x^3/3$。",
   "计算 $[x^3\\ln x/3]_1^e-[x^3/9]_1^e$，注意下限项。"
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
  "q": "计算定积分 $\\displaystyle\\int_{0}^{\\pi/2} x\\cos x\\,dx$。",
  "a": "\\frac\\pi2-1",
  "steps": [
   "令 $u=x$，$dv=\\cos x\\,dx$。",
   "得到 $[x\\sin x+\\cos x]_0^{\\pi/2}$。"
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
  "q": "计算定积分 $\\displaystyle\\int_{0}^{1} e^{\\sqrt x}\\,dx$。",
  "a": "2",
  "steps": [
   "令 $t=\\sqrt x$，得 $2\\int_0^1te^tdt$。",
   "分部积分后为 $2[(t-1)e^t]_0^1$。"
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
   "求导得 $f(x)=x/\\sqrt{1+x^2}$。",
   "分部积分得到 $[xf(x)-\\sqrt{1+x^2}]_0^{\\sqrt3}=3/2-2+1$。"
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
   "令 $dv=f''(2x)dx$，则 $v=f'(2x)/2$。",
   "分部积分得 $f'(2)/2-[f(2)-f(0)]/4=5/2-2/4$。",
   "原册只写 $[0,1]$，但 $2x$ 取遍 $[0,2]$，这里按后一区间计算。"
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
   "对数有意义且分母非零，要求 $x>0$ 且 $x\\ne1$。",
   "根号要求 $-4\\le x\\le4$，取交集，注意保留 4。"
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
   "先找最内层线性式，再对它取对数。",
   "最后取五次幂，顺次代入即可还原。"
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
   "正向指数增长，负向指数衰减。",
   "两个方向结果不同，双向极限不存在。"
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
   "第一式直接代入得 $e^0=1$。",
   "第二式为 $1/e^x$，分母趋于正无穷。"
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
   "正弦在零点连续。",
   "第二式沿 $1/x=2n\\pi$ 与 $(2n+1)\\pi$ 分别取到 1 和负 1，不收敛。"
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
   "第一式约去 $x-3$，得到 $1/(x+3)$。",
   "第二式乘共轭式，化为 $1/(\\sqrt{1+x}+2)$。"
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
   "第一式为基本极限。",
   "第二式令 $u=1/x^2$，即转化为同一极限。"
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
  "q": "求 $\\lim_{x\\to\\infty}(1-1/x)^x$ 和 $\\lim_{x\\to0}(1-2x)^{1/x}$。若 $\\lim_{x\\to\\infty}(1-k/x)^x=e^3$，再求 $k$。",
  "a": "e^{-1},\\ e^{-2},\\ -3",
  "steps": [
   "底数趋于 1，增量乘指数依次为 $-1,-2,-k$。",
   "第三式要求 $-k=3$，故 $k=-3$。"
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
   "比较最高次数，同次取首项系数比，第二式像 $3x^2/4$，第三式像 $3/(4x)$。",
   "最后一空分母非零，直接代入。"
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
   "原分母为 $(x-1)(x-2)$。",
   "约去 $x-1$ 后，原函数在 1 处仍未定义，是可去间断点。2 处是无穷间断点。"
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
   "A 约分后为 $1+1/x\\to1$。",
   "B 的分母趋零且变号，C 的左右极限不同，D 在正负无穷处分别趋于 $1,-1$。"
  ],
  "type": 0,
  "opts": [
   "$\\lim_{x\\to\\infty}\\frac{x^2(x+1)}{x^3}$",
   "$\\lim_{x\\to0}\\frac1{2^x-1}$",
   "$\\lim_{x\\to0}e^{1/x}$",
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
   "B、D 中指数趋零，极限为 1。C 化成 $1-1/x$，极限也为 1。"
  ],
  "type": 0,
  "opts": [
   "$\\lim_{x\\to\\infty}e^x$ 不存在",
   "$\\lim_{x\\to\\infty}e^{1/x}=0$",
   "$\\lim_{x\\to\\infty}\\frac{x-1}{x}=0$",
   "$\\lim_{x\\to+\\infty}e^{-1/x}=0$"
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
   "$(1+1/x)^x$ 是第二个重要极限的标准形式。",
   "C 用洛必达法则得 0，D 趋向 $e$。"
  ],
  "type": 0,
  "opts": [
   "$\\lim_{x\\to\\infty}(1+1/x)^x=1$",
   "$\\lim_{x\\to\\infty}(1+1/x)^x=e$",
   "$\\lim_{x\\to+\\infty}\\frac{\\ln x}x=1$",
   "$\\lim_{x\\to0}(1+x)^{1/x}=1$"
  ]
 },
 {
  "id": "14-15",
  "set": 14,
  "ch": 0,
  "page": "2",
  "part": "二 · 第 5 题",
  "point": "幂极限求参数",
  "q": "若 $\\lim_{x\\to0}(1-x/k)^{1/x}=e^2$，则 $k$ 等于",
  "a": "A",
  "steps": [
   "底数增量与指数相乘为 $-1/k$。",
   "比较指数得 $-1/k=2$，所以 $k=-1/2$。"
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
  "q": "函数 $y=1/\\ln|x-4|$ 的间断点有几个？",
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
  "q": "求极限 $\\displaystyle\\lim_{x\\to 0}(1+\\frac{4x}3)^{2/x+1}$。",
  "a": "e^{8/3}",
  "steps": [
   "底数趋于 1，计算 $(4x/3)(2/x+1)$。",
   "乘积极限为 $8/3$，取指数即得。"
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
  "q": "求极限 $\\displaystyle\\lim_{x\\to \\infty}(1-\\frac5{2x})^{x/3}$。",
  "a": "e^{-5/6}",
  "steps": [
   "令增量 $u=-5/(2x)$。",
   "$u$ 与指数的乘积是 $-5/6$，应用第二个重要极限。"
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
  "q": "求极限 $\\displaystyle\\lim_{x\\to \\infty}\\left(\\frac{2x+3}{2x-3}\\right)^x$。",
  "a": "e^3",
  "steps": [
   "底数改写为 $1+6/(2x-3)$。",
   "计算 $6x/(2x-3)\\to3$ 后取指数。"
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
  "q": "求极限 $\\displaystyle\\lim_{x\\to 0}\\frac{\\ln(1-2x)}{e^{3x}-1}$。",
  "a": "-\\frac23",
  "steps": [
   "分子等价于 $-2x$，分母等价于 $3x$。",
   "两者相除后约去 $x$，负号保留。"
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
  "q": "设 $f(x)=\\begin{cases}x\\sin x+b&x<0\\\\a+1&x=0\\\\2\\ln(1+x)/x&x>0\\end{cases}$，求零点左右极限及连续条件。",
  "a": "f(0^-)=b,\\ f(0^+)=2;\\ a=1,\\ b=2",
  "steps": [
   "左侧 $x\\sin x\\to0$，右侧 $\\ln(1+x)\\sim x$。",
   "两侧极限均等于函数值，故 $b=2=a+1$。"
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
   "第一空增量是 $-3h$，第二空补上 $-f(0)$。",
   "第三空在分子中加减 $f(x_0)$，拆成两个差商，相加即得。"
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
  "q": "依次求 $3x^2-1/x^2+5$、$x^9+9^x+\\ln9$ 的导数。",
  "a": "6x+2/x^3,\\quad9x^8+9^x\\ln9",
  "steps": [
   "第一式将负幂项写为 $-x^{-2}$。",
   "第二式区分幂函数和指数函数，常数导数为零。"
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
  "q": "依次求 $x\\ln x$ 和 $(1+\\cos x)/\\sin x$ 的导数。",
  "a": "\\ln x+1,\\quad \\frac1{\\cos x-1}",
  "steps": [
   "第一式展开为 $\\ln x+x/x$。",
   "第二式分子为 $-\\sin^2x-(1+\\cos x)\\cos x$，再用平方关系约分，定义域保持不变。"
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
   "指数求导后乘 $-2x+2$。",
   "平方根的外层导数为 $1/(2\\sqrt u)$，再乘 3。"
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
   "第一式真数导数为 $-1$。",
   "第二式对余弦求导得负正弦，再乘内层导数 $2x$。"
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
  "a": "4-1/x^2,\\quad3",
  "steps": [
   "第一次求导得到 $4x+1/x$。",
   "再求导后代入 1 得 $4-1=3$。"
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
   "第一次求导得到 $a^x\\ln a$。",
   "每次求导都会再多乘一个常数 $\\ln a$。"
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
   "最高次为 7，七次求导后变为常数。",
   "再求一次导数即为零。"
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
  "q": "设 $y=1/x+2\\sqrt x$，求 $dy$ 以及 $x=1$ 时的微分。",
  "a": "(-1/x^2+1/\\sqrt x)\\,dx,\\quad0",
  "steps": [
   "对两项分别求导，导数乘以 $dx$。",
   "在 1 处两项抵消，微分为零。"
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
   "求导得 $1+e^x$，代入零得 2。",
   "点斜式 $y-1=2(x-0)$。"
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
   "交点为 $(e,1)$，斜率为 $1/e$。",
   "由 $y-1=(x-e)/e$ 整理得 $x-ey=0$。"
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
  "q": "设 $y=4x^6-2/x+7\\ln x+21$，求 $y'$ 和 $y'(1)$。",
  "a": "y'=24x^5+2/x^2+7/x,\\quad y'(1)=33",
  "steps": [
   "按幂函数和对数求导，常数项消失。",
   "代入得 $24+2+7=33$。"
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
   "指数因子导数带出 $-3$，余弦因子导数为 $-2\\sin2x$。",
   "应用乘积法则，提出公共因子。"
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
   "一次求导得到 $2x\\ln(1+x^2)+2x$。",
   "再次对第一项用乘积法则，第二项贡献 2。"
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
   "两边求导得 $y'=-e^y-xe^yy'$。",
   "把导数项移到左边并提取 $y'$，再除以系数。"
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
   "求导得 $(x+2y)y'=-(2x+y)$，代入该点得斜率 1。",
   "用点斜式 $y+2=x-2$ 整理。"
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
   "由中值定理，函数增量等于区间长度乘某点导数。",
   "导数为负则函数值下降，为正则上升。"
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
   "在 $b$ 处由增变减，在 $c$ 处由减变增。",
   "极值点填自变量，极值填对应函数值。"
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
   "二阶导数为负时斜率递减，曲线向下弯。",
   "为正时斜率递增，曲线向上弯。"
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
  "a": "\\bar C=1000/Q+25-0.1Q,\\quad C'=25-0.2Q",
  "steps": [
   "总成本除以产量得到平均成本。产量为 10 时，每个平均成本为 124 百元。",
   "对总成本求导得边际成本。产量为 10 时，再多生产一个，总成本约增加 23 百元。平均成本描述每件分摊额。"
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
  "a": "E=\\frac p{p-50},\\quad E(10)=-0.25",
  "steps": [
   "以 $pQ'/Q$ 计算。价格升 1% 时，需求约降 0.25%。",
   "绝对值小于 1，属于低弹性。在该价格附近，小幅提价可增加总收益。"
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
   "相对变化量近似为 $(Q'/Q)\\Delta p$。",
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
  "q": "求极限 $\\displaystyle\\lim_{x\\to a}\\frac{\\sin x-\\sin a}{x-a}$。",
  "a": "\\cos a",
  "steps": [
   "原式是正弦函数在 $a$ 处的差商极限。",
   "按导数定义得到该点余弦值。"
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
  "q": "求极限 $\\displaystyle\\lim_{x\\to 0}\\left(\\frac1{1-e^x}+\\frac1x\\right)$。",
  "a": "\\frac12",
  "steps": [
   "通分为 $(x+1-e^x)/[x(1-e^x)]$。",
   "两次洛必达后得到 $(-e^x)/[-(2+x)e^x]$，令 $x\\to0$。"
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
  "q": "求极限 $\\displaystyle\\lim_{x\\to 0}\\frac{1-\\cos x}{x\\sin x}$。",
  "a": "\\frac12",
  "steps": [
   "分子等价于 $x^2/2$。",
   "分母等价于 $x^2$，取比即可。"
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
  "q": "求极限 $\\displaystyle\\lim_{x\\to \\pi/2}\\frac{\\ln\\sin x}{(\\pi-2x)^2}$。",
  "a": "-\\frac18",
  "steps": [
   "令 $h=x-\\pi/2$，分母成为 $4h^2$。",
   "分子 $\\ln\\cos h\\sim\\cos h-1\\sim-h^2/2$，相除得结果。"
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
  "a": "y_{\\max}=1/e,\\quad x=1",
  "steps": [
   "求导得 $(1-x)e^{-x}$。",
   "在 $(-\\infty,1)$ 上递增，在 $(1,+\\infty)$ 上递减。代入 1 得极大值，无极小值。"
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
  "q": "求曲线 $y=\\frac32x^{2/3}-x$ 的凹凸区间与拐点。",
  "a": "\\text{无拐点}",
  "steps": [
   "非零处二阶导数为 $-1/(3x^{4/3})$。",
   "在 $(-\\infty,0)$ 和 $(0,+\\infty)$ 均向下弯，零点两侧凹凸性未变。"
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
   "边际利润为 $500-10Q$，分别代入两个函数，括号内依次为总利润和边际利润。",
   "低于 50 时增产能增加利润，高于 50 时应减产。$L''=-10$，故 50 为利润最大点。"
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
  "q": "需求函数 $Q=100e^{-0.75p}$，求价格弹性及 $p=1,4/3,4$ 时的数值，解释调价方向。",
  "a": "E=-0.75p;\\quad-0.75,\\ -1,\\ -3",
  "steps": [
   "由 $E=pQ'/Q$ 代入。价格上涨 1%，需求分别约下降 0.75%、1%、3%。",
   "为提高收益，第一种情况宜提价，第三种宜降价。中间价格处收益导数从正转负，宜保持。"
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
   "由 $R'=(1-2p)e^{-2p}$ 可知，在 $(0,1/2)$ 递增，在 $(1/2,+\\infty)$ 递减。",
   "在 $p=1/2$ 处收入最大，端点 $p=0$ 时收入为零。",
   "$R''=4(p-1)e^{-2p}$，在 $(0,1)$ 向下弯，$(1,+\\infty)$ 向上弯，故 $p=1$ 为拐点横坐标。"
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
  "a": "\\text{原函数，差为常数，不定积分，}\\int f(x)\\,dx",
  "steps": [
   "在同一区间，两原函数的差的导数为零，故差为常数。",
   "把所有原函数写成 $F(x)+C$ 即得不定积分。"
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
   "先后求一阶、二阶导数。",
   "不定积分是全体原函数，要加任意常数。"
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
   "对等式两边求导。",
   "用乘积法则得 $2xe^{-x}-x^2e^{-x}$。"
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
  "q": "若 $f(x)=\\sin x/x$，则 $(\\int f(x)\\,dx)'$ 等于",
  "a": "\\frac{\\sin x}x",
  "steps": [
   "不定积分为 $F(x)+C$。",
   "求导得 $f(x)$，此处在 $x\\ne0$ 的定义区间使用。"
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
   "曲线位于经过给定点的正半轴区间，积分 $1/x$ 得 $\\ln x+C$。",
   "由 $3=2+C$ 求得常数。"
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
   "积分得 $5x+C_0$。",
   "以 $C(0)=100$ 确定常数。"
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
   "逐项积分得 $8x-0.01x^2+C$。",
   "零销量时收益为零，故 $C=0$。"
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
   "边际收益 $MR(Q)=R'(Q)$。",
   "反向积分得到总收益，具体常数由初值给出。"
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
  "a": "1/a,\\ 1/a,\\ -1/2,\\ 1/3",
  "steps": [
   "两线性式微分均为 $a\\,dx$。",
   "后两项微分为 $-2x\\,dx$ 和 $3x^2dx$，取系数倒数。"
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
  "q": "依次填系数。$dx/x=\\square\\,d(3-5\\ln x)$，$dx/x^2=\\square\\,d(1/x)$，$dx/\\sqrt x=\\square\\,d(\\sqrt x)$。",
  "a": "-1/5,\\ -1,\\ 2",
  "steps": [
   "右端三个微分分别为 $-5dx/x,-dx/x^2,dx/(2\\sqrt x)$。",
   "比较系数后取倒数。"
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
  "a": "-1,\\ -1/3,\\ 1/2",
  "steps": [
   "右侧三个内层导数为 $-1,3,2$，余弦求导还产生负号。",
   "分别取总系数的倒数。"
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
  "q": "计算 $\\int f^2(x)\\,df(x)$（按题意使用换元公式）。",
  "a": "\\frac13f^3(x)+C",
  "steps": [
   "写成 $u=f(x)$ 后为 $\\int u^2du$。",
   "升幂除以 3，再回代。"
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
   "令 $u=ax+b$，则 $dx=du/a$。",
   "代入已知积分，积分常数仍可记为 $C$。"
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
   "外层系数 $1/2$ 与内层导数 2 抵消。"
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
   "逐项积分得 $-1/u-u+C$。"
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
   "前两项均漏掉了系数 $1/2$，第三项误认了积分变量。"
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
   "令 $u=\\ln x$，则 $du=dx/x$。",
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
  "q": "计算不定积分 $\\displaystyle\\int (\\frac1{1-x}+\\frac1{(1+x)^2})\\,dx$。",
  "a": "-\\ln|1-x|-\\frac1{1+x}+C",
  "steps": [
   "第一项令 $u=1-x$，微分带负号。",
   "第二项是负二次幂，升幂后除以负一。"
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
  "q": "计算不定积分 $\\displaystyle\\int x\\sqrt{x^2+1}\\,dx$。",
  "a": "\\frac13(x^2+1)^{3/2}+C",
  "steps": [
   "令 $u=x^2+1$，有 $du=2x\\,dx$。",
   "原式为 $\\frac12\\int u^{1/2}du$，积分后回代。"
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
  "q": "计算不定积分 $\\displaystyle\\int \\frac{1+\\ln x}x\\,dx$。",
  "a": "\\frac12(1+\\ln x)^2+C",
  "steps": [
   "令 $u=1+\\ln x$，有 $du=dx/x$。",
   "直接对 $u$ 积分得 $u^2/2+C$。"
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
  "q": "计算不定积分 $\\displaystyle\\int \\sin x\\cos^3x\\,dx$。",
  "a": "-\\frac14\\cos^4x+C",
  "steps": [
   "令 $u=\\cos x$，有 $du=-\\sin x\\,dx$。",
   "原式变为 $-\\int u^3du$。"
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
  "q": "计算不定积分 $\\displaystyle\\int \\frac1{9-4x^2}\\,dx$。",
  "a": "\\frac1{12}\\ln\\left|\\frac{3+2x}{3-2x}\\right|+C",
  "steps": [
   "拆成 $\\frac16[1/(3-2x)+1/(3+2x)]$。",
   "分别积分，两对数相减，注意内层导数分别为负二和二。"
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
  "q": "计算不定积分 $\\displaystyle\\int \\frac1{1+e^{-x}}\\,dx$。",
  "a": "\\ln(1+e^x)+C",
  "steps": [
   "分子分母同乘 $e^x$。",
   "化为 $e^x/(1+e^x)$，分子是分母的导数。"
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
  "q": "计算不定积分 $\\displaystyle\\int \\frac1{1+\\sqrt x}\\,dx$。",
  "a": "2\\sqrt x-2\\ln(1+\\sqrt x)+C",
  "steps": [
   "令 $t=\\sqrt x$，则 $dx=2t\\,dt$。",
   "拆成 $2-2/(1+t)$，积分后还原。"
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
  "q": "计算不定积分 $\\displaystyle\\int x^3\\ln x\\,dx$。",
  "a": "\\frac{x^4}4\\ln x-\\frac{x^4}{16}+C",
  "steps": [
   "取 $u=\\ln x$，$dv=x^3dx$。",
   "减去的积分为 $\\frac14\\int x^3dx$。"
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
  "q": "计算不定积分 $\\displaystyle\\int x\\cos x\\,dx$。",
  "a": "x\\sin x+\\cos x+C",
  "steps": [
   "令 $u=x$，$dv=\\cos x\\,dx$。",
   "得到 $x\\sin x-\\int\\sin x\\,dx$，第二项变为正余弦。"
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
  "q": "计算不定积分 $\\displaystyle\\int xe^{-x}\\,dx$。",
  "a": "-(x+1)e^{-x}+C",
  "steps": [
   "取 $u=x$，$v=-e^{-x}$。",
   "得到 $-xe^{-x}+\\int e^{-x}dx$，合并后提取负号。"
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
  "q": "若 $\\ln x/x$ 是 $f(x)$ 的一个原函数，求 $\\int xf(x)\\,dx$。",
  "a": "\\ln x-\\frac12\\ln^2x+C",
  "steps": [
   "取 $u=x$，$dv=f(x)dx$，故 $v=\\ln x/x$。",
   "得到 $\\ln x-\\int(\\ln x)/x\\,dx$，换元完成。"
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
  "q": "边际成本 $MC(Q)=150Q^2/(5Q^3+3)$，固定成本为 50，求总成本。",
  "a": "C(Q)=50+10\\ln\\frac{5Q^3+3}3",
  "steps": [
   "积分得 $10\\ln(5Q^3+3)+C_0$。",
   "代入 $Q=0$ 得 $C_0=50-10\\ln3$。"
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
  "q": "边际供给 $MQ(p)=30/(3p+e^3-3e^2)$，价格超过 $e^2$ 才供货，求供给函数。",
  "a": "Q=10\\ln\\frac{3p+e^3-3e^2}{e^3}\\quad(p>e^2)",
  "steps": [
   "对边际供给积分得 $10\\ln(3p+e^3-3e^2)+C$。",
   "以临界价格处供给为零确定 $C=-30$。当 $p\\le e^2$ 时供给为零。"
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
   "相同上下限对应零区间，积分为零。",
   "第二式的被积函数为 1，原函数是 $x$。"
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
   "积分变量可以更名，不影响结果。",
   "第二项上下限与第一项相反，两者相消。"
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
  "q": "依次求 $\\int_{-a}^a\\sqrt{a^2-x^2}dx$（$a>0$）、$\\int_0^3\\sqrt{9-x^2}dx$、$\\int_{-\\pi}^\\pi\\sin x\\,dx$。最后填出 $\\int_{-\\pi/2}^{\\pi/2}\\cos x\\,dx$ 是 $\\int_0^{\\pi/2}\\cos x\\,dx$ 的几倍。",
  "a": "\\frac{\\pi a^2}2,\\ \\frac{9\\pi}4,\\ 0,\\ 2",
  "steps": [
   "前两项分别是半径 $a$ 的半圆与半径 3 的四分之一圆面积。",
   "正弦为奇函数，余弦为偶函数，利用对称区间的积分性质。"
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
   "在开区间 $(0,1)$ 中，$x>x^8$ 且 $x>x^2$。",
   "指数函数递增，故第二组也满足严格大于。"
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
  "q": "依次对以下四项求 $x$ 的导数。$\\int_a^x f(t)dt$，$\\int_a^b f(x)dx$，$\\int_0^{\\pi/2}\\sin(x^2)dx$，$\\int_0^x\\sin(t^2)dt$。",
  "a": "f(x),\\ 0,\\ 0,\\ \\sin(x^2)",
  "steps": [
   "第一项和最后一项上限为 $x$，按基本定理代入上限。",
   "中间两项是常数，积分变量只是占位符。"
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
   "前两式均为奇函数在对称区间上的积分。",
   "第三式展开为 $4+2x\\sqrt{4-x^2}$，奇函数部分积分为零，常数部分给出 $4\\times4$。"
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
   "将 $x$ 替换成 $-x$，方括号变号。",
   "乘以偶函数 $x^2$ 后仍为奇函数，对称积分为零。"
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
   "在 $x=1$ 处拆开，第一段积分为 $1/3$。",
   "第二段是底高均为 1 的三角形，面积 $1/2$，相加。"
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
   "总成本等于固定成本加可变成本。",
   "可变成本为 $\\int_0^x5dt=5x$。"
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
   "零销量的总收益为零。",
   "计算 $\\int_0^x(8-0.02t)dt$ 即得。"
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
  "q": "$\\int_{1/2}^2|\\ln x|dx$ 可以写成哪一项？",
  "a": "C",
  "steps": [
   "当 $x<1$ 时对数为负，在 $(1,2]$ 为正。",
   "在 1 处分段，第一段加负号，第二段保留。"
  ],
  "type": 0,
  "opts": [
   "$\\int_{1/2}^1\\ln x\\,dx-\\int_1^2\\ln x\\,dx$",
   "$\\int_{1/2}^1\\ln x\\,dx+\\int_1^2\\ln x\\,dx$",
   "$-\\int_{1/2}^1\\ln x\\,dx+\\int_1^2\\ln x\\,dx$",
   "$-\\int_{1/2}^1\\ln x\\,dx-\\int_1^2\\ln x\\,dx$"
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
   "令 $u=2x$，微分带来 $1/2$。",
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
   "$\\int_0^{1/x} xf(tx)dt$ 是 $x,t$ 的函数"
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
  "q": "计算定积分 $\\displaystyle\\int_{-1}^{1} (x^3-3x^2)\\,dx$。",
  "a": "-2",
  "steps": [
   "奇函数 $x^3$ 的积分为零。",
   "余下 $-6\\int_0^1 x^2dx=-2$。"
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
  "q": "计算定积分 $\\displaystyle\\int_{0}^{2\\pi} |\\sin x|\\,dx$。",
  "a": "4",
  "steps": [
   "在两个半周期上绝对值面积相同。",
   "计算 $2\\int_0^\\pi\\sin x\\,dx=2[-\\cos x]_0^\\pi$。"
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
  "q": "计算定积分 $\\displaystyle\\int_{-2}^{2} \\frac{x+|x|}{2+x^2}\\,dx$。",
  "a": "\\ln3",
  "steps": [
   "负半轴分子为零，正半轴分子为 $2x$。",
   "计算 $[\\ln(2+x^2)]_0^2=\\ln6-\\ln2$。"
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
  "q": "计算定积分 $\\displaystyle\\int_{-2}^{3} (x-1)^3\\,dx$。",
  "a": "-\\frac{65}4",
  "steps": [
   "令 $u=x-1$，上下限为 $-3,2$。",
   "求 $[u^4/4]_{-3}^2=(16-81)/4$。"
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
  "q": "计算定积分 $\\displaystyle\\int_{0}^{\\ln2} e^x(1+e^x)^2\\,dx$。",
  "a": "\\frac{19}3",
  "steps": [
   "令 $u=1+e^x$，则 $du=e^xdx$。",
   "上下限为 $2,3$，计算 $(27-8)/3$。"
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
  "q": "计算定积分 $\\displaystyle\\int_{2}^{5} \\frac{x}{\\sqrt{x-1}}\\,dx$。",
  "a": "\\frac{20}3",
  "steps": [
   "令 $t=\\sqrt{x-1}$，则 $x=t^2+1$，$dx=2t\\,dt$。",
   "计算 $2\\int_1^2(t^2+1)dt=2(7/3+1)$。"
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
  "q": "计算定积分 $\\displaystyle\\int_{1}^{e} \\ln x\\,dx$。",
  "a": "1",
  "steps": [
   "取 $u=\\ln x$，$dv=dx$。",
   "得 $[x\\ln x-x]_1^e=0-(-1)$。"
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
  "q": "计算定积分 $\\displaystyle\\int_{0}^{1} xe^{-x}\\,dx$。",
  "a": "1-\\frac2e",
  "steps": [
   "取 $u=x$，$v=-e^{-x}$。",
   "原式为 $[-(x+1)e^{-x}]_0^1$。"
  ],
  "type": 2,
  "opts": null
 }
];
