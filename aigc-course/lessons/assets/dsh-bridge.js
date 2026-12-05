/*!
 * dsh-bridge.js — 未来导演计划 · 公共课件桥接库（L01–L12 通用）
 * ------------------------------------------------------------------
 * 任何一节课的 HTML 只要引入本文件，即可获得：
 *   1) 配置驱动的互动点推送：DSH_BRIDGE.launchTask('T1_GUESS')
 *   2) 片场风格的实时大屏：DSH_BRIDGE.openBoard('T1_GUESS')
 *   3) 学生提交：DSH_BRIDGE.submit('T1_GUESS', {choice:'C'})
 *   4) 结课自动停采：收到 session:closed 后广播 window 事件并锁定界面
 *
 * 三种挂载方式（按优先顺序）：
 *   A. 教师大屏：?dsh=https://live.class.xwilludelu.cn&room=719195&key=<管理台密钥>
 *   B. 学生端投稿：?dsh=https://live.class.xwilludelu.cn&room=719195&user=stu01&pw=2026
 *   C. 已登录（同域 sessionStorage）自动复用
 *
 * 设计约束：课件永远不能因为桥接失败而白屏——所有网络异常都被吞掉并退化成本地演示。
 * 依赖：无。兼容 IE11 之后的现代浏览器（使用 fetch/WebSocket/Promise）。
 */
