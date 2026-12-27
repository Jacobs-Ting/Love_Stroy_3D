const $=id=>document.getElementById(id),dialog=document.querySelector('dialog'),small=matchMedia('(max-width:850px),(max-height:600px)')
const world=makeWorld(document.querySelector('canvas'))
const slots=Array(6).fill(null)
function selectBook(i){
 book=i;saved=slots[i]||load();title()
}
$('one').onclick=()=>selectBook(0)
$('two').onclick=()=>selectBook(1)
$('three').onclick=()=>selectBook(2)
$('four').onclick=()=>selectBook(3)
$('five').onclick=()=>selectBook(4)
$('six').onclick=()=>selectBook(5)
let saved=load(),data=saved||fresh(),node,log,tab=0,folded=small.matches,teamOpen=!small.matches,unread=new Set(),automatic=false,playing=false,shown=0,last=0,due=0
function button(parent,label,fn,cls=''){
 let b=document.createElement('button');b.textContent=label;b.className=cls;b.onclick=e=>{e.stopPropagation();fn()};parent.append(b);return b
}
function title(){
 playing=false;setAuto(false);document.body.className='title';world([0,5,6,8,9,16][book],['','mid','plain','','','pose'][book],0,true)
 $('one').classList.toggle('on',!book);$('two').classList.toggle('on',book===1);$('three').classList.toggle('on',book===2);$('four').classList.toggle('on',book===3);$('five').classList.toggle('on',book===4);$('six').classList.toggle('on',book===5)
 document.querySelector('footer span:last-child').textContent=book===5?'CHAPTER　06　 /　 ALWAYS TOGETHER':book===4?'CHAPTER　05　 /　 FIRST MEETING':book===3?'CHAPTER　04　 /　 SAVE THE DATE':book===2?'CHAPTER　03　 /　 FRIDAY NIGHT':book?'CHAPTER　02　 /　 THURSDAY NIGHT':'CHAPTER　01　 /　 MONDAY NIGHT'
 let el=$('starts');el.replaceChildren();saved=slots[book]||load()
 if(saved)button(el,'繼續故事　→',()=>start(saved),'primary')
 button(el,saved?'重新開始':'開始故事　→',()=>saved?confirmReset():start(fresh(data.speed)),saved?'':'primary')
}
function start(d){
 if(book===4&&!d.outing){
 let earlier=slots[3]
 try{earlier??=JSON.parse(localStorage.getItem('resume-meetup-v1'))}catch{}
 d.outing=[meeting.day,meeting.place].map(i=>earlier?.answers?.[i]===1?1:0)
 }
 dialog.close();try{localStorage.setItem('teammate-book',String(book))}catch{}data=d;playing=true;document.body.className='';folded=small.matches;teamOpen=!small.matches;unread.clear();tab=0;setAuto(false);render()}
