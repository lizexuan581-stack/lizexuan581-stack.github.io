'use strict';
const $=id=>document.getElementById(id),KEY='writing-notes-progress-v1';
let saved={};try{saved=JSON.parse(localStorage.getItem(KEY)||'{}');if(!saved||Array.isArray(saved)||typeof saved!=='object')saved={}}catch{$('storage-note').hidden=false}
let view='notes',section=0,queue=[],pos=0,revealed=false;
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function save(){try{localStorage.setItem(KEY,JSON.stringify(saved))}catch{$('storage-note').hidden=false}progress()}
function progress(){let n=CARDS.filter(c=>saved[c.id]==='master').length;$('learned').textContent=n;$('progress-total').textContent=' / '+CARDS.length;$('progressbar').style.width=(100*n/CARDS.length)+'%'}
$('total').textContent=CARDS.length;
SECTIONS.forEach((s,i)=>{let b=document.createElement('button');b.textContent=i===0?'背诵路线':s.title.replace(/^[一二三四五六]、/,'').replace('附录：','');b.onclick=()=>{section=i;$('search').value='';renderNotes()};$('contents').append(b)});
function renderNotes(){let q=$('search').value.trim().toLowerCase();document.querySelectorAll('#contents button').forEach((b,i)=>b.classList.toggle('active',!q&&i===section));let parts=q?SECTIONS.map(s=>({...s,blocks:s.blocks.filter(b=>b.text.toLowerCase().includes(q))})).filter(s=>s.blocks.length):[SECTIONS[section]];$('reading').innerHTML=parts.length?parts.map(s=>'<h2>'+esc(s.title)+'</h2>'+s.blocks.map((b,i)=>b.heading?'<h3>'+esc(b.text)+'</h3>':'<p'+(i===0?' class="source-note"':'')+'>'+esc(b.text)+'</p>').join('')).join(''):'<h2>没有找到相关内容</h2><p>试试“原因”“坚持”或英文关键词。</p>'}
$('search').oninput=renderNotes;
for(const g of [...new Set(CARDS.map(c=>c.group))]){let o=document.createElement('option');o.value=g;o.textContent=g;$('category').append(o)}
function setView(v){view=v;document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===v)));$('notes').hidden=v!=='notes';$('practice').hidden=v==='notes';if(v!=='notes')renderCard()}
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>setView(b.dataset.view));
$('start').onclick=()=>{setView('cards');$('workspace').scrollIntoView({behavior:'smooth'})};$('read-start').onclick=()=>{setView('notes');$('workspace').scrollIntoView({behavior:'smooth'})};
function makeQueue(){queue=CARDS.filter(c=>($('category').value==='all'||c.group===$('category').value)&&($('scope').value==='all'||($('scope').value==='todo'?saved[c.id]!=='master':saved[c.id]==='hard')));pos=0;renderCard()}
function renderCard(){let c=queue[pos];$('empty').hidden=!!c;$('study').hidden=!c;if(!c)return;revealed=false;let zh=$('direction').value==='zh';$('card-group').textContent=c.group+({master:' · 已记住',hard:' · 需要复习'}[saved[c.id]]||'');$('card-counter').textContent=(pos+1)+' / '+queue.length;$('prompt').textContent=zh?c.zh:c.en;$('answer').textContent=zh?c.en:c.zh;$('prompt-label').textContent=zh?'看中文，回忆英文':'看英文，回忆中文';$('writing').hidden=view!=='quiz';$('typed').value='';$('answer-box').hidden=true;$('reveal').hidden=false;$('feedback').textContent='';$('master').disabled=$('hard').disabled=true;$('previous').disabled=pos===0;$('next').disabled=pos===queue.length-1}
function normalize(s){return s.toLowerCase().normalize('NFKC').replace(/[’‘]/g,"'").replace(/[.,!?;:。，！？；：]/g,'').replace(/\s+/g,' ').trim()}
$('reveal').onclick=()=>{revealed=true;$('answer-box').hidden=false;$('reveal').hidden=true;$('master').disabled=$('hard').disabled=false;if(view==='quiz'&&$('typed').value.trim())$('feedback').textContent=normalize($('typed').value)===normalize($('answer').textContent)?'与参考表达一致。再试着脱离提示说一遍。':'已显示参考表达，请对照拼写、搭配和句子结构自行核对。'};
function mark(status){if(!revealed||!queue[pos])return;saved[queue[pos].id]=status;save();if(($('scope').value==='todo'&&status==='master')||($('scope').value==='hard'&&status!=='hard')){queue.splice(pos,1);pos=Math.min(pos,Math.max(0,queue.length-1))}else if(pos<queue.length-1)pos++;renderCard()}
$('master').onclick=()=>mark('master');$('hard').onclick=()=>mark('hard');$('previous').onclick=()=>{if(pos>0){pos--;renderCard()}};$('next').onclick=()=>{if(pos<queue.length-1){pos++;renderCard()}};
['category','scope'].forEach(id=>$(id).onchange=makeQueue);$('direction').onchange=renderCard;
$('shuffle').onclick=()=>{for(let i=queue.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[queue[i],queue[j]]=[queue[j],queue[i]]}pos=0;renderCard()};
$('reset').onclick=()=>{if(confirm('清除这个浏览器中的作文笔记学习记录？')){saved={};save();makeQueue()}};
progress();renderNotes();makeQueue();
