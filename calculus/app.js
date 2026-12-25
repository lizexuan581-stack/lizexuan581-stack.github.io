'use strict';
const $=s=>document.querySelector(s),main=$('#main'),pop=$('#pop'),key='calc-b-v1';
const names=['函数、极限与连续','导数与微分','导数的应用','不定积分','定积分及其应用'],chap=['第 1、2 章','第 3 章','第 4 章','第 5 章','第 6 章'];
const topics=['函数与极限','极限的计算与两个重要极限','等价无穷小与连续性','导数的概念与四则运算','复合与隐函数求导','高阶导数与微分','洛必达法则','极值、凹凸性与拐点','边际与弹性','直接积分与第一换元法','第二换元与分部积分','定积分与凑微分法','换元与分部积分'];
const types=['选择题','填空题','解答题'],modes=['专题复习','综合练习','错题集'],reasons=['还没想通','概念不清','公式记错','计算失误','审题疏忽','思路卡住','其他'];
const icons={book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',layers:'M12 3 2 8l10 5 10-5zM2 12l10 5 10-5M2 16l10 5 10-5',star:'M12 2 15 8.4l7 .9-5.1 5 1.2 7L12 18l-6.1 3.3 1.2-7L2 9.3l7-.9Z',chart:'M4 20V11M12 20V4M20 20V8',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',prev:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',down:'M5 9l7 7 7-7',eye:'M2 12Q12-3 22 12 12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',check:'M4 12l5 5L20 6',close:'M5 5l14 14M19 5 5 19',list:'M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5',shuffle:'M3 6h3c5 0 7 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-3M14 9q2-3 4-3h3m-3-3 3 3-3 3',edit:'M4 16 16 4l4 4L8 20H4zM13 7l4 4',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',pin:'M6 3h12v18l-6-4-6 4z',save:'M4 12v7h16v-7M12 3v12m-4-4 4 4 4-4',arrow:'M3 12h17m-6-6 6 6-6 6',play:'M6 4v16l14-8z',lock:'M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3'};
function ic(i,s=18){return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[i]}"/></svg>`}
const esc=t=>String(t??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const tex=x=>katex.renderToString(x,{strict:false,throwOnError:false,trust:false});
const formula=s=>'<span class="math">'+tex('\\displaystyle '+s)+'</span>';
function typeset(s){
 if(!s.includes(',\\quad')||s.includes('\\begin{'))return formula(s)
 const terms=s.split(/,\\quad\s*/)
 return terms.map((t,i)=>formula(t+(i===terms.length-1?'':','))).join('<wbr> ')
}
const fmt=x=>x.split('$').map((s,i)=>i%2?typeset(s):esc(s)).join('');
function questionText(x){
 const m=x.match(/^([^$]+)\$([^$]+)\$。$/)
 if(m&&/^(?:\\lim|\\int)/.test(m[2]))return esc(m[1])+'<div class="given">'+formula(m[2])+'</div>';
 return fmt(x.replace(/\$。$/,'$'))
}

const by=Object.fromEntries(bank.map(q=>[q.id,q])),letters='ABCD',pct=(n,t)=>t?Math.round(100*n/t):0;
const percentage=(n,t)=>n&&n<t&&pct(n,t)===0?'<1':n<t&&pct(n,t)===100?'>99':pct(n,t);
const titleOf=n=>n>13?'综合练习'+(n-13):'作业'+n;
const source=q=>`${q.set===1&&q.page==='1'?'第 1 章':q.set<=3?'第 2 章':chap[q.ch]} · ${titleOf(q.set)} · 第 ${q.page} 页 · ${q.part.replace(/^([一二三四五]) · /,'第$1大题 · ').replace('第一极限','第一个重要极限')}`;
const bt=(cmd,text,cl='',extra='')=>`<button class="${cl}" data-do="${cmd}" ${extra}>${text}</button>`;
function sel(id,items,value,label){return `<label class="sel"><select id="${id}" aria-label="${label}">${items.map(([v,n])=>`<option value="${v}" ${String(value)==String(v)?'selected':''}>${n}</option>`).join('')}</select>${ic('down',14)}</label>`}
let db={cards:{},history:[],exam:null},persistent=true,timer;
try{db=JSON.parse(localStorage.getItem(key))||db}catch{persistent=false}
const card=q=>db.cards[q.id]||{},edit=q=>db.cards[q.id]??={},starred=()=>bank.filter(q=>card(q).star);
const mastered=q=>card(q).score===1,done=q=>card(q).score!=null;
function save(){try{localStorage.setItem(key,JSON.stringify(db))}catch{persistent=false}$('#local').innerHTML=ic('lock',14)+(persistent?'进度与错因仅保存在当前浏览器':'浏览器未能保存，请及时导出记录')}
function toast(t){$('#toast').textContent=t;$('#toast').className='show';clearTimeout(timer);timer=setTimeout(()=>$('#toast').className='',2200)}
const fresh=()=>({ch:-1,type:-1,set:0,i:0,mix:false,filter:'all',seed:0});
let states=db.view||[fresh(),fresh(),fresh()],mode=db.mode??0,st=states[mode],open=false,review=false,active=!!db.exam,gridOpen=false;
function pool(){
 let arr=mode===0?bank:mode===1?bank.filter(q=>q.set>13):starred()
 if(mode===2&&st.filter!=='all')arr=arr.filter(q=>st.filter==='un'? !mastered(q):st.filter==='yes'?mastered(q):st.filter==='blank'? !card(q).reason:card(q).reason===st.filter)
 return arr
}
function questions(){
 if(active)return db.exam.ids.map(id=>by[id])
 let list=pool().filter(q=>(st.ch<0||q.ch===st.ch)&&(st.type<0||q.type===st.type)&&(!st.set||q.set===st.set));
 if(st.mix){
 let seed=st.seed;for(let n=list.length-1;n>0;n--){seed=seed*16807%2147483647;let j=seed%(n+1);[list[n],list[j]]=[list[j],list[n]]}
 }else if(mode===0&&!st.set){
 list=names.flatMap((_,i)=>{let g=list.filter(q=>q.ch===i),sets=[0,1,2].map(t=>g.filter(q=>q.type===t)),out=[]
 while(sets.some(a=>a.length))for(let s of sets)if(s.length)out.push(s.shift());return out})
 }
 return list
}
function modeTo(n){mode=n;st=states[n];review=false;open=false;gridOpen=false;draw(true)}
function index(){return active?db.exam.i:st.i}
function cur(){return questions()[index()]}
function move(i){if(active)db.exam.i=i;else st.i=i;open=false;gridOpen=false;draw();let el=$('#task');if(el&&el.getBoundingClientRect().top<0)el.scrollIntoView({block:'start'})}
function nav(){
 $('nav').innerHTML=modes.map((n,i)=>bt('mode:'+i,ic(['book','layers','star'][i])+n+(i===2&&starred().length?`<small>${starred().length}</small>`:''),!active&&mode===i?'active':'',active?'disabled':'')).join('');
 $('#log').innerHTML=ic('chart')+'学习记录';$('#log').disabled=active
}
function hero(){
 let arr=mode===2?starred():mode===1?bank.filter(q=>q.set>13):bank,n=arr.filter(mode===2?mastered:done).length,p=pct(n,arr.length)
 return `<section class="hero"><div class="eyebrow"><i></i>高等数学 B<span>/</span>期末复习</div><h1>${modes[mode]}</h1><div class="progress"><span>${mode===2?'已掌握':'已练习'} <b>${n}</b> / ${arr.length} 题</span><div class="track"><div style="width:${arr.length?n*100/arr.length:0}%"></div></div><b>${percentage(n,arr.length)}%</b></div></section>`
}
function aside(){
 let a=pool(),counts=i=>a.filter(q=>i===-1||q.ch===i).length;
 return `<aside><div class="panel side"><h3>${ic('list')}${mode===1?'综合练习卷':'章节目录'}</h3><div class="chs">${['全部章节',...names].map((name,j)=>bt('ch:'+(j-1),`<span class="sq">${j?('0'+j):ic('grid',16)}</span><span>${j&&mode===1?'卷 '+j+' · ':''}${name}</span><small>${counts(j-1)}</small>`,st.ch===j-1?'chosen':'')).join('')}</div></div>
 ${mode===2?'':`<div class="tip">${ic('star',17)}<span>遇到不会的题，点星标加入错题集，随时记录错因。</span></div>`}</aside>`
}
function filters(){
 let opts=[['all','全部错题'],['un','待掌握'],['yes','已掌握'],['blank','未分类'],...reasons.map(r=>[r,r])];
 let sets=[...new Set(pool().filter(q=>st.ch<0||q.ch===st.ch).map(q=>q.set))].sort((a,b)=>a-b)
 return `<div class="tools"><div class="tabs">${['混合题型',...types].map((t,i)=>bt('type:'+(i-1),t,st.type===i-1?'chosen':'')).join('')}</div><div class="settings">${mode===0?sel('set',[[0,'全部来源'],...sets.map(n=>[n,titleOf(n)+' · '+(n>13?names[n-14]:topics[n-1])])],st.set,'按作业筛选'):mode===2?sel('reason',opts,st.filter,'筛选错因或掌握状态'):''}${bt('mix',ic('shuffle',16)+(st.mix?'随机练习':'顺序练习'),st.mix?'on':'','title="切换顺序或随机练习"')}</div></div>`
}
function starButton(q){return bt('star:'+q.id,ic('star',20)+(card(q).star?'已加入错题集':'加入错题集'),'star '+(card(q).star?'gold':''),'aria-pressed="'+!!card(q).star+'"')}
function notes(q){
 let c=card(q);return `<section class="notes"><h4>${ic('edit',16)}错因笔记 <small>自动保存</small></h4><div class="chips">${reasons.map((r,i)=>bt('why:'+i,r,c.reason===r?'on':'')).join('')}</div><textarea id="note" rows="2" placeholder="哪里卡住了？下次要留意什么？" aria-label="我的错因">${esc(c.note)}</textarea></section>`
}
function solution(q){
 const answer=q.opts?'<b>'+q.a+'</b>　'+fmt(q.opts[letters.indexOf(q.a)]):q.a.split(/,\\(?:quad| )/).map(formula).join('，<wbr> ');
 const choice=q.type===0,fill=q.type===1;
 const lines=q.steps.map(s=>'<li>'+fmt(s)+'</li>').join('');
 const steps='<h4>'+(choice?'选项解析':fill?'填空推导':'解答过程')+'</h4><ol>'+lines+'</ol>';
 const result='<div class="answer"><h4>'+(fill?'依次填入':'参考答案')+'</h4><div>'+answer+'</div></div>';
 return '<div class="solution '+(choice?'choice':'worked')+'">'+(choice?result+steps:steps+(fill?result:''))+
 '<div class="meta">考点　'+esc(q.point)+'<br>出处　'+source(q)+' · '+(q.set>13?names[q.ch]:topics[q.set-1])+'</div></div>'
}
function answerUI(q,val,show,exam){
 if(q.opts)return `<div class="options">${q.opts.map((opt,i)=>{let a=letters[i];return bt('choose:'+a,`<b>${a}</b><span>${fmt(opt,true)}</span>`,(a===val?'selected ':'')+(show?(q.a===a?'right':a===val?'wrong':''):''),'aria-pressed="'+(val===a)+'" '+(show?'disabled':''))}).join('')}</div>`
 return `<textarea id="draft" rows="${q.type===1?2:4}" placeholder="${q.type===1?'输入答案，多空用逗号隔开':'在这里写解题步骤，或在纸上完成后记录结果…'}" aria-label="我的答案" ${show?'readonly':''}>${esc(val)}</textarea>${!show?`<div class="mathbar">${['π','∞','√','²','³','∫','′','→','∪','≤','≥'].map(s=>bt('ins:'+s,s)).join('')}</div>`:''}`
}
function judge(q,v){
 if(q.opts)return v===q.a?1:0
 let norm=s=>s.normalize('NFKC').replace(/\s/g,'').replace(/，|、|；|;/g,',').replace(/−/g,'-').replace(/pi/gi,'π')
 if(q.accept&&norm(v)===norm(q.accept))return 1
 return null
}
function rating(q){
 let c=card(q),auto=judge(q,c.val||'')
 if(q.opts&&c.val)return `<div class="rating">${auto?'回答正确':'回答有误，看看下面的解析'}${bt('retry','重新作答','text')}</div>`
 return `<div class="rating"><span>${auto?'答案匹配，可调整评分':'对照解析，记录本次结果'}</span>${[0,.5,1].map((s,i)=>bt('rate:'+s,['不会','部分正确','答对了'][i],c.score===s?'on':'')).join('')}${bt('retry','重做','text')}</div>`
}
function grid(arr){
 return `<div class="matrix">${arr.map((q,i)=>bt('goto:'+i,i+1,(index()===i?'here ':active?(db.exam.vals[q.id]?.trim()?'seen':''):mastered(q)?'seen':done(q)?'miss':''))).join('')}</div>`
}
function task(arr){
 let q=arr[index()],c=card(q),val=active?db.exam.vals[q.id]||'':c.val||'',show=!active&&open;
 return `<article class="panel task" id="task"><div class="row"><div class="line"><span class="tag">${types[q.type]}</span>${bt('grid',`<strong>${index()+1}</strong> / ${arr.length} ${ic('grid',16)}`,'num','title="打开题号导航"')}</div>${active?'<span class="muted">交卷后查看答案</span>':starButton(q)}</div>
 ${gridOpen?grid(arr):''}<div class="statement">${questionText(q.q)}</div>
 ${answerUI(q,val,show,active)}
 ${active?'':`<div class="origin">${ic('book',16)}<span>${source(q)}</span></div>`}
 <div class="controls">${active?bt('submit','交卷','primary'):bt('reveal',ic('eye')+(show?'收起解析':q.opts&&val?'提交并查看解析':'查看答案与解析'),'primary')}<div class="line">${bt('prev',ic('prev',15)+'上一题','outline',index()===0?'disabled':'')}${index()===arr.length-1?bt(active?'submit':'finish',active?'完成答卷':'本组小结','outline'):bt('next','下一题'+ic('next',15),'outline')}</div></div>
 ${show?solution(q)+rating(q):''}
 ${!active&&c.star?notes(q):''}</article>
 ${!active?`<div class="point">${ic('pin',16)}考点<span>${q.point}</span>${done(q)?'<em>'+['待巩固','部分正确','已掌握'][c.score*2]+'</em>':''}</div>`:''}`
}
function wrongList(arr){
 const group=names.map((n,i)=>{let a=arr.filter(q=>q.ch===i);return a.length?`<h3>${n}<small>${a.length} 题</small></h3>${a.map(q=>`<div class="item"><button data-do="read:${arr.indexOf(q)}"><strong>${q.point}</strong><small>${types[q.type]} · ${source(q)}</small>${card(q).note?'<span class="summary">'+esc(card(q).note)+'</span>':''}</button><span class="pill">${card(q).reason||'未分类'}</span><span class="status">${mastered(q)?'已掌握':'待掌握'}</span>${bt('read:'+arr.indexOf(q),ic('next',16),'','aria-label="查看错题"')}</div>`).join('')}`:''}).join('')
 return `<section class="panel missed"><div class="row"><b>已选 ${arr.length} 题</b>${bt('start',ic('play',16)+'错题回顾考试','primary')}</div>${group}</section>`
}
function draw(top=false){
 if(active){examDraw();save();return}
 nav();let arr=questions();if(review&&open&&mode===2&&arr.length===0){review=false;open=false}if(st.i>=arr.length||st.i<0)st.i=0
 let empty=mode===2&&!starred().length;
 main.innerHTML=hero()+(db.exam?.paused?`<div class="panel resume row"><span>暂存的错题考试 · ${db.exam.ids.length} 题</span>${bt('resume','继续考试','primary')}</div>`:'')+`<div class="layout">${aside()}<section class="rightcol">${filters()}${!arr.length?`<div class="panel empty">${ic(empty?'star':'book',36)}<h2>${empty?'错题集还是空的':'没有符合条件的题目'}</h2><p>${empty?'练习时点击题目旁的星标，就能在这里记录错因并组卷。':'换一个章节或题型试试。'}</p>${bt(empty?'mode:0':'clear',empty?'去专题复习':'清除筛选','primary')}</div>`:mode===2&&!review?wrongList(arr):(mode===2?bt('back',ic('prev',15)+'返回错题列表','back'):'')+task(arr)}</section></div>`
 let strip=$('.chs'),chosen=$('.chs .chosen');if(strip&&chosen&&strip.scrollWidth>strip.clientWidth)strip.scrollLeft=chosen.offsetLeft-strip.offsetLeft-(strip.clientWidth-chosen.offsetWidth)/2;
 db.view=states;db.mode=mode;save();if(top)window.scrollTo(0,0)
}
function modal(title,content){
 pop.innerHTML=`<div class="row"><h2>${title}</h2>${bt('close',ic('close',21),'','aria-label="关闭"')}</div>${content}`;if(!pop.open)pop.showModal();pop.scrollTop=0
}
function stat(a){let d=a.filter(done).length,m=a.filter(mastered).length;return `<div class="stat"><span><b>${d} / ${a.length}</b>已练习</span><span><b>${m}</b>已掌握</span><span><b>${percentage(m,a.length)}%</b>掌握率</span></div>`}
function log(){
 modal('学习记录',stat(bank)+`<p>掌握率按最近一次得满分的题数占全部题数计算。只查看解析不计分。错题考试每题等分，部分正确计半分。</p><h4>章节掌握率</h4>${names.map((n,i)=>{let a=bank.filter(q=>q.ch===i),p=percentage(a.filter(mastered).length,a.length);return `<div class="chapterstat"><span>${n}</span><div class="track"><div style="width:${a.filter(mastered).length*100/a.length}%"></div></div><b>${p}%</b></div>`}).join('')}<h4>错题回顾考试</h4>${db.history.map((h,i)=>bt('history:'+i,`${new Date(h.at).toLocaleDateString()} · ${h.ids.length} 题 <b>${h.score} 分</b> ${ic('next',15)}`,'hist')).join('')||'<p>暂无考试记录</p>'}<h4>本地备份</h4><p>记录仅保存在这个浏览器中。清除网站数据或换设备前，请先导出备份。</p><div class="line">${bt('export',ic('save',16)+'导出记录','outline')}${bt('import','导入记录','outline')}<input type="file" id="file" accept="application/json" hidden></div>`)
}
function examDraw(){
 nav();let e=db.exam,arr=questions(),filled=arr.filter(q=>e.vals[q.id]?.trim()).length
 if(e.stage==='rate'){
 let q=arr[e.i]
 main.innerHTML=`<section class="panel exam"><div class="row"><h2>对照解析自评</h2>待评 ${arr.filter(x=>e.marks[x.id]==null).length} 题</div><p>选择题和答案完全匹配的填空已计分。其余题请对照步骤判断，每题等分。</p><div class="statement">${questionText(q.q)}</div><h4>我的作答</h4><div class="response">${esc(e.vals[q.id]||'未填写')}</div>${solution(q)}<div class="controls">${[0,.5,1].map((v,i)=>bt('mark:'+v,['错误 · 0%','部分正确 · 50%','正确 · 100%'][i],i===2?'primary':'outline')).join('')}</div></section>`
 }else{
 main.innerHTML=`<section class="exhead"><div class="row"><h2>错题回顾考试</h2>${bt('pause','暂存退出','outline')}</div><div class="row"><span>已答 ${filled} / ${arr.length} 题 · 满分 100 分</span><span id="clock"></span></div></section>${task(arr)}`;tick()
 }
}
function tick(){if(!active||!$('#clock'))return;let e=db.exam,s=Math.floor((Date.now()-e.start+e.elapsed)/1000);$('#clock').textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
setInterval(tick,1000)
function nextMark(){
 let e=db.exam;e.i=e.ids.findIndex(id=>e.marks[id]==null)
 if(e.i!==-1){draw(true);window.scrollTo(0,0);return}
 let total=0
 e.ids.forEach(id=>{let c=edit(by[id]);c.score=e.marks[id];c.val=e.vals[id]||'';total+=c.score})
 let result={ids:e.ids,marks:e.marks,vals:e.vals,score:Math.round(1000*total/e.ids.length)/10,at:Date.now(),elapsed:e.elapsed};
 db.exam=null;active=false;db.history.unshift(result);review=false;open=false;st.i=0;draw(true);showHistory(0)
}
function showHistory(i){
 let h=db.history[i],m=h.ids.filter(id=>h.marks[id]===1).length
 modal('错题回顾成绩',`<div class="stat"><span><b>${h.score} 分</b>总分 100</span><span><b>${m} / ${h.ids.length}</b>完全正确</span><span><b>${percentage(m,h.ids.length)}%</b>本卷掌握率</span></div><p>作答用时 ${Math.floor(h.elapsed/60000)} 分 ${Math.floor(h.elapsed/1000)%60} 秒 · 每题等分，部分正确得半分</p>${h.ids.map((id,j)=>{let q=by[id];return `<details><summary>${j+1}. ${q.point} · ${['错误','部分正确','正确'][h.marks[id]*2]}</summary><div class="statement">${questionText(q.q)}</div>${q.opts?answerUI(q,h.vals[id],true,true):''}<div class="response">我的答案　${esc(h.vals[id]||'未作答')}</div>${solution(q)}</details>`}).join('')}<div class="line">${bt('close','完成','primary')}${bt('log','全部记录','outline')}</div>`)
}
function start(){
 let arr=questions()
 if(db.exam){modal('有一份暂存的考试',`<p>上次的 ${db.exam.ids.length} 道题和作答仍然保留。继续答题，或放弃上次答卷并重新组卷。</p><div class="line">${bt('resume','继续答题','primary')}${bt('new','重新组卷','outline')}</div>`);return}
 preview()
}
function preview(){
 modal('开始错题回顾',`<p>本次包含当前筛选出的全部 ${questions().length} 道错题，共 100 分，每题等分。交卷前不显示考点、答案或笔记。</p><p>选择题自动判分。填空答案完全匹配时自动计分，其余填空和解答题对照解析自评。未作答计零分，纸上作答请在输入框记录结果。</p>${bt('begin','开始考试','primary')}`)
}
function modify(delta){Object.assign(st,{i:0},delta);open=false;review=false;gridOpen=false;draw()}
let imported
function restore(data){
 if(!data||data.format!=='calc-b-v1'||!Array.isArray(data.history)||!data.cards)throw Error()
 let clean={cards:{},history:[],exam:null};
 for(let q of bank){
 let c=data.cards[q.id];if(!c)continue
 clean.cards[q.id]={val:String(c.val??''),score:[0,.5,1].includes(c.score)?c.score:null,reason:reasons.includes(c.reason)?c.reason:'',note:String(c.note??''),star:!!c.star}
 }
 for(let h of data.history){
 if(!h.ids?.length||!Array.isArray(h.ids)||!h.ids.every(id=>typeof id==='string'&&Object.hasOwn(by,id)&&[0,.5,1].includes(h.marks[id]))||!h.vals||![h.score,h.elapsed,h.at].every(Number.isFinite))throw Error()
 clean.history.push(h)
 }
 return clean
}
document.addEventListener('input',e=>{
 let q=cur()
 if(e.target.id==='draft'){
 if(active){db.exam.vals[q.id]=e.target.value;let a=db.exam;$('.exhead .row:last-child span').textContent='已答 '+a.ids.filter(id=>a.vals[id]?.trim()).length+' / '+a.ids.length+' 题 · 满分 100 分'}
 else edit(q).val=e.target.value
 save()
 }
 if(e.target.id==='note'){edit(q).note=e.target.value;save()}
})
document.addEventListener('change',async e=>{
 let t=e.target
 if(t.id==='set')modify({set:+t.value})
 if(t.id==='reason')modify({filter:t.value})
 if(t.id==='file'&&t.files.length){
 try{imported=restore(JSON.parse(await t.files[0].text()));modal('导入记录',`<p>备份含 ${Object.keys(imported.cards).length} 条题目记录及 ${imported.history.length} 次考试。导入会替换当前记录及暂存的答卷。</p>${bt('restore','确认替换','primary')} ${bt('close','取消','outline')}`)}
 catch{toast('文件格式不正确，请选择本站导出的 JSON 文件')}
 }
})
document.addEventListener('click',ev=>{
 let b=ev.target.closest('button[data-do]');if(!b||b.disabled)return
 let [cmd,p]=b.dataset.do.split(':'),q=cur(),arr=questions(),e=db.exam
 switch(cmd){
 case 'mode':modeTo(+p);break
 case 'type':modify({type:+p});break
 case 'ch':modify({ch:+p,set:0});break
 case 'clear':modify(fresh());break
 case 'mix':modify({mix:!st.mix,seed:1+Math.floor(Math.random()*1e8)});break
 case 'prev':move(index()-1);break
 case 'next':move(index()+1);break
 case 'goto':move(+p);break
 case 'grid':gridOpen=!gridOpen;draw();break
 case 'star':{
 let c=edit(by[p]);c.star=!c.star
 if(mode===2&&!c.star)review=false
 draw();toast(c.star?'已加入错题集，可在题后记录错因':'已移出错题集，笔记仍保留');break}
 case 'why':{
 let c=edit(q);c.reason=c.reason===reasons[p]?'':reasons[p];if(mode===2&&!questions().includes(q)){st.filter='all';st.i=questions().indexOf(q)}draw();break}
 case 'ins':{let t=$('#draft');t.setRangeText(p,t.selectionStart,t.selectionEnd,'end');t.dispatchEvent(new Event('input',{bubbles:true}));t.focus();break}
 case 'choose':if(active)e.vals[q.id]=p;else edit(q).val=p;draw();break
 case 'reveal':open=!open;if(open&&card(q).val?.trim()){let result=judge(q,card(q).val);if(result!=null){edit(q).score=result;if(mode===2&&!questions().includes(q)){st.filter='all';st.i=questions().indexOf(q)}}}draw();if(open&&$('.solution').getBoundingClientRect().top>innerHeight-120)$('.controls').scrollIntoView({block:'start',behavior:'smooth'});break
 case 'retry':edit(q).val='';open=false;draw();$('#task').scrollIntoView({block:'start'});break
 case 'rate':edit(q).score=+p;if(mode===2&&!questions().includes(q)){st.filter='all';st.i=questions().indexOf(q)}draw();toast('已更新掌握情况');break
 case 'read':review=true;move(+p);break
 case 'back':review=false;draw();break
 case 'finish':modal('本组练习小结',stat(arr)+'<p>掌握率按本组最近一次得满分的题数占比计算。未评分的题目不计入已练习。</p>'+bt('first','回到首题','primary')+' '+bt('log','学习记录','outline'));break
 case 'first':pop.close();move(0);break
 case 'close':pop.close();break
 case 'log':log();break
 case 'history':showHistory(+p);break
 case 'start':start();break
 case 'new':preview();break
 case 'begin':db.exam={ids:arr.map(q=>q.id),i:0,stage:'doing',vals:{},marks:{},elapsed:0,start:Date.now()};active=true;pop.close();gridOpen=false;draw();window.scrollTo(0,0);break
 case 'pause':e.elapsed+=Date.now()-e.start;e.paused=true;active=false;gridOpen=false;draw(true);break
 case 'resume':e.paused=false;e.start=Date.now();active=true;pop.close();draw();window.scrollTo(0,0);break
 case 'submit':{let n=e.ids.filter(id=>!e.vals[id]?.trim()).length;modal('确认交卷？',`<p>${n?'还有 '+n+' 道题未作答，交卷后这些题计零分。':'已全部作答。'}提交后将锁定答卷，再进行评分。</p>${bt('grade','确认交卷','primary')} ${bt('close','继续答题','outline')}`);break}
 case 'grade':pop.close();e.elapsed+=Date.now()-e.start;e.stage='rate';e.ids.forEach(id=>{let v=e.vals[id]?.trim();e.marks[id]=v?judge(by[id],v):0});nextMark();break
 case 'mark':e.marks[q.id]=+p;nextMark();break
 case 'export':{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({format:key,cards:db.cards,history:db.history})],{type:'application/json'}));a.download='高数复习记录-'+new Date().toLocaleDateString('sv-SE')+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);break}
 case 'import':$('#file').click();break
 case 'restore':if(imported){db=imported;states=[fresh(),fresh(),fresh()];pop.close();modeTo(0);toast('学习记录已导入')}break
 }
})
active=!!db.exam&&!db.exam.paused
draw()