function confirmReset(){modal('重新開始','<p>將覆蓋第'+'一二三四五六'[book]+'章進度，其他章的存檔會保留。</p>');button($('content'),'確定重玩',()=>start(fresh(data.speed)),'primary')}
function modal(title,html){setAuto(false);$('content').innerHTML='<h3>'+title+'</h3>'+html;dialog.showModal();dialog.scrollTop=0}
$('closeBtn').onclick=()=>dialog.close()
$('menu').onclick=()=>{modal(book===5?'第六章　固定隊友':book===4?'第五章　聚會現場':book===3?'第四章　線下聚會':book===2?'第三章　魔寵培養':book?'第二章　影盟之戰':'第一章　了解看看','<p>'+(storageOK?'進度已自動儲存在這個瀏覽器。':'瀏覽器禁止儲存，目前僅保留本次進度。')+'</p>');if(book===3&&node.id>=meeting.open)button($('content'),'聚會票選',showPoll);if(book===1&&node.id>=story.findIndex((s,i)=>i>=chapter2&&s.chat))button($('content'),'分場表',assignments);button($('content'),'回標題',()=>{dialog.close();title()});button($('content'),'重新開始',confirmReset)}
$('cards').onclick=()=>modal(clan,profiles.map((values,i)=>'<section><b>'+[male,female][i]+'　／　'+party[i]+'</b><br>'+['竹科・資深 RF 硬體工程師','信義區・科技業獵人頭'][i]+'<br>'+values.map((v,j)=>['性別外觀','職業','共鳴','戰鬥等級','破甲值','護甲值','效力值','抗性值'][j]+'　'+v).join('<br>')+'</section>').join('')+'故事角色設定，數值並非官方門檻。')
$('historyBtn').onclick=()=>{modal('閱讀紀錄',log.map(([s,t])=>'<p><b>'+s+'</b><br>'+t+'</p>').join(''));dialog.scrollTop=dialog.scrollHeight}
function photoButton(i){
 const [file,name,alt]=album[i]
 return '<button class="thumb" data-pic="'+i+'" aria-label="放大'+name+'"><img src="'+file+'" alt="'+alt+'"></button>'
}
function openPhoto(i){
 if(!data.chat.some(msg=>msg[3]===i))return
 const [file,name,alt]=album[i]
 modal(name,'<img class="largePhoto" src="'+file+'" alt="'+alt+'">')
}
function photoView(){
 const el=$('photo')
 el.hidden=node.photo===undefined
 el.replaceChildren()
 if(el.hidden)return
 let i=node.photo,[file,name,alt]=album[i]
 el.innerHTML='<img src="'+file+'" alt="'+alt+'"><span>'+name+'　⤢</span>'
 el.onclick=()=>openPhoto(i)
}
function chatView(){
 let el=$('chat');el.replaceChildren();el.hidden=!data.chat.length||!!node.work||book===4&&[11,12,13,14,1].includes(node.scene)
 if(el.hidden)return
 el.className=folded?'fold':''
 if(folded){
 let msg=node.chat
 if(msg&&small.matches){el.classList.add('preview');el.insertAdjacentHTML('beforeend','<span class="ch'+msg[0]+'">●【'+channels[msg[0]]+'】'+party[msg[1]]+'</span><div>'+msg[2]+'</div>')}
 button(el,msg&&small.matches?'展開 ›':'☷ 頻道'+(unread.size?'　● 新訊息':''),()=>{folded=false;if(small.matches)teamOpen=false;panels()});return}
 unread.delete(tab)
 let tabs=document.createElement('div');el.append(tabs)
 channels.forEach((c,i)=>button(tabs,c+(unread.has(i)?' •':''),()=>{tab=i;chatView()},tab===i?'on ch'+i:'ch'+i))
 button(tabs,'−',()=>{folded=true;panels()})
 let partner=book===4&&node.scene!==4||book===2||node.scene===1?dawn:strong
 el.insertAdjacentHTML('beforeend','<small>'+(tab===2?'私訊對象・'+partner:tab===0?clan:book===5?'影盟之戰':book>=3?'年度聚會':book===2?'魔寵工坊':book?'影盟之戰・卓越｜文字隊頻':'地獄骨夾　八人團')+'</small><div id="feed"></div>')
 let feed=$('feed');feed.innerHTML=data.chat.filter(a=>a[0]===tab).map(([c,i,t,pic])=>'<div><span class="ch'+c+'">【'+channels[c]+'】</span><strong>'+party[i]+'</strong>　'+t+(pic===undefined?'':photoButton(pic))+'</div>').join('')||'目前沒有訊息'
 feed.querySelectorAll('[data-pic]').forEach(btn=>btn.onclick=()=>openPhoto(+btn.dataset.pic))
 feed.scrollTop=feed.scrollHeight
}
function assignments(){
 modal('影盟之戰・分場表',`<p>每週四 20:00　｜　每場八人</p>
 <section>永恆幻影　對　暮色航線<br>先摧毀對方水晶塔的氏族獲勝。</section>
 <div class="tiers">${tiers.map(t=>'<span class="'+(field===t?'selected':'')+'">'+t+'</span>').join('')}</div>
 <p><b>本週卓越場　8 / 8</b></p>
 ${[['前線',0,1,2,7],['側翼',4,6],['守塔',3,5]].map(([job,...ids])=>'<section><b>'+job+'</b><br>'+ids.map(i=>party[i]).join('、')+'</section>').join('')}
 <p>族長晚風的安排</p>
 <p>黎明共鳴 ${profiles[0][2]}、破甲 ${profiles[0][4]}，負責推進拆塔。阿強共鳴 ${profiles[1][2]}、護甲 ${profiles[1][5]}，負責掩護和回防。兩人全程用文字配合。</p>`)
}
function showPoll(){modal('聚會票選',pollMarkup(data.id,data.answers))}
function panels(){
 chatView()
 let poll=$('poll');poll.replaceChildren()
 poll.hidden=book!==3||node.id<meeting.open||node.work!=null||![3,8].includes(node.scene)||(small.matches&&!folded)
 if(!poll.hidden){
 const detailed=(node.id<=meeting.place+1||node.id===meeting.reveal||node.id===meeting.reveal+1)
 poll.classList.toggle('detailed',detailed);poll.classList.toggle('results',node.id>=meeting.reveal)
 if(detailed&&(!small.matches||!node.chat))poll.innerHTML=pollMarkup(node.id,data.answers)
 else button(poll,node.id>=meeting.reveal?'開票結果 ›':'聚會選票 ›',showPoll)
 }
 let el=$('team');el.replaceChildren();el.hidden=book===3||![3,5].includes(node.scene)||!!node.work||(small.matches&&!folded)
 if(el.hidden)return
 button(el,(book?'卓越　隊伍 ':'五王 '+node.wins+'/5　隊伍 ')+(8-node.left)+'/8 '+(teamOpen?'−':'+'),()=>{teamOpen=!teamOpen;panels()})
 el.classList.toggle('raised',small.matches&&!!node.chat);if(book&&teamOpen)button(el,'分場表 ›',assignments)
 if(teamOpen)party.forEach((name,i)=>{let off=i>=8-node.left,ok=i!==1&&i!==6||i===6&&node.ready>=7||node.ready===8;el.insertAdjacentHTML('beforeend','<div>'+name+'<i>'+(off?'離隊':ok?'✓ 就緒':'待準備')+'</i></div>')})
}
function render(){
 node=resolve(data.id,data);({log,chat:data.chat}=records(data));save(data);saved=slots[book]=data
 let score=$('score');score.hidden=!node.hp
 if(node.hp)score.innerHTML=[clan,rival].map((name,i)=>'<div>'+name+'　'+node.hp[i]+'%<div><i style="width:'+node.hp[i]+'%"></i></div></div>').join('')
 petPanel()
 photoView()
 world(node.scene,node.action,node.wins)
 $('location').textContent=node.time+'　'+(node.location||places[node.scene])
 if(node.chat){tab=node.chat[0];if(folded)unread.add(tab)}
 $('work').hidden=!node.work
 if(node.work){let [from,msg]=node.work;$('work').innerHTML='<img src="'+(from===female?'zhixia.jpeg':'yiheng.jpeg')+'" alt="'+from+'的 LinkedIn 頭像">'+'<strong>LinkedIn　訊息</strong>'+from+' · '+(from===female?'科技招募顧問':'RF 硬體工程師')+'<p>'+msg+'</p>';$('work').scrollTop=0}
 panels()
 $('speaker').textContent=node.speaker
 $('line').className=node.speaker===narr?'narration':node.speaker.endsWith('心聲')?'thought':''
 $('line').textContent='';$('options').replaceChildren();$('next').hidden=false;$('next').textContent='下一句　›';$('speed').textContent='字速・'+'慢中快'[data.speed]
 $('reader').querySelector('article').scrollTop=0
 shown=0;last=performance.now();due=0
 $('auto').disabled=!!(node.end||node.choices||node.go);if($('auto').disabled)setAuto(false)
 if(node.end)finish()
}
function finish(){
 shown=node.text.length;$('line').textContent=node.text;due=performance.now()+1500+shown*92
 let el=$('options');el.replaceChildren()
 $('next').hidden=!!(node.choices||node.end)
 el.classList.toggle('ballot',!!node.ballot)
 el.classList.toggle('guess',node.photo===3&&!!node.choices)
 if(node.choices)node.choices.forEach(([label],i)=>button(el,label,()=>{data.answers[data.id]=i;render()}))
 if(node.go)$('next').textContent=node.go+' ›'
 if(node.end&&book===5)button(el,'回看合照',()=>{
 modal('永恆幻影・相簿',album.map((_,i)=>photoButton(i)).join(''))
 $('content').querySelectorAll('[data-pic]').forEach(btn=>btn.onclick=()=>openPhoto(+btn.dataset.pic))
 })
 if(node.end){button(el,'重新遊玩',()=>start(fresh(data.speed)),'primary');if(book<5)button(el,['第二章・影盟之戰','第三章・魔寵培養','第四章・線下聚會','第五章・聚會現場','第六章・固定隊友'][book],()=>{book++;start(slots[book]||load()||fresh(data.speed))},'primary')
 else button(el,'回標題',title)}
}
function advance(){
 if(!playing||dialog.open)return
 if(shown<node.text.length)return finish()
 if(node.choices||node.end)return
 data.id++;render()
}
function setAuto(v){automatic=v;$('auto').classList.toggle('on',v);$('auto').textContent=v?'Ⅱ　暫停':'▷　自動'}
$('auto').onclick=()=>{if(node.choices||node.end||node.go)return finish();setAuto(!automatic);due=performance.now()+1800}
$('speed').onclick=()=>{data.speed=(data.speed+1)%3;save(data);$('speed').textContent='字速・'+'慢中快'[data.speed]}
$('next').onclick=advance;document.querySelector('article').onclick=advance;document.querySelector('canvas').onclick=advance
document.addEventListener('keydown',e=>{if(playing&&!dialog.open&&!e.repeat&&[' ','Enter','ArrowRight'].includes(e.key)&&(!e.target.matches('button:focus-visible')||e.key==='ArrowRight')){e.preventDefault();advance()}})
small.onchange=()=>{folded=small.matches;teamOpen=!folded;if(playing)panels()}
function petPanel(){
 $('petInfo').hidden=book!==2&&node.action!=='success'
 $('petInfo').textContent=node.action==='success'?'✦　阿強的第一隻救星魔寵　✦':node.pet||''
}
function tick(t){

 if(playing&&!dialog.open&&!document.hidden){
 if(shown<node.text.length){
 let dt=[86,48,17][data.speed],count=Math.floor((t-last)/dt)
 if(count>0){last+=count*dt;shown+=count;if(shown>=node.text.length)finish();else $('line').textContent=node.text.slice(0,shown)}
 }else if(automatic&&t>=due)advance()
 }
 requestAnimationFrame(tick)
}
try{book=[0,1,2,3,4,5][Number(localStorage.getItem('teammate-book'))]||0}catch{}
title();requestAnimationFrame(tick)