(function (global) {
  'use strict';

  var DEFAULT_SERVER = 'https://live.class.xwilludelu.cn';
  var LS_KEY = 'dsh_bridge_ctx';

  function qs() { try { return new URLSearchParams(global.location.search); } catch (e) { return null; } }
  function nowMs() { return Date.now(); }
  function rid(p) { return (p || 'm') + nowMs().toString(36) + Math.random().toString(36).slice(2, 6); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  var Q = qs() || { get: function () { return null; } };
  var explicitServer = Q.get('dsh') || Q.get('server');
  var SERVER = (explicitServer || DEFAULT_SERVER).replace(/\/$/, '');
  var ROOM = Q.get('room') || '';
  var KEY = Q.get('key') || '';
  var URL_TOK = Q.get('token') || '';
  var URL_ROLE = Q.get('role') || '';
  var ADMIN_TOK = '';
  try { ADMIN_TOK = sessionStorage.getItem('dsh_t_tok') || ''; } catch (e) {}
  var USER = Q.get('user') || Q.get('username') || '';
  var PW = Q.get('pw') || Q.get('password') || '';

  var initTok = URL_TOK || (ROOM && !KEY && !USER ? ADMIN_TOK : '');
  var initRole = KEY ? 'teacher' : (URL_ROLE === 'student' ? 'student' : (initTok ? 'teacher' : (USER ? 'student' : 'none')));
  var S = {
    server: SERVER, room: ROOM, role: initRole,
    token: initTok || null, name: '', lesson: '', courseSessionId: null,
    ws: null, online: false, closed: false, outbox: [],
    manifest: null, tasks: {}, latest: {}, active: {},
    events: {}, listeners: {}, curBoard: null, seq: 0,
    styleInjected: false, panel: null, modal: null, toastEl: null
  };

  /* ---------------- 事件总线 ---------------- */
  function on(name, fn) { (S.listeners[name] = S.listeners[name] || []).push(fn); return function () { off(name, fn); }; }
  function off(name, fn) { S.listeners[name] = (S.listeners[name] || []).filter(function (f) { return f !== fn; }); }
  function emit(name, data) {
    (S.listeners[name] || []).forEach(function (f) { try { f(data); } catch (e) { /* 课件逻辑不得影响桥接 */ } });
    try { global.dispatchEvent(new CustomEvent('dsh:' + name, { detail: data })); } catch (e) {}
  }

  /* ---------------- 本地持久化（刷新课件不掉登录态） ---------------- */
  function saveCtx() {
    try {
      sessionStorage.setItem(LS_KEY, JSON.stringify({
        server: S.server, room: S.room, role: S.role, token: S.token, name: S.name,
        lesson: S.lesson, cs: S.courseSessionId
      }));
    } catch (e) {}
  }
  function loadCtx() {
    try {
      var v = JSON.parse(sessionStorage.getItem(LS_KEY) || 'null');
      if (!v || !v.token) return null;
      if (v.room && ROOM && v.room !== ROOM) return null;
      return v;
    } catch (e) { return null; }
  }

  /* ---------------- 样式（片场暗色 + 暖光） ---------------- */
  var CSS = [
    '.dshb-modal{position:fixed;inset:0;z-index:2147483000;display:none;place-items:center;padding:24px;',
    'background:rgba(6,8,13,.82);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);',
    'font:15px/1.55 -apple-system,BlinkMacSystemFont,"PingFang SC","Noto Sans SC",sans-serif;color:#f2f4f8}',
    '.dshb-modal.on{display:grid}',
    '.dshb-sheet{width:min(980px,94vw);max-height:88vh;display:flex;flex-direction:column;gap:16px;',
    'background:linear-gradient(160deg,#121722 0%,#0d111a 100%);border:1px solid rgba(255,196,107,.28);',
    'border-radius:22px;padding:24px 26px;box-shadow:0 30px 90px rgba(0,0,0,.7);overflow:hidden}',
    '.dshb-head{display:flex;align-items:flex-start;justify-content:space-between;gap:14px;',
    'border-bottom:1px solid rgba(255,255,255,.09);padding-bottom:14px}',
    '.dshb-head h3{margin:0 0 4px;font-size:22px;font-weight:700;letter-spacing:.3px}',
    '.dshb-head p{margin:0;font-size:13px;color:#98a2b3;max-width:64ch}',
    '.dshb-x{flex:0 0 auto;font:600 13px/1 inherit;color:#98a2b3;background:none;cursor:pointer;',
    'border:1px solid rgba(255,255,255,.18);border-radius:999px;padding:9px 15px;transition:.18s}',
    '.dshb-x:hover{color:#ffc46b;border-color:rgba(255,196,107,.6)}',
    '.dshb-body{overflow:auto;display:flex;flex-direction:column;gap:12px;padding-right:4px}',
    '.dshb-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}',
    '.dshb-card{background:rgba(255,255,255,.045);border:1px solid rgba(255,255,255,.1);border-radius:14px;',
    'padding:14px 16px;display:flex;flex-direction:column;gap:7px;min-width:0}',
    '.dshb-card small{font-size:11.5px;letter-spacing:.4px;color:#98a2b3;text-transform:none}',
    '.dshb-card p{margin:0;font-size:15px;line-height:1.55;word-break:break-word}',
    '.dshb-card b{font-weight:600;color:#ffd79a}',
    '.dshb-bar{display:grid;grid-template-columns:112px minmax(0,1fr) 92px;gap:12px;align-items:center;font-size:14px}',
    '.dshb-bar span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '.dshb-track{height:14px;border-radius:999px;background:rgba(255,255,255,.08);overflow:hidden}',
    '.dshb-fill{height:100%;border-radius:999px;background:linear-gradient(90deg,#ffc46b,#ff9e44);transition:width .45s ease}',
    '.dshb-fill.g{background:linear-gradient(90deg,#3fe0a0,#23b982)}',
    '.dshb-fill.b{background:linear-gradient(90deg,#5b8cff,#8fb0ff)}',
    '.dshb-fill.r{background:linear-gradient(90deg,#ff5468,#ff8a98)}',
    '.dshb-num{text-align:right;font-variant-numeric:tabular-nums;color:#e6ebf5;font-size:13px}',
    '.dshb-stat{display:flex;gap:18px;flex-wrap:wrap;font-size:13px;color:#98a2b3;align-items:center}',
    '.dshb-stat b{color:#f2f4f8;font-variant-numeric:tabular-nums}',
    '.dshb-badge{display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:999px;',
    'font-size:11.5px;font-weight:600;background:rgba(255,196,107,.14);color:#ffd79a}',
    '.dshb-badge.ok{background:rgba(63,224,160,.14);color:#5ee6b0}',
    '.dshb-badge.off{background:rgba(255,84,104,.14);color:#ff8a98}',
    '.dshb-empty{text-align:center;padding:36px 18px;color:#98a2b3;border:1px dashed rgba(255,255,255,.14);border-radius:16px}',
    '.dshb-toast{position:fixed;left:50%;bottom:28px;transform:translateX(-50%) translateY(12px);z-index:2147483001;',
    'padding:11px 20px;border-radius:999px;background:rgba(18,23,34,.96);border:1px solid rgba(255,196,107,.4);',
    'color:#ffd79a;font:600 13px/1.4 -apple-system,"PingFang SC",sans-serif;opacity:0;transition:.28s;pointer-events:none}',
    '.dshb-toast.on{opacity:1;transform:translateX(-50%) translateY(0)}',
    '.dshb-dock{position:fixed;right:18px;bottom:18px;z-index:2147482990;display:flex;gap:8px;align-items:center;',
    'padding:9px 14px;border-radius:999px;background:rgba(14,18,27,.9);border:1px solid rgba(255,255,255,.14);',
    'color:#cbd5e1;font:600 12px/1 -apple-system,"PingFang SC",sans-serif;cursor:pointer;user-select:none;',
    'box-shadow:0 10px 30px rgba(0,0,0,.4)}',
    '.dshb-dock i{width:8px;height:8px;border-radius:50%;background:#98a2b3;display:inline-block}',
    '.dshb-dock i.on{background:#3fe0a0;box-shadow:0 0 0 4px rgba(63,224,160,.18)}'
  ].join('');

  function injectStyle() {
    if (S.styleInjected) return;
    var st = document.createElement('style');
    st.id = 'dshb-style';
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
    S.styleInjected = true;
  }

  function toast(msg, ms) {
    injectStyle();
    if (!S.toastEl) {
      S.toastEl = document.createElement('div');
      S.toastEl.className = 'dshb-toast';
      document.body.appendChild(S.toastEl);
    }
    S.toastEl.textContent = msg;
    S.toastEl.classList.add('on');
    clearTimeout(S.toastEl._t);
    S.toastEl._t = setTimeout(function () { S.toastEl.classList.remove('on'); }, ms || 2400);
  }

  /* ---------------- 网络 ---------------- */
  function api(path, body, token) {
    var opt = { headers: {} };
    if (body) {
      opt.method = 'POST';
      opt.headers['Content-Type'] = 'application/json';
      opt.body = JSON.stringify(body);
    }
    if (token) opt.headers.Authorization = 'Bearer ' + token;
    return fetch(S.server + path, opt).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) {
        if (!r.ok) { d.__status = r.status; }
        return d;
      });
    });
  }

  /* ---------------- 登录 ---------------- */
  function loginTeacher() {
    return api('/api/teacher/login', { admin_key: KEY }).then(function (r) {
      if (!r.token) throw new Error('教师密钥无效');
      S.token = r.token; S.role = 'teacher'; S.name = r.display_name || '教师';
      saveCtx();
      return r;
    });
  }
  function loginStudent() {
    return api('/api/login', { username: USER, password: PW }).then(function (r) {
      if (!r.token) throw new Error('学生账号或口令有误');
      S.token = r.token; S.role = 'student'; S.name = (r.student || {}).display_name || USER;
      saveCtx();
      return r;
    });
  }

  /* ---------------- WebSocket ---------------- */
  function connect() {
    if (!S.token || !S.room || S.closed) return Promise.resolve(false);
    return new Promise(function (resolve) {
      var url = S.server.replace(/^http/, 'ws') + '/ws?token=' + encodeURIComponent(S.token) +
        '&room=' + encodeURIComponent(S.room);
      var ws;
      try { ws = new WebSocket(url); } catch (e) { return resolve(false); }
      S.ws = ws;
      var settled = false;
      ws.onopen = function () { S.online = true; flushOutbox(); };
      ws.onmessage = function (ev) {
        var d;
        try { d = JSON.parse(ev.data); } catch (e) { return; }
        if (!settled) { settled = true; resolve(true); }
        handleMessage(d);
      };
      ws.onclose = function () {
        if (S.ws !== ws) return;
        S.online = false;
        S.ws = null;
        emit('offline', {});
        if (!settled) { settled = true; resolve(false); }
        if (!S.closed) setTimeout(connect, Math.min(8000, 1500 + Math.random() * 1500));
        renderDock();
      };
      ws.onerror = function () { try { ws.close(); } catch (e) {} };
      setTimeout(function () { if (!settled) { settled = true; resolve(false); } }, 6000);
    });
  }

  function flushOutbox() {
    while (S.outbox.length && S.ws && S.ws.readyState === 1) {
      try { S.ws.send(S.outbox.shift()); } catch (e) { break; }
    }
  }

  function send(obj) {
    var msg = JSON.stringify(obj);
    if (S.ws && S.ws.readyState === 1) { S.ws.send(msg); return true; }
    S.outbox.push(msg);
    return false;
  }

  function handleMessage(d) {
    switch (d.type) {
      case 'server:hello':
        S.online = true;
        S.lesson = d.lesson || S.lesson;
        S.courseSessionId = d.course_session_id || S.courseSessionId;
        S.active = {}; S.tasks = {};
        (d.active_tasks || []).forEach(function (t) {
          S.active[t.task_id] = { config: t.config || {}, locked: !!t.locked };
          S.tasks[t.task_id] = S.active[t.task_id];
        });
        renderDock(); emit('online', d); refreshBoard();
        break;
      case 'session:open':
        S.closed = false; emit('session_open', d);
        break;
      case 'session:closed':
        S.closed = true; S.online = false;
        try { S.ws && S.ws.close(); } catch (e) {}
        showClosedBanner();
        emit('closed', d);
        break;
      case 'task:push':
        S.active[d.task_id] = { config: d.config || {}, locked: false };
        S.tasks[d.task_id] = S.active[d.task_id];
        emit('task', { task_id: d.task_id, config: d.config || {}, locked: false });
        refreshBoard();
        break;
      case 'task:lock':
      case 'task:unlock':
        if (S.active[d.task_id]) S.active[d.task_id].locked = (d.type === 'task:lock');
        if (S.tasks[d.task_id]) S.tasks[d.task_id].locked = (d.type === 'task:lock');
        emit('lock', { task_id: d.task_id, locked: d.type === 'task:lock' });
        refreshBoard();
        break;
      case 'server:aggregate_update':
        S.latest[d.task_id] = d;
        S.events[d.task_id] = d;
        emit('aggregate', d);
        if (S.curBoard === d.task_id) paintBoard(d);
        break;
      case 'server:presence':
        emit('presence', d);
        break;
      case 'server:submission':
        emit('submission', d);
        break;
      case 'teacher:message':
        emit('message', d);
        toast('收到老师消息：' + String(d.body || '').slice(0, 40));
        break;
      case 'server:feedback':
        emit('feedback', d);
        if (d.tag) toast(d.tag === 'excellent' ? '老师给你的作品打了「优秀案例」⭐' : '老师标记了「待辅导」，稍后单独沟通');
        break;
      case 'server:board':
        emit('board', d);
        break;
      case 'ack':
        emit('ack', d);
        break;
      case 'error':
        if(d.error==='auth_or_room_invalid'){S.closed=true;S.online=false;try{S.ws.close();}catch(e){}}
        emit('error', d);
        break;
      default:
        break;
    }
  }

  /* ---------------- 大屏渲染 ---------------- */
  function boardDef(taskId) {
    var t = S.manifest && (S.manifest.tasks || []).filter(function (x) { return x.task_id === taskId; })[0];
    var pushed = S.tasks[taskId] && S.tasks[taskId].config;
    var merged = Object.assign({}, t || {}, pushed || {});
    merged.task_id = taskId;
    merged.title = merged.title || taskId;
    return merged;
  }

  function ensureModal() {
    if (S.modal) return S.modal;
    injectStyle();
    var wrap = document.createElement('div');
    wrap.className = 'dshb-modal';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.innerHTML =
      '<div class="dshb-sheet">' +
        '<div class="dshb-head">' +
          '<div><h3 id="dshb-title">全班互动结果</h3><p id="dshb-sub"></p></div>' +
          '<button type="button" class="dshb-x" id="dshb-close">关闭 (Esc)</button>' +
        '</div>' +
        '<div class="dshb-body" id="dshb-body"></div>' +
      '</div>';
    document.body.appendChild(wrap);
    S.modal = wrap;
    wrap.addEventListener('click', function (e) { if (e.target === wrap) closeBoard(); });
    wrap.querySelector('#dshb-close').addEventListener('click', closeBoard);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && wrap.classList.contains('on')) closeBoard();
    });
    return wrap;
  }

  function openBoard(taskId) {
    var box = ensureModal();
    S.curBoard = taskId || S.curBoard || Object.keys(S.tasks).pop();
    var def = boardDef(S.curBoard);
    box.querySelector('#dshb-title').textContent = def.title || '全班互动结果';
    box.querySelector('#dshb-sub').textContent = def.desc || def.prompt || '';
    box.classList.add('on');
    paintBoard(S.events[S.curBoard]);
    return box;
  }

  function closeBoard() {
    if (S.modal) S.modal.classList.remove('on');
    S.curBoard = null;
  }

  function refreshBoard() {
    if (!S.modal || !S.modal.classList.contains('on') || !S.curBoard) return;
    paintBoard(S.events[S.curBoard]);
  }

  function paintBoard(agg) {
    if (!S.modal) return;
    var body = S.modal.querySelector('#dshb-body');
    var taskId = S.curBoard;
    var def = boardDef(taskId);
    var html = '';

    var stat = '<div class="dshb-stat">' +
      '<span class="dshb-badge' + (S.online ? ' ok' : ' off') + '">' + (S.online ? '● 实时连接' : '○ 离线演示') + '</span>';
    if (agg) {
      stat += '<span>已提交 <b>' + (agg.submitted_count || 0) + '</b> / 在线 <b>' + (agg.online_count || 0) +
        '</b> / 全班 <b>' + (agg.total_students || 0) + '</b></span>';
      if (agg.correct_rate != null) stat += '<span>正确率 <b>' + agg.correct_rate + '%</b></span>';
    }
    stat += '</div>';

    if (!agg) {
      if(def.form) { body.innerHTML=stat+'<div class="dshb-empty">'+(S.online?'等待问卷统计。请先下发问卷。':'连接课堂后，可下发问卷并查看真实提交。')+'</div>';return; }
      body.innerHTML = stat + '<div class="dshb-empty"><b style="display:block;font-size:16px;color:#f2f4f8;margin-bottom:6px">已推送，等待学生提交…</b>' +
        '学生端（DeepSeek Harness 侧栏或 /student）会出现互动卡片，提交后这里实时刷新。</div>';
      return;
    }

    if (def.form && def.form.questions) {
      S.surveyQuestions = S.surveyQuestions || {};
      var qs=def.form.questions, qi=S.surveyQuestions[taskId]||0, q=qs[qi];
      var data=(agg.aggregate.questions||{})[q.id]||{counts:{},answered_count:0};
      var content='<select id="dshb-question" aria-label="选择问卷题目" style="padding:12px;background:#181e2b;color:#eef0f6;border:1px solid #ffffff33;border-radius:10px;width:100%;font-size:16px">'+qs.map(function(x,i){return '<option value="'+i+'" '+(i===qi?'selected':'')+'>'+(i+1)+'. '+esc(x.title)+'</option>';}).join('')+'</select>';
      if(q.options) content+='<div class="dshb-card">'+q.options.map(function(o){var n=data.counts[o[0]]||0, pct=data.answered_count?Math.round(n/data.answered_count*100):0;return '<div class="dshb-bar"><span>'+esc(o[1])+'</span><div class="dshb-track"><div class="dshb-fill" style="width:'+pct+'%"></div></div><span class="dshb-num">'+n+' 人 · '+pct+'%</span></div>';}).join('')+'</div><small style="color:#98a2b3">按本题作答人数计算'+(q.type==='multiple'?'；多选比例合计可能超过 100%。':'。')+'</small>';
      var entries=(agg.aggregate.items||[]).filter(function(it){var a=(it.payload.answers||{})[q.id]||{};return a.text||a.other;});
      if(entries.length)content+='<div class="dshb-grid">'+entries.map(function(it,i){var a=it.payload.answers[q.id];return '<div class="dshb-card"><small>同学 #'+(i+1)+'</small><p>'+esc(a.text||a.other)+'</p></div>';}).join('')+'</div><small>文字回答展示最近 40 份提交；完整记录保留在教师端。</small>';
      body.innerHTML=stat+content;
      body.querySelector('#dshb-question').onchange=function(e){S.surveyQuestions[taskId]=+e.target.value;paintBoard(agg);};
      return;
    }
    var choices = (agg.aggregate && agg.aggregate.choices) || {};
    var items = (agg.aggregate && agg.aggregate.items) || [];
    var keys = Object.keys(choices);
    var total = keys.reduce(function (n, k) { return n + choices[k]; }, 0) || 1;
    var palette = ['', 'b', 'g', 'r'];

    if (keys.length) {
      var labelMap = {};
      (def.options || []).forEach(function (o) {
        if (Array.isArray(o)) labelMap[String(o[0])] = o[1];
        else if (o && o.value != null) labelMap[String(o.value)] = o.label || o.value;
      });
      html += '<div class="dshb-card">' + keys.sort().map(function (k, i) {
        var p = Math.round(choices[k] / total * 100);
        var isRight = def.correct_answer != null && String(def.correct_answer) === String(k);
        return '<div class="dshb-bar"><span>' + esc(labelMap[k] || k) +
          (isRight ? ' ✓' : '') + '</span>' +
          '<div class="dshb-track"><div class="dshb-fill ' + (isRight ? 'g' : palette[i % palette.length]) +
          '" style="width:' + p + '%"></div></div>' +
          '<span class="dshb-num">' + choices[k] + ' 票 · ' + p + '%</span></div>';
      }).join('') + '</div>';
    }

    var simple = items.filter(function (it) { return it.payload && typeof it.payload === 'object'; });
    var isAnon = S.anon !== false;
    function whoLbl(it, i) { return isAnon ? ('同学 #' + (i + 1)) : (it.who || ('同学 #' + (i + 1))); }
    function cardFor(it, i) {
      var p = it.payload || {}, w = whoLbl(it, i);
      if (p.model_name || p.sample) {
        return '<div class="dshb-card"><small>' + esc(w) + '</small><p><b>' + esc(p.model_name || '迷你模型') +
          '</b>' + (p.slogan ? ' — ' + esc(p.slogan) : '') + '</p>' +
          (p.sample ? '<p style="color:#98a2b3;font-size:14px">“' + esc(p.sample) + '”</p>' : '') + '</div>';
      }
      if (p.q || p.prompt) {
        return '<div class="dshb-card"><small>' + esc(w) + '</small><p><b>问：</b>' +
          esc(p.q || p.prompt) + '<br><b style="color:#ff8a98">答：</b>' + esc(p.a || p.output || '') + '</p></div>';
      }
      if (p.word != null) {
        return '<div class="dshb-card"><small>' + esc(w) + '</small><p><b>' + esc(p.word) +
          '</b> → <span style="color:#5ee6b0">' + esc(p.token_count) + ' 块</span></p></div>';
      }
      if (p.eta != null || p.steps != null) {
        return '<div class="dshb-card"><small>' + esc(w) + '</small><p>η = <b>' + esc(p.eta) +
          '</b> → ' + esc(p.steps) + ' 步收敛</p></div>';
      }
      if (p.text) return '<div class="dshb-card"><small>' + esc(w) + '</small><p>“' + esc(p.text) + '”</p></div>';
      if (p.url) return '<div class="dshb-card"><small>' + esc(w) + '</small><p><a href="' + esc(p.url) +
        '" target="_blank" rel="noopener" style="color:#8fb0ff">查看作品 ↗</a></p></div>';
      return '<div class="dshb-card"><small>' + esc(w) + '</small><p>' + esc(JSON.stringify(p).slice(0, 200)) + '</p></div>';
    }

    if (simple.length) {
      var list = simple.slice();
      if (String(taskId).indexOf('TOKEN') >= 0) {
        list.sort(function (a, b) { return (b.payload.token_count || 0) - (a.payload.token_count || 0); });
      } else if (String(taskId).indexOf('GD_') >= 0) {
        list.sort(function (a, b) { return (a.payload.steps || 999) - (b.payload.steps || 999); });
      } else {
        list.reverse();
      }
      html += '<div class="dshb-grid">' + list.slice(0, 18).map(cardFor).join('') + '</div>';
    }

    var anonBtn = '<button type="button" id="dshb-anon-btn" style="margin-left:auto;padding:4px 10px;border-radius:8px;border:1px solid rgba(148,163,184,.28);background:rgba(255,255,255,.06);color:#e2e8f0;font-size:12px;cursor:pointer">' + (isAnon ? '🕶 匿名投屏（点此显名）' : '👤 已显姓名（点此匿名）') + '</button>';
    body.innerHTML = '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">' + stat + anonBtn + '</div>' + (html || '<div class="dshb-empty">还没有人提交，等等看…</div>');
    var ab = document.getElementById('dshb-anon-btn');
    if (ab) ab.onclick = function () { S.anon = !isAnon; paintBoard(S.events[taskId]); };
  }

  /* ---------------- 右下角状态浮标 ---------------- */
  function ensureDock() {
    if (S.role === 'none' || S.dock) return;
    injectStyle();
    var el = document.createElement('div');
    el.className = 'dshb-dock';
    el.innerHTML = '<i></i><span>课堂</span>';
    el.title = '点击打开/关闭全班互动大屏（快捷键 D）';
    el.addEventListener('click', function () { openBoard(S.curBoard); });
    document.body.appendChild(el);
    S.dock = el;
    renderDock();
  }
  function renderDock() {
    if (!S.dock) return;
    var dot = S.dock.querySelector('i');
    var lab = S.dock.querySelector('span');
    dot.className = S.closed ? '' : (S.online ? 'on' : '');
    lab.textContent = S.closed ? '已结课' : (S.online ? ('课堂 · ' + (S.room || '')) : '课堂离线');
  }

  function showClosedBanner() {
    injectStyle();
    if (document.getElementById('dshb-closed')) return;
    var el = document.createElement('div');
    el.id = 'dshb-closed';
    el.className = 'dshb-toast on';
    el.style.cssText += ';bottom:auto;top:24px;border-color:rgba(255,84,104,.5);color:#ff8a98';
    el.textContent = '本节课已结课，上下文采集已停止';
    document.body.appendChild(el);
    setTimeout(function () { el.classList.remove('on'); }, 8000);
  }

  /* ---------------- 对外 API ---------------- */
  var DSH_BRIDGE = {
    state: S,
    on: on, off: off,
    get online() { return S.online; },
    isOnline: function () { return !!S.online; },
    isClosed: function () { return !!S.closed; },
    room: function () { return S.room; },
    role: function () { return S.role; },

    /** 拉取本节清单（教师/学生都可用，失败时为空清单） */
    loadManifest: function (lessonCode) {
      var code = lessonCode || S.lesson;
      var pick = function (r) {
        if (r && r.tasks) { S.manifest = r; emit('manifest', r); return r; }
        return null;
      };
      var staticFallback = function () {
        // 服务端接口不可用时，直接读课件目录里的清单 JSON（静默降级，不影响讲课）
        if (!code) return Promise.resolve(null);
        return fetch('/lessons/manifests/' + encodeURIComponent(code) + '.json', { cache: 'no-store' })
          .then(function (r) { return r.ok ? r.json() : null; })
          .then(pick).catch(function () { return null; });
      };
      if (!S.token) return staticFallback();
      var q = '?lesson_code=' + encodeURIComponent(code || '');
      return api('/api/manifest' + q, null, S.token)
        .then(function (r) { return pick(r) || staticFallback(); })
        .catch(staticFallback);
    },

    /** 教师：按清单推送互动点并自动开大屏 */
    launchTask: function (taskId, extraCfg) {
      if (S.role === 'student') return Promise.reject(new Error('学生端不能推送任务'));
      var def = boardDef(taskId);
      var cfg = Object.assign({}, def, extraCfg || {});
      delete cfg.task_id;
      S.curBoard = taskId;
      var noBoard = !!cfg.noBoard;
      delete cfg.noBoard;
      var requireAck = true; delete cfg.requireAck;
      if (cfg.form || requireAck) {
        if (!S.online || S.closed) return Promise.reject(new Error('请先连接正在进行的课堂'));
        var mid=rid('p');
        return new Promise(function(resolve,reject){
          var timer=setTimeout(function(){off('ack',handler);reject(new Error('下发确认超时，请查看学生端后重试'));},6000);
          function handler(d){if(d.mid!==mid)return;clearTimeout(timer);off('ack',handler);if(!d.ok){reject(new Error(d.error||'下发失败'));return;}if(!noBoard)openBoard(taskId);emit('push',{task_id:taskId,config:cfg});resolve(true);}
          on('ack',handler);send({type:'teacher:push_task',mid:mid,task_id:taskId,config:cfg,ts:nowMs()});
        });
      }
      send({ type: 'teacher:push_task', mid: rid('p'), task_id: taskId, config: cfg, ts: nowMs() });
      if (!noBoard) openBoard(taskId);
      emit('push', { task_id: taskId, config: cfg });
      return Promise.resolve(true);
    },

    /** 兼容旧接口名 */
    pushTask: function (taskId) { return this.launchTask(taskId); },

    /** 教师：往已有互动点补发一条“已推送”记录（兼容旧课件调用） */
    record: function (taskId, ev, data) {
      if (S.role !== 'teacher') return;
      if (ev === 'teacher:push_task') return this.launchTask(taskId);
      emit('record', { task_id: taskId, ev: ev, data: data });
    },

    /** 学生：提交 */
    submit: function (taskId, payload) {
      var p = payload && typeof payload === 'object' ? payload : { text: String(payload == null ? '' : payload) };
      if (!S.online) { toast('未连接课堂，提交暂存本地'); }
      send({ type: 'student:submit_work', mid: rid('s'), task_id: taskId, payload: p, ts: nowMs() });
      emit('submitted', { task_id: taskId, payload: p });
      return Promise.resolve(true);
    },

    /** 学生：带 ack 的提交（需要确认结果时用） */
    submitAck: function (taskId, payload, timeoutMs) {
      if(!S.online||S.closed)return Promise.resolve({ok:false,error:'课堂未连接或已结束'});
      if(S.tasks[taskId]&&S.tasks[taskId].locked)return Promise.resolve({ok:false,error:'老师已结束收集'});
      var p = payload || {};
      var mid = rid('s');
      return new Promise(function (resolve) {
        var t = setTimeout(function () { cleanup(); resolve({ ok: false, error: 'timeout' }); }, timeoutMs || 6000);
        function handler(d) {
          if (d && d.type === 'ack' && d.mid === mid) { cleanup(); resolve(d); }
        }
        function cleanup() { clearTimeout(t); off('ack', handler); }
        on('ack', handler);
        send({ type: 'student:submit_work', mid: mid, task_id: taskId, payload: p, ts: nowMs() });
      });
    },

    /** 打开/关闭大屏 */
    openBoard: openBoard,
    closeBoard: closeBoard,
    showBoard: openBoard,

    /** 教师：锁定 / 解锁互动点 */
    lock: function (taskId, locked) {
      return this.commandAck({type:locked?'teacher:lock_task':'teacher:unlock_task',task_id:taskId});
    },
    lockTask: function (locked) {
      var tid = S.curBoard || Object.keys(S.tasks).pop();
      if (tid) return this.lock(tid, locked !== false);
      return Promise.reject(new Error('还没有下发任务'));
    },
    commandAck: function (obj) {
      if(!S.online||S.closed||S.role==='student')return Promise.reject(new Error('请先连接正在进行的教师课堂'));
      obj.mid=rid('c');
      return new Promise(function(resolve,reject){
        var timer=setTimeout(function(){off('ack',handler);reject(new Error('确认超时，请检查课堂状态后重试'));},6000);
        function handler(d){if(d.mid!==obj.mid)return;clearTimeout(timer);off('ack',handler);if(d.ok)resolve(d);else reject(new Error(d.error||'操作失败'));}
        on('ack',handler);send(obj);
      });
    },
    endSession: function () {
      if(!S.courseSessionId||!S.online||S.role==='student')return Promise.reject(new Error('未连接教师课堂'));
      return api('/api/teacher/sessions/'+S.courseSessionId+'/close',{},S.token).then(function(r){if(!r.ok)throw new Error(r.error||'结课失败');return r;});
    },

    /** 教师：快捷消息（全班） */
    say: function (body, kind) {
      if (!body) return;
      send({ type: 'teacher:message', mid: rid('msg'), body: String(body), kind: kind || 'praise', from_name: '老师' });
      toast('已发全班：' + String(body).slice(0, 30));
    },

    /** 兼容旧课件：把课堂演示数据也写进本地大屏 */
    addRelay: function (text) { this._local('T1_RELAY', { text: String(text) }); },
    addHallucination: function (q, a) { this._local('T9_QA_HALLU', { q: q, a: a }); },
    addPublishedModel: function (m) { this._local('T10_PUBLISH', m); },
    _local: function (taskId, payload) {
      var agg = S.events[taskId] || { task_id: taskId, submitted_count: 0, online_count: 0, total_students: 0,
        aggregate: { choices: {}, items: [] } };
      agg.submitted_count += 1;
      agg.aggregate.items.push({ student_id: -1, who: '课堂演示', payload: payload });
      S.events[taskId] = agg;
      if (S.curBoard === taskId) paintBoard(agg);
    },

    /** 教师：清空某互动点的演示数据（不删服务器数据） */
    refresh: function (taskId) { if (taskId) send({ type: 'teacher:show_board', mid: rid('r'), task_id: taskId }); }
  };

  /* ---------------- 自动初始化 ---------------- */
  function boot() {
    if (S.role === 'none') {
      var ctx = loadCtx();
      if (ctx) { S.token = ctx.token; S.role = ctx.role; S.name = ctx.name; S.server = ctx.server || S.server; }
    }
    var p = S.token ? Promise.resolve({ token: S.token }) : (S.role === 'teacher' ? loginTeacher() : (S.role === 'student' ? loginStudent() : Promise.reject(new Error('no-role'))));
    p.then(function () {
      ensureDock();
      return connect();
    }).then(function () {
      renderDock();
      DSH_BRIDGE.loadManifest();
      // 首次进入由房间号决定课次；清单接口失败时 model 层兜底静态 JSON
      if (!S.manifest && S.lesson) DSH_BRIDGE.loadManifest(S.lesson);
    }).catch(function (e) {
      emit('offline', { error: String(e && e.message || e) });
    });
  }

  /* 快捷键：D 开关大屏 */
  document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var t = e.target;
    if (t && t.matches && t.matches('input,textarea,select,[contenteditable]')) return;
    if (e.key === 'd' || e.key === 'D') {
      if (S.modal && S.modal.classList.contains('on')) closeBoard(); else openBoard(S.curBoard);
    }
  });

  /* 兼容旧课件：老页面会自己 `window.DSH_BRIDGE = {...}` 覆盖本库。
     用 getter/setter 兜住：旧实现的键只补缺、不覆盖，保证同一份状态与同一套大屏。 */
  try {
    Object.defineProperty(global, 'DSH_BRIDGE', {
      configurable: true,
      get: function () { return DSH_BRIDGE; },
      set: function (legacy) {
        if (!legacy || typeof legacy !== 'object') return;
        Object.keys(legacy).forEach(function (k) {
          if (!(k in DSH_BRIDGE)) {
            var v = legacy[k];
            DSH_BRIDGE[k] = (typeof v === 'function') ? v.bind(legacy) : v;
          }
        });
        emit('legacy_merged', { keys: Object.keys(legacy) });
      },
    });
  } catch (e) {
    global.DSH_BRIDGE = DSH_BRIDGE;
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window);
