/* 第 1 课章节页的“车间主题”和“数学原理”翻页（极简教育版）。
   主屏保持克制留白；按 ↓ 可为学有余力的同学展开数学原理抽屉。 */
(function () {
  var css = `
.ch-layer .slide.chapter { position: relative; padding-top: 32px; padding-bottom: 92px; overflow: hidden;
  background:
    radial-gradient(900px 420px at 0% 0%, color-mix(in srgb, var(--ac) 18%, transparent), transparent 72%),
    radial-gradient(700px 300px at 100% 100%, color-mix(in srgb, var(--ac) 8%, transparent), transparent 70%),
    radial-gradient(circle, rgba(255,255,255,.04) 0 4px, transparent 5px) 0 0 / 40px 40px,
    #08090e; }
.chapter .hazard { position: absolute; left: 0; right: 0; top: 0; height: 8px;
  background: repeating-linear-gradient(-45deg, var(--ac) 0 16px, #0b0d13 16px 32px); opacity: .8; }
.chapter .inner { gap: 16px; }
.wtop { display: flex; align-items: center; justify-content: space-between; gap: 20px; }
.plate { display: flex; align-items: center; gap: 12px; padding: 7px 18px 7px 10px; border-radius: 14px;
  background: color-mix(in srgb, var(--ac) 14%, #0e1119); border: 2px solid var(--ac); box-shadow: 0 5px 0 rgba(0,0,0,.35); }
.plate b { display: block; font: 900 21px/1.2 "Noto Sans SC", sans-serif; color: var(--ac); }
.plate em { display: block; font: 600 13.5px/1.3 "JetBrains Mono", "Noto Sans SC", monospace; font-style: normal; color: var(--fg); opacity: .8; }
.wmeta { display: flex; align-items: center; gap: 14px; font: 600 13px/1 "JetBrains Mono", "Noto Sans SC", monospace; letter-spacing: .08em; color: var(--muted); }
.wmeta svg { width: 140px; height: 84px; display: block; border: 1px solid rgba(255,255,255,.12); border-radius: 10px; background: #0d1018; }
.chapter .fpanel, .chapter .relay, .chapter .fterm { border-color: color-mix(in srgb, var(--ac) 34%, transparent); }
.chapter .face.mathf { display: none; }
.chapter.math .face.main { display: none; }
.chapter.math .face.mathf { display: block; }
.chapter .chnav .mbtn { border-color: var(--ac); color: var(--ac); }
.chapter .mbtn .m1 { display: none; } .chapter.math .mbtn .m0 { display: none; } .chapter.math .mbtn .m1 { display: inline; }

.wfloor { position: absolute; left: 0; right: 0; bottom: 0; height: 70px; display: flex; align-items: center; justify-content: center; gap: 14px;
  border-top: 3px solid color-mix(in srgb, var(--ac) 50%, transparent); font: 600 14px/1 "Noto Sans SC", sans-serif; color: var(--muted); }
.wfloor.belt { background: repeating-linear-gradient(90deg, #262c40 0 26px, #1a1f30 26px 52px); animation: wbelt 1.6s linear infinite; }
@keyframes wbelt { to { background-position: 52px 0; } }
.wfloor.wsteps { background: #0d1018; }
.wfloor .wblk { display: flex; gap: 6px; }
.wfloor .wblk span { font: 700 14px/1 "JetBrains Mono", "Noto Sans SC", monospace; color: #0b0d13; background: #e4e8f4; padding: 9px 11px; border-radius: 8px; box-shadow: 0 4px 0 rgba(0,0,0,.35); white-space: nowrap; }
.wfloor .wblk.b span { background: #8fb0ff; } .wfloor .wblk.w span { background: #ffc46b; } .wfloor .wblk.g span { background: #3fe0a0; }
.wfloor .wmach { font-weight: 900; color: #0b0d13; background: var(--ac); padding: 11px 16px; border-radius: 10px; }
.wfloor .wlab { background: rgba(8,9,14,.8); padding: 6px 9px; border-radius: 6px; }
.wfloor .wchip { padding: 9px 14px; border-radius: 999px; border: 1.5px solid rgba(255,255,255,.16); color: var(--muted); font-weight: 700; }
.wfloor .wchip.on { background: var(--ac); border-color: var(--ac); color: #0b0d13; }
.wfloor .warr { opacity: .6; }

.mgrid { display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr); gap: 22px; align-items: start; }
.mtitle { font: 700 14px/1 "JetBrains Mono", "Noto Sans SC", monospace; letter-spacing: .1em; color: var(--ac); margin: 0; }
.mf { font: 700 clamp(22px, 2.5vw, 34px)/1.5 "JetBrains Mono", "Noto Sans SC", monospace; color: var(--fg); margin: 8px 0 12px; }
.mf.txt { font-family: "Noto Sans SC", sans-serif; font-size: clamp(20px, 2.1vw, 28px); }
.mfr { display: inline-flex; flex-direction: column; align-items: center; margin: 0 .15em; line-height: 1.25; vertical-align: middle; }
.mfr > span:first-child { border-bottom: 2px solid currentColor; padding: 0 .3em .1em; }
.mfr > span:last-child { padding: .1em .3em 0; }
.mparts { display: grid; grid-template-columns: auto 1fr; gap: 5px 14px; font-size: 15px; line-height: 1.5; color: var(--muted); margin: 0; }
.mparts b { color: var(--ac); font-family: "JetBrains Mono", "Noto Sans SC", monospace; white-space: nowrap; }
.mex { margin: 12px 0 0; font-size: 15px; line-height: 1.65; color: var(--fg); border-left: 3px solid var(--ac); padding-left: 12px; }
.mviz svg { width: 100%; height: auto; max-height: 31vh; display: block; margin: 0 auto; }
.chapter.math .h-l { font-size: clamp(22px, 2.5vw, 34px); }
.mviz text { font-family: "Noto Sans SC", "PingFang SC", sans-serif; }
.mcap { font-size: 13px; color: var(--muted); margin: 6px 0 0; }
.mtask { margin-top: 10px; background: var(--panel); border: 1px solid color-mix(in srgb, var(--ac) 38%, transparent); border-radius: 14px; padding: 12px 16px; font-size: 15px; line-height: 1.6; color: var(--fg); }
.mtask small { display: block; font: 700 12px/1 "JetBrains Mono", "Noto Sans SC", monospace; letter-spacing: .1em; color: var(--ac); margin-bottom: 6px; }
.mtask button { margin-top: 8px; font: 700 13px/1 "Noto Sans SC", sans-serif; background: none; color: var(--ac); border: 1px solid var(--ac); border-radius: 999px; padding: 7px 13px; cursor: pointer; }
.mtask .ans { display: none; margin-top: 8px; color: var(--g); font-weight: 700; }
.mtask.open .ans { display: block; } .mtask.open button { display: none; }
/* 本轮涉及页面的 16:9 投屏适配：收紧留白，保留正文阅读字号。 */
@media (min-width: 1000px) and (max-height: 800px) {
  .ch-layer :is(#ch-5,#ch-6,#ch-7,#ch-11,#ch-13,#ch-14,#ch-15).slide.chapter { padding-top: 22px; padding-bottom: 84px; }
  :is(#ch-5,#ch-6,#ch-7,#ch-11,#ch-13,#ch-14,#ch-15) .inner { gap: 12px; }
  :is(#ch-5,#ch-6,#ch-7,#ch-11,#ch-13,#ch-14,#ch-15) .wmeta svg { width: 100px; height: 60px; }
  :is(#ch-5,#ch-6,#ch-7,#ch-11,#ch-13,#ch-14,#ch-15) .h-l { font-size: 38px; }
  #ch-6 .nn-svg { max-height: 240px; }
  #ch-13 .fig svg, #ch-11 .story-attn svg { max-height: 280px; }
  #ch-13 .fpanel { padding: 14px 16px; }
}
@media (prefers-reduced-motion: reduce) { .wfloor.belt { animation: none; } }
`;
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var AC = { gate: '#3fe0a0', mini: '#3fe0a0', tok: '#8fb0ff', vec: '#8fb0ff', out: '#8fb0ff', attn: '#ffc46b',
    data: '#ffc46b', guess: '#ffc46b', loss: '#ffc46b', gd: '#ffc46b', gpu: '#ff8a98', tune: '#c3b0ff', distill: '#c3b0ff' };

  function icon() {
    return '<svg viewBox="0 0 60 60" width="46" height="46" aria-hidden="true">' +
      '<polygon points="30,10 54,22 30,34 6,22" fill="var(--ac)"/><polygon points="6,22 30,34 30,54 6,42" fill="var(--ac)" opacity=".62"/><polygon points="54,22 30,34 30,54 54,42" fill="var(--ac)" opacity=".4"/>' +
      '<ellipse cx="22" cy="19" rx="5" ry="2.6" fill="#fff" opacity=".5"/><ellipse cx="38" cy="19" rx="5" ry="2.6" fill="#fff" opacity=".5"/><ellipse cx="30" cy="25" rx="5" ry="2.6" fill="#fff" opacity=".5"/></svg>';
  }
  function minimap(keys, B) {
    var h = '<svg viewBox="0 0 1500 900" role="img" aria-label="当前位置"><rect x="40" y="40" width="1170" height="330" rx="30" fill="rgba(255,196,107,.08)"/><rect x="40" y="470" width="1220" height="390" rx="30" fill="rgba(91,140,255,.09)"/>' +
      '<rect x="60" y="612" width="1180" height="36" fill="#2a3044"/>';
    Object.keys(B).forEach(function (k) { var r = B[k].ring, on = keys.indexOf(k) >= 0; h += '<rect x="' + r[0] + '" y="' + r[1] + '" width="' + r[2] + '" height="' + r[3] + '" rx="24" fill="' + (on ? 'var(--ac)' : 'rgba(255,255,255,.16)') + '"/>'; });
    return h + '</svg>';
  }
  function blk(items, cls) { return '<div class="wblk ' + (cls || '') + '">' + items.map(function (t) { return '<span>' + t + '</span>'; }).join('') + '</div>'; }
  function belt(a, ac, b, bc) { return '<div class="wfloor belt"><span class="wlab">进料</span>' + blk(a, ac) + '<span class="warr">▶</span><span class="wmach">本车间</span><span class="warr">▶</span>' + blk(b, bc) + '<span class="wlab">出料</span></div>'; }
  function chips(names, on, tail) {
    return '<div class="wfloor wsteps">' + names.map(function (n, i) { return (i ? '<span class="warr">→</span>' : '') + '<span class="wchip' + (on.indexOf(i) >= 0 ? ' on' : '') + '">' + n + '</span>'; }).join('') + (tail ? '<span class="warr">' + tail + '</span>' : '') + '</div>';
  }
  var LOOP = ['原料仓库', '试生产', '对答案', '调旋钮'], NUM = ['0.2 −1.3 …', '1.1 0.4 …', '−0.5 0.9 …'],
      PIPE = ['备原料', '预训练', '后训练', '评测', '上线服务'];
  var FLOOR = {
    4: function () { return belt(['雨停后，天边出现'], '', ['雨停后', '天边', '出现'], ''); },
    5: function () { return belt(['雨停后', '天边', '出现'], '', NUM, 'b'); },
    6: function () { return belt(NUM, 'b', ['每个词元的上下文表示'], 'w'); },
    7: function () { return belt(['句尾的上下文表示'], 'w', ['彩虹'], 'g'); },
    8: function () { return chips(LOOP, [], '尚未训练'); },
    9: function () { return chips(LOOP, [0, 1], '↺ 反复迭代'); },
    10: function () { return chips(LOOP, [2], '↺ 反复迭代'); },
    11: function () { return chips(LOOP, [3], '↺ 反复迭代'); },
    12: function () { return chips(LOOP, [0, 1, 2, 3], '↺ 正在训练'); },
    13: function () { return belt(NUM, 'b', ['融合上下文的数字'], 'w'); },
    14: function () { return chips(PIPE, [2]); },
    15: function () { return chips(['教师给示范', '训练学生模型', '新题评测'], [0, 1, 2]); },
    16: function () { return chips(['选择语料', '训练参数', '测试幻觉', '发布模型'], [3]); },
    17: function () { return chips(['01 AI 原理', '02 摄影基础', '03 视听语言', '04 立项分组'], [0, 1]); }
  };

  window.L01PAGE = function (s, B, total, nx) {
    var k = s.keys[0], ac = AC[k] || '#ffc46b', has = !!M[s.n];
    return '<section class="slide chapter" id="ch-' + s.n + '" style="--ac:' + ac + '" data-note="' + s.act.replace(/"/g, '&quot;') + '">' +
      '<div class="hazard"></div><div class="inner">' +
      '<div class="wtop"><div class="plate">' + icon() + '<div><b>' + s.shop + '</b><em>' + s.term + '</em></div></div>' +
      '<div class="wmeta"><span>第 ' + s.station + ' 站 / ' + total + '</span>' + minimap(s.keys, B) + '</div></div>' +
      '<h2 class="h-l">' + s.line + '</h2>' +
      '<div class="face main"><div class="figwrap" id="fig-' + s.n + '"></div></div>' +
      (has ? '<div class="face mathf"><div class="figwrap" id="math-' + s.n + '"></div></div>' : '') +
      '<nav class="chnav"><button type="button" data-go="back">← 回到工厂</button>' +
      (has ? '<button type="button" class="mbtn" data-go="math"><span class="m0">数学原理 ↓</span><span class="m1">↑ 回到图解</span></button>' : '') +
      (nx ? '<button type="button" class="go" data-go="next">下一站：' + nx.shop + ' →</button>' : '') + '</nav>' +
      '</div>' + (FLOOR[s.n] ? FLOOR[s.n]() : '') + '</section>';
  };

  function frac(a, b) { return '<span class="mfr"><span>' + a + '</span><span>' + b + '</span></span>'; }
  function plot(o) {
    var W = 560, H = 300, L = 56, R = 20, T = 18, Bm = 44, x0 = o.xr[0], x1 = o.xr[1], y0 = o.yr[0], y1 = o.yr[1];
    function px(x) { return L + (x - x0) / (x1 - x0) * (W - L - R); }
    function py(y) { y = Math.max(y0, Math.min(y1, y)); return H - Bm - (y - y0) / (y1 - y0) * (H - T - Bm); }
    var h = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img"><rect x="1" y="1" width="' + (W - 2) + '" height="' + (H - 2) + '" rx="16" fill="#12151f" stroke="rgba(255,255,255,.12)"/>';
    (o.ty || []).forEach(function (t) { var v = t.length ? t[0] : t, s = t.length ? t[1] : t; h += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + py(v) + '" y2="' + py(v) + '" stroke="rgba(255,255,255,' + (v === 0 ? '.35' : '.07') + ')"/><text x="' + (L - 8) + '" y="' + (py(v) + 5) + '" text-anchor="end" font-size="13" fill="#9097ad">' + s + '</text>'; });
    (o.tx || []).forEach(function (t) { var v = t.length ? t[0] : t, s = t.length ? t[1] : t; h += '<line y1="' + T + '" y2="' + (H - Bm) + '" x1="' + px(v) + '" x2="' + px(v) + '" stroke="rgba(255,255,255,.07)"/><text x="' + px(v) + '" y="' + (H - Bm + 18) + '" text-anchor="middle" font-size="13" fill="#9097ad">' + s + '</text>'; });
    h += '<line x1="' + L + '" y1="' + (H - Bm) + '" x2="' + (W - R) + '" y2="' + (H - Bm) + '" stroke="#9097ad"/><line x1="' + L + '" y1="' + T + '" x2="' + L + '" y2="' + (H - Bm) + '" stroke="#9097ad"/>';
    o.curves.forEach(function (c) {
      var d = '', pen = false;
      for (var i = 0; i <= 160; i++) { var x = x0 + (x1 - x0) * i / 160, y = c.f(x); if (!isFinite(y)) { pen = false; continue; } d += (pen ? 'L' : 'M') + px(x).toFixed(1) + ' ' + py(y).toFixed(1); pen = true; }
      h += '<path d="' + d + '" fill="none" stroke="' + (c.c || '#ffc46b') + '" stroke-width="3.5" stroke-linejoin="round"/>';
      if (c.label) h += '<text x="' + px(c.at) + '" y="' + (py(c.f(c.at)) - 9) + '" text-anchor="middle" font-size="15" font-weight="700" fill="' + (c.c || '#ffc46b') + '">' + c.label + '</text>';
    });
    (o.marks || []).forEach(function (m) {
      var right = px(m[0]) > W * .7;
      h += '<circle cx="' + px(m[0]) + '" cy="' + py(m[1]) + '" r="6" fill="#3fe0a0" stroke="#06120d" stroke-width="2"/><text x="' + (px(m[0]) + (right ? -11 : 11)) + '" y="' + (py(m[1]) + (m[3] || -8)) + '" text-anchor="' + (right ? 'end' : 'start') + '" font-size="14" fill="#3fe0a0">' + m[2] + '</text>';
    });
    if (o.xl) h += '<text x="' + (W - R) + '" y="' + (H - 8) + '" text-anchor="end" font-size="14" fill="#9097ad">' + o.xl + ' →</text>';
    if (o.yl) h += '<text x="' + (L + 8) + '" y="' + (T + 12) + '" font-size="14" fill="#9097ad">' + o.yl + '</text>';
    return h + '</svg>';
  }
  function bars(items, max) {
    var W = 560, H = 300, n = items.length, bw = Math.min(110, (W - 80) / n - 24), gap = (W - 60 - n * bw) / (n + 1);
    var h = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img"><rect x="1" y="1" width="' + (W - 2) + '" height="' + (H - 2) + '" rx="16" fill="#12151f" stroke="rgba(255,255,255,.12)"/><line x1="30" y1="248" x2="' + (W - 30) + '" y2="248" stroke="#9097ad"/>';
    items.forEach(function (it, i) {
      var x = 30 + gap + i * (bw + gap), bh = it[1] / max * 190;
      h += '<rect x="' + x + '" y="' + (248 - bh) + '" width="' + bw + '" height="' + bh + '" rx="8" fill="' + (it[2] || '#ffc46b') + '"/>' +
        '<text x="' + (x + bw / 2) + '" y="' + (248 - bh - 9) + '" text-anchor="middle" font-size="18" font-weight="700" fill="#eef0f6" font-family="JetBrains Mono, monospace">' + it[1] + '</text>' +
        '<text x="' + (x + bw / 2) + '" y="274" text-anchor="middle" font-size="16" fill="#eef0f6">' + it[0] + '</text>';
    });
    return h + '</svg>';
  }
  function soft(i) { return function (T) { var e = [Math.exp(2 / T), Math.exp(1 / T), 1]; return e[i] / (e[0] + e[1] + e[2]); }; }
  function softPlot() {
    return plot({ xr: [0.2, 3], yr: [0, 1], tx: [0.5, 1, 1.5, 2, 2.5, 3], ty: [0, [1 / 3, '1/3'], 0.5, 1], xl: '温度 T', yl: '概率',
      curves: [{ f: soft(0), c: '#ffc46b', label: '彩虹', at: 0.7 }, { f: soft(1), c: '#8fb0ff', label: '极光', at: 1.3 }, { f: soft(2), c: '#3fe0a0', label: '裂缝', at: 2.0 }] });
  }

  var M = {};
  M[4] = { t: '词表靠统计学频次长出来（BPE）', f: '出现频率最高的相邻符号对 → 合并为新词元', txt: true,
    parts: [['统计合并', '扫描语料，把相邻出现频率最高的两个符号（也可为已合并块）合并成一个新词元'], ['独立于模型', '分词器在神经网络之外运行：先切分转编号，再送进模型']],
    viz: function () { return bars([['导演 (75%)', 75, '#ffc46b'], ['导游 (25%)', 25, '#8fb0ff']], 100); }, cap: '语料：导演、导演、导演、导游。“导+演”共现频率最高，优先合并',
    ex: '分词器不是神经网络的一部分，而是模型门外的“翻译官”。',
    task: ['如果语料是“片场、片场、片场、片尾”，统计学算法会先把哪两个字合并成一个词元？', '“片场”（共现频率 75%，高于“片尾”的 25%）。'] };
  M[5] = { t: '如何用数字算两个词有多像', f: 'cos θ = ' + frac('a · b', '|a| |b|'),
    parts: [['a · b', '点积：对应坐标相乘再相加'], ['cos θ', '夹角余弦：越接近 1，两个向量方向越相近']],
    viz: function () { return plot({ xr: [0, 180], yr: [-1, 1], tx: [0, 45, 90, 135, 180], ty: [-1, 0, 1], xl: '夹角 θ（度）', yl: '相似度',
      curves: [{ f: function (d) { return Math.cos(d * Math.PI / 180); } }], marks: [[0, 1, '同方向', 18], [90, 0, '无关'], [180, -1, '相反']] }); },
    ex: '向量能否反映语义相似，要看训练方式与表示。本图的坐标为教学预设。',
    task: ['在这张人为设置的教学图中，诺兰 = (8, 2)，加上动画方向 (0, +7)，新坐标落到哪位导演？', '(8, 2) + (0, 7) = (8, 9) → 「宫崎骏」。'] };
  M[6] = { t: '神经网络里的一个基本单元', f: 'y = max(0, w₁x₁ + w₂x₂ + b)',
    parts: [['x', '输入的词向量数字'], ['w / b', '旋钮代表的参数权重与偏置'], ['max(0, ·)', '负值归零，让多层网络能表达复杂规律']],
    viz: function () { return plot({ xr: [-3, 3], yr: [-1, 3], tx: [-3, -2, -1, 0, 1, 2, 3], ty: [0, 1, 2, 3], xl: '加权之和', yl: '输出 y',
      curves: [{ f: function (x) { return Math.max(0, x); }, label: 'max(0, x)', at: 1.6 }] }); },
    ex: '无数个这样的小单元连成几十上百层，就构成了深度神经网络。',
    task: ['w = (2, −1)，b = 1。当 x = (3, 4) 时 y = ?', '2×3 − 4 + 1 = 3，所以 y = 3。'] };
  M[7] = { t: '把打分变成概率（Softmax）', f: 'p<sub>i</sub> = ' + frac('e<sup>z<sub>i</sub> / T</sup>', 'Σ<sub>j</sub> e<sup>z<sub>j</sub> / T</sup>'),
    parts: [['z', '出货车间对照词表算出的打分'], ['e 的幂', '全部变为正数并放大高分差距'], ['Σ', '除以总和，使所有概率加起来等于 1'], ['T', '生成时的温度：T 小更集中，T 大更平均']],
    viz: softPlot, cap: '打分为 彩虹 2、极光 1、裂缝 0 时，概率随温度的变化',
    ex: 'T = 1 时：e² ≈ 7.39，e¹ ≈ 2.72，e⁰ = 1，总和 11.11，彩虹概率约 0.67。',
    task: ['当温度 T 非常大时，三个候选的概率会趋近于多少？', '都趋近于 1/3 ≈ 0.33（几乎等概率随机选择）。'] };
  M[9] = { t: '为什么不能只靠“数数查表”', f: 'P(b | a) = ' + frac('count(a, b)', 'count(a)'),
    parts: [['count(a)', '前文 a 出现的次数'], ['count(a, b)', 'a 后面跟着 b 的次数'], ['局限', '想看更长上下文时，表格规模呈指数爆炸']],
    viz: function () { return plot({ xr: [1, 6], yr: [0, 24], tx: [1, 2, 3, 4, 5, 6], ty: [0, 6, 12, 18, 24], xl: '上下文长度 k', yl: '表格行数（10 的几次方）',
      curves: [{ f: function (k) { return k * Math.log10(3000); } }], marks: [[1, 3.48, '3 千行', 20], [3, 10.43, '270 亿行'], [6, 20.86, '约 10²¹ 行']] }); },
    ex: '3000 个常用汉字若看前 6 个字，需要约 10²¹ 行表格，根本无法存储。',
    task: ['在 4 句“雨夜里，…”剧本中，P(她 | 雨夜里，) 等于多少？', '1 / 4 = 0.25。'] };
  M[10] = { t: '为什么用 −ln p 计算损失', f: 'L = −ln p',
    parts: [['p', '模型给训练样本中实际下一词的概率'], ['ln', 'p = 1 时损失为 0；p 越接近 0，罚分增长越剧烈'], ['优势', '把整句话的概率连乘转化为相加，便于计算']],
    viz: function () { return plot({ xr: [0.02, 1], yr: [0, 4], tx: [0.25, 0.5, 0.75, 1], ty: [0, 1, 2, 3, 4], xl: 'p', yl: '损失',
      curves: [{ f: function (p) { return 1 - p; }, c: '#9097ad', label: '1 − p', at: 0.3 }, { f: function (p) { return -Math.log(p); }, label: '−ln p', at: 0.16 }] }); },
    cap: '当模型非常自信却猜错（p 趋近 0）时，−ln p 迅速飙升',
    ex: '这会强烈促使模型在下一轮把正确答案的概率调高。',
    task: ['当模型给训练样本中实际下一词的概率为 0.25 时，损失约是多少？', '−ln 0.25 ≈ 1.39。'] };
  M[11] = { t: '沿着斜率的反方向下山', f: 'w ← w − η · ' + frac('dL', 'dw'),
    parts: [['dL / dw', '导数（斜率）：衡量往哪边调能让损失下降'], ['η', '学习率：决定每次调整的步长'], ['−', '朝斜率反方向移动，逐步逼近最低点']],
    viz: function () { return plot({ xr: [-1, 7], yr: [-8, 16], tx: [0, 3, 6], ty: [-8, 0, 8, 16], xl: 'w',
      curves: [{ f: function (w) { return (w - 3) * (w - 3); }, label: '损失 (w − 3)²', at: 0.6 }, { f: function (w) { return 2 * (w - 3); }, c: '#8fb0ff', label: '斜率 2(w − 3)', at: 5.6 }], marks: [[3, 0, '斜率 = 0：到达谷底', 22]] }); },
    ex: '千亿个参数同时按各自斜率微调，合起来称为“梯度下降”。',
    task: ['若 w = 5，η = 0.25，走一步后 w 等于多少？', '斜率 = 2×(5 − 3) = 4，w = 5 − 0.25×4 = 4。'] };
  M[12] = { t: '一次完整的训练迭代', f: 'L = ' + frac('1', 'N') + ' Σ −ln p<sub>t</sub>',
    parts: [['N', '这一批文本中要预测的 token 总数'], ['L', '整批预测的平均损失'], ['更新', '算出平均损失后，用反向传播更新参与训练的参数']],
    viz: function () { return plot({ xr: [0, 1200], yr: [0, 5], tx: [0, 300, 600, 900, 1200], ty: [0, 1, 2, 3, 4, 5], xl: '训练步数', yl: '平均损失',
      curves: [{ f: function (t) { return 0.7 + 3.5 * Math.exp(-t / 240); } }], marks: [[0, 4.2, '初始损失'], [1200, 0.72, '学会语料风格']] }); },
    cap: '曲线先陡后平：前期进步很快，越往后精细提升越耗算力',
    ex: '实验三实时运行的，正是这个循环的轻量版本。',
    task: ['1.5 万个参数训练 1,200 步，一共进行了多少次参数更新？', '1,800 万次。大模型规模则是千亿参数乘以数十万步。'] };
  M[13] = { t: '注意力 = 相关性打分 + Softmax', f: 'α<sub>i</sub> = softmax(' + frac('q · k<sub>i</sub>', '√d') + ')',
    parts: [['加工车间', '第 1 次 Softmax：把当前词与各前文词的相关性变成阅读权重（决定重点参考谁）'], ['出货车间', '第 2 次 Softmax：把词表里各候选词的打分变成输出概率（决定输出哪个词）'], ['Σ α<sub>i</sub> v<sub>i</sub>', '按注意力权重把前文含义融合进当前词']],
    viz: function () { return bars([['摄影师', 0.68], ['机位', 0.23], ['分镜', 0.09]], 1); }, cap: '“因为他要确认机位”：经 Softmax 得到的注意力权重',
    ex: '两次 Softmax 做的数学动作完全相同：把任意一组打分转成总和为 1 的比例分配。',
    task: ['如果只有两个候选词，打分分别是 2 和 0，它们的注意力权重各是多少？', '0.88 和 0.12。'] };
  M[15] = { t: '蒸馏时的损失函数', f: 'L = − Σ<sub>i</sub> q<sub>i</sub> ln p<sub>i</sub>',
    parts: [['q<sub>i</sub>', '大模型给出的概率分布'], ['p<sub>i</sub>', '小模型给出的概率分布'], ['意义', '小模型学到了大模型的完整偏好，而不仅是一个标签']],
    viz: softPlot, cap: '升高温度能让小概率里的关系信息更清晰地传递给小模型',
    ex: '这也是为什么经过蒸馏的小模型既轻快，又能保留可观的能力。',
    task: ['小模型学得与大模型完全一致时，该损失等于 0 吗？', '不等于 0，而是等于大模型自身分布的熵（约 0.83），即理论最小值。'] };

  window.L01MATH = function (n, w) {
    var m = M[n]; if (!m) return false;
    w.innerHTML = '<div class="mgrid"><div><p class="mtitle">数学原理 · ' + m.t + '</p><div class="mf' + (m.txt ? ' txt' : '') + '">' + m.f + '</div>' +
      '<dl class="mparts">' + m.parts.map(function (p) { return '<b>' + p[0] + '</b><span>' + p[1] + '</span>'; }).join('') + '</dl>' +
      '<p class="mex">' + m.ex + '</p></div>' +
      '<div><div class="mviz">' + m.viz() + '</div>' + (m.cap ? '<p class="mcap">' + m.cap + '</p>' : '') +
      '<div class="mtask"><small>算一算</small>' + m.task[0] + '<div><button type="button">看答案</button></div><div class="ans">' + m.task[1] + '</div></div></div></div>';
    w.querySelector('.mtask button').addEventListener('click', function () { w.querySelector('.mtask').classList.add('open'); });
    return true;
  };
  window.L01MATH.has = function (n) { return !!M[n]; };
})();
