/* One question per screen. Drafts are scoped to student + room + form version. */
(function () {
  'use strict';
  var esc = function(s) { return String(s == null ? '' : s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); };
  function mount(root, form, options) {
    var saved = {};
    try { saved = JSON.parse(sessionStorage.getItem(options.key) || '{}'); } catch (_) {}
    var answers = options.submitted ? options.submitted.answers : (saved.answers || {});
    var step = Math.min(form.questions.length - 1, Math.max(0, saved.step || 0));
    var disabled = options.disabled, error = '';
    function save() { try { sessionStorage.setItem(options.key, JSON.stringify({answers:answers,step:step})); } catch (_) {} }
    function validate(q) {
      var a=answers[q.id]||{}, v=a.selected||[];
      if(q.type==='text') return q.required && !(a.text||'').trim() ? '请填写你的想法；暂时没有也可以写“暂时还没想好”。' : '';
      if(q.required&&!v.length) return '请先选择一个答案。';
      if(q.max_select&&v.length>q.max_select) return '这题最多选 '+q.max_select+' 项。';
      if(q.other&&v.indexOf(q.other)>=0&&!(a.other||'').trim()) return '请补充“其他”的内容。';
      return '';
    }
    function draw() {
      var q=form.questions[step], a=answers[q.id]||{}, selected=a.selected||[];
      var fields=q.type==='text' ? '<textarea class="inp" data-answer aria-label="'+esc(q.title)+'" rows="4" maxlength="'+(q.max_length||1000)+'" placeholder="'+esc(q.hint||'写下你的想法…')+'" '+(disabled?'disabled':'')+'>'+esc(a.text||'')+'</textarea>' :
        '<div class="survey-options">'+q.options.map(function(o){return '<label class="survey-option'+(selected.indexOf(o[0])>=0?' selected':'')+'"><input type="'+(q.type==='single'?'radio':'checkbox')+'" name="'+esc(options.key+q.id)+'" value="'+esc(o[0])+'" '+(selected.indexOf(o[0])>=0?'checked ':'')+(disabled?'disabled':'')+'><span>'+esc(o[1])+'</span></label>';}).join('')+'</div>';
      if(q.other&&selected.indexOf(q.other)>=0) fields+='<input class="inp" data-other aria-label="补充其他内容" maxlength="300" placeholder="请补充…" value="'+esc(a.other||'')+'" '+(disabled?'disabled':'')+'>';
      root.innerHTML='<div class="survey-progress"><span>第 '+(step+1)+' / '+form.questions.length+' 题</span><span>'+(q.type==='text'?'填写想法':q.type==='single'?'单选':q.max_select?'最多选 '+q.max_select+' 项':'可多选')+'</span></div><progress max="'+form.questions.length+'" value="'+(step+1)+'"></progress><h3>'+esc(q.title)+'</h3>'+fields+'<p class="survey-error" role="status">'+esc(error)+'</p><div class="survey-nav"><button class="btn" data-back '+(step===0?'disabled':'')+'>上一题</button>'+(step<form.questions.length-1?'<button class="btn" data-next>下一题 →</button>':'<button class="btn" data-submit '+(disabled?'disabled':'')+'>'+(options.submitted?'已提交':'提交整份问卷')+'</button>')+'</div>';
      root.querySelectorAll('.survey-option input').forEach(function(input){input.onchange=function(){
        var v=input.value, values=(answers[q.id]||{}).selected||[];
        if(q.type==='single'||(q.exclusive||[]).indexOf(v)>=0) values=input.checked?[v]:[];
        else {values=values.filter(function(x){return x!==v&&(q.exclusive||[]).indexOf(x)<0;});if(input.checked)values.push(v);}
        if(q.max_select&&values.length>q.max_select){error='这题最多选 '+q.max_select+' 项。';draw();return;}
        answers[q.id]=Object.assign({},answers[q.id],{selected:values});error='';save();draw();
      };});
      var text=root.querySelector('[data-answer]'),other=root.querySelector('[data-other]');
      if(text)text.oninput=function(){answers[q.id]={text:text.value};save();};
      if(other)other.oninput=function(){answers[q.id]=Object.assign({},answers[q.id],{other:other.value});save();};
      root.querySelector('[data-back]').onclick=function(){step--;error='';save();draw();};
      var next=root.querySelector('[data-next]');if(next)next.onclick=function(){error=disabled?'':validate(q);if(!error)step++;save();draw();};
      var submit=root.querySelector('[data-submit]');if(submit)submit.onclick=function(){
        for(var i=0;i<form.questions.length;i++){error=validate(form.questions[i]);if(error){step=i;save();draw();return;}}
        options.onSubmit({form_version:form.version,answers:answers});
      };
    }
    draw();
  }
  window.DSH_SURVEY={mount:mount};
})();
