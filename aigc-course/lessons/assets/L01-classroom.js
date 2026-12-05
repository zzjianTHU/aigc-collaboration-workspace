/* L01 teacher surface: dispatch and review; students work in their own DSH workspace. */
(function () {
  'use strict';
  var F=window.L01FIGS;
  function panel(w,id,title,steps,button){
    var el=document.createElement('div');el.className='fig';
    el.innerHTML='<div class="fpanel" style="padding:30px"><p class="flabel">学生任务 · 在 DSH 端完成</p><h3 style="font-size:28px;margin:12px 0 26px">'+title+'</h3><div style="display:flex;flex-wrap:wrap;gap:12px;margin-bottom:28px">'+steps.map(function(s,i){return '<span class="ftag '+(i===1?'ok':'warm')+'" style="padding:14px 20px;font-size:19px">'+(i+1)+' · '+s+'</span>';}).join('<span style="align-self:center">→</span>')+'</div><div class="fbtns"><button class="fbtn" data-send>'+button+'</button><button class="fbtn ghost" data-results>查看学生提交</button></div><p role="status" class="fnote" style="margin-top:18px">下发后，学生在自己的 DSH 课堂面板打开任务；老师在这里查看结果。</p></div>';
    w.appendChild(el);var status=el.querySelector('[role=status]'),send=el.querySelector('[data-send]');
    send.onclick=async function(){var b=window.DSH_BRIDGE;if(!b||!b.isOnline()||b.isClosed()||b.role()!=='teacher'){status.textContent='请先连接正在进行的教师课堂。';return;}send.disabled=true;status.textContent='正在下发…';try{await b.loadManifest('L01');await b.launchTask(id,{noBoard:true,requireAck:true});status.textContent='已下发，请学生在 DSH 端完成并提交。';}catch(e){status.textContent=e.message;}finally{send.disabled=false;}};
    el.querySelector('[data-results]').onclick=function(){if(window.DSH_BRIDGE)window.DSH_BRIDGE.openBoard(id);};
  }
  F[12]=function(w){panel(w,'T7_TRAIN_LM','用自己的文字，训练一个小模型',['选择语料','训练与试玩','提交训练结果'],'下发模型训练任务');};
  F[16]=function(w){panel(w,'T10_PUBLISH','把你的模型，带到班级展厅',['载入自己的模型','命名并挑选样本','提交作品'],'下发模型发布任务');};
})();
