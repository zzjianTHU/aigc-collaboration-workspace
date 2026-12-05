/* Teacher controls shared by the finalized lesson, without changing its content. */
(function(){
'use strict';
var b=window.DSH_BRIDGE;if(!b||b.role()==='student'||!b.room())return;
var current=null,online=0,busy=false;
var css=document.createElement('style');css.textContent=`
.classroom-control{position:fixed;right:18px;top:12px;z-index:2147482991;background:#10151ef5;border:1px solid #405269;border-radius:14px;color:#eff4ff;font:13px/1.4 -apple-system,"PingFang SC",sans-serif;box-shadow:0 6px 24px #0005;max-width:calc(100vw - 36px)}
.classroom-control summary{cursor:pointer;list-style:none;padding:10px 15px;color:#ffcf87;font-weight:700}.classroom-control .body{padding:0 14px 14px;width:355px;max-width:calc(100vw - 64px)}.classroom-control select{width:100%;background:#192330;color:#eff4ff;padding:9px;border:1px solid #405269;border-radius:8px;margin:7px 0}.classroom-control button{border:1px solid #526079;border-radius:20px;background:#192330;color:#eff4ff;padding:7px 11px;cursor:pointer;font:inherit}.classroom-control button.primary{background:#ffc46b;color:#151922;border-color:#ffc46b}.classroom-control button:disabled{opacity:.45;cursor:default}.classroom-control .actions{display:flex;gap:7px;flex-wrap:wrap}.classroom-control p{font-size:12px;color:#b8c1d4;margin:8px 0}.classroom-control .end{margin-top:10px;color:#ffa3af}.dshb-dock{display:none!important}`;
document.head.appendChild(css);
var el=document.createElement('details');el.className='classroom-control';el.innerHTML='<summary>连接课堂中…</summary><div class="body"><select aria-label="已下发任务"><option value="">尚未下发任务</option></select><p data-progress>等待学生加入</p><div class="actions"><button class="primary" data-collect>结束收集</button><button data-results>查看结果</button></div><p role="status">在课件对应页面点击下发；这里结束收集或重新开放。</p><button class="end" data-end>结束课堂</button></div>';document.body.appendChild(el);
var summary=el.querySelector('summary'),select=el.querySelector('select'),collect=el.querySelector('[data-collect]'),results=el.querySelector('[data-results]'),end=el.querySelector('[data-end]'),status=el.querySelector('[role=status]');
function paint(){
var ids=Object.keys(b.state.tasks);if(!current||!ids.includes(current))current=ids.filter(function(id){return !b.state.tasks[id].locked;}).pop()||ids[ids.length-1]||null;
select.replaceChildren();ids.forEach(function(id){var o=document.createElement('option');o.value=id;o.textContent=(b.state.tasks[id].config.title||id)+(b.state.tasks[id].locked?' · 已结束收集':' · 收集中');select.append(o);});if(!ids.length){var o=document.createElement('option');o.textContent='尚未下发任务';select.append(o);}select.value=current||'';
var st=current&&b.state.tasks[current],agg=current&&b.state.events[current],count=agg?agg.submitted_count:0;
summary.textContent=b.isClosed()?'课堂已结束':('课堂 '+b.room()+' · '+(b.isOnline()?'在线 '+online+' 人':'连接中…')+(st?' · 已交 '+count:''));
el.querySelector('[data-progress]').textContent=st?'已提交 '+count+' 人 / 在线 '+online+' 人'+(st.locked?' · 已结束收集':' · 正在收集'):'学生加入后，等待你下发任务';
collect.textContent=st&&st.locked?'重新开放':'结束收集';collect.disabled=busy||!st||!b.isOnline()||b.isClosed();results.disabled=!st;end.disabled=busy||!b.isOnline()||b.isClosed();
}
select.onchange=function(){current=select.value;paint();};
collect.onclick=async function(){var st=b.state.tasks[current];if(!st)return;busy=true;paint();try{await b.lock(current,!st.locked);status.textContent=st.locked?'已结束收集，学生答案已保留。':'已重新开放，学生可以继续提交。';}catch(e){status.textContent=e.message;}finally{busy=false;paint();}};
results.onclick=function(){if(current)b.openBoard(current);};
end.onclick=async function(){if(!confirm('结束本堂课？学生将停止提交，已有结果会保留。'))return;busy=true;paint();try{await b.endSession();status.textContent='课堂已结束，结果已保存。';}catch(e){status.textContent=e.message;}finally{busy=false;paint();}};
b.on('online',function(d){online=(d.students||[]).filter(function(x){return x.online;}).length;paint();});
b.on('presence',function(d){online=d.online_count||0;paint();});
b.on('task',function(d){current=d.task_id;el.open=true;paint();});
['aggregate','lock','closed','offline'].forEach(function(ev){b.on(ev,paint);});paint();
})();
