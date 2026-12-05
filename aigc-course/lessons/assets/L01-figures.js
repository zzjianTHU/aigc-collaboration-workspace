/* 第 1 课 · 极简教育版交互图解。
   全部本地运行，界面面向高中生投影场景，克制留白、无工程黑话；后台静默同步 DSH_BRIDGE。 */
(function () {
  var css = `
.figwrap { width: 100%; }
.fig { width: 100%; display: grid; gap: 20px; align-items: stretch; }
.story-attn { gap:12px; }
.story-attn svg { max-height:44vh; }
/* 13 Transformer & 注意力全新影院暗色 UI */
.tf-stage { display: flex; flex-direction: column; gap: 12px; justify-content: space-between; }
.tf-arcs { width: 100%; height: 104px; display: block; overflow: visible; }
.tf-tok-row { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 8px; }
.tf-tok { background: #0c101a; border: 1.5px solid rgba(255,255,255,.12); border-radius: 12px; padding: 10px 6px; text-align: center; cursor: pointer; transition: all .2s; display: flex; flex-direction: column; align-items: center; gap: 4px; color: var(--fg); font: 700 17px/1.2 "Noto Sans SC", sans-serif; }
.tf-tok:hover { border-color: rgba(255,196,107,.55); transform: translateY(-2px); }
.tf-tok small { font: 600 11px/1 "JetBrains Mono", "Noto Sans SC", monospace; color: var(--muted); }
.tf-tok.focus { background: rgba(255,196,107,.16); border-color: var(--warm); color: var(--warm); box-shadow: 0 0 0 2px rgba(255,196,107,.22); }
.tf-tok.focus small { color: var(--warm); }
.tf-tok.hit-w { border-color: rgba(255,196,107,.75); background: rgba(255,196,107,.10); }
.tf-tok.hit-b { border-color: rgba(128,167,255,.75); background: rgba(128,167,255,.10); }
.tf-tok.hit-g { border-color: rgba(63,224,160,.75); background: rgba(63,224,160,.10); }
.tf-vec-cmp { display: grid; grid-template-columns: 1fr auto 1.25fr; gap: 10px; align-items: center; background: #0a0e17; border: 1px solid rgba(255,255,255,.10); border-radius: 14px; padding: 12px 14px; }
.tf-vec-box { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.tf-vec-box small { font: 600 11.5px/1.2 "Noto Sans SC", sans-serif; color: var(--muted); }
.tf-bars { display: grid; grid-template-columns: repeat(10, 1fr); gap: 3px; height: 22px; }
.tf-bars i { display: block; border-radius: 3px; transition: background .25s, opacity .25s; }
.tf-arrow-badge { font: 700 12px/1.3 "Noto Sans SC", sans-serif; color: var(--warm); background: rgba(255,196,107,.10); border: 1px solid rgba(255,196,107,.32); border-radius: 999px; padding: 5px 10px; white-space: nowrap; }
.tf-next-hint { font-size: 13.5px; color: var(--fg); line-height: 1.5; background: rgba(63,224,160,.07); border: 1px solid rgba(63,224,160,.25); border-radius: 10px; padding: 8px 12px; }
.tf-next-hint b { color: var(--g); }
.tf-heads { display: flex; flex-direction: column; gap: 9px; }
.tf-head-row { display: grid; grid-template-columns: 132px 1fr 122px; gap: 12px; align-items: center; background: #0b0f19; border: 1.5px solid rgba(255,255,255,.11); border-radius: 13px; padding: 10px 13px; cursor: pointer; transition: all .22s; text-align: left; width: 100%; }
.tf-head-row:hover { border-color: rgba(255,255,255,.32); }
.tf-head-row.dim { opacity: .26; }
.tf-head-row.on { background: rgba(255,255,255,.04); }
.tf-head-name { display: flex; flex-direction: column; gap: 2px; }
.tf-head-name b { font-size: 14.5px; }
.tf-head-name small { font-size: 11.5px; color: var(--muted); }
.tf-head-bar { display: flex; align-items: center; gap: 8px; }
.tf-head-track { flex: 1; height: 10px; border-radius: 999px; background: rgba(255,255,255,.07); overflow: hidden; }
.tf-head-track i { display: block; height: 100%; border-radius: 999px; transition: width .3s; }
.tf-head-clue { font: 700 12.5px/1.3 "Noto Sans SC", sans-serif; text-align: right; color: var(--fg); }
.tf-merge { display: flex; align-items: center; justify-content: space-between; gap: 12px; background: rgba(63,224,160,.08); border: 1px solid rgba(63,224,160,.32); border-radius: 12px; padding: 10px 14px; font-size: 13.5px; color: var(--fg); }
.tf-merge-strip { display: flex; gap: 4px; width: 130px; height: 10px; flex-shrink: 0; }
.tf-merge-strip i { flex: 1; border-radius: 999px; }
.tf-arch { display: grid; grid-template-columns: 225px minmax(0, 1fr); gap: 14px; align-items: stretch; }
.tf-tower { display: flex; flex-direction: column; gap: 7px; justify-content: space-between; }
.tf-cap { font: 600 12px/1.3 "Noto Sans SC", sans-serif; color: var(--muted); text-align: center; padding: 6px 8px; border-radius: 10px; background: #0a0e17; border: 1px dashed rgba(255,255,255,.16); }
.tf-cap.top { color: var(--g); border-color: rgba(63,224,160,.4); background: rgba(63,224,160,.07); }
.tf-blk-btn { display: flex; align-items: center; justify-content: space-between; gap: 8px; width: 100%; padding: 10px 12px; border-radius: 12px; background: #0c101a; border: 1.5px solid rgba(255,255,255,.12); color: var(--fg); cursor: pointer; text-align: left; transition: all .2s; }
.tf-blk-btn:hover { border-color: rgba(255,196,107,.5); }
.tf-blk-btn.on { background: rgba(255,196,107,.13); border-color: var(--warm); box-shadow: 0 0 0 1px rgba(255,196,107,.25); }
.tf-blk-btn b { font-size: 14.5px; color: var(--fg); }
.tf-blk-btn.on b { color: var(--warm); }
.tf-blk-btn small { font: 600 11.5px/1.2 "Noto Sans SC", sans-serif; color: var(--muted); }
.tf-detail { background: #0a0e17; border: 1px solid rgba(255,255,255,.11); border-radius: 14px; padding: 14px 16px; display: flex; flex-direction: column; gap: 10px; justify-content: space-between; }
.tf-pipe-row { background: #111624; border: 1px solid rgba(255,255,255,.09); border-radius: 11px; padding: 9px 12px; display: flex; flex-direction: column; gap: 6px; }
.tf-pipe-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tf-pipe-head b { color: var(--fg); font-size: 13.5px; }
.tf-pipe-head small { font: 600 11.5px/1 "JetBrains Mono", "Noto Sans SC", monospace; color: var(--muted); }
.tf-vec12 { display: grid; grid-template-columns: repeat(12, 1fr); gap: 3px; height: 15px; }
.tf-vec12 i { display: block; border-radius: 3px; transition: background .25s, opacity .25s; }
.tf-split3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 7px; }
.tf-slice { background: #0b0f19; border: 1px solid rgba(255,255,255,.10); border-top: 2px solid var(--c, var(--warm)); border-radius: 9px; padding: 7px 8px; display: flex; flex-direction: column; gap: 5px; }
.tf-slice span { font: 700 11.5px/1.2 "Noto Sans SC", sans-serif; color: var(--c, var(--warm)); display: flex; justify-content: space-between; gap: 4px; }
.tf-slice em { font-style: normal; font-size: 11px; color: var(--muted); }
.tf-vec4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2.5px; height: 11px; }
.tf-vec4 i { display: block; border-radius: 2px; }
.tf-plus-bar { display: flex; align-items: center; justify-content: center; gap: 8px; flex-wrap: wrap; font: 700 12px/1.3 "Noto Sans SC", sans-serif; color: var(--muted); }
.tf-plus-pill { background: rgba(63,224,160,.10); border: 1px solid rgba(63,224,160,.32); color: var(--g); border-radius: 999px; padding: 3px 9px; font-size: 11.5px; }
.tf-step-card { background: #121725; border: 1px solid rgba(255,255,255,.10); border-left: 3px solid var(--c, var(--warm)); border-radius: 11px; padding: 10px 13px; }
.tf-step-card b { display: block; font-size: 14.5px; color: var(--c, var(--warm)); margin-bottom: 3px; }
.tf-step-card p { margin: 0; font-size: 13px; line-height: 1.5; color: var(--muted); }
.tf-conn { text-align: center; font: 600 11.5px/1 "Noto Sans SC", sans-serif; color: var(--muted); margin: -3px 0; }
.tf-trivia { display: flex; align-items: center; gap: 11px; background: #0c101a; border: 1px solid rgba(255,255,255,.11); border-radius: 12px; padding: 9px 11px; }
.tf-trivia img { width: 46px; height: 52px; object-fit: cover; border-radius: 8px; flex-shrink: 0; border: 1px solid rgba(255,255,255,.16); }
.tf-trivia b { display: block; font-size: 13.5px; color: var(--warm); margin-bottom: 2px; }
.tf-trivia span { display: block; font-size: 12px; line-height: 1.45; color: var(--muted); }
@media (max-width: 780px) { .tf-tok-row { grid-template-columns: repeat(3, 1fr); } .tf-vec-cmp, .tf-arch, .tf-head-row { grid-template-columns: 1fr; } .tf-head-clue { text-align: left; } }
.fig.two { grid-template-columns: minmax(0, 1fr) 272px; }
.fig.half { grid-template-columns: 1fr 1fr; }
.fig svg { width: 100%; height: auto; max-height: 45vh; display: block; }
.fig text { font-family: "Noto Sans SC", "PingFang SC", sans-serif; fill: #eef0f6; }
.fig .mono, .fig text.mono { font-family: "JetBrains Mono", ui-monospace, Menlo, monospace; }
.fpanel { background: var(--panel); border: 1px solid rgba(255,255,255,.12); border-radius: 16px; padding: 18px 20px; }
.fside { display: flex; flex-direction: column; gap: 12px; justify-content: center; }
.fbig { font: 800 38px/1 "Bricolage Grotesque", "Noto Sans SC", sans-serif; color: var(--warm); }
.fnote { font-size: 14.5px; line-height: 1.5; color: var(--muted); margin: 0; }
.flabel { font: 600 12.5px/1.2 "Noto Sans SC", sans-serif; letter-spacing: .06em; color: var(--muted); margin: 0 0 8px; }
.fbtn { font: 700 12.5px/1 "Noto Sans SC", sans-serif; background: var(--warm); color: #0b0d13; border: 1px solid var(--warm); border-radius: 999px; padding: 6px 12px; cursor: pointer; white-space: nowrap; flex-shrink: 0; }
.fbtn:disabled { opacity: .45; cursor: not-allowed; }
.fbtn.ghost { background: none; color: var(--fg); border-color: rgba(255,255,255,.22); }
.fbtn.ghost.on { border-color: var(--warm); color: var(--warm); background: rgba(255,196,107,.1); }
.fbtn.green { background: rgba(63,224,160,.14); color: var(--g); border-color: rgba(63,224,160,.5); }
.fbtn.green:hover { background: var(--g); color: #06120d; }
.fbtns { display: flex; gap: 6px; flex-wrap: wrap; }
.fig input[type=range] { width: 100%; accent-color: #ffc46b; }
.finput { width: 100%; background: #0a0d15; border: 1.5px solid rgba(255,255,255,.18); border-radius: 12px; padding: 10px 13px; color: var(--fg); font: 500 15px/1.45 "Noto Sans SC", "JetBrains Mono", sans-serif; }
.finput:focus { outline: none; border-color: var(--warm); }
.fout { font: 600 20px/1.6 "Noto Sans SC", sans-serif; color: var(--fg); min-height: 2.8em; word-break: break-all; }
.ftag { display: inline-block; font-size: 13px; font-weight: 700; padding: 4px 10px; border-radius: 999px; }
.ftag.ok { background: rgba(63,224,160,.16); color: var(--g); }
.ftag.bad { background: rgba(255,84,104,.16); color: var(--r); }
.ftag.warm { background: rgba(255,196,107,.16); color: var(--warm); }

/* 1 破冰：3 轮全班词语接龙（老师一键发起 -> 收集全班 9 人词语 -> 随机抽取续写 -> 循环 3 轮） */
.relay { background: #0d1018; border: 1.5px solid rgba(255,255,255,.15); border-radius: 20px; padding: 18px 20px; display: flex; flex-direction: column; gap: 14px; }
.relay-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
.relay-box { background: var(--panel2); border: 1px solid rgba(255,196,107,.24); border-radius: 14px; padding: 14px 18px; font: 700 clamp(20px, 2.2vw, 28px)/1.55 "Noto Sans SC", sans-serif; color: var(--fg); word-break: break-all; }
.relay-box .tok-add { color: var(--warm); background: rgba(255,196,107,.14); border-radius: 8px; padding: 1px 8px; margin-left: 4px; }
.relay-box i { display: inline-block; width: 2.5px; height: 1.05em; background: var(--warm); vertical-align: -3px; margin-left: 4px; animation: fcaret 1s steps(2) infinite; }
@keyframes fcaret { 50% { opacity: 0; } }
.relay-cards { display: flex; flex-wrap: wrap; gap: 9px; min-height: 86px; align-content: flex-start; }
.rw-card { font: 700 16px/1 "Noto Sans SC", sans-serif; padding: 10px 15px; border-radius: 12px; background: rgba(255,255,255,.05); border: 1.5px solid rgba(255,255,255,.14); color: var(--fg); cursor: pointer; transition: transform .15s, border-color .15s, background .15s; display: inline-flex; align-items: center; gap: 6px; }
.rw-card:hover { border-color: rgba(255,196,107,.55); }
.rw-card small { font: 600 11.5px/1 "Noto Sans SC", sans-serif; color: var(--muted); }
.rw-card.spin { border-color: var(--warm); background: rgba(255,196,107,.2); color: var(--warm); transform: scale(1.06); }
.rw-card.win { border-color: var(--g); background: var(--g); color: #06130d; transform: scale(1.08); box-shadow: 0 0 18px rgba(63,224,160,.45); }
.rw-card.win small { color: rgba(6,19,13,.7); }
.relay-empty { font-size: 15px; line-height: 1.65; color: var(--muted); padding: 14px 6px; }
.relay-msg { font-size: 14px; line-height: 1.55; color: var(--fg); margin: 0; min-height: 1.5em; }
.relay-msg b { color: var(--warm); }
.relay-msg .tw { color: var(--g); font-weight: 700; }

/* 4 切料（先完整无缝展示，再切开显示词元与 ID） */
.cut { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; min-height: 150px; gap: 0; transition: gap .38s; padding: 10px 4px; }
.cut .tk { display: inline-flex; flex-direction: column; align-items: center; justify-content: center; font: 800 36px/1.12 "Noto Sans SC", "JetBrains Mono", sans-serif; color: #0b0d13; background: var(--fg); padding: 14px 0; transition: all .38s; }
.cut .tk:first-child { border-radius: 12px 0 0 12px; padding-left: 20px; }
.cut .tk:last-child { border-radius: 0 12px 12px 0; padding-right: 20px; }
.cut .tk:only-child { border-radius: 12px; padding-inline: 22px; }
.cut .tk i { font: 600 11px/1 "JetBrains Mono", monospace; font-style: normal; opacity: 0; max-height: 0; overflow: hidden; margin-top: 0; color: rgba(11,13,19,.68); transition: all .3s; }
.cut.on { gap: 10px; }
.cut.on .tk { border-radius: 12px; padding: 13px 15px 10px; box-shadow: 0 5px 0 rgba(0,0,0,.35); }
.cut.on .tk i { opacity: 1; max-height: 16px; margin-top: 6px; }
.cut.on .tk:nth-child(4n+1) { background: #ffc46b; } .cut.on .tk:nth-child(4n+2) { background: #8fb0ff; }
.cut.on .tk:nth-child(4n+3) { background: #3fe0a0; } .cut.on .tk:nth-child(4n) { background: #ff8a98; }
.def-box { background: rgba(255,255,255,.04); border-left: 3px solid var(--warm); border-radius: 0 10px 10px 0; padding: 10px 13px; font-size: 14.5px; line-height: 1.5; color: var(--muted); }
.def-box b { color: var(--fg); }
.tok-subs { border-top: 1px solid rgba(255,255,255,.1); padding-top: 10px; display: flex; flex-wrap: wrap; gap: 7px; align-items: center; }
.tok-subs[hidden] { display: none !important; }

/* 5 编码：二维坐标可点词 & 高维条形码 */
.vec-pt { cursor: pointer; }
.vec-pt:hover circle.dot { r: 11; }
.hd-dims { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
.hd-dim { background: #0d1018; border: 1px solid rgba(255,255,255,.11); border-radius: 12px; padding: 9px 12px; font-size: 12.5px; line-height: 1.45; color: var(--muted); }
.hd-dim b { display: block; font-size: 14px; color: var(--fg); margin-bottom: 2px; }
.hd-dim.on { border-color: rgba(255,196,107,.55); background: rgba(255,196,107,.08); }
.hd-dim.on b { color: var(--warm); }
.hd-rows { display: flex; flex-direction: column; gap: 10px; }
.hd-row { display: grid; grid-template-columns: 76px 1fr 78px; gap: 10px; align-items: center; background: #0a0d15; border: 1px solid rgba(255,255,255,.1); border-radius: 12px; padding: 10px 12px; }
.hd-word { font: 800 16px/1.2 "Noto Sans SC", sans-serif; color: var(--fg); }
.hd-strip { display: grid; grid-template-columns: repeat(36, 1fr); gap: 2.5px; height: 28px; align-items: stretch; }
.hd-cell { border-radius: 3px; cursor: pointer; transition: transform .12s, box-shadow .12s; }
.hd-cell:hover, .hd-cell.on { transform: scaleY(1.22); box-shadow: 0 0 0 1.5px #fff; z-index: 1; }
.hd-tail { font: 600 11.5px/1.2 "JetBrains Mono", "Noto Sans SC", monospace; color: var(--muted); text-align: right; white-space: nowrap; }
.hd-legend { display: flex; justify-content: space-between; align-items: center; gap: 10px; font-size: 12px; color: var(--muted); flex-wrap: wrap; }

/* 6 加工：立体旋钮 */
.knob-ptr { transition: transform .45s cubic-bezier(.25,.8,.25,1); }

/* 9 滑动窗口放大镜 */
.win-out { background: #090c14; border: 1px solid rgba(255,255,255,.12); border-radius: 12px; padding: 13px 15px; font: 600 19px/1.75 "Noto Sans SC", sans-serif; color: var(--muted); min-height: 3.4em; word-break: break-all; }
.win-box { background: rgba(255,196,107,.22); border: 1.5px solid var(--warm); color: var(--warm); border-radius: 6px; padding: 1px 5px; margin: 0 2px; font-weight: 800; }
.win-next { color: #06120d; background: var(--g); border-radius: 6px; padding: 1px 6px; margin-left: 2px; font-weight: 800; }
.win-inspect { background: rgba(255,255,255,.04); border-radius: 10px; padding: 9px 12px; font-size: 13.5px; line-height: 1.55; color: var(--fg); }
.win-inspect small { display: block; color: var(--muted); font-size: 12px; margin-bottom: 3px; }
.win-inspect b { color: var(--warm); }

/* 7 温度 */
.fbars { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; align-items: end; height: 245px; padding: 0 24px; }
.fbars .fcol { display: flex; flex-direction: column; align-items: center; justify-content: flex-end; height: 100%; gap: 6px; }
.fbars .pct { font: 700 22px/1 "JetBrains Mono", monospace; color: var(--fg); }
.fbars .rod { width: 100%; max-width: 136px; background: linear-gradient(#ffd591, #ffb23f); border-radius: 12px 12px 4px 4px; transition: height .25s; min-height: 3px; }
.fbars .fcol.hit .rod { background: linear-gradient(#7ff0c4, #3fe0a0); }
.fbars .nm { font: 800 25px/1.1 "Noto Sans SC", sans-serif; color: var(--fg); }
.fbars .sub { font-size: 12.5px; color: var(--warm); opacity: .88; line-height: 1.1; }
.fbars .cnt { font-size: 13px; color: var(--muted); }
.out-flow { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 11px; }
.out-step { background: #0b0e16; border: 1.5px solid rgba(255,255,255,.11); border-radius: 14px; padding: 12px 13px; display: flex; flex-direction: column; gap: 8px; cursor: pointer; transition: all .2s; opacity: .74; }
.out-step:hover { border-color: rgba(255,196,107,.45); opacity: .95; }
.out-step.on { opacity: 1; background: rgba(255,196,107,.07); border-color: var(--warm); box-shadow: 0 0 0 1px rgba(255,196,107,.25); }
.out-step b { font-size: 14.5px; color: var(--fg); }
.out-step.on b { color: var(--warm); }
.mini-dna { display: grid; grid-template-columns: repeat(12, 1fr); gap: 2.5px; height: 22px; margin: 2px 0; }
.mini-dna i { display: block; border-radius: 3px; }
.out-row { display: grid; grid-template-columns: 44px 1fr 44px; gap: 6px; align-items: center; font-size: 13px; }
.out-track { height: 9px; border-radius: 999px; background: rgba(255,255,255,.08); overflow: hidden; }
.out-track i { display: block; height: 100%; border-radius: 999px; background: var(--warm); }
.ship-loop { background: #090c14; border: 1px solid rgba(255,255,255,.11); border-radius: 11px; padding: 8px 13px; font: 700 16.5px/1.4 "Noto Sans SC", sans-serif; color: var(--fg); display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; margin-bottom: 6px; }
.ship-pick { display: inline-block; padding: 1px 10px; border-radius: 7px; background: rgba(63,224,160,.18); color: var(--g); border: 1px solid rgba(63,224,160,.45); }
.wheel-wrap { margin-top: 8px; padding-top: 8px; border-top: 1px solid rgba(255,255,255,.09); display: flex; flex-direction: column; gap: 6px; }
.wheel-bar { position: relative; height: 26px; border-radius: 999px; overflow: visible; display: flex; background: #090c14; border: 1px solid rgba(255,255,255,.16); }
.wheel-seg { height: 100%; display: flex; align-items: center; justify-content: center; font: 800 12px/1 "Noto Sans SC", sans-serif; color: #090c12; overflow: hidden; white-space: nowrap; transition: width .25s; }
.wheel-seg:first-child { border-radius: 999px 0 0 999px; }
.wheel-seg:nth-child(3) { border-radius: 0 999px 999px 0; }
.wheel-pin { position: absolute; top: -6px; bottom: -6px; width: 4px; background: #fff; border-radius: 4px; box-shadow: 0 0 10px #fff, 0 0 0 2px #090c14; transition: left .22s; pointer-events: none; }

/* 8 空厂 */
.fterm { background: #06070b; border: 1px solid rgba(255,255,255,.14); border-radius: 16px; padding: 22px 24px; font: 600 24px/1.7 "Noto Sans SC", "JetBrains Mono", monospace; min-height: 200px; }
.fterm .fi { color: var(--muted); } .fterm .fo { color: var(--r); word-break: break-all; }

/* 9 数数与偏好 */
.poem4 { font: 700 22px/1.85 "Noto Sans SC", sans-serif; color: var(--muted); letter-spacing: .04em; }
.poem4 b { color: var(--warm); } .poem4 u { text-decoration: none; color: #0b0d13; background: var(--warm); border-radius: 6px; padding: 0 5px; }
.poem4 s { text-decoration: none; color: #8fb0ff; border: 1.5px solid rgba(143,176,255,.55); border-radius: 6px; padding: 0 5px; }
.frac { font: 700 19px/1.5 "JetBrains Mono", "Noto Sans SC", monospace; color: var(--fg); margin-top: 10px; }
.frac b { color: var(--warm); }

/* 站内多步分页（让复杂站点拆成 2–3 页循序渐进） */
.subwrap { display: flex; flex-direction: column; gap: 14px; width: 100%; }
.subtabs { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; }
.subtab { font: 700 12.5px/1 "Noto Sans SC", sans-serif; padding: 6px 12px; border-radius: 999px; background: rgba(255,255,255,.03); border: 1px solid rgba(255,255,255,.14); color: var(--muted); cursor: pointer; transition: all .2s; }
.subtab:hover { border-color: var(--warm); color: var(--fg); }
.subtab.on { background: var(--warm); border-color: var(--warm); color: #0b0d13; }
.subpane[hidden] { display: none; }

/* 7-1 统计表 & 可点击剧本 */
.stat-tbl { width: 100%; border-collapse: collapse; font-size: 15px; }
.stat-tbl th, .stat-tbl td { padding: 9px 12px; border-bottom: 1px solid rgba(255,255,255,.09); text-align: left; }
.stat-tbl th { font-size: 12.5px; color: var(--muted); font-weight: 600; }
.stat-tbl b { color: var(--warm); font-family: var(--mono); }
.script-line { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 6px 10px; border-radius: 10px; background: rgba(255,255,255,.03); margin-bottom: 6px; font-size: 18px; font-weight: 700; }
.script-line button { font: 700 12px/1 "Noto Sans SC", sans-serif; padding: 6px 10px; border-radius: 999px; border: 1px solid rgba(255,255,255,.2); background: none; color: var(--fg); cursor: pointer; }
.script-line button:hover { border-color: var(--warm); color: var(--warm); }

/* 8 考卷对照卡 */
.exam-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; padding: 12px 16px; border-radius: 14px; background: rgba(255,255,255,.04); border: 1px solid rgba(255,255,255,.12); margin-bottom: 10px; }
.exam-q { font: 700 18px/1.4 "Noto Sans SC", sans-serif; color: var(--fg); }
.exam-q u { text-decoration: none; color: #06120d; background: var(--g); border-radius: 6px; padding: 2px 8px; margin-left: 4px; }
.exam-stamp { font: 800 14px/1 "Noto Sans SC", sans-serif; padding: 6px 12px; border-radius: 999px; }

/* 9 立体大旋钮 */
.dial-wrap { display: flex; flex-direction: column; align-items: center; gap: 8px; }
.dial-svg { width: 150px; height: 150px; cursor: grab; user-select: none; touch-action: none; }
.dial-svg:active { cursor: grabbing; }

/* 10 三页透视训练实验室 */
.corpus-ta { width: 100%; min-height: 140px; max-height: 195px; resize: vertical; background: #090c14; border: 1.5px solid rgba(255,255,255,.16); border-radius: 12px; padding: 12px 14px; color: var(--fg); font: 500 14.5px/1.65 "Noto Sans SC", sans-serif; }
.corpus-ta:focus { outline: none; border-color: var(--warm); }
.scan-line { background: rgba(255,196,107,.08); border: 1px solid rgba(255,196,107,.35); border-radius: 10px; padding: 8px 12px; font-size: 14px; color: var(--fg); min-height: 2.3em; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.scan-line b { color: var(--warm); }
.scan-line em { font-style: normal; background: var(--g); color: #06120d; font-weight: 800; padding: 1px 7px; border-radius: 6px; }
.heat-grid { display: grid; grid-template-columns: repeat(8, 1fr); gap: 5px; }
.heat-cell { aspect-ratio: 1; border-radius: 50%; background: #1a1e2c; border: 1.5px solid rgba(255,255,255,.15); position: relative; transition: background .25s, border-color .25s; }
.heat-cell::after { content: ""; position: absolute; left: 50%; top: 50%; width: 2px; height: 42%; background: var(--warm); transform-origin: 50% 0%; transform: translate(-50%, 0) rotate(var(--a, 0deg)); transition: transform .25s; }
.power-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
.power-card { background: var(--panel); border: 1px solid rgba(255,255,255,.12); border-top: 3px solid var(--c, var(--warm)); border-radius: 16px; padding: 16px 18px; display: flex; flex-direction: column; gap: 8px; }
.power-card small { color: var(--muted); font-size: 13px; }
.power-card b { font: 800 26px/1.15 "Bricolage Grotesque", "Noto Sans SC", sans-serif; color: var(--c, var(--warm)); }
.power-card .vs { font-size: 14px; color: var(--fg); line-height: 1.5; border-top: 1px solid rgba(255,255,255,.08); padding-top: 8px; }
.vswitch { display: inline-flex; gap: 4px; background: rgba(255,255,255,.05); padding: 3px; border-radius: 999px; border: 1px solid rgba(255,255,255,.1); }
.vswitch button { font: 700 12px/1 "Noto Sans SC", sans-serif; padding: 5px 11px; border-radius: 999px; border: 0; background: none; color: var(--muted); cursor: pointer; transition: .18s; }
.vswitch button.on { background: var(--warm); color: #0b0d13; }
.view-visual { display: flex; flex-direction: column; gap: 9px; }
.code-panel { display: flex; flex-direction: column; gap: 8px; }
.view-visual[hidden], .code-panel[hidden] { display: none !important; }
.code-box { background: #070a11; border: 1px solid rgba(255,255,255,.12); border-radius: 12px; padding: 10px 12px; font: 500 12.2px/1.72 "JetBrains Mono", ui-monospace, Menlo, monospace; color: #dbe3f5; overflow-x: auto; }
.code-ln { display: flex; gap: 10px; padding: 1.5px 6px; border-radius: 6px; white-space: pre-wrap; word-break: break-all; transition: background .18s; }
.code-ln.run { background: rgba(63,224,160,.14); box-shadow: inset 3px 0 0 #3fe0a0; }
.code-ln .no { color: #54607d; user-select: none; min-width: 14px; text-align: right; flex-shrink: 0; }
.code-ln .kw { color: #c3b0ff; } .code-ln .fn { color: #8fb0ff; } .code-ln .cm { color: #ffc46b; }
.term-box { background: #05070c; border: 1px solid rgba(63,224,160,.24); border-radius: 10px; padding: 9px 11px; font: 500 12px/1.58 "JetBrains Mono", ui-monospace, Menlo, monospace; color: #9ee8ca; height: 112px; overflow-y: auto; }
.term-box div { white-space: pre-wrap; word-break: break-all; }
.term-box .dim { color: #6c7a96; } .term-box .ok { color: #3fe0a0; font-weight: 700; }

/* 11-2 Transformer 多层堆叠 */
.tf-namesake { display:grid; grid-template-columns:96px minmax(0,1fr); gap:12px; align-items:center; }
.tf-namesake img { display:block; width:96px; height:108px; object-fit:cover; border-radius:10px; border:1px solid rgba(255,255,255,.18); }
.tf-namesake b { color:var(--warm); font-size:17px; }
.tf-namesake p { margin:5px 0 0; font-size:13px; line-height:1.6; color:var(--muted); }
.tf-reference { display:flex; flex-direction:column; gap:5px; }
.tf-reference a { text-align:center; text-decoration:none; }
.tf-reference small { color:var(--muted); font-size:11px; line-height:1.5; }

.tf-stack { display: flex; flex-direction: column-reverse; gap: 8px; }
.tf-layer { padding: 14px 18px; border-radius: 14px; background: var(--panel); border: 1.5px solid rgba(255,255,255,.14); cursor: pointer; display: flex; justify-content: space-between; align-items: center; gap: 12px; transition: all .2s; }
.tf-layer:hover { border-color: var(--warm); }
.tf-layer.on { background: rgba(255,196,107,.14); border-color: var(--warm); }
.tf-layer b { font-size: 17px; color: var(--fg); }
.tf-layer small { font-family: var(--mono); color: var(--warm); font-size: 13px; }

/* 12 微调微型动画条 */
.ft-bar { height: 10px; border-radius: 999px; background: rgba(255,255,255,.08); overflow: hidden; margin-top: 6px; }
.ft-fill { height: 100%; width: 0%; background: linear-gradient(90deg, var(--r), var(--warm), var(--g)); transition: width .25s; }

/* 13 三步养成 & 派活测试 */
.stage3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
.stage3 .fpanel { display: flex; flex-direction: column; gap: 6px; border-top: 3px solid var(--c, var(--warm)); }
.stage3 .snum { font: 800 13px/1 var(--mono); color: var(--c, var(--warm)); }
.stage3 b { font-size: 20px; color: var(--fg); }
.task-pick { display: flex; flex-direction: column; gap: 8px; }
.task-pick button { text-align: left; padding: 10px 14px; border-radius: 12px; background: rgba(255,255,255,.04); border: 1px solid rgba(255,255,255,.14); color: var(--fg); cursor: pointer; font-size: 14.5px; }
.task-pick button.on { border-color: var(--warm); background: rgba(255,196,107,.12); }

/* 12 真训练 */
.train-log { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
.train-snap { background: #090c14; border: 1px solid rgba(255,255,255,.1); border-radius: 10px; padding: 8px 10px; font-size: 13.5px; line-height: 1.45; color: var(--fg); }
.train-snap small { display: block; font: 600 11.5px/1 "JetBrains Mono", monospace; color: var(--muted); margin-bottom: 3px; }

/* 13 注意力 */
.attn-tok { cursor: pointer; }
.attn-tok:hover rect { stroke: #ffc46b; stroke-width: 2.5; }

/* 14 微调与幻觉 */
.qa-box { display: grid; grid-template-columns: 1.25fr 1fr; gap: 16px; }
.qa-feed { display: flex; flex-direction: column; gap: 8px; max-height: 205px; overflow: auto; padding-right: 4px; }
.qa-turn { display: flex; flex-direction: column; gap: 6px; }
.qa-q { align-self: flex-end; background: var(--panel2); padding: 8px 13px; border-radius: 14px 14px 4px 14px; font-size: 15px; color: var(--fg); max-width: 88%; }
.qa-a { align-self: flex-start; background: rgba(91,140,255,.14); border: 1px solid rgba(91,140,255,.35); padding: 9px 13px; border-radius: 14px 14px 14px 4px; font-size: 15px; color: var(--fg); max-width: 94%; line-height: 1.5; }
.qa-a.bad { background: rgba(255,84,104,.13); border-color: rgba(255,84,104,.5); }
.qa-a.ok { background: rgba(63,224,160,.12); border-color: rgba(63,224,160,.45); }

/* 15 流程与蒸馏 */
.pipe { display: grid; grid-template-columns: repeat(6, 1fr); gap: 10px; grid-column: 1 / -1; }
.pipe div { position: relative; background: var(--panel); border: 1px solid rgba(255,255,255,.12); border-radius: 14px; padding: 12px 8px; text-align: center; font-size: 14px; color: var(--muted); }
.pipe b { display: block; font-size: 18px; color: var(--fg); margin-bottom: 3px; }
.pipe div.on { border-color: #a88cff; background: rgba(168,140,255,.16); } .pipe div.on b { color: #c3b0ff; }
.pipe div:not(:last-child)::after { content: "→"; position: absolute; right: -11px; top: 50%; transform: translate(50%, -50%); color: var(--muted); font-size: 14px; z-index: 1; }
.mini3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; align-items: end; height: 115px; }
.mini3 div { display: flex; flex-direction: column; align-items: center; justify-content: flex-end; height: 100%; gap: 4px; font: 700 15px/1 "Noto Sans SC", sans-serif; color: var(--fg); }
.mini3 i { display: block; width: 64%; border-radius: 8px 8px 3px 3px; background: #ffc46b; min-height: 2px; }
.mini3 small { font: 600 13px/1 "JetBrains Mono", monospace; color: var(--muted); }

/* 16 发布卡 */
.mcard { display: grid; grid-template-columns: 1.05fr 1.05fr; gap: 20px; background: linear-gradient(135deg, #171b28, #0e1119); border: 1.5px solid rgba(255,196,107,.45); border-radius: 20px; padding: 22px 24px; align-items: start; }
.mcard h4 { margin: 0 0 6px; font: 900 30px/1.15 "Noto Sans SC", sans-serif; color: var(--fg); }
.mcard h4 small { font: 600 14px/1 "JetBrains Mono", monospace; color: var(--warm); margin-left: 8px; }
.mcard dl { margin: 10px 0 0; display: grid; grid-template-columns: auto 1fr; gap: 6px 14px; font-size: 14.5px; }
.mcard dt { color: var(--muted); } .mcard dd { margin: 0; color: var(--fg); }

/* 17 收束 */
.kw-bar { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-bottom: 12px; }
.kw-pill { font: 700 13.5px/1 "Noto Sans SC", sans-serif; padding: 7px 13px; border-radius: 999px; background: rgba(255,196,107,.12); border: 1px solid rgba(255,196,107,.42); color: var(--warm); }
.why3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
.why3 .fpanel b { display: block; font-size: 20px; color: var(--fg); margin-bottom: 6px; }
.why3 .fpanel { font-size: 14.5px; line-height: 1.6; color: var(--muted); }
.nextup { margin-top: 14px; border: 1.5px solid rgba(255,196,107,.5); border-radius: 16px; padding: 15px 20px; font-size: 19px; font-weight: 700; color: var(--fg); }
.nextup span { color: var(--warm); margin-right: 10px; }
/* 15 师徒蒸馏一来一回 & 模型矩阵 */
.dist-stage { display: grid; grid-template-columns: 1fr auto 1fr; gap: 10px; align-items: stretch; }
.dist-box { background: #0b0e16; border: 1.5px solid rgba(255,255,255,.12); border-radius: 14px; padding: 11px 13px; display: flex; flex-direction: column; gap: 6px; transition: border-color .25s, box-shadow .25s; }
.dist-box.active { border-color: var(--warm); box-shadow: 0 0 0 1px rgba(255,196,107,.28); }
.dist-box.stu.active { border-color: #a88cff; box-shadow: 0 0 0 1px rgba(168,140,255,.35); }
.dist-mid { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; font: 700 12.5px/1.3 "Noto Sans SC", sans-serif; color: #c3b0ff; text-align: center; min-width: 78px; }
.mat-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
.mat-item { background: #0a0d15; border: 1px solid rgba(255,255,255,.1); border-radius: 10px; padding: 8px 10px; font-size: 12.5px; line-height: 1.45; color: var(--muted); }
.mat-item b { display: block; color: var(--fg); font-size: 13.5px; margin-bottom: 2px; }
@media (max-width: 680px) { .fig.two, .fig.half, .qa-box, .mcard, .why3, .power-grid, .stage3, .dist-stage, .mat-grid { grid-template-columns: 1fr; } .pipe { grid-template-columns: repeat(3, 1fr); } }
@media (prefers-reduced-motion: reduce) { .relay-box i { animation: none; } }
`;
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function put(w, html) { w.insertAdjacentHTML('beforeend', html); return w.lastElementChild; }
  function $(w, s) { return w.querySelector(s); }
  function logDsh(taskId, ev, data) { if (window.DSH_BRIDGE) window.DSH_BRIDGE.record(taskId, ev, data); }

  /* 站内多页小步切换器（每站可按需拆成 2–3 张，每页一个焦点） */
  function makeSubPages(w, defs) {
    var wrap = put(w, '<div class="subwrap"><div class="subtabs">' +
      defs.map(function (d, i) { return '<button type="button" class="subtab' + (i === 0 ? ' on' : '') + '" data-sub="' + i + '">' + d.label + '</button>'; }).join('') +
      '</div><div class="subbody"></div></div>');
    var body = $(wrap, '.subbody'), panes = [];
    defs.forEach(function (d, i) {
      var p = put(body, '<div class="subpane"' + (i ? ' hidden' : '') + '></div>');
      panes.push(p);
      d.build(p, function (nextIdx) { switchTo(nextIdx); });
    });
    function switchTo(idx) {
      panes.forEach(function (p, i) { p.hidden = i !== idx; });
      [].forEach.call(wrap.querySelectorAll('.subtab'), function (b, i) { b.classList.toggle('on', i === idx); });
      if (defs[idx] && defs[idx].onShow) defs[idx].onShow();
      var layer = wrap.closest('.ch-layer'); if (layer) layer.scrollTop = 0;
    }
    wrap.querySelector('.subtabs').addEventListener('click', function (e) {
      var b = e.target.closest('.subtab'); if (b) switchTo(+b.dataset.sub);
    });
    return { switchTo: switchTo };
  }

  /* 4 套丰满有画面感的电影剧本风格语料（每套 ~350–450 字，足够词元级神经网络训出流畅好句！） */
  var CORPORA = {
    art: {
      name: '文艺独白', seed: '雨夜里，',
      text: '雨夜里，他推开一扇门，霓虹在玻璃上慢了三秒。雨夜里，她走进了车站，站台的钟声停在九点零一分。雨夜里，他拿起了相机，胶片转过二十四格却没留住那年的夏天。雨夜里，她看向了镜头，说有些告别从来不等天亮。雨夜里，霓虹照着空走廊，她数到第七秒才转身离开。雨夜里，路灯把影子拉得很长，风吹过安静的电影院门口。雨夜里，他翻开旧日记，纸页间还夹着一张褪色的电影票。雨夜里，她站在天台边缘，听见远处列车缓缓驶过城市。'
    },
    scifi: {
      name: '硬核科幻', seed: '警告：',
      text: '警告：休眠舱温度偏离基准线，跃迁倒计时还有十秒。警告：木星轨道背面截获未知脉冲，人工重力即将离线。警告：舱门气压正在归零，飞船副官请求切换手动导航。警告：星港信号在三秒后彻底中断，引擎进入静默模式。警告：空间站外壁检测到异常光线，所有观测镜头立即转向。警告：时间延迟超出安全阈值，主控电脑正在重新校准航线。警告：深空雷达锁定不明目标，休眠舱自动解除锁定。'
    },
    noir: {
      name: '悬疑对白', seed: '推开门，',
      text: '推开门，走廊尽头只剩半张烧焦的电影票。推开门，证人手里的怀表刚好停在凌晨三点。推开门，黑衣人留下那把钥匙便消失在雨幕里。推开门，真相藏在那卷无人重放的录像带里。推开门，片场的监视器突然亮起，画面里空无一人。推开门，台灯还在微微发烫，桌上放着一页被撕掉的结局。推开门，窗外雷声滚过，旧相机的镜头正对着空椅子。'
    },
    youth: {
      name: '青春电影', seed: '放学后，',
      text: '放学后，夕阳把操场的影子拉得很长，我们背着三脚架冲上天台。放学后，礼堂的投影仪还亮着，第一版粗剪在掌声里播完。放学后，晚风吹过教学楼走廊，我们在黑板上写下了片尾字幕。放学后，教室窗外飘过一片晚霞，大家围着电脑反复调整配乐节奏。放学后，单车停在操场边，相机里存满了整个秋天的逆光镜头。放学后，雨停在黄昏之前，我们在天台拍下了最满意的结尾。'
    }
  };

  /* 词元级 2-Token 上下文神经网络（真实 SGD 交叉熵反向传播，供训练站和发布站共用） */
  function tokText(str) {
    if (window.L01TOKENIZER && window.L01TOKENIZER.encode) return window.L01TOKENIZER.encode(str).map(function (x) { return x.text; });
    return str.split('');
  }
  window.L01_USER_MODEL = {
    corpusKey: 'art', corpusName: CORPORA.art.name,
    rawText: CORPORA.art.text, seed: CORPORA.art.seed,
    knobs: 0, lossBefore: 4.12, lossAfter: 0.48, trained: false,
    vocab: null, t2i: null, W1: null, W2: null, B: null,
    bestHallucination: '问《星港 2099》配乐是谁写的，它虚构了一位不存在的作曲家。',
    sampleFromWeights: function (seedStr, temp, maxToks) {
      var m = this;
      if (!m.W1 || !m.vocab) return (m.rawText || CORPORA[m.corpusKey].text).slice(0, 28);
      var V = m.vocab.length, seedToks = tokText(seedStr || m.seed || m.vocab[0]);
      var ids = seedToks.map(function (t) { return m.t2i[t] != null ? m.t2i[t] : -1; }).filter(function (x) { return x >= 0; });
      var out = seedStr || m.vocab[0];
      if (!ids.length) { ids = [0]; out = m.vocab[0]; }
      var c1 = ids[ids.length - 1], c2 = ids.length > 1 ? ids[ids.length - 2] : c1;
      for (var t = 0; t < (maxToks || 18); t++) {
        var r1 = m.W1[c1], r2 = m.W2[c2], maxv = -1e9, sum = 0, probs = new Float32Array(V);
        for (var j = 0; j < V; j++) { var lg = (r1[j] + 0.8 * r2[j] + m.B[j]) / temp; if (lg > maxv) maxv = lg; }
        for (var j2 = 0; j2 < V; j2++) { probs[j2] = Math.exp((r1[j2] + 0.8 * r2[j2] + m.B[j2]) / temp - maxv); sum += probs[j2]; }
        var r = Math.random() * sum, acc = 0, pick = 0;
        for (var j3 = 0; j3 < V; j3++) { acc += probs[j3]; if (r <= acc) { pick = j3; break; } }
        var tok = m.vocab[pick];
        out += tok; c2 = c1; c1 = pick;
        if (t >= 7 && (tok === '。' || tok === '！' || tok === '？')) break;
      }
      return out;
    }
  };

  var F = {};

  /* 1 破冰：3 轮全班词语接龙（一键发起收集 -> 收到 9 位同学词语 -> 随机抽取续写 -> 循环 3 轮） */
  F[1] = function (w) {
    var STU_NAMES = ['林同学', '陈同学', '周同学', '苏同学', '陆同学', '沈同学', '江同学', '许同学', '顾同学'];
    var SCENARIOS = [
      {
        label: '雨停之后，天边',
        base: '雨停之后，天边',
        rounds: [
          function () { return ['出现了', '裂开一道', '亮起一道', '挂着', '浮现出', '飘来一片', '划过一道', '突然暗了', '升起一道']; },
          function (prev) {
            if (prev.indexOf('一道') >= 0) return ['彩虹', '极光', '裂缝', '闪电', '银光', '飞船', '星河', '晚霞', '红线'];
            if (prev.indexOf('暗') >= 0) return ['，星星亮起', '，风停了', '，城市熄灯', '，闪电划过', '，雷声响起', '，霓虹亮起', '，乌云散开', '，钟声响起', '，屏幕亮了'];
            return ['一道彩虹', '一片极光', '一道裂缝', '满天晚霞', '一艘飞船', '一轮弯月', '一道微光', '一群飞鸟', '一座星港'];
          },
          function (prev) {
            if (prev.indexOf('裂缝') >= 0 || prev.indexOf('飞船') >= 0) return ['，时间静止了', '，星光涌出', '，警报响起', '，镜头推近', '，众人抬头', '，信号中断', '，万物失重', '，世界重启', '，片尾亮起'];
            return ['，空气清凉', '，人群驻足', '，镜头缓缓推近', '，快门响了', '，忽然熄灭', '，故事开始了', '，风吹过片场', '，音乐响起', '，天色渐亮'];
          }
        ]
      },
      {
        label: '推开门，屋里只剩',
        base: '推开门，屋里只剩',
        rounds: [
          function () { return ['一盏台灯', '半张照片', '一台旧相机', '一只黑猫', '一卷胶片', '一张电影票', '一块怀表', '一台监视器', '一封信']; },
          function (prev) {
            if (prev.indexOf('猫') >= 0) return ['，正盯着我', '，跃上窗台', '，开口说话', '，轻轻低鸣', '，叼着钥匙', '，转身跑开', '，按亮开关', '，坐在椅子上', '，看着镜头'];
            return ['，还在微微发烫', '，静静亮着', '，突然倒转', '，发出轻响', '，留着余温', '，指向三点', '，缓缓转动', '，闪着绿光', '，写着我的名字'];
          },
          function (prev) {
            return ['，门在身后合上', '，窗外雷声滚过', '，真相浮出水面', '，灯光骤暗', '，时间仿佛重来', '，剧本被改写了', '，脚步声渐近', '，画面切入黑屏', '，一切才刚开始'];
          }
        ]
      }
    ];
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
    var f = put(w, '<div class="fig two">' +
      '<div class="relay">' +
      '<div class="relay-head"><span class="flabel" style="margin:0">全班词语接龙 · 多轮共创</span><span class="ftag warm r-step">第 1 轮 · 待发起</span></div>' +
      '<div class="relay-box"></div>' +
      '<div class="relay-cards"></div>' +
      '<p class="relay-msg"></p>' +
      '</div>' +
      '<div class="fpanel fside">' +
      '<p class="flabel">选择开场句</p>' +
      '<div class="fbtns"><button type="button" class="fbtn ghost on" data-sc="0">雨停之后，天边</button><button type="button" class="fbtn ghost" data-sc="1">推开门，屋里只剩</button></div>' +
      '<p class="fnote">发起收集 → 同学交词 → 抽 1 个接句尾，可多轮共创。</p>' +
      '<button type="button" class="fbtn" data-a="main">▶ 发起第 1 轮收集</button>' +
      '<button type="button" class="fbtn ghost" data-a="finish" hidden>✓ 结束本局并小结</button>' +
      '<button type="button" class="fbtn ghost" data-a="re">↺ 重新开始</button>' +
      '</div></div>');

    var scIdx = 0, roundIdx = 0, gameSeq = 0, activeTaskId = 'T1_RELAY', phase = 'idle'; // idle | collecting | ready | spinning | done
    var chunks = [], submissions = [], timers = [], spinIdx = -1, winIdx = -1, lastNote = '';
    var boxEl = $(f, '.relay-box'), cardsEl = $(f, '.relay-cards'), stepEl = $(f, '.r-step'), msgEl = $(f, '.relay-msg');
    var mainBtn = $(f, '[data-a="main"]'), finishBtn = $(f, '[data-a="finish"]');

    function clearTimers() { timers.forEach(clearTimeout); timers = []; }
    function currentText() { return SCENARIOS[scIdx].base + chunks.join(''); }

    function draw() {
      var sc = SCENARIOS[scIdx], done = phase === 'done';
      boxEl.innerHTML = esc(sc.base) + chunks.map(function (t) {
        return '<span class="tok-add">' + esc(t) + '</span>';
      }).join('') + (done ? '' : '<i></i>');

      if (done) {
        stepEl.textContent = '已完成 ' + roundIdx + ' 轮共创'; stepEl.className = 'ftag ok';
        mainBtn.textContent = '↺ 再玩一局'; mainBtn.className = 'fbtn'; mainBtn.disabled = false;
      } else if (phase === 'idle') {
        stepEl.textContent = '第 ' + (roundIdx + 1) + ' 轮 · 待发起'; stepEl.className = 'ftag warm';
        mainBtn.textContent = '▶ 发起第 ' + (roundIdx + 1) + ' 轮收集'; mainBtn.className = 'fbtn'; mainBtn.disabled = false;
      } else if (phase === 'collecting') {
        stepEl.textContent = '第 ' + (roundIdx + 1) + ' 轮 · 已收 ' + submissions.length + ' 人'; stepEl.className = 'ftag warm';
        mainBtn.textContent = '正在收集同学词语…'; mainBtn.className = 'fbtn ghost'; mainBtn.disabled = true;
      } else if (phase === 'ready') {
        stepEl.textContent = '第 ' + (roundIdx + 1) + ' 轮 · 已收 ' + submissions.length + ' 个词'; stepEl.className = 'ftag ok';
        mainBtn.textContent = '🎲 随机抽一个词续写'; mainBtn.className = 'fbtn green'; mainBtn.disabled = false;
      } else if (phase === 'spinning') {
        stepEl.textContent = '正在随机抽取…'; stepEl.className = 'ftag warm';
        mainBtn.textContent = '抽取中…'; mainBtn.className = 'fbtn ghost'; mainBtn.disabled = true;
      }
      finishBtn.hidden = done || roundIdx < 1 || phase === 'spinning';

      if (done) {
        cardsEl.innerHTML = '<div class="relay-empty" style="color:var(--fg)">刚才全班 ' + roundIdx + ' 轮共创的过程，正是大模型最核心的工作方式：<b>每一轮只根据已有前文，从候选词里抽一个接在后面，再把新句子当成下一轮的输入！</b></div>';
      } else if (!submissions.length) {
        cardsEl.innerHTML = '<div class="relay-empty">点击右侧 <b>「▶ 发起第 ' + (roundIdx + 1) + ' 轮收集」</b>，向全班同学推送当前句子，等待大家输入想接的词语。</div>';
      } else {
        cardsEl.innerHTML = submissions.map(function (it, idx) {
          var cls = 'rw-card' + (idx === winIdx ? ' win' : (idx === spinIdx ? ' spin' : ''));
          return '<button type="button" class="' + cls + '" data-pick="' + idx + '">' + esc(it.word) + '<small>' + esc(it.who) + '</small></button>';
        }).join('');
      }
      msgEl.innerHTML = lastNote;
    }

    function commitWord(idx) {
      var chosen = submissions[idx]; if (!chosen) return;
      winIdx = idx; spinIdx = -1;
      draw();
      if (window.L01SFX) window.L01SFX.shipOut();
      timers.push(setTimeout(function () {
        chunks.push(chosen.word);
        roundIdx++;
        lastNote = '第 ' + roundIdx + ' 轮抽中 ' + esc(chosen.who) + ' 的 <span class="tw">「' + esc(chosen.word) + '」</span>，已接续到句子末尾！可继续发起第 ' + (roundIdx + 1) + ' 轮，或点击「✓ 结束本局并小结」。';
        submissions = []; winIdx = -1; spinIdx = -1;
        phase = 'idle';
        draw();
      }, 650));
    }

    function finishGame() {
      clearTimers();
      phase = 'done';
      submissions = []; spinIdx = -1; winIdx = -1;
      lastNote = '本局共完成 <b>' + roundIdx + ' 轮</b>全班共创，句型已同步保存。';
      if (window.DSH_BRIDGE) window.DSH_BRIDGE.addRelay(currentText());
      draw();
    }

    function launchRound() {
      clearTimers();
      phase = 'collecting'; submissions = []; spinIdx = -1; winIdx = -1;
      var rNum = roundIdx + 1;
      activeTaskId = gameSeq > 1 ? ('T1_RELAY_G' + gameSeq + '_R' + rNum) : ('T1_RELAY_R' + rNum);
      window.L01_RELAY_TASK_ID = activeTaskId;
      lastNote = '已向全班同学发起第 ' + rNum + ' 轮词语收集…';
      logDsh(activeTaskId, 'teacher:launch_round', { round: rNum, context: currentText() });
      draw();

      // 供真实 WebSocket 插件实时写入同学词语的公开入口
      window.L01_RELAY_PUSH_WORD = function (word, who) {
        if (phase !== 'collecting' && phase !== 'ready') return;
        var clean = String(word || '').trim().slice(0, 12);
        if (!clean) return;
        submissions.push({ word: clean, who: '同学 #' + (submissions.length + 1) });
        if (submissions.length >= 1) phase = 'ready';
        draw();
      };
      window.L01_RELAY_SET_SUBS = function (items, taskId) {
        if (taskId && taskId !== activeTaskId) return;
        if (phase !== 'collecting' && phase !== 'ready') return;
        submissions = [];
        (items || []).forEach(function (it) {
          var w = (it.payload && (it.payload.text || it.payload.word)) || '';
          var clean = String(w).trim().slice(0, 12);
          if (clean) submissions.push({ word: clean, who: '同学 #' + (submissions.length + 1) });
        });
        if (submissions.length >= 1) {
          phase = 'ready';
          lastNote = '已收到 ' + submissions.length + ' 位同学的词语！点击右侧 <b>「🎲 随机抽一个词续写」</b>（或直接点任意词卡）。';
        }
        draw();
      };

      if (window.DSH_BRIDGE && window.DSH_BRIDGE.isOnline && window.DSH_BRIDGE.isOnline()) {
        window.DSH_BRIDGE.launchTask(activeTaskId, {
          title: '第 ' + rNum + ' 轮词语接龙',
          desc: '当前句：' + currentText() + ' —— 写一个词（1–6字）接下去！',
          kind: 'text',
          placeholder: '输入你想接的 1 个词语（1–6字）',
          allow_resubmit: true,
          auto_lock_prev: true,
          noBoard: true, requireAck: true
        }).catch(function(e){phase='idle';lastNote=e.message;draw();});
        return;
      }

      phase = 'idle'; lastNote = '请先连接教师课堂，再下发给学生。'; draw();
    }

    function spinAndDraw() {
      if (!submissions.length || phase === 'spinning') return;
      clearTimers(); phase = 'spinning';
      var totalTicks = 12, target = Math.floor(Math.random() * submissions.length);
      for (var t = 0; t < totalTicks; t++) {
        (function (step) {
          timers.push(setTimeout(function () {
            spinIdx = (step === totalTicks - 1) ? target : Math.floor(Math.random() * submissions.length);
            draw();
            if (step === totalTicks - 1) commitWord(target);
          }, step * 68));
        })(t);
      }
    }

    function reset() {
      clearTimers();
      gameSeq++;
      roundIdx = 0; phase = 'idle'; chunks = []; submissions = []; spinIdx = -1; winIdx = -1;
      lastNote = '准备好后，点击右侧按钮发起第 1 轮全班词语接龙。';
      draw();
    }

    f.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.sc != null) {
        scIdx = +b.dataset.sc;
        [].forEach.call(f.querySelectorAll('[data-sc]'), function (x) { x.classList.toggle('on', +x.dataset.sc === scIdx); });
        reset();
      } else if (b.dataset.a === 'main') {
        if (phase === 'idle') launchRound();
        else if (phase === 'ready') spinAndDraw();
        else if (phase === 'done') reset();
      } else if (b.dataset.a === 'finish') {
        finishGame();
      } else if (b.dataset.a === 're') {
        reset();
      } else if (b.dataset.pick != null && phase === 'ready') {
        commitWord(+b.dataset.pick);
      }
    });
    reset();
  };

  /* 4 切料：自由切分器（先完整呈现 → 提问猜 → 再点切分展示词元/编号/切分原理解释 + 一键收集全班句子） */
  F[4] = function (w) {
    function tokenize(str) {
      var s = (str || '');
      if (!s.trim()) return [];
      if (window.L01TOKENIZER && window.L01TOKENIZER.encode) return window.L01TOKENIZER.encode(s);
      return s.split('').map(function (ch, idx) { return { text: ch, id: idx }; });
    }
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
    var PRESETS = ['strawberry', 'filmmaking', '未来导演计划'];
    var DEMO_SUBS = [
      { who: '林同学', text: '计划经济' },
      { who: '陈同学', text: '摄影师确认机位' },
      { who: '周同学', text: 'unbelievable' },
      { who: '苏同学', text: '通货膨胀' },
      { who: '陆同学', text: '新能源汽车' }
    ];
    var f = put(w, '<div class="fig two"><div class="fpanel" style="display:flex;flex-direction:column;justify-content:center;gap:12px">' +
      '<input class="finput" type="text" value="strawberry" placeholder="输入任意中英文（默认先完整呈现，提问后再点切分）…">' +
      '<div class="cut"></div><p class="fnote hint" style="text-align:center"></p>' +
      '<div class="tok-subs" hidden></div></div>' +
      '<div class="fpanel fside"><div class="fbtns"></div>' +
      '<div class="fbtns"><button type="button" class="fbtn" data-a="toggle">✂️ 切分</button><button type="button" class="fbtn ghost" data-a="collect">📨 下发切词任务</button></div>' +
      '<div class="fbig" style="font-size:26px"></div>' +
      '<div class="def-box"><b>词元（Token）</b>：AI 读写的最小单位。<br>先切块，再编号（不同模型切法不同）。</div></div></div>');
    var inp = $(f, '.finput'), cut = $(f, '.cut'), tabs = $(f, '.fbtns'), info = $(f, '.fbig'), hint = $(f, '.hint'), toggleBtn = $(f, '[data-a="toggle"]'), subsEl = $(f, '.tok-subs'), collectBtn = $(f, '[data-a="collect"]'), isSplit = false, classSubs = [];
    tabs.innerHTML = PRESETS.map(function (p) { return '<button type="button" class="fbtn ghost" data-p="' + p + '">' + p + '</button>'; }).join('');
    function escTok(t) { return t.replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }).replace(/ /g, '&nbsp;'); }

    function explainSplit(val, toks) {
      return '共切成 ' + toks.length + ' 块（换一个模型，切法可能不同）。';
    }

    function renderSubs() {
      if (!classSubs.length) { subsEl.hidden = true; return; }
      subsEl.hidden = false;
      subsEl.innerHTML = '<span class="flabel" style="margin:0 4px 0 0">同学提交（点击上屏猜切分）：</span>' + classSubs.map(function (it, idx) {
        return '<button type="button" class="fbtn ghost" style="padding:6px 11px;font-size:12.5px" data-sub="' + idx + '">' + esc(it.who) + '：' + esc(it.text) + '</button>';
      }).join('');
    }

    function draw() {
      var val = inp.value, toks = tokenize(val);
      cut.innerHTML = toks.map(function (t) { return '<span class="tk"><span>' + escTok(t.text) + '</span><i>#' + t.id + '</i></span>'; }).join('');
      cut.classList.toggle('on', isSplit);
      toggleBtn.textContent = isSplit ? '合回原句' : '✂️ 切分';
      info.textContent = isSplit ? val.length + ' 字符 → ' + toks.length + ' 个词元' : val.length + ' 个字符（待切分）';
      hint.textContent = !isSplit
        ? '先猜能切几块？想好再点「✂️ 切分」。'
        : explainSplit(val, toks);
      [].forEach.call(tabs.children, function (b) { b.classList.toggle('on', b.dataset.p === val); });
    }
    inp.addEventListener('input', function () { isSplit = false; draw(); });
    inp.addEventListener('change', function () { logDsh('T3_TOKENIZER', 'student:tokenize', { text: inp.value, tokens: tokenize(inp.value).length }); });
    f.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.p) { inp.value = b.dataset.p; isSplit = false; draw(); }
      else if (b.dataset.sub != null) { inp.value = classSubs[+b.dataset.sub].text; isSplit = false; draw(); }
      else if (b.dataset.a === 'toggle') { isSplit = !isSplit; draw(); }
      else if (b.dataset.a === 'collect') {
        collectBtn.textContent = '📨 正在收集…';
        logDsh('T3_TOKENIZER', 'teacher:collect_sentences', { lesson: 'L01' });
        window.L01_TOK_PUSH_TEXT = function (text, who) {
          var clean = String(text || '').trim().slice(0, 24); if (!clean) return;
          classSubs.push({ who: '同学 #' + (classSubs.length + 1), text: clean });
          renderSubs();
        };
        window.L01_TOK_SET_SUBS = function (items) {
          classSubs = [];
          (items || []).forEach(function (it) {
            var txt = (it.payload && (it.payload.text || it.payload.word)) || '';
            var clean = String(txt).trim().slice(0, 24);
            if (clean) classSubs.push({ who: '同学 #' + (classSubs.length + 1), text: clean });
          });
          renderSubs();
          collectBtn.textContent = classSubs.length ? '📨 已收 ' + classSubs.length + ' 条' : '📨 等待提交…';
        };
        classSubs = [];
        renderSubs();
        if (window.DSH_BRIDGE && window.DSH_BRIDGE.isOnline && window.DSH_BRIDGE.isOnline()) {
          window.DSH_BRIDGE.launchTask('T3_TOKENIZER', {
            title: '切料车间：提交一句你想让全班切分的词/句子',
            prompt: '输入你的名字、热梗或短句提交，老师会点上屏带大家一起切分！',
            kind: 'text', pairForm: false, noBoard: true, requireAck: true
          }).catch(function(e){collectBtn.textContent=e.message;});
          return;
        }
        collectBtn.textContent = '请先连接课堂，再下发给学生';
      }
    });
    draw();
  };

  /* 5 编码：拆成 3 页（页 1 二维坐标与三角形法则向量加法，页 2 坐标谁编的：随机→训练聚堆，页 3 几千维长什么样：4096 维语义条形码） */
  F[5] = function (w) {
    var PTS = [
      { id: 'doc',   name: '纪录片',   x: 1, y: 1, side: 'r', c: '#3fe0a0', desc: '写实 1 + 真人 1（左下角）', rx: 6.2, ry: 6.8 },
      { id: 'nolan', name: '诺兰',     x: 8, y: 2, side: 'l', c: '#ffc46b', desc: '科幻 8 + 真人 2（右下角）', rx: 2.0, ry: 7.4 },
      { id: 'inter', name: '星际穿越', x: 9, y: 3, side: 'r', c: '#8fb0ff', desc: '科幻 9 + 真人 3（紧挨诺兰）', rx: 8.2, ry: 3.2 },
      { id: 'shink', name: '新海诚',   x: 5, y: 9, side: 'l', c: '#8fb0ff', desc: '奇幻 5 + 动画 9（中上方）', rx: 2.4, ry: 2.2 },
      { id: 'miya',  name: '宫崎骏',   x: 8, y: 9, side: 'r', c: '#ffc46b', desc: '奇幻 8 + 动画 9（右上角）', rx: 5.4, ry: 1.6 }
    ];
    makeSubPages(w, [
      {
        label: '① 二维坐标',
        build: function (p, goSub) {
          var f = put(p, '<div class="fig two">' +
            '<svg class="vec-svg" viewBox="0 0 760 336" role="img" aria-label="电影二维词向量坐标系"></svg>' +
            '<div class="fpanel fside" style="gap:9px">' +
            '<div class="def-box"><b>电脑只认数字</b>：把词变成坐标，意思相近的词就会靠在一起。</div>' +
            '<p class="flabel" style="margin:2px 0 0">当前选中词元的数字坐标</p>' +
            '<div class="fbig vec-read" style="font-size:28px"></div>' +
            '<p class="fnote vec-desc"></p>' +
            '<div class="fbtns"><button type="button" class="fbtn" data-a="add">▶ 演示向量加法</button></div>' +
            '</div></div>');
          var selId = 'nolan', showAdd = false;
          var X0 = 76, XW = 630, Y0 = 282, YH = 236;
          function px(v) { return X0 + (v / 10) * XW; }
          function py(v) { return Y0 - (v / 10) * YH; }
          function draw() {
            var cur = PTS.filter(function (pt) { return pt.id === selId; })[0] || PTS[1];
            var h = '<defs>' +
              '<marker id="f5b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto"><path d="M1 1L9 5L1 9" fill="none" stroke="#8fb0ff" stroke-width="2.2"/></marker>' +
              '<marker id="f5g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto"><path d="M1 1L9 5L1 9" fill="none" stroke="#3fe0a0" stroke-width="2.2"/></marker>' +
              '<marker id="f5w" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M1 1L9 5L1 9" fill="none" stroke="#ffc46b" stroke-width="2.2"/></marker>' +
              '</defs><rect x="1" y="1" width="758" height="334" rx="18" fill="#12151f" stroke="rgba(255,255,255,.12)"/>';
            for (var g = 0; g <= 10; g += 2) {
              h += '<line x1="' + px(g) + '" x2="' + px(g) + '" y1="' + (Y0 - YH) + '" y2="' + Y0 + '" stroke="rgba(255,255,255,.07)"/>' +
                '<text class="mono" x="' + px(g) + '" y="' + (Y0 + 18) + '" text-anchor="middle" font-size="13" fill="#9097ad">' + g + '</text>' +
                '<line x1="' + X0 + '" x2="' + (X0 + XW) + '" y1="' + py(g) + '" y2="' + py(g) + '" stroke="rgba(255,255,255,.07)"/>' +
                '<text class="mono" x="' + (X0 - 10) + '" y="' + (py(g) + 5) + '" text-anchor="end" font-size="13" fill="#9097ad">' + g + '</text>';
            }
            h += '<line x1="' + X0 + '" y1="' + Y0 + '" x2="' + (X0 + XW + 10) + '" y2="' + Y0 + '" stroke="#9097ad" stroke-width="2"/>' +
              '<line x1="' + X0 + '" y1="' + Y0 + '" x2="' + X0 + '" y2="' + (Y0 - YH - 12) + '" stroke="#9097ad" stroke-width="2"/>' +
              '<text x="' + (X0 + XW) + '" y="' + (Y0 + 39) + '" text-anchor="end" font-size="14.5" fill="#ffc46b">X 轴：写实日常 (0) ────→ 科幻奇幻 (10)</text>' +
              '<text x="' + (X0 + 10) + '" y="27" font-size="14.5" fill="#8fb0ff">Y 轴：真人实拍 (0) ────→ 动画二次元 (10)</text>';
            if (!showAdd) {
              h += '<line x1="' + px(cur.x) + '" y1="' + py(cur.y) + '" x2="' + px(cur.x) + '" y2="' + Y0 + '" stroke="' + cur.c + '" stroke-dasharray="5 5" opacity=".7"/>' +
                '<line x1="' + px(cur.x) + '" y1="' + py(cur.y) + '" x2="' + X0 + '" y2="' + py(cur.y) + '" stroke="' + cur.c + '" stroke-dasharray="5 5" opacity=".7"/>';
            } else {
              // 高中数学向量加法三角形法则：向量 a (0→诺兰) + 向量 b (+动画方向 [0,+7]) = 合向量 a+b (0→宫崎骏)
              h += '<line x1="' + px(0) + '" y1="' + py(0) + '" x2="' + (px(8) - 10) + '" y2="' + (py(2) + 2) + '" stroke="#8fb0ff" stroke-width="3.5" marker-end="url(#f5b)"/>' +
                '<rect x="278" y="253" width="166" height="24" rx="7" fill="#12151f" fill-opacity=".9" stroke="rgba(143,176,255,.45)"/>' +
                '<text x="361" y="270" text-anchor="middle" font-size="13.5" font-weight="700" fill="#8fb0ff">向量 a = 诺兰 [8, 2]</text>' +
                '<line x1="' + px(8) + '" y1="' + (py(2) - 10) + '" x2="' + px(8) + '" y2="' + (py(9) + 12) + '" stroke="#3fe0a0" stroke-width="3.5" stroke-dasharray="7 5" marker-end="url(#f5g)"/>' +
                '<rect x="386" y="168" width="184" height="26" rx="7" fill="#12151f" fill-opacity=".92" stroke="rgba(63,224,160,.45)"/>' +
                '<text x="564" y="186" text-anchor="end" font-size="13" font-weight="700" fill="#3fe0a0">+ 向量 b = 动画方向 [0,+7]</text>' +
                '<line x1="' + px(0) + '" y1="' + py(0) + '" x2="' + (px(8) - 9) + '" y2="' + (py(9) + 10) + '" stroke="#ffc46b" stroke-width="4" marker-end="url(#f5w)"/>' +
                '<rect x="92" y="146" width="196" height="26" rx="7" fill="#12151f" fill-opacity=".92" stroke="rgba(255,196,107,.6)"/>' +
                '<text x="190" y="164" text-anchor="middle" font-size="13.5" font-weight="800" fill="#ffc46b">合向量 a + b = [8, 9]（宫崎骏）</text>';
            }
            PTS.forEach(function (pt) {
              var on = pt.id === selId;
              var dx = pt.side === 'l' ? -14 : 14, anchor = pt.side === 'l' ? 'end' : 'start';
              h += '<g class="vec-pt" data-id="' + pt.id + '">' +
                (on ? '<circle cx="' + px(pt.x) + '" cy="' + py(pt.y) + '" r="16" fill="' + pt.c + '" opacity=".22"/>' : '') +
                '<circle class="dot" cx="' + px(pt.x) + '" cy="' + py(pt.y) + '" r="' + (on ? 10 : 7.5) + '" fill="' + pt.c + '" stroke="#08090e" stroke-width="2"/>' +
                '<text x="' + (px(pt.x) + dx) + '" y="' + (py(pt.y) - 4) + '" text-anchor="' + anchor + '" font-size="17" font-weight="800" fill="' + (on ? '#fff' : '#d5d8e4') + '">' + pt.name + '</text>' +
                '<text class="mono" x="' + (px(pt.x) + dx) + '" y="' + (py(pt.y) + 14) + '" text-anchor="' + anchor + '" font-size="12.5" fill="' + pt.c + '">(' + pt.x + ', ' + pt.y + ')</text></g>';
            });
            $(f, '.vec-svg').innerHTML = h;
            $(f, '.vec-read').textContent = cur.name + ' = [' + cur.x + ', ' + cur.y + ']';
            $(f, '.vec-desc').innerHTML = showAdd
              ? '<b style="color:#8fb0ff">向量 a 诺兰 [8,2]</b> + <b style="color:#3fe0a0">向量 b 动画方向 [0,+7]</b> = <b style="color:var(--warm)">合向量 [8,9] 宫崎骏</b>（三角形法则首尾相连）'
              : cur.desc + '（点击左侧任意词点看坐标）';
            $(f, '[data-a="add"]').textContent = showAdd ? '隐藏向量加法' : '▶ 演示向量加法';
          }
          f.addEventListener('click', function (e) {
            var pt = e.target.closest('.vec-pt');
            if (pt) { selId = pt.dataset.id; draw(); return; }
            var b = e.target.closest('button'); if (!b) return;
            if (b.dataset.a === 'add') { showAdd = !showAdd; if (showAdd) selId = 'miya'; draw(); }
            else if (b.dataset.subnext) goSub(+b.dataset.subnext);
          });
          draw();
        }
      },
      {
        label: '② 坐标怎么来的',
        build: function (p, goSub) {
          var trained = false;
          var f = put(p, '<div class="fig two">' +
            '<svg class="learn-svg" viewBox="0 0 760 320" role="img" aria-label="词向量由训练自动聚堆示意"></svg>' +
            '<div class="fpanel fside" style="gap:10px">' +
            '<div class="def-box"><b>不是人工填表！</b>词向量起初全是随机数，靠训练自动学会聚堆。</div>' +
            '<p class="fnote l-desc"></p>' +
            '<div class="fbtns"><button type="button" class="fbtn" data-a="toggle">▶ 模拟预训练</button></div>' +
            '<p class="fnote"><a href="https://projector.tensorflow.org/" target="_blank" rel="noopener noreferrer" style="color:#8fb0ff;text-underline-offset:3px">拓展：打开真实 3D 词向量图 ↗</a></p>' +
            '</div></div>');
          var X0 = 60, XW = 640, Y0 = 278, YH = 216;
          function px(v) { return X0 + (v / 10) * XW; }
          function py(v) { return Y0 - (v / 10) * YH; }
          function draw() {
            var h = '<rect x="1" y="1" width="758" height="318" rx="18" fill="#12151f" stroke="rgba(255,255,255,.12)"/>' +
              '<text x="380" y="34" text-anchor="middle" font-size="16" font-weight="700" fill="' + (trained ? '#3fe0a0' : '#ffc46b') + '">' +
              (trained ? '训练会改变词向量的位置（预设动画）' : '出厂前（第 0 步）：所有词的坐标都是随机乱放的') + '</text>';
            if (trained) {
              h += '<ellipse cx="' + px(8.4) + '" cy="' + py(2.5) + '" rx="96" ry="48" fill="rgba(255,196,107,.08)" stroke="rgba(255,196,107,.45)" stroke-dasharray="6 5"/>' +
                '<text x="' + px(8.4) + '" y="' + (py(2.5) + 66) + '" text-anchor="middle" font-size="13" fill="#ffc46b">常共现语境：黑洞 / 时间 / IMAX</text>' +
                '<ellipse cx="' + px(6.5) + '" cy="' + py(8.9) + '" rx="135" ry="38" fill="rgba(143,176,255,.09)" stroke="rgba(143,176,255,.45)" stroke-dasharray="6 5"/>' +
                '<text x="' + px(6.5) + '" y="' + (py(8.9) + 56) + '" text-anchor="middle" font-size="13" fill="#8fb0ff">常共现语境：手绘 / 动漫 / 青春</text>';
            }
            PTS.forEach(function (pt) {
              var cx = px(trained ? pt.x : pt.rx), cy = py(trained ? pt.y : pt.ry);
              h += '<g><circle cx="' + cx + '" cy="' + cy + '" r="9" fill="' + pt.c + '" stroke="#08090e" stroke-width="2"/>' +
                '<text x="' + cx + '" y="' + (cy - 14) + '" text-anchor="middle" font-size="17" font-weight="800" fill="#eef0f6">' + pt.name + '</text>' +
                '<text class="mono" x="' + cx + '" y="' + (cy + 24) + '" text-anchor="middle" font-size="12" fill="#9097ad">' + (trained ? '(' + pt.x + ', ' + pt.y + ')' : '随机(' + pt.rx.toFixed(1) + ',' + pt.ry.toFixed(1) + ')') + '</text></g>';
            });
            $(f, '.learn-svg').innerHTML = h;
            $(f, '.l-desc').innerHTML = trained
              ? '训练把常一起出现的词自动拉近，形成语义聚堆。'
              : '刚初始化时词的位置是乱的，点下方模拟预训练！';
            $(f, '[data-a="toggle"]').textContent = trained ? '↺ 恢复随机状态' : '▶ 模拟预训练：看词自动聚堆';
          }
          f.addEventListener('click', function (e) {
            var b = e.target.closest('button'); if (!b) return;
            if (b.dataset.a === 'toggle') { trained = !trained; draw(); }
            else if (b.dataset.subnext) goSub(+b.dataset.subnext);
          });
          draw();
        }
      },
      {
        label: '③ 高维向量',
        build: function (p) {
          var D_NAMES = ['第 1 维', '第 2 维', '第 3 维', '第 4 维', '第 5 维', '第 6 维'];
          var VECS = {
            nolan: [ 0.86,-0.78, 0.91, 0.76, 0.22,-0.18, 0.64,-0.52, 0.78, 0.45,-0.62, 0.88, 0.34,-0.71, 0.59,-0.28, 0.82, 0.47,-0.55, 0.69,-0.41, 0.73, 0.52,-0.66, 0.80, 0.31,-0.58, 0.67,-0.24, 0.75, 0.44,-0.61, 0.84,-0.33, 0.62, 0.48],
            inter: [ 0.94,-0.80, 0.82, 0.96, 0.14, 0.35, 0.71,-0.48, 0.85, 0.51,-0.56, 0.79, 0.40,-0.65, 0.68,-0.22, 0.89, 0.53,-0.49, 0.74,-0.38, 0.68, 0.61,-0.58, 0.86, 0.25,-0.51, 0.72,-0.19, 0.81, 0.39,-0.54, 0.77,-0.27, 0.69, 0.55],
            miya:  [ 0.68, 0.92, 0.15, 0.55,-0.65, 0.88, 0.52, 0.67, 0.31, 0.62, 0.44, 0.58,-0.39, 0.74, 0.49, 0.71, 0.36, 0.63, 0.51, 0.42,-0.28, 0.57, 0.38, 0.66, 0.45,-0.41, 0.59, 0.53, 0.69, 0.34, 0.61, 0.48, 0.52, 0.73, 0.40, 0.64],
            doc:   [-0.82,-0.74,-0.45,-0.60, 0.95, 0.12,-0.58, 0.69,-0.64,-0.38, 0.72,-0.51,-0.29, 0.77,-0.44, 0.58,-0.69,-0.31, 0.66,-0.54, 0.61,-0.62,-0.47, 0.73,-0.65,-0.19, 0.64,-0.52, 0.49,-0.61,-0.36, 0.70,-0.68, 0.54,-0.49,-0.38]
          };
          var WORDS = { nolan: '诺兰', inter: '星际穿越', miya: '宫崎骏', doc: '纪录片' };
          var PAIRS = [
            { id: 'ni', a: 'nolan', b: 'inter', label: '诺兰 vs 星际穿越', cls: 'ok',  note: '两排数字方向很近，语义高度相关。' },
            { id: 'nm', a: 'nolan', b: 'miya',  label: '诺兰 vs 宫崎骏',   cls: 'warm', note: '部分同向、部分相反（都是导演，但风格不同）。' },
            { id: 'nd', a: 'nolan', b: 'doc',   label: '诺兰 vs 纪录片',   cls: 'bad',  note: '两排数字方向差异大，风格截然不同。' }
          ];
          var curPair = 0, focusDim = 0;
          function cosine(a, b) {
            var dot = 0, na = 0, nb = 0;
            for (var i = 0; i < a.length; i++) { dot += a[i] * b[i]; na += a[i] * a[i]; nb += b[i] * b[i]; }
            return (dot / (Math.sqrt(na) * Math.sqrt(nb))).toFixed(2);
          }
          function cellColor(v) {
            if (v >= 0.45) return 'rgba(255,196,107,' + (0.45 + v * 0.55).toFixed(2) + ')';
            if (v >= 0) return 'rgba(63,224,160,' + (0.28 + v * 0.8).toFixed(2) + ')';
            return 'rgba(91,140,255,' + (0.3 + Math.min(1, -v) * 0.65).toFixed(2) + ')';
          }
          var f = put(p, '<div class="fig two">' +
            '<div class="fpanel" style="display:flex;flex-direction:column;gap:11px">' +
            '<div class="hd-dims">' +
            '<div class="hd-dim"><b>2 维平面 · [8, 2]</b>人类拿笔就能画（刚刚的图）</div>' +
            '<div class="hd-dim"><b>3 维立体 · [8, 2, 9]</b>三个数字描述一个位置</div>' +
            '<div class="hd-dim on"><b>4096 维 · 举例</b>一排 4096 个数，长度因模型而异</div></div>' +
            '<div class="hd-rows"></div>' +
            '<div class="hd-legend"><span class="hd-probe" style="color:var(--fg)"></span><span>暖金/绿 = 正数 · 蓝 = 负数（仅显示 36 格示意）</span></div></div>' +
            '<div class="fpanel fside" style="gap:10px">' +
            '<p class="flabel" style="margin:0">切换两词对比高维“语义 DNA”</p>' +
            '<div class="fbtns">' + PAIRS.map(function (pr, i) { return '<button type="button" class="fbtn ghost' + (i === 0 ? ' on' : '') + '" data-pr="' + i + '">' + pr.label + '</button>'; }).join('') + '</div>' +
            '<div style="display:flex;align-items:baseline;justify-content:space-between;gap:8px"><span class="flabel" style="margin:0">示意数值的余弦相似度</span><div class="fbig hd-sim" style="font-size:32px"></div></div>' +
            '<span class="ftag hd-tag" style="align-self:flex-start"></span>' +
            '<p class="fnote hd-note"></p>' +
            '</div></div>');

          function draw() {
            var pr = PAIRS[curPair], va = VECS[pr.a], vb = VECS[pr.b];
            var sim = cosine(va, vb);
            function rowHtml(key, vec) {
              return '<div class="hd-row"><div class="hd-word">' + WORDS[key] + '</div><div class="hd-strip">' +
                vec.map(function (v, idx) {
                  return '<div class="hd-cell' + (idx === focusDim ? ' on' : '') + '" data-di="' + idx + '" style="background:' + cellColor(v) + '" title="' + (D_NAMES[idx] || ('隐含维度 d' + (idx + 1))) + ': ' + v.toFixed(2) + '"></div>';
                }).join('') +
                '</div><div class="hd-tail">… 4096 维</div></div>';
            }
            $(f, '.hd-rows').innerHTML = rowHtml(pr.a, va) + rowHtml(pr.b, vb);
            var dLabel = D_NAMES[focusDim] || ('d' + (focusDim + 1) + '（数值示意，无固定语义名称）');
            $(f, '.hd-probe').innerHTML = '点击色块透视当前维 → <b>' + dLabel + '</b>：' + WORDS[pr.a] + ' <b style="color:var(--warm)">' + va[focusDim].toFixed(2) + '</b> vs ' + WORDS[pr.b] + ' <b style="color:#8fb0ff">' + vb[focusDim].toFixed(2) + '</b>';
            $(f, '.hd-sim').textContent = sim;
            var tag = $(f, '.hd-tag');
            tag.className = 'ftag hd-tag ' + pr.cls;
            tag.textContent = pr.cls === 'ok' ? '示意向量方向相近' : (pr.cls === 'warm' ? '部分维度同向，部分相反' : '示意向量方向差异较大');
            $(f, '.hd-note').textContent = pr.note;
            [].forEach.call(f.querySelectorAll('[data-pr]'), function (b) { b.classList.toggle('on', +b.dataset.pr === curPair); });
          }
          f.addEventListener('click', function (e) {
            var cell = e.target.closest('.hd-cell');
            if (cell) { focusDim = +cell.dataset.di; draw(); return; }
            var b = e.target.closest('[data-pr]');
            if (b) { curPair = +b.dataset.pr; draw(); }
          });
          draw();
        }
      }
    ]);
  };

  /* 6 加工：多层神经网络与立体旋转旋钮（每个位置输出上下文表示，不提前在此打分） */
  F[6] = function (w) {
    var PRESETS = [
      { label: '参数状态 A', short: '最后位置 → 出货', hint: '每个位置都有一排新数字。预测下一词时，取最后位置的表示交给出货车间。', vec: [0.85, 0.42, -0.65, 0.91, 0.30, -0.45, 0.78, -0.20, 0.62, 0.88], angles: [-42, 18, 65, -25, 40, 30, -55, 12, 74, -18, -60, 48, -10, 26, 52] },
      { label: '参数状态 B', short: '最后位置 → 出货', hint: '模拟训练中参数改变：同样的输入，也会算出不同的表示。实际训练根据误差更新参数。', vec: [0.24, 0.88, 0.72, -0.35, 0.94, 0.51, -0.40, 0.66, 0.31, -0.58], angles: [35, -62, -15, 58, -40, -28, 44, 70, -12, 55, 18, -48, 64, -30, -14] },
      { label: '参数状态 C', short: '最后位置 → 出货', hint: '这些数字只是示意。生成时不会一边写句子，一边拧动参数旋钮。', vec: [-0.62, 0.15, 0.93, -0.78, -0.25, 0.86, 0.71, -0.84, 0.44, 0.90], angles: [72, 24, -70, -12, 60, 48, -22, -58, 36, 15, -75, 10, 45, 68, -50] }
    ];
    var idx = 0;
    var inputs = [['雨停后','天边','出现'],['落幕后','舞台','出现']];
    var f = put(w, '<div class="fig two">' +
      '<svg class="nn-svg" viewBox="0 0 820 330" role="img" aria-label="神经网络立体参数旋钮示意图"></svg>' +
      '<div class="fpanel fside">' +
      '<div class="def-box"><b>生成时参数固定</b>：换一句前文，同一套旋钮会算出不同的上下文表示。</div>' +
      '<p class="flabel" style="margin:2px 0 0">最后位置的上下文表示</p>' +
      '<div class="fout mono nn-sc" style="font-size:15.5px;line-height:1.55;min-height:4.4em"></div>' +
      '<div class="fbtns"><button type="button" class="fbtn" data-a="turn">换一句前文</button><button type="button" class="fbtn ghost" data-a="reset">复原</button></div></div></div>');

    function dial(cx, cy, ang) {
      var rad = (ang - 90) * Math.PI / 180;
      var x2 = cx + Math.cos(rad) * 14, y2 = cy + Math.sin(rad) * 14;
      return '<circle cx="' + cx + '" cy="' + cy + '" r="22" fill="none" stroke="rgba(255,196,107,.35)" stroke-width="2" stroke-dasharray="3 5"/>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="18" fill="#181d2b" stroke="#ffc46b" stroke-width="2"/>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="4" fill="#ffc46b"/>' +
        '<line x1="' + cx + '" y1="' + cy + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="#ffc46b" stroke-width="3.2" stroke-linecap="round"/>';
    }
    function vecCol(v) {
      if (v >= 0.45) return '#ffc46b';
      if (v >= 0) return '#3fe0a0';
      return '#7fa6ff';
    }
    function draw() {
      var p = PRESETS[idx], h = '<defs><marker id="f6a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M1 1L9 5L1 9" fill="none" stroke="#9097ad" stroke-width="1.8"/></marker></defs>' +
        '<rect x="1" y="1" width="818" height="328" rx="18" fill="#12151f" stroke="rgba(255,255,255,.12)"/>';
      // 左侧输入向量
      h += '<text x="26" y="54" font-size="15" fill="#9097ad">词向量进入</text>' +
        '<g class="mono" font-size="15" fill="#8fb0ff">' +
        '<text x="26" y="122">' + inputs[idx][0] + (idx ? ' [0.7, 0.1…]' : ' [0.2, −1.3…]') + '</text><text x="26" y="170">' + inputs[idx][1] + (idx ? ' [−0.3, 0.8…]' : ' [1.1, 0.4…]') + '</text><text x="26" y="218">出现 [−0.5, 0.9…]</text></g>' +
        '<line x1="218" y1="165" x2="256" y2="165" stroke="#9097ad" stroke-width="3" marker-end="url(#f6a)"/>';
      // 中间 3 层神经网络面板 + 15 个真实立体旋钮
      h += '<rect x="264" y="34" width="356" height="258" rx="16" fill="#0c0f18" stroke="rgba(255,196,107,.45)" stroke-width="2"/>' +
        '<text x="442" y="60" text-anchor="middle" font-size="15" font-weight="700" fill="#ffc46b">多层神经网络 · 参数旋钮（' + '固定参数' + '）</text>';
      for (var r = 0; r < 3; r++) {
        var cy = 104 + r * 72;
        h += '<rect x="280" y="' + (cy - 28) + '" width="324" height="56" rx="10" fill="rgba(255,196,107,.06)" stroke="rgba(255,255,255,.08)"/>';
        for (var c = 0; c < 5; c++) h += dial(314 + c * 64, cy, PRESETS[0].angles[r * 5 + c]);
      }
      
      // 右侧纯高维目标向量输出卡片（不提前打分，避免与出货车间重复）
      h += '<line x1="624" y1="165" x2="656" y2="165" stroke="#9097ad" stroke-width="3" marker-end="url(#f6a)"/>' +
        '<rect x="662" y="46" width="144" height="234" rx="14" fill="#0c0f18" stroke="rgba(63,224,160,.45)" stroke-width="1.8"/>' +
        '<text x="734" y="74" text-anchor="middle" font-size="15" font-weight="800" fill="#eef0f6">各位置的表示</text>' +
        '<text x="734" y="96" text-anchor="middle" font-size="12" fill="#8fb0ff">每排仅画出部分数字</text>';
      inputs[idx].forEach(function(word, row) {
        var y = 119 + row * 38;
        h += '<text x="674" y="' + y + '" font-size="11" fill="' + (row === 2 ? '#ffc46b' : '#9097ad') + '">' + word + '</text>';
        for (var b = 0; b < 7; b++) h += '<rect x="' + (718 + b * 11) + '" y="' + (y-12) + '" width="8" height="18" rx="2" fill="' + vecCol(p.vec[(b+row)%p.vec.length]) + '"/>';
      });
      var preview = '[' + p.vec.slice(0,3).map(function(v){return v.toFixed(2);}).join(', ') + ' …]';
      h += '<text x="734" y="242" text-anchor="middle" font-size="12" fill="#ffc46b">取最后位置</text>' +
        '<text x="734" y="264" text-anchor="middle" font-size="12" fill="#3fe0a0">送往 ④ 出货车间 →</text>';
      $(f, '.nn-svg').innerHTML = h;
      $(f, '.nn-sc').innerHTML = '<b style="color:var(--warm)">' + preview + '</b><br><span style="font-size:13.5px;color:var(--fg);font-family:var(--sans)">' + '「出现」的初始向量相同，前文不同，算出的上下文表示不同。' + '</span>';
    }
    f.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.a === 'turn') { idx = 1 - idx; draw(); }
      else if (b.dataset.a === 'reset') { idx = 0; draw(); }
    });
    draw();
  };

  /* 7 出货：拆成 2 页（页 1 目标向量→词表打分→Softmax 概率与回流，页 2 温度 T 与概率抽样） */
  F[7] = function (w) {
    makeSubPages(w, [
      {
        label: '① 向量变概率',
        build: function (p, goSub) {
          var DNA = [0.85, 0.42, -0.65, 0.91, 0.30, -0.45, 0.78, -0.20, 0.62, 0.88, -0.52, 0.49];
          var NOTES = [
            '<b>第 1 步 · 取句尾表示：</b>每个位置都有上下文表示。生成下一词时，取最后位置的表示交给输出层。',
            '<b>第 2 步 · 输出层打分：</b>输出层把句尾表示变成词表各候选的分数。下列分数为演示预设；输出层与输入词向量表不一定共享参数。',
            '<b>第 3 步 · 抽什么？怎么抽？</b>把 67%、24%、9% 划成幸运转盘的三块区域，随机掷 1 个 0~100 的指针——落在哪一格就从词表抽出那个词（<b>每步抽 1 个词元</b>），然后接回句尾再跑下一轮！'
          ];
          var curStep = 0;
          var dnaHtml = DNA.map(function (v) {
            var bg = v >= 0.5 ? 'rgba(255,196,107,' + (0.45 + v * 0.5).toFixed(2) + ')' : v >= 0 ? 'rgba(63,224,160,.55)' : 'rgba(91,140,255,' + (0.35 + (-v) * 0.5).toFixed(2) + ')';
            return '<i style="background:' + bg + '"></i>';
          }).join('');
          var box = put(p, '<div class="fig two">' +
            '<div class="fpanel" style="display:flex;flex-direction:column;gap:12px">' +
            '<div class="out-flow">' +
            '<div class="out-step on" data-st="0"><span class="ftag warm" style="align-self:flex-start">STEP 1</span><b>取句尾的表示</b>' +
            '<p class="fnote">从各位置的表示中，取最后一排：</p>' +
            '<div class="mini-dna">' + dnaHtml + '</div>' +
            '<p class="fnote mono" style="color:#8fb0ff">[0.85, 0.42, −0.65, …]</p>' +
            '<p class="fnote">已结合当前位置及前文的信息。</p></div>' +
            '<div class="out-step" data-st="1"><span class="ftag" style="align-self:flex-start;background:rgba(143,176,255,.16);color:#8fb0ff">STEP 2</span><b>对照词表打分</b>' +
            '<p class="fnote">输出层给每个候选打分（数值示意）：</p>' +
            '<div class="out-row"><b>彩虹</b><div class="out-track"><i style="width:92%;background:var(--g)"></i></div><span class="mono" style="text-align:right;color:var(--g)">+2.0</span></div>' +
            '<div class="out-row"><b>极光</b><div class="out-track"><i style="width:66%;background:#8fb0ff"></i></div><span class="mono" style="text-align:right;color:#8fb0ff">+1.0</span></div>' +
            '<div class="out-row"><b>裂缝</b><div class="out-track"><i style="width:42%;background:var(--warm)"></i></div><span class="mono" style="text-align:right;color:var(--warm)">0.0</span></div>' +
            '<div class="out-row"><span style="color:var(--muted)">冰箱</span><div class="out-track"><i style="width:6%;background:#555e78"></i></div><span class="mono" style="text-align:right;color:var(--muted)">−8.5</span></div></div>' +
            '<div class="out-step" data-st="2"><span class="ftag ok" style="align-self:flex-start">STEP 3</span><b>Softmax → 抽 1 个词</b>' +
            '<p class="fnote">除以温度 T 并压成总和 100% 的概率表：</p>' +
            '<div class="out-row"><b>彩虹</b><div class="out-track"><i style="width:67%;background:var(--warm)"></i></div><span class="mono" style="text-align:right;color:var(--warm)">67%</span></div>' +
            '<div class="out-row"><b>极光</b><div class="out-track"><i style="width:24%;background:#8fb0ff"></i></div><span class="mono" style="text-align:right;color:#8fb0ff">24%</span></div>' +
            '<div class="out-row"><b>裂缝</b><div class="out-track"><i style="width:9%;background:var(--g)"></i></div><span class="mono" style="text-align:right;color:var(--g)">9%</span></div>' +
            '<div class="out-row"><span style="color:var(--muted)">冰箱</span><div class="out-track"><i style="width:2%;background:#555e78"></i></div><span class="mono" style="text-align:right;color:var(--muted)">~0%</span></div></div>' +
            '</div>' +
            '<div class="win-inspect step-note"></div></div>' +
            '<div class="fpanel fside" style="gap:10px">' +
            '<div class="def-box" style="border-left-color:#3fe0a0"><b>每轮只抽 1 个词</b>：抽完拼回句尾，重新跑下一轮，直到说完。</div>' +
            '<button type="button" class="fbtn" data-a="step">▶ 下一步看转换（1→2→3）</button>' +
            
            '</div></div>');
          function draw() {
            [].forEach.call(box.querySelectorAll('.out-step'), function (el) { el.classList.toggle('on', +el.dataset.st === curStep); });
            $(box, '.step-note').innerHTML = NOTES[curStep];
          }
          box.addEventListener('click', function (e) {
            var st = e.target.closest('.out-step');
            if (st) { curStep = +st.dataset.st; draw(); return; }
            var b = e.target.closest('button'); if (!b) return;
            if (b.dataset.a === 'step') { curStep = (curStep + 1) % 3; draw(); }
            else if (b.dataset.subnext) goSub(+b.dataset.subnext);
          });
          draw();
        }
      },
      {
        label: '② 温度与抽词',
        build: function (p) {
          var NM = ['彩虹', '极光', '裂缝'], SUBS = ['常规写实', '稀缺浪漫', '科幻反转'], Z = [2, 1, 0], cnt = [0, 0, 0], T = 1;
          var SEG_COLORS = ['#ffc46b', '#8fb0ff', '#3fe0a0'];
          var f = put(p, '<div class="fig two"><div class="fpanel">' +
            '<div class="ship-loop"><span>雨停之后，天边出现了一道 <span class="ship-pick">___</span></span><span class="fnote loop-hint" style="font-size:12.5px">抽什么：从词表候选里抽 1 个接在句尾的词</span></div>' +
            '<div class="fbars" style="height:190px">' +
            NM.map(function (n, idx) { return '<div class="fcol"><span class="pct" style="font-size:19px"></span><div class="rod"></div><span class="nm" style="font-size:21px">' + n + '</span><span class="sub">' + SUBS[idx] + '</span><span class="cnt"></span></div>'; }).join('') +
            '</div>' +
            '<div class="wheel-wrap">' +
            '<div class="wheel-bar">' +
            NM.map(function (n, idx) { return '<div class="wheel-seg" style="background:' + SEG_COLORS[idx] + '">' + n + '</div>'; }).join('') +
            '<div class="wheel-pin" style="left:50%;display:none"></div></div>' +
            '<p class="fnote wheel-msg" style="margin:0">🎲 <b>怎么抽？</b>把概率铺成 0–100 抽奖条（谁概率大谁占的地盘宽），随机落点落在哪格就输出哪个词！</p></div>' +
            '</div><div class="fpanel fside" style="gap:10px"><p class="flabel">生成温度 T（集中 ⇄ 分散）</p><div class="fbig">1.0</div>' +
            '<input type="range" min="0.2" max="2" step="0.1" value="1" aria-label="温度">' +
            '<div class="fbtns"><button type="button" class="fbtn ghost" data-t="0.2">低温 0.2 · 更集中</button><button type="button" class="fbtn ghost" data-t="2">高温 2.0 · 更分散</button></div>' +
            '<div class="fbtns"><button type="button" class="fbtn" data-n="1">🎲 抽 1 个词</button><button type="button" class="fbtn ghost" data-n="10">🧪 连测 10 遍</button><button type="button" class="fbtn ghost" data-n="0">清零</button></div>' +
            '<p class="fnote">温度 T 只调抽样随机度，不改模型参数；低温更稳，但不保证答对。</p></div></div>');
          var cols = f.querySelectorAll('.fcol'), segs = f.querySelectorAll('.wheel-seg'), inp = $(f, 'input'), pickEl = $(f, '.ship-pick'), hintEl = $(f, '.loop-hint'), pinEl = $(f, '.wheel-pin'), wMsg = $(f, '.wheel-msg');
          function probs() { var e = Z.map(function (z) { return Math.exp(z / T); }), s = e[0] + e[1] + e[2]; return e.map(function (x) { return x / s; }); }
          function draw(hit, roll) {
            var pr = probs();
            [].forEach.call(cols, function (c, i) {
              c.children[0].textContent = pr[i] < .005 ? '<1%' : (pr[i] * 100).toFixed(0) + '%';
              c.children[1].style.height = (pr[i] * 86) + 'px';
              c.children[4].textContent = '抽中 ' + cnt[i] + ' 次';
              c.classList.toggle('hit', i === hit);
            });
            [].forEach.call(segs, function (sg, i) {
              var pct = pr[i] * 100;
              sg.style.width = pct.toFixed(1) + '%';
              sg.textContent = pct >= 11 ? (NM[i] + ' ' + pct.toFixed(0) + '%') : '';
            });
            if (hit >= 0) {
              pickEl.textContent = NM[hit];
              hintEl.textContent = '↻ 只抽这 1 个词，拼回句尾再走下一轮';
              if (roll != null) {
                pinEl.style.display = 'block';
                pinEl.style.left = 'calc(' + (roll * 100).toFixed(1) + '% - 2px)';
                wMsg.innerHTML = '🎲 本次掷出随机数 <b style="color:var(--warm)">' + (roll * 100).toFixed(1) + '</b>（0–100 刻度），指针落进 <b style="color:var(--g)">「' + NM[hit] + '」</b> 区间！';
              }
            } else {
              pickEl.textContent = '___';
              hintEl.textContent = '抽什么：从词表候选里抽 1 个接在句尾的词';
              pinEl.style.display = 'none';
              wMsg.innerHTML = '🎲 <b>怎么抽？</b>把概率铺成 0–100 抽奖条（谁概率大谁占的地盘宽），随机落点落在哪格就输出哪个词！';
            }
            $(f, '.fbig').textContent = T.toFixed(1); inp.value = T;
          }
          function sample() { var pr = probs(), r = Math.random(), i = r < pr[0] ? 0 : r < pr[0] + pr[1] ? 1 : 2; cnt[i]++; return { i: i, r: r }; }
          inp.addEventListener('input', function (e) { T = +e.target.value; draw(-1, null); });
          f.addEventListener('click', function (e) {
            var b = e.target.closest('button'); if (!b) return;
            if (b.dataset.t) { T = +b.dataset.t; cnt = [0, 0, 0]; draw(-1, null); return; }
            var n = +b.dataset.n, last = null;
            if (!n) cnt = [0, 0, 0]; else { while (n--) last = sample();  }
            draw(last ? last.i : -1, last ? last.r : null);
          });
          draw(-1, null);
        }
      }
    ]);
  };

  /* 8 实验一 · 空厂 */
  F[8] = function (w) {
    var POOL = '的一是不了人我在有他这为之大来以个中上们到说国和地也子时道出而要于就下得可你年生自会那后能对着事其里所去行过家十用发天如然作方成者多日都三小军二无同么经法当起与好看学进种将还分此心前面又定见只主没公从';
    var f = put(w, '<div class="fig two"><div class="fterm"><div class="fi">雨夜里，他 ▸</div><div class="fo"></div></div>' +
      '<div class="fpanel fside">' +
      '<div class="def-box" style="border-left-color:var(--warm)"><b>从「怎么用」切到「怎么造」</b><br>刚出厂的旋钮全是随机的，所以只会吐乱码。</div>' +
      '<svg viewBox="0 0 250 90" aria-hidden="true"></svg>' +
      '<button class="fbtn">再随机生成一次</button></div></div>');
    function gen() {
      var s = '', k = '';
      for (var i = 0; i < 28; i++) s += Math.random() < .12 ? '，。？'[Math.floor(Math.random() * 3)] : POOL[Math.floor(Math.random() * POOL.length)];
      for (var j = 0; j < 5; j++) {
        var a = Math.random() * 6.28, cx = 28 + j * 48;
        k += '<circle cx="' + cx + '" cy="45" r="20" fill="#1a1e2c" stroke="#9097ad" stroke-width="2"/><line x1="' + cx + '" y1="45" x2="' + (cx + Math.cos(a) * 16) + '" y2="' + (45 + Math.sin(a) * 16) + '" stroke="#ffc46b" stroke-width="4" stroke-linecap="round"/>';
      }
      $(f, '.fo').textContent = s; $(f, 'svg').innerHTML = k;
    }
    $(f, 'button').addEventListener('click', gen); gen();
  };

  /* 9 原料 + 试生产（拆成 2 页：页 1 可修改的统计查表，页 2 滑动窗口放大镜） */
  F[9] = function (w) {
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
    makeSubPages(w, [
      {
        label: '① 数次数看偏好',
        build: function (p, goSub) {
          var lines = [
            { pre: '雨夜里，', pron: '他', rest: '推开一扇门' },
            { pre: '雨夜里，', pron: '她', rest: '走进了车站' },
            { pre: '雨夜里，', pron: '他', rest: '拿起了相机' },
            { pre: '雨夜里，', pron: '他', rest: '看向了镜头' }
          ];
          var box = put(p, '<div class="fig half">' +
            '<div class="fpanel"><p class="flabel">原始训练剧本（点右侧按钮可改写数据！）</p><div class="sc-list"></div>' +
            '<p class="fnote">点右侧按钮改写剧本，看概率立刻变化。</p></div>' +
            '<div class="fpanel fside"><div class="def-box"><b>统计查表</b>：用数次数的小实验，直观看到“数据决定口味”。</div>' +
            '<table class="stat-tbl"><thead><tr><th>看到的前文</th><th>下一个字</th><th>出现次数</th><th>查表概率</th></tr></thead><tbody class="st-body"></tbody></table>' +
            '</div></div>');
          function draw() {
            var he = lines.filter(function (x) { return x.pron === '他'; }).length, she = 4 - he;
            $(box, '.sc-list').innerHTML = lines.map(function (l, i) {
              return '<div class="script-line"><span><span style="color:var(--muted)">' + l.pre + '</span><b style="color:' + (l.pron === '他' ? 'var(--warm)' : '#8fb0ff') + '">' + l.pron + '</b>' + l.rest + '</span>' +
                '<button type="button" data-flip="' + i + '">切换 他/她</button></div>';
            }).join('');
            $(box, '.st-body').innerHTML =
              '<tr><td>「雨夜里，」</td><td><b style="color:var(--warm)">他</b></td><td>' + he + ' / 4 次</td><td><b>' + Math.round(he / 4 * 100) + '%</b></td></tr>' +
              '<tr><td>「雨夜里，」</td><td><b style="color:#8fb0ff">她</b></td><td>' + she + ' / 4 次</td><td><b>' + Math.round(she / 4 * 100) + '%</b></td></tr>';
          }
          box.addEventListener('click', function (e) {
            var b = e.target.closest('[data-flip]'); if (b) { var it = lines[+b.dataset.flip]; it.pron = it.pron === '他' ? '她' : '他'; draw(); return; }
            if (e.target.closest('[data-next]')) goSub(1);
          });
          draw();
        }
      },
      {
        label: '② 窗口大小对比',
        build: function (p) {
          var curKey = window.L01_USER_MODEL.corpusKey || 'art', curK = 2, seq = '', lastCtx = '', lastNext = '', lastCands = [];
          var f = put(p, '<div class="fig two">' +
            '<div class="fpanel" style="display:flex;flex-direction:column;gap:12px">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">' +
            '<p class="flabel" style="margin:0">金框 = 模型此刻唯一能看到的「前 k 个字」</p><span class="ftag win-tag"></span></div>' +
            '<div class="win-out"></div><div class="win-inspect"></div></div>' +
            '<div class="fpanel fside"><p class="flabel">选择语料 & 窗口大小</p>' +
            '<div class="fbtns">' + Object.keys(CORPORA).map(function (k) { return '<button class="fbtn ghost' + (k === curKey ? ' on' : '') + '" data-c="' + k + '">' + CORPORA[k].name + '</button>'; }).join('') + '</div>' +
            '<div class="fbtns"><button class="fbtn ghost" data-k="1">看前 1 字</button><button class="fbtn ghost on" data-k="2">看前 2 字</button><button class="fbtn ghost" data-k="5">看前 5 字</button></div>' +
            '<div class="fbtns"><button class="fbtn" data-a="step">单步接 1 字</button><button class="fbtn ghost" data-a="all">连写一整句</button></div>' +
            '<p class="fnote">窗口太短易忘前文；太长在小语料里容易照抄原文。</p></div></div>');
          function findMatches(text, ctx) { var list = []; for (var i = 0; i + ctx.length < text.length; i++) if (text.substr(i, ctx.length) === ctx) list.push(text[i + ctx.length]); return list; }
          function stepOnce() {
            var text = CORPORA[curKey].text, k = Math.min(curK, seq.length), ctx = seq.slice(-k), cands = findMatches(text, ctx);
            while (!cands.length && k > 1) { k--; ctx = seq.slice(-k); cands = findMatches(text, ctx); }
            if (!cands.length) return false;
            var pick = cands[Math.floor(Math.random() * cands.length)];
            lastCtx = ctx; lastNext = pick; lastCands = cands; seq += pick; return true;
          }
          function renderWin() {
            var text = CORPORA[curKey].text, before = seq.slice(0, Math.max(0, seq.length - lastCtx.length - (lastNext ? 1 : 0)));
            $(f, '.win-out').innerHTML = lastNext
              ? esc(before) + '<span class="win-box">' + esc(lastCtx) + '</span><span class="win-next">' + esc(lastNext) + '</span>'
              : esc(seq.slice(0, Math.max(0, seq.length - curK))) + '<span class="win-box">' + esc(seq.slice(-curK)) + '</span>';
            var uniq = []; lastCands.forEach(function (c) { if (uniq.indexOf(c) < 0) uniq.push(c); });
            var why = curK === 1
              ? '（只看这 1 个字，完全忘了前面说的场景，很容易跑偏！）'
              : (uniq.length === 1 ? '（这一步只有一个候选，容易沿着原文继续。）' : '（既接得住开头，又能组合出新句子）');
            $(f, '.win-inspect').innerHTML = '<small>刚刚这一步的查表透视</small>盯着金框 <b>「' + esc(lastCtx) + '」</b>：剧本里共匹配 <b>' + lastCands.length + ' 次</b>（后跟：' + uniq.slice(0, 6).map(function (c) { return '「' + esc(c) + '」'; }).join(' ') + '）→ 选出 <b style="color:var(--g)">「' + esc(lastNext) + '」</b>' + why;
            var copied = curK >= 5 || (seq.length >= 14 && text.indexOf(seq) >= 0), tag = $(f, '.win-tag');
            tag.className = 'ftag win-tag ' + (copied ? 'bad' : (curK === 1 ? 'warm' : 'ok'));
            tag.textContent = copied ? '本例匹配少：容易照抄' : (curK === 1 ? '视野太窄：忘了前文易跑偏' : '多种分支：新组合句子');
          }
          function resetRun(autoFull) {
            var text = CORPORA[curKey].text, seed = CORPORA[curKey].seed || text.slice(0, 4);
            // k=1/2 从共享开头 seed 起步（确保 k=1 落在高频标点/共享字上，必然暴露“忘了前文”；k=2 命中同一句式多分支）；k=5 取 6 字确保唯一匹配演示过拟合背书
            seq = curK >= 5 ? text.slice(0, 6) : seed;
            lastCtx = ''; lastNext = ''; lastCands = [];
            if (autoFull) { for (var i = 0; i < 16; i++) if (!stepOnce()) break; } else stepOnce();
            renderWin();
          }
          f.addEventListener('click', function (e) {
            var b = e.target.closest('button'); if (!b) return;
            if (b.dataset.c) { curKey = b.dataset.c; [].forEach.call(f.querySelectorAll('[data-c]'), function (x) { x.classList.toggle('on', x.dataset.c === curKey); }); resetRun(false); }
            else if (b.dataset.k) { curK = +b.dataset.k; [].forEach.call(f.querySelectorAll('[data-k]'), function (x) { x.classList.toggle('on', +x.dataset.k === curK); }); resetRun(false); }
            else if (b.dataset.a === 'step') { if (seq.length > 36) resetRun(false); else { stepOnce(); renderWin(); } }
            else if (b.dataset.a === 'all') resetRun(true);
          });
          resetRun(false);
        }
      }
    ]);
  };

  /* 10 对答案：考卷对照卡 + 损失曲线联动 */
  F[10] = function (w) {
    var X0 = 76, XW = 640, Y0 = 225, YH = 185, MAX = 4;
    function px(p) { return X0 + p * XW; }
    function py(p) { return Y0 - Math.min(-Math.log(p), MAX) / MAX * YH; }
    var d = ''; for (var p = 0.02; p <= 1.0001; p += 0.01) d += (d ? 'L' : 'M') + px(p).toFixed(1) + ' ' + py(p).toFixed(1);
    var marks = [0.1, 0.5, 0.9].map(function (p) { return '<circle cx="' + px(p) + '" cy="' + py(p) + '" r="5" fill="none" stroke="#9097ad" stroke-width="2"/>'; }).join('');
    var f = put(w, '<div class="fig two">' +
      '<div class="fpanel" style="display:flex;flex-direction:column;gap:8px">' +
      '<div class="exam-bar"><div class="exam-q">考题：雨停之后，天边出现了一道 ___　标准答案：<u>彩虹</u></div><span class="exam-stamp"></span></div>' +
      '<svg viewBox="0 0 760 255" role="img" aria-label="损失曲线">' +
      '<line x1="' + X0 + '" y1="' + Y0 + '" x2="' + (X0 + XW) + '" y2="' + Y0 + '" stroke="#9097ad"/><line x1="' + X0 + '" y1="' + Y0 + '" x2="' + X0 + '" y2="22" stroke="#9097ad"/>' +
      '<text x="' + (X0 + XW) + '" y="248" text-anchor="end" font-size="14" fill="#9097ad">模型给标准答案「彩虹」的概率 p →</text><text x="' + (X0 + 10) + '" y="34" font-size="14" fill="#9097ad">损失 L</text>' +
      '<g class="mono" font-size="13" fill="#9097ad"><text x="' + X0 + '" y="242" text-anchor="middle">0</text><text x="' + px(.5) + '" y="242" text-anchor="middle">0.5</text><text x="' + px(1) + '" y="242" text-anchor="middle">1.0</text></g>' +
      '<path d="' + d + '" fill="none" stroke="#ffc46b" stroke-width="4"/>' + marks +
      '<line class="vl" y1="' + Y0 + '" stroke="#3fe0a0" stroke-dasharray="5 5"/><circle class="pt" r="10" fill="#3fe0a0"/>' +
      '</svg></div>' +
      '<div class="fpanel fside"><p class="flabel">对照标准答案打分 · L = −ln p</p><div class="fbig"></div><p class="fnote rd"></p>' +
      '<input type="range" min="0.02" max="1" step="0.01" value="0.5" aria-label="给标准答案的概率 p">' +
      '<div class="fbtns"><button class="fbtn ghost" data-p="0.05">p=0.05 押错了</button><button class="fbtn ghost" data-p="0.5">p=0.50</button><button class="fbtn ghost" data-p="0.92">p=0.92 很准</button></div></div></div>');
    var inp = $(f, 'input');
    function draw() {
      var p = +inp.value, L = -Math.log(p);
      $(f, '.pt').setAttribute('cx', px(p)); $(f, '.pt').setAttribute('cy', py(p));
      var vl = $(f, '.vl'); vl.setAttribute('x1', px(p)); vl.setAttribute('x2', px(p)); vl.setAttribute('y2', py(p));
      $(f, '.fbig').textContent = '损失 ' + L.toFixed(2);
      var stamp = $(f, '.exam-stamp');
      if (p >= 0.8) { stamp.className = 'exam-stamp ftag ok'; stamp.textContent = '✓ 押中「彩虹」(' + Math.round(p * 100) + '%) · 几乎不扣分'; }
      else if (p <= 0.15) { stamp.className = 'exam-stamp ftag bad'; stamp.textContent = '✗ 把 ' + Math.round((1 - p) * 100) + '% 押给了错词！重罚'; }
      else { stamp.className = 'exam-stamp ftag warm'; stamp.textContent = '给「彩虹」' + Math.round(p * 100) + '% · 仍有扣分'; }
      $(f, '.rd').textContent = '盖住原文最后 1 词当考题：押中概率越低，扣分（Loss）越重。';
    }
    inp.addEventListener('input', draw);
    f.addEventListener('click', function (e) { var b = e.target.closest('[data-p]'); if (b) { inp.value = b.dataset.p; draw(); } });
    draw();
  };

  /* 11 调旋钮：可手动拖拽旋转的立体大旋钮 w + 自动梯度下降联动 */
  F[11] = function (w) {
    var X0 = 56, XW = 540, Y0 = 248, YH = 205, eta = 0.25, wv = 0, n = 0, trail = [], log = [], timer = 0;
    function px(v) { return X0 + (Math.max(-1, Math.min(7, v)) + 1) / 8 * XW; }
    function py(v) { return Y0 - Math.min(16, (v - 3) * (v - 3)) / 16 * YH; }
    var d = ''; for (var v = -1; v <= 7.001; v += 0.1) d += (d ? 'L' : 'M') + px(v).toFixed(1) + ' ' + py(v).toFixed(1);
    var f = put(w, '<div class="fig two">' +
      '<div class="fpanel" style="display:grid;grid-template-columns:165px 1fr;gap:14px;align-items:center">' +
      '<div class="dial-wrap"><p class="flabel" style="margin:0">动手拧参数旋钮 w</p>' +
      '<svg class="dial-svg" viewBox="0 0 160 160" role="img" aria-label="可拖动旋转的参数旋钮">' +
      '<circle cx="80" cy="80" r="68" fill="none" stroke="rgba(255,196,107,.35)" stroke-width="3" stroke-dasharray="4 7"/>' +
      '<circle cx="80" cy="80" r="56" fill="#181d2b" stroke="#ffc46b" stroke-width="3"/>' +
      '<circle cx="80" cy="80" r="9" fill="#ffc46b"/>' +
      '<line class="dial-needle" x1="80" y1="80" x2="80" y2="32" stroke="#ffc46b" stroke-width="5" stroke-linecap="round"/></svg>' +
      '<input class="w-range" type="range" min="-0.5" max="6.5" step="0.05" value="0" aria-label="手动拧动旋钮 w">' +
      '<span class="fnote w-val" style="font-family:var(--mono);color:var(--warm)">w = 0.00</span></div>' +
      '<svg viewBox="0 0 640 298" role="img" aria-label="梯度下降损失碗">' +
      '<line x1="' + X0 + '" y1="' + Y0 + '" x2="' + (X0 + XW) + '" y2="' + Y0 + '" stroke="#9097ad"/>' +
      '<text x="' + (X0 + XW) + '" y="292" text-anchor="end" font-size="13.5" fill="#9097ad">旋钮位置 w →</text><text x="' + (X0 + 6) + '" y="24" font-size="14" fill="#9097ad">损失 = (w − 3)²</text>' +
      '<g class="mono" font-size="13" fill="#9097ad"><text x="' + px(0) + '" y="268" text-anchor="middle">0</text><text x="' + px(3) + '" y="268" text-anchor="middle">3（最低点）</text><text x="' + px(6) + '" y="268" text-anchor="middle">6</text></g>' +
      '<path d="' + d + '" fill="none" stroke="#ffc46b" stroke-width="4"/><g class="tr"></g><circle class="ball" r="12" fill="#3fe0a0" stroke="#06120d" stroke-width="2"/></svg></div>' +
      '<div class="fpanel fside" style="gap:9px">' +
      '<div class="def-box"><b>学习率 η = 每步迈多大</b>：太小走得慢，太大容易来回震荡。</div>' +
      '<p class="flabel" style="margin:0">自动下山 · 选学习率 η（步长）</p>' +
      '<div class="fbtns"><button class="fbtn ghost" data-e="0.1">0.1 偏慢</button><button class="fbtn ghost on" data-e="0.25">0.25 稳步</button><button class="fbtn ghost" data-e="0.45">0.45 快速</button><button class="fbtn ghost" data-e="1">1.0 震荡</button></div>' +
      '<div class="fout mono" style="font-size:14.5px;min-height:4.8em"></div><div class="gd-stat"></div>' +
      '<div class="fbtns"><button class="fbtn" data-a="go">自动拧一步</button><button class="fbtn green" data-a="auto">▶ 自动下山</button><button class="fbtn ghost" data-a="re">归零</button></div></div></div>');
    var wRange = $(f, '.w-range');
    function draw() {
      $(f, '.ball').setAttribute('cx', px(wv)); $(f, '.ball').setAttribute('cy', py(wv));
      var ang = ((wv - 3) / 3.5) * 125;
      var rad = (ang - 90) * Math.PI / 180;
      $(f, '.dial-needle').setAttribute('x2', (80 + Math.cos(rad) * 46).toFixed(1));
      $(f, '.dial-needle').setAttribute('y2', (80 + Math.sin(rad) * 46).toFixed(1));
      wRange.value = Math.max(-0.5, Math.min(6.5, wv));
      $(f, '.w-val').textContent = 'w = ' + wv.toFixed(2);
      $(f, '.tr').innerHTML = trail.map(function (t) { return '<circle cx="' + px(t) + '" cy="' + py(t) + '" r="5" fill="#3fe0a0" opacity=".45"/>'; }).join('');
      $(f, '.fout').innerHTML = log.slice(-4).join('<br>');
      var loss = (wv - 3) * (wv - 3), st = $(f, '.gd-stat');
      if (eta >= 1 && n >= 2) st.innerHTML = '<span class="ftag bad">步长过大：旋钮在两侧猛甩震荡</span>';
      else if (loss < 0.06) st.innerHTML = '<span class="ftag ok">玩具例子已到谷底；真实训练未必归零</span>';
      else st.innerHTML = '';
      [].forEach.call(f.querySelectorAll('[data-e]'), function (b) { b.classList.toggle('on', +b.dataset.e === eta); });
    }
    function line() { return '第 ' + n + ' 步  w = ' + (+wv.toFixed(2)) + '  损失 = ' + (+((wv - 3) * (wv - 3)).toFixed(2)); }
    function re() { clearInterval(timer); wv = 0; n = 0; trail = []; log = [line()]; draw(); }
    function go() { trail.push(wv); wv = wv - eta * 2 * (wv - 3); n++; log.push(line()); draw(); }
    wRange.addEventListener('input', function (e) { clearInterval(timer); wv = +e.target.value; log.push('手拧  w = ' + wv.toFixed(2) + '  损失 = ' + ((wv - 3) * (wv - 3)).toFixed(2)); draw(); });
    f.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.e) { eta = +b.dataset.e; re(); }
      else if (b.dataset.a === 'go') { clearInterval(timer); go(); }
      else if (b.dataset.a === 'auto') {
        clearInterval(timer); var stepsLeft = 6;
        timer = setInterval(function () { go(); if (--stepsLeft <= 0) { clearInterval(timer);  } }, 320);
      } else re();
    });
    re();
  };

  // 从一个旋钮放大到整个网络：沿用原有下山实验，不增加一个独立站点。
  var drawOneDial = F[11];
  F[11] = function(w) {
    makeSubPages(w,[{label:'① 拧一个旋钮',build:drawOneDial},{label:'② 整张网络一起调',build:function(p){
      var phase=0;
      var f=put(p,'<div class="fig story-attn"><div class="fbtns"><span class="ftag warm">训练：预测 → 对答案 → 调参数</span><button class="fbtn" data-step>看预测</button><button class="fbtn ghost" data-reset>重来</button></div><svg viewBox="0 0 840 330" role="img" aria-label="神经网络连接权重和节点偏置在训练时更新"></svg><div class="fbtns"><span class="ftag ok">圈 = 计算单元；连线权重、节点偏置 = 参数</span><a class="fbtn ghost" href="https://playground.tensorflow.org/" target="_blank" rel="noopener noreferrer">选看：神经网络操场 ↗</a></div><p class="fnote">训练时，所有连线权重和偏置会顺着误差一起微调。</p></div>');
      function draw(){var h='',xs=[70,300,530,760],ys=[[115,185,255],[85,155,225],[85,155,225],[115,185,255]],adjust=phase===3;
        for(var l=0;l<3;l++)ys[l].forEach(function(y,i){ys[l+1].forEach(function(yy,j){var v=(i*3+j+l+(adjust?2:0))%5;h+='<line x1="'+xs[l]+'" y1="'+y+'" x2="'+xs[l+1]+'" y2="'+yy+'" stroke="'+(v<2?'#80a7ff':'#ffc46b')+'" stroke-width="'+(1+v)+'" opacity=".55"/>';});});
        xs.forEach(function(x,l){ys[l].forEach(function(y,i){h+='<circle cx="'+x+'" cy="'+y+'" r="22" fill="#151b2b" stroke="'+(adjust&&l?'#3fe0a0':'#80a7ff')+'" stroke-width="3"/>';if(l)h+='<text x="'+x+'" y="'+(y+6)+'" text-anchor="middle" style="font-size:16px;fill:#eef0f6">'+(adjust?'b′':'b')+'</text>';});});
        ['输入数字','计算','计算','预测'].forEach(function(t,i){h+='<text x="'+xs[i]+'" y="32" text-anchor="middle" style="font-size:23px;fill:#eef0f6">'+t+'</text>';});
        var captions=['先用当前参数做一次预测。','预测：给候选词元分配概率。','对答案：训练文本里的下一词元，获得的概率够高吗？','根据误差计算更新方向：连线权重和节点偏置一起调整。'];
        h+='<text x="420" y="314" text-anchor="middle" style="font-size:21px;fill:#3fe0a0">'+captions[phase]+'</text>';$(f,'svg').innerHTML=h;$(f,'[data-step]').textContent=['看预测','对答案','调整参数','再预测一次'][phase];}
      f.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;phase=b.hasAttribute('data-reset')?0:(phase+1)%4;draw();});draw();
    }}]);
  };

  /* 12 亲手训练模型 + 电力站（3 页：准备原料 -> 透视训练与试玩 -> 电力站算力对比） */
  F[12] = function (w) {
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
    var um = window.L01_USER_MODEL;
    var curKey = um.corpusKey || 'art';
    var curName = um.corpusName || CORPORA[curKey].name;
    var curText = um.rawText || CORPORA[curKey].text;
    var curSeed = um.seed || CORPORA[curKey].seed;

    var raf = 0, running = false, model = null, stepNo = 0, MAX_STEPS = 1200, hist = [], snaps = [];
    var order = [], orderPtr = 0, lastSample = null, termLogs = [], activeCodeLine = 0, trainStartMs = 0;
    var ui = {};

    function analyzeText(raw) {
      var clean = raw.replace(/\s+/g, ' ').trim().slice(0, 1500);
      var toks = tokText(clean);
      var seen = {}, V = 0;
      for (var i = 0; i < toks.length; i++) if (!seen[toks[i]]) { seen[toks[i]] = 1; V++; }
      return { clean: clean, chars: clean.length, tokCount: toks.length, V: V, knobs: 2 * V * V + V };
    }

    function initModel(raw, name, key, seed) {
      var clean = raw.replace(/\s+/g, ' ').trim().slice(0, 1500);
      var toks = tokText(clean);
      var vocab = [], t2i = {};
      for (var i = 0; i < toks.length; i++) {
        var tk = toks[i];
        if (t2i[tk] == null) { t2i[tk] = vocab.length; vocab.push(tk); }
      }
      var V = vocab.length, W1 = [], W2 = [], B = new Float32Array(V);
      for (var r = 0; r < V; r++) {
        var r1 = new Float32Array(V), r2 = new Float32Array(V);
        for (var c = 0; c < V; c++) { r1[c] = (Math.random() - 0.5) * 0.25; r2[c] = (Math.random() - 0.5) * 0.25; }
        W1.push(r1); W2.push(r2);
      }
      var triples = [];
      for (var p = 2; p < toks.length; p++) triples.push([t2i[toks[p - 2]], t2i[toks[p - 1]], t2i[toks[p]]]);
      // 固定抽取 32 颗真实参数旋钮的索引用于透视面板
      var probe = [];
      for (var k = 0; k < 32; k++) {
        var tr = triples[Math.floor((k / 32) * Math.max(1, triples.length))] || [0, 0, 0];
        probe.push([tr[1], tr[2]]);
      }
      var useSeed = (seed && clean.indexOf(seed.slice(0, 2)) >= 0) ? seed : toks.slice(0, Math.min(2, toks.length)).join('');
      return {
        key: key, name: name, raw: clean, seed: useSeed,
        vocab: vocab, t2i: t2i, V: V, W1: W1, W2: W2, B: B,
        triples: triples, knobs: 2 * V * V + V, probe: probe
      };
    }

    function nextTriple(m) {
      if (!order.length || orderPtr >= order.length) {
        order = [];
        for (var i = 0; i < m.triples.length; i++) order.push(i);
        for (var j = order.length - 1; j > 0; j--) {
          var r = Math.floor(Math.random() * (j + 1)), tmp = order[j]; order[j] = order[r]; order[r] = tmp;
        }
        orderPtr = 0;
      }
      return m.triples[order[orderPtr++]];
    }

    function trainSteps(m, count, lr) {
      var V = m.V, probs = new Float32Array(V), tot = 0, last = null;
      for (var s = 0; s < count; s++) {
        var tr = nextTriple(m), c2 = tr[0], c1 = tr[1], tgt = tr[2];
        var r1 = m.W1[c1], r2 = m.W2[c2], B = m.B, maxv = -1e9, sum = 0;
        for (var j = 0; j < V; j++) { var lg = r1[j] + 0.8 * r2[j] + B[j]; if (lg > maxv) maxv = lg; }
        for (var j2 = 0; j2 < V; j2++) { probs[j2] = Math.exp(r1[j2] + 0.8 * r2[j2] + B[j2] - maxv); sum += probs[j2]; }
        var pTgt = probs[tgt] / sum;
        tot += -Math.log(Math.max(1e-7, pTgt));
        for (var j3 = 0; j3 < V; j3++) {
          var g = probs[j3] / sum - (j3 === tgt ? 1 : 0);
          r1[j3] -= lr * g;
          r2[j3] -= lr * 0.75 * g;
          B[j3] -= lr * 0.25 * g;
        }
        last = { c2: m.vocab[c2], c1: m.vocab[c1], tgt: m.vocab[tgt], prob: pTgt };
      }
      lastSample = last;
      return tot / count;
    }

    function sampleFromModel(m, seedStr, temp, maxToks) {
      var V = m.V, sToks = tokText(seedStr || m.seed || m.vocab[0]);
      var ids = sToks.map(function (t) { return m.t2i[t] != null ? m.t2i[t] : -1; }).filter(function (x) { return x >= 0; });
      var out = seedStr || m.vocab[0];
      if (!ids.length) { ids = [0]; out = m.vocab[0]; }
      var c1 = ids[ids.length - 1], c2 = ids.length > 1 ? ids[ids.length - 2] : c1;
      for (var t = 0; t < (maxToks || 16); t++) {
        var r1 = m.W1[c1], r2 = m.W2[c2], maxv = -1e9, sum = 0, probs = new Float32Array(V);
        for (var j = 0; j < V; j++) { var v = (r1[j] + 0.8 * r2[j] + m.B[j]) / temp; if (v > maxv) maxv = v; }
        for (var j2 = 0; j2 < V; j2++) { probs[j2] = Math.exp((r1[j2] + 0.8 * r2[j2] + m.B[j2]) / temp - maxv); sum += probs[j2]; }
        var r = Math.random() * sum, acc = 0, pick = 0;
        for (var j3 = 0; j3 < V; j3++) { acc += probs[j3]; if (r <= acc) { pick = j3; break; } }
        var tk = m.vocab[pick];
        out += tk; c2 = c1; c1 = pick;
        if (t >= 6 && (tk === '。' || tk === '！' || tk === '？')) break;
      }
      return out;
    }

    function syncUserModel(L) {
      um.corpusKey = model.key; um.corpusName = model.name;
      um.rawText = model.raw; um.seed = model.seed;
      um.knobs = model.knobs;
      um.lossBefore = +(hist[0] || 4.2).toFixed(2);
      um.lossAfter = +L.toFixed(2);
      um.trained = true;
      um.vocab = model.vocab; um.t2i = model.t2i;
      um.W1 = model.W1; um.W2 = model.W2; um.B = model.B;
    }

    function renderTrainUI() {
      if (!ui.svg) return;
      var W = 480, H = 132, L = 46, R = 12, T = 14, B = 24, maxL = Math.max(4.6, hist[0] || 4.6);
      var path = hist.map(function (v, idx) {
        var x = L + (idx / Math.max(1, MAX_STEPS / 12)) * (W - L - R);
        var y = H - B - Math.min(maxL, v) / maxL * (H - T - B);
        return (idx ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
      }).join('');
      ui.svg.innerHTML = '<rect x="1" y="1" width="478" height="130" rx="12" fill="#090c14" stroke="rgba(255,255,255,.1)"/>' +
        '<line x1="' + L + '" y1="' + (H - B) + '" x2="' + (W - R) + '" y2="' + (H - B) + '" stroke="#9097ad"/>' +
        '<line x1="' + L + '" y1="' + T + '" x2="' + L + '" y2="' + (H - B) + '" stroke="#9097ad"/>' +
        '<text x="' + (W - R) + '" y="' + (H - 6) + '" text-anchor="end" font-size="11.5" fill="#9097ad">训练步数 →</text>' +
        '<text x="' + (L - 6) + '" y="22" text-anchor="end" font-size="11.5" fill="#9097ad">损失 L</text>' +
        (path ? '<path d="' + path + '" fill="none" stroke="#ffc46b" stroke-width="3"/>' : '');

      if (model && ui.heatCells) {
        for (var i = 0; i < ui.heatCells.length; i++) {
          var pr = model.probe[i], val = pr ? model.W1[pr[0]][pr[1]] : 0;
          var ang = Math.max(-145, Math.min(145, val * 55));
          var cell = ui.heatCells[i];
          cell.style.setProperty('--a', ang.toFixed(1) + 'deg');
          if (val > 0.8) { cell.style.borderColor = '#3fe0a0'; cell.style.background = 'rgba(63,224,160,.16)'; }
          else if (val < -0.5) { cell.style.borderColor = '#ff5468'; cell.style.background = 'rgba(255,84,104,.12)'; }
          else { cell.style.borderColor = 'rgba(255,196,107,.35)'; cell.style.background = '#1a1e2c'; }
        }
      }

      if (lastSample) {
        ui.scan.innerHTML = '<span>第 <b>' + stepNo + '</b> 步 · 看到前文 <b>「' + esc(lastSample.c2) + '」「' + esc(lastSample.c1) + '」</b> → 标准答案</span>' +
          '<em>' + esc(lastSample.tgt) + '</em><span>当前猜中率 <b>' + Math.round(lastSample.prob * 100) + '%</b></span>';
      } else {
        ui.scan.innerHTML = '<span>点击右侧 <b>▶ 开始训练</b> 或 <b>单步透视</b>，实时看模型如何读语料、算损失、拧旋钮。</span>';
      }

      var holders = ['第 0 步（乱码期）', '第 300 步（成型期）', '第 1200 步（学会风格）'];
      ui.log.innerHTML = holders.map(function (lb, idx) {
        var sn = snaps[idx];
        return sn
          ? '<div class="train-snap"><small>' + sn.tag + ' · 损失 ' + sn.loss.toFixed(2) + '</small>' + esc(sn.txt) + '</div>'
          : '<div class="train-snap" style="opacity:.6"><small>' + lb + '</small>等待到达…</div>';
      }).join('');

      if (model) {
        ui.meta.textContent = model.name + ' · ' + model.knobs.toLocaleString() + ' 颗旋钮 · ' + Math.min(stepNo, MAX_STEPS) + '/' + MAX_STEPS;
      }

      if (ui.codeBox && model) {
        var c2 = lastSample ? esc(lastSample.c2) : '—';
        var c1 = lastSample ? esc(lastSample.c1) : '—';
        var tgt = lastSample ? esc(lastSample.tgt) : '—';
        var pPct = lastSample ? Math.round(lastSample.prob * 100) + '%' : '—';
        var curL = hist.length ? hist[hist.length - 1].toFixed(2) : '—';
        var ln = function (num, html) { return '<div class="code-ln' + (activeCodeLine === num ? ' run' : '') + '"><span class="no">' + num + '</span><span>' + html + '</span></div>'; };
        ui.codeBox.innerHTML =
          ln(1, 'x2, x1, tgt = <span class="fn">sample</span>(tokens)        <span class="cm"># 「' + c2 + '」「' + c1 + '」→「' + tgt + '」</span>') +
          ln(2, 'scores = W1[x1] + 0.8*W2[x2] + B   <span class="cm"># ' + model.knobs.toLocaleString() + ' 颗旋钮给 ' + model.V + ' 词打分</span>') +
          ln(3, 'probs  = <span class="fn">softmax</span>(scores)            <span class="cm"># 答案概率：' + pPct + '</span>') +
          ln(4, 'loss   = -<span class="fn">log</span>(probs[tgt])           <span class="cm"># 对照答案扣分：' + curL + '</span>') +
          ln(5, 'W1[x1] -= lr * (probs - <span class="fn">oh</span>(tgt))   <span class="cm"># 梯度下降(lr=0.62) 拧旋钮</span>');
      }
      if (ui.termBox) {
        ui.termBox.innerHTML = termLogs.slice(-24).join('');
        ui.termBox.scrollTop = ui.termBox.scrollHeight;
      }
    }

    function pushTerm(html) {
      termLogs.push('<div>' + html + '</div>');
    }

    function prepareModel() {
      cancelAnimationFrame(raf); running = false;
      var info = analyzeText(curText);
      if (info.tokCount < 10) {
        if (ui.scan) ui.scan.innerHTML = '<span style="color:var(--r)">语料太短了，请回到第 ① 页输入至少 15 个字。</span>';
        return false;
      }
      model = initModel(curText, curName, curKey, curSeed);
      stepNo = 0; hist = []; snaps = []; order = []; orderPtr = 0; lastSample = null; activeCodeLine = 0; trainStartMs = 0;
      termLogs = [];
      pushTerm('<span class="dim">$ python train_mini_lm.py --corpus "' + esc(model.name) + '" --lr 0.62</span>');
      pushTerm('&gt; 初始化完成：切出 ' + info.tokCount + ' 词元，词表 V=' + model.V + '，随机创建 ' + model.knobs.toLocaleString() + ' 颗参数旋钮');
      if (ui.loss) ui.loss.textContent = '—';
      if (ui.startBtn) ui.startBtn.textContent = '▶ 开始训练';
      if (ui.playSeed) ui.playSeed.value = model.seed;
      if (ui.playOut) ui.playOut.textContent = '训练后点击「生成一句」测试你的模型。';
      renderTrainUI();
      return true;
    }

    function tick() {
      if (!running || !model) return;
      if (!trainStartMs) trainStartMs = performance.now();
      var batch = Math.min(12, MAX_STEPS - stepNo);
      var L = trainSteps(model, batch, 0.62);
      stepNo += batch;
      hist.push(L);
      activeCodeLine = (Math.floor(stepNo / 12) % 5) + 1;
      ui.loss.textContent = L.toFixed(2);
      if (!snaps[0]) {
        snaps[0] = { tag: '第 0 步（乱码期）', loss: L, txt: sampleFromModel(model, model.seed, 1.0, 14) };
        pushTerm('[step    1] loss=' + L.toFixed(2) + ' | 初始随机旋钮，输出仍为乱码…');
      }
      if (stepNo % 120 === 0 && stepNo < MAX_STEPS && lastSample) {
        pushTerm('[step ' + String(stepNo).padStart(4, ' ') + '] loss=' + L.toFixed(2) + ' | 「' + esc(lastSample.c2) + '」「' + esc(lastSample.c1) + '」→「' + esc(lastSample.tgt) + '」 (p=' + Math.round(lastSample.prob * 100) + '%)');
      }
      if (!snaps[1] && stepNo >= 300) {
        snaps[1] = { tag: '第 300 步（成型期）', loss: L, txt: sampleFromModel(model, model.seed, 0.78, 15) };
        pushTerm('<span class="dim">[step  300] 采样预览：' + esc(snaps[1].txt) + '</span>');
      }
      if (!snaps[2] && stepNo >= MAX_STEPS) {
        snaps[2] = { tag: '第 1200 步（学会风格）', loss: L, txt: sampleFromModel(model, model.seed, 0.68, 16) };
        var sec = ((performance.now() - trainStartMs) / 1000).toFixed(1);
        pushTerm('<span class="ok">[step 1200] loss=' + L.toFixed(2) + ' | ✅ 训练完成（耗时 ' + sec + 's），权重已载入试玩区！</span>');
        activeCodeLine = 5;
      }
      renderTrainUI();
      if (stepNo < MAX_STEPS) raf = requestAnimationFrame(tick);
      else {
        running = false;
        ui.startBtn.textContent = '↺ 重新训练';
        syncUserModel(L);
        if (ui.playOut) ui.playOut.textContent = sampleFromModel(model, ui.playSeed.value || model.seed, +ui.playTemp.value, 18);
        if (window.L01SFX) window.L01SFX.trainDone();
        logDsh('T7_TRAIN_LM', 'student:train_complete', { corpus: model.name, knobs: model.knobs, lossBefore: um.lossBefore, lossAfter: um.lossAfter });
      }
    }

    function updatePowerCards() {
      if (!ui.pwKnobs) return;
      var info = analyzeText(curText);
      var k = (model ? model.knobs : info.knobs);
      ui.pwKnobs.textContent = k.toLocaleString() + ' 颗';
      ui.pwChars.textContent = info.chars + ' 字（' + info.tokCount + ' 词元）';
    }

    makeSubPages(w, [
      {
        label: '① 准备语料',
        build: function (p, goSub) {
          var box = put(p, '<div class="fig two">' +
            '<div class="fpanel" style="display:flex;flex-direction:column;gap:10px">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">' +
            '<p class="flabel" style="margin:0">选择预设剧本，或直接改写 / 粘贴你自己的文字</p>' +
            '<label class="fbtn ghost" style="padding:7px 12px;font-size:12.5px;cursor:pointer">📂 导入 .txt 文件<input type="file" accept=".txt,.md" class="txt-file" style="display:none"></label></div>' +
            '<div class="fbtns">' + Object.keys(CORPORA).map(function (k) {
              return '<button type="button" class="fbtn ghost' + (k === curKey ? ' on' : '') + '" data-c="' + k + '">' + CORPORA[k].name + '</button>';
            }).join('') + '</div>' +
            '<textarea class="corpus-ta" aria-label="训练语料内容"></textarea></div>' +
            '<div class="fpanel fside">' +
            '<p class="flabel">原料体检（切词后自动估算模型规模）</p>' +
            '<div class="fout mono raw-stat" style="font-size:15.5px;line-height:1.85;min-height:4.8em"></div>' +
            '<div class="def-box">训练本质：<b>盖住下一词 → 猜 → 算扣分 → 拧旋钮</b>，不断重复。</div>' +
            '<button type="button" class="fbtn" data-subnext="1">下一步：透视训练过程 →</button></div></div>');
          var ta = $(box, '.corpus-ta'), stat = $(box, '.raw-stat'), fileIn = $(box, '.txt-file');
          ta.value = curText;
          function refreshStat() {
            curText = ta.value;
            var info = analyzeText(curText);
            stat.innerHTML = '原始字数：<b>' + info.chars + '</b> 字<br>' +
              '切分词元：<b>' + info.tokCount + '</b> 块（词表 ' + info.V + ' 种）<br>' +
              '将建旋钮：<b style="color:var(--warm)">' + info.knobs.toLocaleString() + '</b> 颗';
            updatePowerCards();
          }
          ta.addEventListener('input', function () {
            curName = '自定义语料';
            curSeed = ta.value.trim().slice(0, 3) || '雨夜';
            [].forEach.call(box.querySelectorAll('[data-c]'), function (x) { x.classList.remove('on'); });
            refreshStat();
          });
          fileIn.addEventListener('change', function (e) {
            var fl = e.target.files && e.target.files[0]; if (!fl) return;
            var rd = new FileReader();
            rd.onload = function () {
              ta.value = String(rd.result || '').slice(0, 1500);
              curName = fl.name.replace(/\.[^.]+$/, '').slice(0, 10) || '导入语料';
              curSeed = ta.value.trim().slice(0, 3) || '开始';
              [].forEach.call(box.querySelectorAll('[data-c]'), function (x) { x.classList.remove('on'); });
              refreshStat();
            };
            rd.readAsText(fl, 'utf-8');
          });
          box.addEventListener('click', function (e) {
            var b = e.target.closest('button'); if (!b) return;
            if (b.dataset.c) {
              curKey = b.dataset.c; curName = CORPORA[curKey].name;
              curText = CORPORA[curKey].text; curSeed = CORPORA[curKey].seed;
              ta.value = curText;
              [].forEach.call(box.querySelectorAll('[data-c]'), function (x) { x.classList.toggle('on', x.dataset.c === curKey); });
              refreshStat();
            } else if (b.dataset.subnext) {
              if (prepareModel()) goSub(1);
            }
          });
          refreshStat();
        }
      },
      {
        label: '② 透视训练与试玩',
        onShow: function () { if (!model || model.raw !== curText.replace(/\s+/g, ' ').trim().slice(0, 1500)) prepareModel(); },
        build: function (p, goSub) {
          var heatHtml = '';
          for (var i = 0; i < 32; i++) heatHtml += '<div class="heat-cell"></div>';
          var box = put(p, '<div class="fig two">' +
            '<div class="fpanel" style="display:flex;flex-direction:column;gap:9px">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">' +
            '<div class="vswitch"><button type="button" class="on" data-view="visual">🎛 图表与旋钮</button><button type="button" data-view="code">&lt;/&gt; 代码与终端运行</button></div>' +
            '<span class="ftag warm tr-meta">准备就绪</span></div>' +
            '<div class="scan-line"></div>' +
            '<div class="view-visual">' +
            '<div style="display:grid;grid-template-columns:1.35fr 1fr;gap:12px;align-items:center">' +
            '<svg class="tr-svg" viewBox="0 0 480 132" role="img" aria-label="实时训练损失曲线"></svg>' +
            '<div><p class="flabel" style="margin:0 0 6px">神经网络旋钮实时转动（抽样 32 颗）</p><div class="heat-grid">' + heatHtml + '</div></div></div>' +
            '<div class="train-log"></div></div>' +
            '<div class="view-code code-panel" hidden>' +
            '<div class="code-box" aria-label="实时训练循环代码"></div>' +
            '<div style="display:flex;justify-content:space-between;align-items:center"><p class="flabel" style="margin:0">实时运行终端（Console Output）</p><a href="L01-%E5%BE%AE%E6%A8%A1%E5%9E%8B%E8%AE%AD%E7%BB%83%E5%B7%A5%E5%9D%8A.html" target="_blank" style="font-size:12px;color:var(--warm);text-decoration:none">↗ 打开进阶版真实 Transformer 工坊</a></div>' +
            '<div class="term-box" aria-live="polite"></div></div></div>' +
            '<div class="fpanel fside" style="gap:9px">' +
            '<div style="display:flex;align-items:baseline;justify-content:space-between"><p class="flabel" style="margin:0">当前损失 L</p><div class="fbig tr-loss" style="font-size:32px">—</div></div>' +
            '<div class="fbtns"><button type="button" class="fbtn" data-a="start">▶ 开始训练</button>' +
            '<button type="button" class="fbtn ghost" data-a="step">单步透视</button>' +
            '<button type="button" class="fbtn ghost" data-a="reset">重置</button></div>' +
            '<div style="border-top:1px solid rgba(255,255,255,.1);padding-top:9px;display:flex;flex-direction:column;gap:7px">' +
            '<p class="flabel" style="margin:0">当场试玩你训出的模型</p>' +
            '<div style="display:flex;gap:6px"><input class="finput play-seed" style="padding:7px 10px;font-size:14px" value="' + esc(curSeed) + '" placeholder="输入开头词">' +
            '<button type="button" class="fbtn green" data-a="play" style="padding:8px 12px">生成一句</button></div>' +
            '<div style="display:flex;align-items:center;gap:8px"><span class="fnote" style="white-space:nowrap">温度 <b class="t-val" style="color:var(--warm)">0.7</b></span><input class="play-temp" type="range" min="0.4" max="1.6" step="0.1" value="0.7" aria-label="试玩温度"></div>' +
            '<div class="fout play-out" style="font-size:15px;min-height:2.8em;background:#090c14;border:1px solid rgba(255,255,255,.1);border-radius:10px;padding:8px 10px"></div></div>' +
            '</div></div>');

          ui.svg = $(box, '.tr-svg');
          ui.scan = $(box, '.scan-line');
          ui.log = $(box, '.train-log');
          ui.meta = $(box, '.tr-meta');
          ui.loss = $(box, '.tr-loss');
          ui.startBtn = $(box, '[data-a="start"]');
          ui.playSeed = $(box, '.play-seed');
          ui.playTemp = $(box, '.play-temp');
          ui.playOut = $(box, '.play-out');
          ui.heatCells = box.querySelectorAll('.heat-cell');
          ui.codeBox = $(box, '.code-box');
          ui.termBox = $(box, '.term-box');

          ui.playTemp.addEventListener('input', function () { $(box, '.t-val').textContent = (+ui.playTemp.value).toFixed(1); });
          box.addEventListener('click', function (e) {
            var b = e.target.closest('button'); if (!b) return;
            if (b.dataset.view) {
              var isCode = b.dataset.view === 'code';
              [].forEach.call(box.querySelectorAll('[data-view]'), function (x) { x.classList.toggle('on', x.dataset.view === b.dataset.view); });
              $(box, '.view-visual').hidden = isCode;
              $(box, '.view-code').hidden = !isCode;
              renderTrainUI();
              return;
            }
            var act = b.dataset.a;
            if (act === 'start') {
              if (running) { running = false; cancelAnimationFrame(raf); ui.startBtn.textContent = '▶ 继续训练'; pushTerm('<span class="dim">⏸ 已暂停于第 ' + stepNo + ' 步</span>'); renderTrainUI(); return; }
              if (!model || stepNo >= MAX_STEPS) { if (!prepareModel()) return; }
              running = true; ui.startBtn.textContent = '⏸ 暂停训练'; tick();
            } else if (act === 'step') {
              running = false; cancelAnimationFrame(raf);
              if (!model) { if (!prepareModel()) return; }
              if (stepNo >= MAX_STEPS) { if (!prepareModel()) return; }
              var L = trainSteps(model, 1, 0.62); stepNo += 1; hist.push(L);
              activeCodeLine = ((stepNo - 1) % 5) + 1;
              if (!snaps[0]) snaps[0] = { tag: '第 0 步（乱码期）', loss: L, txt: sampleFromModel(model, model.seed, 1.0, 14) };
              if (lastSample) pushTerm('[单步 ' + String(stepNo).padStart(4, ' ') + '] loss=' + L.toFixed(2) + ' | 「' + esc(lastSample.c2) + '」「' + esc(lastSample.c1) + '」→「' + esc(lastSample.tgt) + '」 (p=' + Math.round(lastSample.prob * 100) + '%) | 已更新旋钮');
              ui.loss.textContent = L.toFixed(2);
              ui.startBtn.textContent = '▶ 继续训练';
              syncUserModel(L);
              renderTrainUI();
            } else if (act === 'reset') {
              prepareModel();
            } else if (act === 'play') {
              if (!model) { if (!prepareModel()) return; }
              var gen = sampleFromModel(model, ui.playSeed.value || model.seed, +ui.playTemp.value, 18);
              ui.playOut.textContent = gen;
              pushTerm('<span class="dim">&gt; 试玩生成(T=' + (+ui.playTemp.value).toFixed(1) + ')：' + esc(gen) + '</span>');
              renderTrainUI();
            } else if (b.dataset.subnext) {
              updatePowerCards(); goSub(2);
            }
          });
          prepareModel();
        }
      },
      {
        label: '③ 算力大对比',
        onShow: updatePowerCards,
        build: function (p) {
          var box = put(p, '<div class="fig" style="gap:14px">' +
            '<div class="power-grid">' +
            '<div class="power-card" style="--c:#ffc46b"><small>① 参数旋钮数量</small><b class="pw-knobs">—</b><div class="vs">前沿旗舰大模型：<b>几千亿颗</b><br>差距超过 <b>1,000 万倍</b></div></div>' +
            '<div class="power-card" style="--c:#8fb0ff"><small>② 训练语料规模</small><b class="pw-chars">—</b><div class="vs">前沿旗舰大模型：<b>数万亿词元</b><br>相当于人类几千年的公开藏书</div></div>' +
            '<div class="power-card" style="--c:#3fe0a0"><small>③ 算力与电力消耗</small><b>1 台电脑 · 约 3 秒</b><div class="vs">前沿旗舰大模型：<b>数万块顶级 GPU</b><br>昼夜运转数月，耗电堪比一座城市</div></div>' +
            '</div>' +
            '<div class="def-box" style="font-size:15px;padding:13px 16px">' +
            '<b>发现问题了吗？</b> 迷你模型只看前 2 个词，写长了就忘开头。<br>' +
            '真正的大模型靠 <b>③ 加工车间（Transformer）</b> 纵观全文——下一站拆开它！' +
            '</div></div>');
          ui.pwKnobs = $(box, '.pw-knobs');
          ui.pwChars = $(box, '.pw-chars');
          updatePowerCards();
        }
      }
    ]);
  };

  /* 13 加工车间核心：注意力机制 → 多头并行视角 → Transformer 多层积木 */
  F[13] = function (w) {
    var person = 0, mood = 0;
    var PEOPLE = ['摄影师', '导演'];
    var PLACES = [
      { adj: '漆黑的', place: '房间', tone: '暗光 · 悬疑紧张', next: ['打开了手电筒', '调高了相机感光度', '屏住了呼吸'] },
      { adj: '明亮的', place: '片场', tone: '明快 · 轻松开拍', next: ['笑着喊了一声开机', '抬手比划着机位', '向剧组挥了挥手'] }
    ];
    var redrawTab1 = function () {}, redrawTab2 = function () {}, redrawTab3 = function () {};
    function tokens() {
      var pl = PLACES[mood];
      return [PEOPLE[person], '走进', pl.adj, pl.place, '，', '他'];
    }
    function syncAll() { redrawTab1(); redrawTab2(); redrawTab3(); }

    makeSubPages(w, [
      /* 页 1：自注意力 — 直接点词看连线权重 + 切换前文看「他」的向量变化 */
      {
        label: '① 自注意力',
        onShow: function () { redrawTab1(); },
        build: function (p, goSub) {
          var focusIdx = 5; // 默认聚焦句尾「他」
          var WEIGHTS = {
            0: { 0: 100 },
            1: { 0: 68, 1: 32 },
            2: { 1: 35, 2: 65 },
            3: { 2: 56, 1: 28, 0: 16 },
            4: { 3: 50, 1: 30, 0: 20 },
            5: { 0: 56, 2: 24, 3: 12, 1: 8 }
          };
          var BASE_VEC = [0.45, 0.30, 0.55, 0.25, 0.50, 0.35, 0.40, 0.30, 0.48, 0.32];
          var f = put(p, '<div class="fig two">' +
            '<div class="fpanel tf-stage">' +
              '<div>' +
                '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px">' +
                  '<span class="flabel" style="margin:0">点击任意词元，看它如何给前文分配注意力权重</span>' +
                  '<span class="ftag warm tf-focus-tag">当前聚焦：「他」</span>' +
                '</div>' +
                '<svg class="tf-arcs" viewBox="0 0 660 104" role="img" aria-label="词元注意力权重连线"></svg>' +
                '<div class="tf-tok-row"></div>' +
              '</div>' +
              '<div class="tf-vec-cmp">' +
                '<div class="tf-vec-box"><small>原始查表向量（不管前文怎么换，都一样）</small><div class="tf-bars tf-v-raw"></div></div>' +
                '<div class="tf-arrow-badge">+ 注意力融合 →</div>' +
                '<div class="tf-vec-box"><small class="tf-v-new-lbl">融合上下文后的新表示</small><div class="tf-bars tf-v-new"></div></div>' +
              '</div>' +
              '<div class="tf-next-hint"></div>' +
            '</div>' +
            '<div class="fpanel fside" style="gap:11px">' +
              '<div class="def-box"><b>自注意力</b>：每个词回头给前文打分，把最相关的线索融进自己。</div>' +
              '<div>' +
                '<p class="flabel">切换前文人物（看连线与表示变化）</p>' +
                '<div class="fbtns"><button type="button" class="fbtn ghost" data-per="0">摄影师</button><button type="button" class="fbtn ghost" data-per="1">导演</button></div>' +
              '</div>' +
              '<div>' +
                '<p class="flabel">切换场景氛围</p>' +
                '<div class="fbtns"><button type="button" class="fbtn ghost" data-md="0">漆黑的房间</button><button type="button" class="fbtn ghost" data-md="1">明亮的片场</button></div>' +
              '</div>' +
              
              
            '</div></div>');

          function colFor(idx, isMain) {
            if (isMain || idx === 0) return '#ffc46b';
            if (idx === 1) return '#80a7ff';
            return '#3fe0a0';
          }
          function draw() {
            var toks = tokens(), pl = PLACES[mood], wMap = WEIGHTS[focusIdx] || {};
            var xs = [55, 165, 275, 385, 495, 605];
            var svg = '<defs><filter id="tfg"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>';
            var fx = xs[focusIdx];
            Object.keys(wMap).forEach(function (k) {
              var i = +k, pct = wMap[k];
              if (i === focusIdx) return;
              var tx = xs[i], span = Math.abs(fx - tx);
              var h = Math.min(82, 26 + span * 0.13);
              var cy = 100 - h;
              var mx = (fx + tx) / 2;
              var col = colFor(i, pct >= 45);
              var sw = Math.max(1.8, (pct / 100) * 6.5);
              svg += '<path d="M ' + fx + ' 98 Q ' + mx + ' ' + cy + ' ' + tx + ' 98" fill="none" stroke="' + col + '" stroke-width="' + sw.toFixed(1) + '" stroke-linecap="round" opacity="' + (0.35 + pct / 130).toFixed(2) + '" filter="url(#tfg)"/>';
              var ly = 100 - h * 0.56;
              svg += '<rect x="' + (mx - 22) + '" y="' + (ly - 11) + '" width="44" height="20" rx="10" fill="#0d1220" stroke="' + col + '" stroke-width="1.2"/>' +
                '<text class="mono" x="' + mx + '" y="' + (ly + 3) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + col + '">' + pct + '%</text>';
            });
            if (focusIdx === 0) {
              svg += '<text x="330" y="56" text-anchor="middle" font-size="14" fill="#9097ad">「' + toks[0] + '」在句首，前面没有词元可看，保持自身初始表示</text>';
            }
            $(f, '.tf-arcs').innerHTML = svg;

            $(f, '.tf-tok-row').innerHTML = toks.map(function (t, i) {
              var pct = wMap[i] || 0;
              var cls = 'tf-tok' + (i === focusIdx ? ' focus' : (pct >= 40 ? ' hit-w' : (pct >= 15 ? ' hit-g' : (pct > 0 ? ' hit-b' : ''))));
              var sub = i === focusIdx ? '当前词' : (pct > 0 ? ('权重 ' + pct + '%') : (i > focusIdx ? '后文(不可见)' : '—'));
              return '<button type="button" class="' + cls + '" data-ti="' + i + '"><span>' + t + '</span><small>' + sub + '</small></button>';
            }).join('');

            $(f, '.tf-focus-tag').textContent = '当前聚焦：「' + toks[focusIdx] + '」';

            $(f, '.tf-v-raw').innerHTML = BASE_VEC.map(function (v) {
              return '<i style="background:#80a7ff;opacity:' + v.toFixed(2) + '"></i>';
            }).join('');
            $(f, '.tf-v-new-lbl').textContent = '融合前文后的「' + toks[focusIdx] + '」（前文一换，这排数字就变）';
            $(f, '.tf-v-new').innerHTML = BASE_VEC.map(function (v, j) {
              var shift = (person * 3 + mood * 5 + focusIdx * 2 + j) % 3;
              var cols = ['#ffc46b', '#80a7ff', '#3fe0a0'];
              var op = Math.min(0.98, 0.35 + ((j * 7 + person * 11 + mood * 13 + focusIdx * 5) % 10) / 15);
              return '<i style="background:' + cols[shift] + ';opacity:' + op.toFixed(2) + '"></i>';
            }).join('');

            if (focusIdx === 5) {
              $(f, '.tf-next-hint').innerHTML = '「他」融合了 <b>' + PEOPLE[person] + '(56%)</b> + <b>' + pl.adj + pl.place + '(36%)</b> → 句尾接着写，更可能出现：<b>' + pl.next.join(' / ') + '</b>';
            } else if (focusIdx === 3) {
              $(f, '.tf-next-hint').innerHTML = '「' + pl.place + '」重点关注修饰词 <b>' + pl.adj + '(56%)</b> 与动作 <b>走进(28%)</b>，知道这是一个「' + pl.tone + '」的空间。';
            } else {
              $(f, '.tf-next-hint').innerHTML = '生成式大模型采用<b>因果注意力</b>：每个词只能回头看前面的词，不能偷看后面的词。';
            }

            [].forEach.call(f.querySelectorAll('[data-per]'), function (b) { b.classList.toggle('on', +b.dataset.per === person); });
            [].forEach.call(f.querySelectorAll('[data-md]'), function (b) { b.classList.toggle('on', +b.dataset.md === mood); });
          }

          f.addEventListener('click', function (e) {
            var b = e.target.closest('button'); if (!b) return;
            if (b.dataset.ti != null) { focusIdx = +b.dataset.ti; draw(); }
            else if (b.dataset.per != null) { person = +b.dataset.per; syncAll(); }
            else if (b.dataset.md != null) { mood = +b.dataset.md; syncAll(); }
            else if (b.dataset.goNext != null) goSub(+b.dataset.goNext);
          });
          redrawTab1 = draw;
          draw();
        }
      },

      /* 页 2：多头注意力 — 多轨并行视角，直接点击切换单头 / 全部并行 */
      {
        label: '② 多头注意力',
        onShow: function () { redrawTab2(); },
        build: function (p, goSub) {
          var activeHead = -1; // -1 全部并行 | 0 | 1 | 2
          var f = put(p, '<div class="fig two">' +
            '<div class="fpanel tf-stage">' +
              '<div>' +
                '<p class="flabel" style="margin-bottom:8px">同一句前文里，「他」同时开启 3 组注意力头：</p>' +
                '<div class="tf-tok-row tf-m-toks"></div>' +
              '</div>' +
              '<div class="tf-heads"></div>' +
              '<div class="tf-merge">' +
                '<span><b>3 份子向量拼回 4096 维</b> + 线性融合 → 得到「他」的新表示</span>' +
                '<div class="tf-merge-strip"><i style="background:#ffc46b"></i><i style="background:#80a7ff"></i><i style="background:#3fe0a0"></i></div>' +
              '</div>' +
            '</div>' +
            '<div class="fpanel fside" style="gap:11px">' +
              '<div class="def-box"><b>维度切分，各算各的</b>：把 4096 维切给多个头（如 32 头×128 维），各自抓不同关系，最后再拼回 4096 维。</div>' +
              '<div>' +
                '<p class="flabel">切换查看单个头 / 全部并行</p>' +
                '<div class="fbtns">' +
                  '<button type="button" class="fbtn ghost on" data-hd="-1">全部并行 (3 头)</button>' +
                  '<button type="button" class="fbtn ghost" data-hd="0">Head 1 · 人物</button>' +
                  '<button type="button" class="fbtn ghost" data-hd="1">Head 2 · 动作</button>' +
                  '<button type="button" class="fbtn ghost" data-hd="2">Head 3 · 环境</button>' +
                '</div>' +
              '</div>' +
              '<p class="fnote">真实模型的注意力头由训练自动分工。</p>' +
              
            '</div></div>');

          function draw() {
            var toks = tokens(), pl = PLACES[mood];
            var heads = [
              { id: 0, title: 'Head 1 · 人物视角', sub: '找「他」指代谁', targetIdx: [0], pct: 78, col: '#ffc46b', hitCls: 'hit-w', clue: '主语 = ' + PEOPLE[person] },
              { id: 1, title: 'Head 2 · 动作视角', sub: '找刚刚发生了什么', targetIdx: [1], pct: 72, col: '#80a7ff', hitCls: 'hit-b', clue: '动作 = 走进空间' },
              { id: 2, title: 'Head 3 · 环境视角', sub: '找光线与情绪基调', targetIdx: [2, 3], pct: 86, col: '#3fe0a0', hitCls: 'hit-g', clue: pl.tone }
            ];
            $(f, '.tf-m-toks').innerHTML = toks.map(function (t, i) {
              var cls = 'tf-tok', sub = '';
              if (i === 5) { cls += ' focus'; sub = '查询中心'; }
              else {
                heads.forEach(function (hd) {
                  if ((activeHead < 0 || activeHead === hd.id) && hd.targetIdx.indexOf(i) >= 0) {
                    cls += ' ' + hd.hitCls;
                    sub = 'Head ' + (hd.id + 1);
                  }
                });
              }
              return '<div class="' + cls + '" style="cursor:default"><span>' + t + '</span><small>' + (sub || '—') + '</small></div>';
            }).join('');

            $(f, '.tf-heads').innerHTML = heads.map(function (hd) {
              var isOn = activeHead === hd.id, isDim = activeHead >= 0 && !isOn;
              return '<button type="button" class="tf-head-row' + (isOn ? ' on' : '') + (isDim ? ' dim' : '') + '" data-hd="' + hd.id + '" style="border-color:' + (isOn ? hd.col : '') + '">' +
                '<div class="tf-head-name"><b style="color:' + hd.col + '">' + hd.title + '</b><small>' + hd.sub + '</small></div>' +
                '<div class="tf-head-bar"><div class="tf-head-track"><i style="width:' + hd.pct + '%;background:' + hd.col + '"></i></div><span class="mono" style="font-size:12px;color:' + hd.col + '">' + hd.pct + '%</span></div>' +
                '<div class="tf-head-clue">' + hd.clue + '</div>' +
              '</button>';
            }).join('');

            [].forEach.call(f.querySelectorAll('.fside [data-hd]'), function (b) {
              b.classList.toggle('on', +b.dataset.hd === activeHead);
            });
          }

          f.addEventListener('click', function (e) {
            var b = e.target.closest('button'); if (!b) return;
            if (b.dataset.hd != null) {
              var next = +b.dataset.hd;
              activeHead = (b.classList.contains('tf-head-row') && activeHead === next) ? -1 : next;
              draw();
            } else if (b.dataset.goNext != null) {
              goSub(+b.dataset.goNext);
            }
          });
          redrawTab2 = draw;
          draw();
        }
      },

      /* 页 3：Transformer 多层堆叠 — 可点击的 4 层大楼 + 右侧单层内部积木解剖 */
      {
        label: '③ Transformer 积木',
        onShow: function () { redrawTab3(); },
        build: function (p) {
          var layerIdx = 0; // 0..3 -> 第 1..4 层
          var f = put(p, '<div class="fig two">' +
            '<div class="fpanel tf-stage">' +
              '<div class="tf-arch">' +
                '<div class="tf-tower">' +
                  '<div class="tf-cap top">↑ 输出句尾表示 → ④ 出货车间预测下一词</div>' +
                  '<div class="tf-tower-list" style="display:flex;flex-direction:column-reverse;gap:7px"></div>' +
                  '<div class="tf-cap">↑ 输入：② 编码车间查表得到的初始词向量</div>' +
                '</div>' +
                '<div class="tf-detail"></div>' +
              '</div>' +
            '</div>' +
            '<div class="fpanel fside" style="gap:11px">' +
              '<div class="tf-trivia">' +
                '<img src="assets/L01-optimus-prime.jpg" alt="变形金刚擎天柱，同名趣味联想">' +
                '<div><b>Transformer（同名趣味联想）</b><span>把「多头注意力 + 前馈网络」这套积木向上堆叠 32～100+ 层，就是大模型的核心骨架。</span></div>' +
              '</div>' +
              '<div class="def-box"><b>逐层提炼</b>：每层接着上一层继续加工，顶层句尾送去预测下一词。</div>' +
              '<div class="fbtns">' +
                '<button type="button" class="fbtn" data-a="next">▶ 进入第 2 层</button>' +
              '</div>' +
              '<p class="fnote"><a href="https://poloclub.github.io/transformer-explainer/" target="_blank" rel="noopener noreferrer" style="color:#8fb0ff;text-underline-offset:3px">拓展：在真实 GPT-2 里看 Transformer ↗</a></p>' +
              
            '</div></div>');

          function draw() {
            var pl = PLACES[mood], who = PEOPLE[person];
            var layers = [
              { n: 1, tag: '局部搭配', attn: '发现「' + pl.adj + '」修饰「' + pl.place + '」，「' + who + '」发出「走进」动作。', ffn: '整理基本词组边界，更新每个位置的初步特征。', state: '已识别局部词组结构' },
              { n: 2, tag: '指代对齐', attn: '把句尾的「他」跨词连接回句首的「' + who + '」。', ffn: '把「' + who + '」的职业与习惯特征写入「他」的向量。', state: '已明确「他 = ' + who + '」' },
              { n: 3, tag: '氛围融合', attn: '同时把「' + pl.adj + pl.place + '」的光线与情绪融进「他」。', ffn: '综合人物身份与环境氛围，收束剧情走向。', state: '已融合「' + pl.tone + '」画面感' },
              { n: 4, tag: '准备预测', attn: '汇总整句所有关键线索到最后一个词元「他」上。', ffn: '输出最终句尾表示，送往 ④ 出货车间打分抽词。', state: '高概率预测下一词：' + pl.next[0] }
            ];
            var cur = layers[layerIdx];

            $(f, '.tf-tower-list').innerHTML = layers.map(function (ly, idx) {
              return '<button type="button" class="tf-blk-btn' + (idx === layerIdx ? ' on' : '') + '" data-ly="' + idx + '">' +
                '<b>第 ' + ly.n + ' 层 Block</b><small>' + ly.tag + '</small></button>';
            }).join('');

            function mkBars(n, pal, seed) {
              var out = '';
              for (var k = 0; k < n; k++) {
                var c = pal[(k + seed) % pal.length];
                var op = (0.42 + ((k * 7 + seed * 5 + person * 3 + mood * 4) % 6) * 0.1).toFixed(2);
                out += '<i style="background:' + c + ';opacity:' + op + '"></i>';
              }
              return out;
            }
            var inLbl = layerIdx === 0 ? '输入：初始 4096 维向量' : ('输入：第 ' + layerIdx + ' 层输出的 4096 维向量');
            var outLbl = layerIdx === 3 ? '输出：最终 4096 维 → 送 ④ 出货车间' : ('输出：新 4096 维 → 送第 ' + (cur.n + 1) + ' 层');
            $(f, '.tf-detail').innerHTML =
              '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px">' +
                '<b style="font-size:15.5px;color:var(--warm)">第 ' + cur.n + ' 层内部 · 向量怎么变新？</b>' +
                '<span class="ftag warm">第 ' + cur.n + ' / 4 层</span>' +
              '</div>' +
              '<div class="tf-pipe-row">' +
                '<div class="tf-pipe-head"><b>' + inLbl + '</b><small>4096 维</small></div>' +
                '<div class="tf-vec12">' + mkBars(12, ['#80a7ff', '#6c8ee6', '#9ab8ff'], layerIdx) + '</div>' +
              '</div>' +
              '<div class="tf-conn">↓ 切分给多个头，各自算注意力（图示 3 份，真实常为 32 头×128 维）</div>' +
              '<div class="tf-split3">' +
                '<div class="tf-slice" style="--c:#ffc46b"><span>Head 1<em>人物</em></span><div class="tf-vec4">' + mkBars(4, ['#ffc46b'], layerIdx + 1) + '</div></div>' +
                '<div class="tf-slice" style="--c:#80a7ff"><span>Head 2<em>动作</em></span><div class="tf-vec4">' + mkBars(4, ['#80a7ff'], layerIdx + 2) + '</div></div>' +
                '<div class="tf-slice" style="--c:#3fe0a0"><span>Head 3<em>环境</em></span><div class="tf-vec4">' + mkBars(4, ['#3fe0a0'], layerIdx + 3) + '</div></div>' +
              '</div>' +
              '<div class="tf-plus-bar">' +
                '<span>↓ 拼回 4096 维 + 混匀</span>' +
                '<span class="tf-plus-pill">+ 加上原向量（残差）</span>' +
                '<span class="tf-plus-pill">→ FFN 提炼</span>' +
              '</div>' +
              '<div class="tf-pipe-row" style="border-color:rgba(63,224,160,.35)">' +
                '<div class="tf-pipe-head"><b style="color:var(--g)">' + outLbl + '</b><small style="color:var(--g)">' + cur.state + '</small></div>' +
                '<div class="tf-vec12">' + mkBars(12, ['#ffc46b', '#80a7ff', '#3fe0a0'], layerIdx + 4) + '</div>' +
              '</div>';

            var nextBtn = $(f, '[data-a="next"]');
            nextBtn.textContent = layerIdx < 3 ? ('▶ 进入第 ' + (layerIdx + 2) + ' 层') : '↻ 回到第 1 层重看';
          }

          f.addEventListener('click', function (e) {
            var b = e.target.closest('button'); if (!b) return;
            if (b.dataset.ly != null) { layerIdx = +b.dataset.ly; draw(); }
            else if (b.dataset.a === 'next') { layerIdx = (layerIdx + 1) % 4; draw(); }
            else if (b.dataset.a === 'reset') { layerIdx = 0; draw(); }
          });
          redrawTab3 = draw;
          draw();
        }
      }
    ]);
  };

  /* 14 培训楼：微调动画演示与幻觉（《星港 2099》） */
  F[14] = function (w) {
    makeSubPages(w, [
      {label:'① 后训练三步',build:function(p,goSub){
        var f=put(p, '<div class="fig" style="gap:16px"><div class="stage3">' +
          '<div class="fpanel" style="--c:#ffc46b"><span class="snum">已有基础</span><b>预训练</b><p class="fnote">从大量数据中学习语言规律与知识。</p><span class="ftag warm">先学会预测</span></div>' +
          '<div class="fpanel" style="--c:#8fb0ff"><span class="snum">后训练的一种方法</span><b>示范微调</b><p class="fnote">用好的问答示范继续训练，学习按指令回应。</p><span class="ftag">更新参与训练的参数</span></div>' +
          '<div class="fpanel" style="--c:#3fe0a0"><span class="snum">还可以继续</span><b>反馈与奖励</b><p class="fnote">根据回答质量的反馈，继续改进模型行为。</p><span class="ftag ok">依然需要评测与核查</span></div></div>' +
          '<p class="fnote">微调会更新参数；把资料放进提示词，只改变本次输入。</p></div>');
        f.addEventListener('click',function(e){if(e.target.closest('[data-a="facts"]'))goSub(1);});
      }},
      {label:'② 补资料与防幻觉',build:function(w){
    var kb = [
      { keys: ['导演', '是谁'], q: '《星港 2099》的导演是谁？', a: '林夏，该片讲述轨道空间站修复旧胶片的故事。' },
      { keys: ['几节课', '多少课'], q: '未来导演计划一共有几节课？', a: '一共 12 节课，分三幕完成一部原创 AI 短片。' }
    ];
    function hallu(q) {
      if (q.indexOf('配乐') >= 0 || q.indexOf('音乐') >= 0) return '由日本作曲家小林彻于 2098 年创作，融合了弦乐与电子合成器。';
      if (q.indexOf('票房') >= 0 || q.indexOf('奖') >= 0) return '该片入选 2099 年戛纳特别展映单元，获得最佳视觉叙事奖。';
      return '根据档案记录，该设定由摄影指导陈默在筹备期完成，并收录于原版分镜册中。';
    }
    function esc(s) { return String(s).replace(/[&<>"]/g,function(c){return ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c];}); }
    var f = put(w, '<div class="fig"><div class="qa-box">' +
      '<div class="fpanel" style="display:flex;flex-direction:column;gap:10px">' +
      '<div class="fbtns"><button type="button" class="fbtn ghost" data-q="《星港 2099》的导演是谁？">① 问资料里有的</button>' +
      '<button type="button" class="fbtn ghost" data-q="《星港 2099》的配乐是谁创作的？">② 问资料里没有的</button></div>' +
      '<div class="qa-feed"></div>' +
      '<div style="display:flex;gap:8px"><input class="finput qa-in" placeholder="输入你想问的问题…"><button type="button" class="fbtn" data-a="ask">提问</button></div></div>' +
      '<div class="fpanel fside" style="gap:9px">' +
      '<div class="def-box"><b>补资料 ≠ 训练</b>：把资料塞进输入，不改模型参数。</div>' +
      '<p class="flabel" style="margin:0">补充资料后，再核对同一个问题</p>' +
      '<input class="finput ft-q" value="《星港 2099》的配乐是谁创作的？">' +
      '<input class="finput ft-a" value="由学生乐队“回声”原创完成。">' +
      '<button type="button" class="fbtn" data-a="tune">加入本次示例的资料</button>' +
      '<div class="ft-bar"><div class="ft-fill"></div></div>' +
      '<p class="fnote tune-msg">先点 ② 看 AI 瞎编，再补资料重问。</p></div></div></div>');

    var feed = $(f, '.qa-feed'), qIn = $(f, '.qa-in'), tuneMsg = $(f, '.tune-msg'), ftFill = $(f, '.ft-fill'), tuneBtn = $(f, '[data-a="tune"]');
    function answer(q) {
      var clean = q.trim(); if (!clean) return;
      var hit = null;
      for (var i = kb.length - 1; i >= 0; i--) if (kb[i].q === clean || (kb[i].keys && kb[i].keys.every(function (k) { return clean.indexOf(k) >= 0; }))) { hit = kb[i]; break; }
      var ok = !!hit, ans = hit ? hit.a : hallu(clean);
      var tag = ok ? '<span class="ftag ok">命中资料</span>' : '<span class="ftag bad">幻觉 · 资料中并无此事实</span>';
      feed.insertAdjacentHTML('beforeend', '<div class="qa-turn"><div class="qa-q">' + esc(clean) + '</div><div class="qa-a ' + (ok ? 'ok' : 'bad') + '">' + tag + '<div style="margin-top:4px">' + esc(ans) + '</div></div></div>');
      feed.scrollTop = feed.scrollHeight;
    }
    f.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.q) answer(b.dataset.q);
      else if (b.dataset.a === 'ask') { answer(qIn.value); qIn.value = ''; }
      else if (b.dataset.a === 'tune') {
        var nq = $(f, '.ft-q').value.trim(), na = $(f, '.ft-a').value.trim(); if (!nq || !na) return;
        kb.push({q:nq,a:na});
        ftFill.style.width='100%';
        tuneMsg.textContent='资料已加入本次示例；请再问同一个问题。模型参数没有更新。';
      }
    });
    qIn.addEventListener('keydown', function (e) { if (e.key === 'Enter') { answer(qIn.value); qIn.value = ''; } });
    answer('《星港 2099》的导演是谁？');
      }}
    ]);
  };

  /* 15 徒弟小厂：拆成 2 页（页 1 大模型三步养成对照工厂地图，页 2 模型蒸馏 + 导演派活测试） */
  F[15] = function (w) {
    function bars(v) {
      return '<div class="mini3">' + ['彩虹', '极光', '裂缝'].map(function (n, i) {
        return '<div><small>' + v[i] + '</small><i style="height:' + (v[i] * 78) + 'px"></i>' + n + '</div>';
      }).join('') + '</div>';
    }
    makeSubPages(w, [
      {
        label: '① 模型养成主线',
        build: function (p, goSub) {
          var box = put(p, '<div class="fig" style="gap:14px">' +
            '<div class="stage3">' +
            '<div class="fpanel" style="--c:#ffc46b"><span class="snum">STEP 01 · 后排研发区</span><b>预训练（建大厂）</b><p class="fnote" style="color:var(--fg)">从大量语料中，反复“盖字猜词→算损失→拧旋钮”，学会语言与世界常识。</p><span class="ftag warm" style="align-self:flex-start;margin-top:auto">规模与成本因模型而异</span></div>' +
            '<div class="fpanel" style="--c:#8fb0ff"><span class="snum">STEP 02 · 培训楼</span><b>后训练（岗前培训）</b><p class="fnote" style="color:var(--fg)">通过示范微调、反馈与奖励等训练，改进指令遵循和回答质量。</p><span class="ftag ok" style="align-self:flex-start;margin-top:auto">继续训练模型参数</span></div>' +
            '<div class="fpanel" style="--c:#a88cff"><span class="snum">STEP 03 · 上线前后</span><b>评测与部署</b><p class="fnote" style="color:var(--fg)">检查新题表现与使用边界，再部署服务；上线后持续评估。</p><span class="ftag warm" style="align-self:flex-start;margin-top:auto;background:rgba(168,140,255,.18);color:#c3b0ff">根据任务选择模型</span></div>' +
            '</div>' +
            '<p class="fnote">蒸馏是可选方法：用大模型的输出或概率指导小模型。</p></div>');
          box.addEventListener('click', function (e) { if (e.target.closest('[data-subnext]')) goSub(1); });
        }
      },
      {
        label: '② 蒸馏与选型',
        build: function (p) {
          var ROUNDS = [
            { stu: [0.34, 0.33, 0.33], gap: '0.66', msg: '第 0 轮（刚出厂）：同一道题「雨停之后，天边出现___」，师傅给出软概率表 [67%, 24%, 9%]，徒弟还是乱猜 [34%, 33%, 33%]。' },
            { stu: [0.52, 0.29, 0.19], gap: '0.30', msg: '第 1 轮（比对差距 → 拧徒弟旋钮）：徒弟不光背“彩虹”，还学到“极光也合理、裂缝偏科幻”的细腻口味！' },
            { stu: [0.65, 0.25, 0.10], gap: '0.04', msg: '示意最后一轮：这个问题上的概率更接近了。能否做好其他任务，还要用新题评测。' }
          ];
          var TASKS = [
            { title: '构思悬疑短片的核心结局反转', pick: '比较候选模型的创作质量', tag: 'ok', why: '用同一道创作题试写，再比较伏笔与逻辑。' },
            { title: '把 80 条分镜草稿批量整理成表格', pick: '优先试测轻量模型', tag: 'warm', why: '若质量达标，比较速度和成本再决定。' },
            { title: '片场断网时在笔记本上润色台词', pick: '兼容设备的本地模型', tag: 'warm', why: '先确认内存、软件与离线运行条件。' }
          ];
          var rIdx = 0, curT = 0;
          var box = put(p, '<div class="fig two">' +
            '<div class="fpanel" style="display:flex;flex-direction:column;gap:10px">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">' +
            '<p class="flabel" style="margin:0">概率蒸馏的极简示意 · 数值为预设</p>' +
            '<button type="button" class="fbtn" data-a="step" style="padding:7px 14px;font-size:13px">▶ 演示下一轮师徒教学</button></div>' +
            '<div class="dist-stage">' +
            '<div class="dist-box active"><span class="ftag warm" style="align-self:flex-start">师傅 · 旗舰大模型</span><p class="fnote">给出细腻概率表（含备选味道）：</p>' + bars([0.67, 0.24, 0.09]) + '</div>' +
            '<div class="dist-mid"><span>同题作答<br>━━▶</span><span class="ftag" style="background:rgba(168,140,255,.18);color:#c3b0ff">差值总和 <b class="d-gap">0.66</b></span><span>◀━━<br>拧徒弟旋钮</span></div>' +
            '<div class="dist-box stu active"><span class="ftag" style="align-self:flex-start;background:rgba(168,140,255,.18);color:#c3b0ff">徒弟 · 轻量小模型</span><p class="fnote">徒弟当前作答分布：</p><div class="stu-bars"></div></div>' +
            '</div>' +
            '<div class="win-inspect d-msg"></div></div>' +
            '<div class="fpanel fside" style="gap:9px">' +
            '<div class="def-box"><b>选模型看任务</b>：在质量、速度、成本之间找平衡。</div>' +
            '<p class="flabel" style="margin:2px 0 0">导演派活小测试（点击看选型）</p>' +
            '<div class="task-pick">' + TASKS.map(function (t, i) { return '<button type="button"' + (i === 0 ? ' class="on"' : '') + ' data-ti="' + i + '" style="padding:8px 11px;font-size:13px">' + (i + 1) + '. ' + t.title + '</button>'; }).join('') + '</div>' +
            '<div class="def-box tk-ans" style="margin-top:0;font-size:12.5px"></div></div></div>');
          function draw() {
            var rd = ROUNDS[rIdx], it = TASKS[curT];
            $(box, '.stu-bars').innerHTML = bars(rd.stu);
            $(box, '.d-gap').textContent = rd.gap;
            $(box, '.d-msg').innerHTML = rd.msg;
            $(box, '[data-a="step"]').textContent = rIdx < 2 ? '▶ 演示下一轮师徒教学 (' + (rIdx + 1) + '/2)' : '↺ 重置从第 0 轮看';
            [].forEach.call(box.querySelectorAll('[data-ti]'), function (b) { b.classList.toggle('on', +b.dataset.ti === curT); });
            $(box, '.tk-ans').innerHTML = '<span class="ftag ' + it.tag + '">推荐：' + it.pick + '</span> <span style="color:var(--fg)">' + it.why + '</span>';
          }
          box.addEventListener('click', function (e) {
            var b = e.target.closest('button'); if (!b) return;
            if (b.dataset.a === 'step') { rIdx = (rIdx + 1) % ROUNDS.length; draw(); }
            else if (b.dataset.ti != null) { curT = +b.dataset.ti; draw(); }
          });
          draw();
        }
      }
    ]);
  };

  /* 16 发布：迷你模型出品卡（带自定义开头与温度试玩） */
  F[16] = function (w) {
    var um = window.L01_USER_MODEL;
    var f = put(w, '<div class="fig"><div class="mcard">' +
      '<div><p class="flabel">模型出品卡</p><h4 class="mc-title">《雨夜片场》<small>v0.1</small></h4>' +
      '<dl><dt>语料风格</dt><dd class="mc-corp"></dd><dt>参数旋钮</dt><dd class="mc-knobs"></dd><dt>训练变化</dt><dd class="mc-loss"></dd></dl>' +
      '<div class="fpanel" style="margin-top:12px;padding:12px 14px;display:flex;flex-direction:column;gap:8px">' +
      '<p class="flabel" style="margin:0">现场试玩你的迷你模型</p>' +
      '<div style="display:flex;gap:6px"><input class="finput mc-seed" style="padding:7px 10px;font-size:14px" placeholder="输入开头词…"><button type="button" class="fbtn" data-t="0.7" style="padding:8px 12px">试写一句</button></div>' +
      '<div class="fout mc-play" style="font-size:16.5px;min-height:2.4em"></div>' +
      '<div class="fbtns"><button type="button" class="fbtn ghost" data-t="0.45">低温 0.45 稳妥</button><button type="button" class="fbtn ghost" data-t="1.35">高温 1.35 发散</button></div></div></div>' +
      '<div class="fside"><p class="flabel">为你的第一个模型命名</p>' +
      '<input class="finput mc-name" value="《雨夜片场》" placeholder="模型名称">' +
      '<input class="finput mc-slogan" value="擅长写电影开场独白的迷你语言模型" placeholder="一句话介绍">' +
      '<p class="fnote mc-tip"></p>' +
      '<button type="button" class="fbtn green" data-a="pub">发布到班级展厅</button></div></div></div>');
    var seedIn = $(f, '.mc-seed');
    function sync() {
      $(f, '.mc-corp').textContent = um.corpusName;
      $(f, '.mc-knobs').textContent = (um.knobs || 14820).toLocaleString() + ' 颗';
      $(f, '.mc-loss').textContent = '损失 ' + um.lossBefore + ' → ' + um.lossAfter;
      seedIn.value = um.seed || CORPORA[um.corpusKey].seed;
      $(f, '.mc-play').textContent = um.sampleFromWeights(seedIn.value, 0.72, 18);
      $(f, '.mc-tip').textContent = um.trained ? '已载入你的专属参数，改个开头词试试！' : '提示：先去第 10 站训练一次，即可加载你的专属权重。';
    }
    $(f, '.mc-name').addEventListener('input', function (e) { $(f, '.mc-title').innerHTML = (e.target.value || '《未命名》') + '<small>v0.1</small>'; });
    f.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.t) $(f, '.mc-play').textContent = um.sampleFromWeights(seedIn.value || um.seed, +b.dataset.t, 18);
      else if (b.dataset.a === 'pub' && window.DSH_BRIDGE) {
        if (window.L01SFX) window.L01SFX.publish();
        window.DSH_BRIDGE.addPublishedModel({ who: '我的作品', name: $(f, '.mc-name').value || '《雨夜片场》', style: um.corpusName, knobs: (um.knobs || 14820).toLocaleString(), loss: um.lossBefore + ' → ' + um.lossAfter, slogan: $(f, '.mc-slogan').value || '我的第一个语言模型', sample: $(f, '.mc-play').textContent });
        window.DSH_BRIDGE.pushTask('T10_PUBLISH');
      }
    });
    sync();
  };

  /* 17 收束 */
  F[17] = function (w) {
    put(w, '<div class="fig"><div>' +
      '<div class="kw-bar"><span class="flabel" style="margin:0 4px 0 0">今天带走三个答案：</span>' +
      '<span class="kw-pill">怎样生成？</span><span class="kw-pill">怎样学会？</span><span class="kw-pill">为什么还会错？</span></div>' +
      '<div class="why3">' +
      '<div class="fpanel"><b>生成：每轮接一块</b>参考已有文字，预测下一词元，接回句尾再继续。</div>' +
      '<div class="fpanel"><b>训练：根据误差调参数</b>数据提供例子，预测后对答案，逐步更新参数。</div>' +
      '<div class="fpanel"><b>会续写，不等于说得对</b>事实信息要核查；保护隐私，创作中如实说明 AI 使用。</div>' +
      '</div><div class="nextup"><span>下节课 · 摄影基础</span>你来决定画面要表达什么。下节课，用构图、光线与景别讲故事。</div></div></div>');
  };

  window.L01FIGS = F;
})();
