/* 互動：3D 模型、心臟、神經、肌肉、呼吸、腎臟、回授、受力、材料、血流、微流體、訊號、神經工程、影像、字卡、自測、進度。內容資料在 data.js。 */
{
const VER=new URL(document.currentScript.src).search; // 模型跟著這個檔案的 ?v= 換版本
const id=i=>document.getElementById(i),$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const press=(box,b)=>$$('button',box).forEach(x=>x.setAttribute('aria-pressed',x===b));
const outs=(el,rows)=>{el.innerHTML=rows.map(([k,v,u])=>`<div><dt>${k}</dt><dd>${v}<small>${u||''}</small></dd></div>`).join('')};
const fill=e=>e.style.setProperty('--p',(e.value-e.min)/(e.max-e.min)*100+'%');
const unit=(i,v,u)=>{id(i).innerHTML=`${v}<small>${u}</small>`};
/* 圖隨寬度重畫 */
const redraw=new Map(),ro=new ResizeObserver(es=>es.forEach(e=>redraw.get(e.target)?.()));
const chart=(el,fn)=>{redraw.set(el,fn);ro.observe(el)};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

/* ================= 進度：只存在這個瀏覽器 ================= */
const KEY='biomedical-engineering-v1',S={done:{},cards:{},best:null,qz:{},miss:{},fresh:{d:0,n:0,x:0},at:null,saved:0,from:'all'};
try{const o=JSON.parse(localStorage.getItem(KEY));for(const k in S)if(o?.[k])S[k]=o[k]}catch{}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}}
/* 間隔複習，字卡和錯題共用：第 l 級隔 GAP[l] 天再考。紀錄是 {l 級數, t 上次作答的時間} */
const GAP=[0,1,2,4,7,15,30],day=t=>Math.floor((t-new Date(t).getTimezoneOffset()*6e4)/864e5);
const wait=r=>day(r.t)+GAP[Math.min(r.l,6)]-day(Date.now()),later=n=>n<=1?'明天':n===2?'後天':n+' 天後';
const OUT=9,qid=q=>{let h=5381;for(const c of q.q)h=(h*33^c.codePointAt(0))>>>0;return q.c+'-'+h.toString(36)}; // OUT：錯題連對三次，不再考
/* 字卡有三種：root 字根、term 各章詞彙、part 部位。同一個英文只留一張。
   key 是紀錄用的代號：字根和詞彙用英文本身，部位用 @ 加代號 */
const KIND={root:'字根',term:'詞彙',part:'部位'},DECK=(()=>{const seen=new Set,out=[],add=(key,k,en,zh,o)=>{const b=en.replace(/ *\(.*?\)/g,'').toLowerCase();if(!seen.has(b)){seen.add(b);out.push({key,k,en,zh,...o})}};
  for(const[w,s,z]of WORDS)add(w,'root',w,z,{s});for(const i in PARTS)add('@'+i,'part',PARTS[i].en,PARTS[i].zh,{i,n:PARTS[i].n});for(const c in GLOSS)for(const[z,w]of GLOSS[c])add(w,'term',w,z,{c});return out})();
if(!KIND[S.from])S.from='all';
const cardsDue=()=>DECK.filter(d=>S.cards[d.key]&&wait(S.cards[d.key])<=0),missAll=()=>QUIZ.filter(q=>(S.miss[qid(q)]?.l??OUT)<OUT),missDue=()=>missAll().filter(q=>wait(S.miss[qid(q)])<=0);
/* 目錄與「讀完了」 */
const sheet=id('sheet'),bar=id('bar');
sheet.innerHTML=id('toc').innerHTML+'<a href="#me"><b>進度</b><span>匯出、匯入</span></a><a href="#top"><b>3D 模型</b><span>回到最上面</span></a><p>讀完的章節會打勾。</p>';
const openToc=v=>{sheet.hidden=!v;bar.setAttribute('aria-expanded',v)};
bar.onclick=()=>openToc(sheet.hidden);sheet.onclick=e=>{if(e.target.closest('a'))openToc(false)};
document.addEventListener('pointerdown',e=>{if(!sheet.hidden&&!e.target.closest('#sheet,#bar'))openToc(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!sheet.hidden){openToc(false);bar.focus()}});
/* 可以讀的章節，和一章底下的所有區塊 */
const READ=$$('[data-done]').map(b=>b.dataset.done),parts=k=>{const r=[id(k)];for(let e=r[0].nextElementSibling;e&&!e.id;e=e.nextElementSibling)if(e.tagName==='SECTION')r.push(e);return r};
/* 手機上方那一條：捲過目錄才出現，寫著現在在哪一章 */
{
const links=$$('a[href^="#"]',id('toc')).map(a=>[a,id(a.hash.slice(1))]),toc=id('toc');let at=null,tick=0;
const where=()=>{tick=0;const past=toc.getBoundingClientRect().bottom<0;bar.hidden=!past;if(!past)openToc(false);
  let now=links[0][0];for(const[a,s]of links)if(s.getBoundingClientRect().top<140)now=a;if(now===at)return;at=now;
  id('barN').textContent=$('b',now).textContent;id('barS').textContent=$('span',now).textContent;$$('a',sheet).forEach(a=>a.hash===now.hash?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))};
/* 停下來讀三秒，就記住在哪一章、哪個小標 */
let still=0;const stay=()=>{const k=at?.hash.slice(1);if(!READ.includes(k)||id(k).getBoundingClientRect().top>200)return;
  let h='';for(const s of parts(k))for(const x of $$('h2,h3',s))if(x.getBoundingClientRect().top<170)h=x.textContent;S.at={k,h,t:Date.now()};save()};
addEventListener('scroll',()=>{if(!tick)tick=requestAnimationFrame(where);clearTimeout(still);still=setTimeout(stay,3000)},{passive:true});addEventListener('resize',where);where();
}
function paint(){
  $$('.toc a,#sheet a').forEach(a=>a.classList.toggle('done',!!S.done[a.hash.slice(1)]?.v));
  $$('[data-done]').forEach(b=>{const v=!!S.done[b.dataset.done]?.v;b.setAttribute('aria-pressed',v);b.textContent=v?'讀完了 ✓':'這章讀完了'});me();hello();
}
$$('[data-done]').forEach(b=>b.onclick=()=>{const k=b.dataset.done;S.done[k]={v:S.done[k]?.v?0:1,t:Date.now()};paint();save()});

/* 詞彙表：選一章，遮住一邊自己考自己 */
{
const dl=id('glList'),sel=id('glSel'),hide=id('glHide');let how='';
sel.innerHTML=Object.keys(GLOSS).map(k=>`<button data-k="${k}">${CH[k]}</button>`).join('');
const mask=()=>{dl.className=how;$$('dt,dd',dl).forEach(x=>{x.classList.remove('on');x.removeAttribute('tabindex')});if(how)$$(how==='hz'?'dt':'dd',dl).forEach(x=>x.tabIndex=0);$$('button',hide).forEach(b=>b.setAttribute('aria-pressed',b.dataset.h===how))};
const load=k=>{press(sel,$(`[data-k=${k}]`,sel));dl.innerHTML=GLOSS[k].map(([a,b])=>`<div><dt>${a}</dt><dd lang="en">${b}</dd></div>`).join('');mask()};
sel.onclick=e=>{const b=e.target.closest('button');if(b)load(b.dataset.k)};
hide.onclick=e=>{const b=e.target.closest('button');if(b){how=how===b.dataset.h?'':b.dataset.h;mask()}};
const flip=e=>{const t=how&&e.target.closest(how==='hz'?'dt':'dd');if(t)t.classList.toggle('on')};
dl.addEventListener('click',flip);dl.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();flip(e)}});
$$('[data-gl]').forEach(b=>b.onclick=()=>{load(b.dataset.gl);id('vocab').scrollIntoView({behavior:calm?'auto':'smooth'})});load('structure');
}
$$('input[type=range]').forEach(e=>{fill(e);e.addEventListener('input',()=>fill(e))});

/* ================= 3D 模型 ================= */
{
const cv=id('cv'),stage=id('stage'),lab=id('lab'),base=i=>i.replace(/_[LR]$/,'');
const BACK=new Set(['trapezius','latdorsi','cuff','teresmajor','triceps','erector','glutmax','glutmed','hamstrings','calf','achilles','scapula','calcaneus','thoracic']);
const ORG={lung:['#e9a79c','#6b2c35',.12],airway:['#e4efe9','#4f8088',.1],diaphragm:['#c9423f','#4a0f18',.14],kidney:['#b8383c','#3f0c16',.3],urinary:['#f0dcb4','#7a5038',.15]};
const mat=(i,l)=>l==='skeleton'?(i==='disc'||i==='costal'?['#cfe3e0','#4a7f86',.05]:['#fff4de','#7a5038',.07]):i==='heart'?['#c8323a','#3f0c16',.25]:l==='heart'?['#e0443f','#5a0f18',.2]:ORG[i.replace(/_[LR]$/,'')]||(i==='achilles'?['#efe3d2','#8a6a58',.1]:['#cf4440','#4a0f18',.16]);
const hex=()=>{const c=getComputedStyle(stage).backgroundColor.match(/[\d.]+/g);return c&&c.length<4&&+c[0]+ +c[1]+ +c[2]?'#'+c.slice(0,3).map(v=>(+v).toString(16).padStart(2,'0')).join(''):dark()?'#0a3b47':'#0b4f5e'};
const dark=()=>document.documentElement.dataset.theme?document.documentElement.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;
let V=null;try{V=Viewer(cv,{half:821.305,field:dark()?'#0a3b47':'#0b4f5e',material:mat,still:calm,onframe:label,onlost(){stage.closest('.hero').classList.remove('live');V=null}})}catch{V=null}
const fine=matchMedia('(pointer:fine)').matches;
let mus=true,hrt=false,sel=null,quiz=null,live=false;
const VIEW={full:[1770,[0,0,0]],up:[1010,[0,345,0]],low:[1010,[0,-330,0]]};
const near=(y,to)=>to+Math.round((y-to)/(2*Math.PI))*2*Math.PI;
function fly(H,t,yaw,pitch=.04){if(!V)return;const g=V.goal;g.H=H;g.t=t.slice();if(yaw!=null)g.yaw=near(g.yaw,yaw);g.pitch=pitch;V.kick()}
const nameOf=p=>{const P=PARTS[base(p.id)],s=p.id.endsWith('_L')?['左','left ']:p.id.endsWith('_R')?['右','right ']:['',''];return[s[0]+P.zh,s[1]+P.en,P]};
function apply(){
  if(!V)return;
  for(const p of V.parts){
    let g=1;if(p.layer==='muscle'&&(!mus||hrt))g=0;if(hrt&&/^(ribs|sternum|costal)$/.test(p.id))g=.13;
    if(p.layer==='organ')g=!hrt?0:p.id==='lung_L'||p.id==='lung_R'&&sel&&!/^lung/.test(sel.id)?.27:1;
    const on=sel===p;p.sel=on;p.ghost=on?1:g;p.dim=sel&&!on?1:0;
  }
  id('tMus').setAttribute('aria-pressed',mus&&!hrt);id('tHeart').setAttribute('aria-pressed',hrt);V.kick();
}
/* 標註線 */
const SHOW=[['deltoid',[-205,455,10]],['forearm_flex',[-235,130,10],'前臂屈肌'],['humerus_L',[204,370,-20]],['ribs',[120,330,60]],['hip_L',[112,75,0]]];
const SHOWO=[['lung_R',[-100,440,55]],['airway',[-6,600,15],'氣管'],['heart',[40,415,70]],['diaphragm',[95,285,50]],['kidney_L',[62,225,-10]]],HOME={H:800,t:[0,330,0]};
let labels=[];
function setLabels(){
  const free=!sel&&!quiz&&live&&(hrt?Math.abs(V.goal.H-HOME.H)<2&&V.goal.t[1]===HOME.t[1]:mus&&Math.abs(V.goal.H-1010)<2&&V.goal.t[1]===345);
  const L=sel?[[sel,sel.c]]:free?(hrt?SHOWO:SHOW).map(([i,c,s])=>[V.byId[i],c,s]).filter(x=>x[0]):[];
  lab.innerHTML=L.map(([p])=>`<g><line/><circle r="3.5" fill="#fff"/><text></text></g>`).join('');
  labels=L.map(([p,c,s],i)=>{const g=lab.children[i],t=$('text',g);t.textContent=sel||!s&&/_[LR]$/.test(p.id)&&hrt?nameOf(p)[0]:s||PARTS[base(p.id)].zh;if(sel)t.style.fontSize='18px';return{c,g,t,w:t.getComputedTextLength()}});
}
function label(){
  if(!labels.length)return;const[W,H]=V.size,front=Math.cos(V.cam.yaw)>.55||sel;
  const q=labels.map(l=>{const[x,y]=V.project(l.c);return{l,x,y,left:sel?x<W/2:l.c[0]<0}});
  for(const side of[true,false]){let min=20;for(const a of q.filter(a=>a.left===side).sort((a,b)=>a.y-b.y)){
    const y=Math.max(min,Math.min(H-16,sel?a.y-34:a.y-12));min=y+30;const tx=side?14:W-14-a.l.w,lx=side?tx+a.l.w+6:tx-6,g=a.l.g;
    g.style.opacity=front&&a.x>4&&a.x<W-4&&a.y>4&&a.y<H-4?1:0;a.l.t.setAttribute('x',tx);a.l.t.setAttribute('y',y+6);
    const n=g.children[0];n.setAttribute('x1',lx);n.setAttribute('y1',y);n.setAttribute('x2',a.x);n.setAttribute('y2',a.y);g.children[1].setAttribute('cx',a.x);g.children[1].setAttribute('cy',a.y);
  }}
}
/* 說明卡 */
const cN=id('cName'),cE=id('cEn'),cT=id('cNote'),cA=id('cAct');
const card=(a,b,c,btns=[])=>{cN.textContent=a;cE.textContent=b;cT.textContent=c;cA.hidden=!btns.length;cA.replaceChildren(...btns.map(([t,f,go])=>{const x=document.createElement('button');x.textContent=t;x.onclick=f;if(go)x.className='go';return x}))};
const idle=()=>hrt&&live?card('點一個器官','右肺是完整的，左肺做成透明','透過左肺看得到支氣管和心臟，下面的圓頂是橫膈，再下面是腎臟、輸尿管和膀胱。'):card('點一塊骨頭或肌肉',live?(fine?'拖曳旋轉，按 ＋ － 縮放':'左右拖曳旋轉，兩指縮放'):V?'模型載入中…':'這個瀏覽器沒辦法顯示 3D，可以用「找部位」看說明','模型的右半身留著主要肌肉，左半身只有骨骼。點下去會看到名稱，以及它在力學上做什麼。');
const jump=k=>()=>id(k).scrollIntoView({behavior:calm?'auto':'smooth'});
function info(P,zh,en,p){card(zh,en,P.n,[...(p?[['靠近看',()=>zoomTo(p)]]:[]),...(P.go?[[`去看「${CH[P.go]}」這章`,jump(P.go)]]:[])])}
function pickPart(p){sel=p;apply();setLabels();V.kick();if(p){const[a,b,P]=nameOf(p);info(P,a,b,p)}else idle();id('find').value=p?base(p.id):''}
function zoomTo(p){const k=base(p.id),s=p.c[0]<-12?-1:p.c[0]>12?1:0,yaw=BACK.has(k)?s<0?-2.55:s>0?2.55:Math.PI:s*.4;
  fly(Math.max(170,Math.min(1200,p.r*2.7)),p.c,yaw,/talus|calcaneus|tarsals|metatarsals|toes/.test(k)?.32:.05);press(id('views'),null)}
/* 考認骨頭 */
const REG=[[['skull','mandible','cervical'],430,[0,690,0],.45],[['thoracic','sternum','ribs','costal','clavicle','humerus'],690,[40,450,0],.3],[['scapula'],640,[0,450,0],2.7],[['radius','ulna','carpals','metacarpals','fingers'],500,[262,40,0],.25],[['lumbar','sacrum','hip'],520,[0,140,0],.25],[['femur','patella','tibia','fibula'],1000,[70,-400,0],.35],[['talus','calcaneus','metatarsals','toes'],300,[92,-745,20],.7]];
const REGM=[[['masseter','temporalis','scm'],430,[-30,690,0],-.7],[['deltoid','pecmajor','serratus','rectusabd','extoblique'],780,[-100,340,0],-.5],[['trapezius','latdorsi','cuff','teresmajor'],780,[-80,400,0],-2.75],[['biceps','brachialis','forearm_flex'],620,[-230,210,0],-.35],[['triceps','forearm_ext'],620,[-230,210,0],-2.4],[['tfl','quads','sartorius','adductors'],900,[-100,-130,0],-.5],[['glutmax','glutmed','hamstrings'],900,[-100,-130,0],-2.4],[['tibant','fibularis'],640,[-100,-570,0],-.9],[['calf','achilles'],640,[-100,-570,0],-2.6]];
const quizOf=l=>Object.keys(PARTS).filter(k=>PARTS[k].h&&V.parts.some(p=>base(p.id)===k&&p.layer===l));
function chooseQuiz(){if(sel)pickPart(null);const b=quizOf('skeleton').length,m=quizOf('muscle').length;card('考你認部位','會說出名稱，你在模型上點','點錯一次會給提示。先挑一種：',[[`骨骼 ${b} 題`,()=>startQuiz('skeleton'),1],[`肌肉 ${m} 題`,()=>startQuiz('muscle'),1],['先不要',idle]])}
function startQuiz(l){mus=l==='muscle';hrt=false;sel=null;quiz={l,list:shuffle(quizOf(l)),i:-1,ok:0,n:0};id('ask').textContent='結束';id('ask').setAttribute('aria-pressed',true);press(id('views'),null);askNext()}
function tag(P){const t=id('askTag');t.hidden=!P;if(P){t.textContent='點出'+P.zh;const e=document.createElement('span');e.textContent=P.en;t.append(e)}}
function endQuiz(){const q=quiz;quiz=null;tag();id('ask').textContent='考我';id('ask').setAttribute('aria-pressed',false);sel=null;mus=true;apply();setLabels();
  if(q&&q.n)card(`認對 ${q.ok}／${q.n}`,'每次出題順序都不同','認錯的部位可以用「找部位」再看一次說明。');else idle()}
function askNext(){const q=quiz;q.i++;if(q.i>=q.list.length)return endQuiz();const k=q.list[q.i],P=PARTS[k];q.miss=0;q.shut=false;sel=null;apply();setLabels();tag(P);
  const r=(q.l==='muscle'?REGM:REG).find(r=>r[0].includes(k));fly(r[1],r[2],r[3],r[1]===300?.35:.05);
  card(`點出${P.zh}`,`第 ${q.i+1}／${q.list.length} 題，認對 ${q.ok} 題`,'鏡頭已經帶到附近。可以旋轉、放大再點。',[['給提示',()=>{cT.textContent=P.h}],['跳過',()=>answer(null)]])}
function answer(p){const q=quiz,k=q.list[q.i],P=PARTS[k];if(q.shut)return;
  if(p&&base(p.id)===k){q.shut=true;tag();q.n++;if(!q.miss)q.ok++;sel=p;apply();setLabels();card(`對，${P.zh}`,P.en,P.n,[['下一題',askNext,1]]);return}
  if(p&&q.miss<1){q.miss++;cT.textContent=`你點到的是${PARTS[base(p.id)].zh}。提示：${P.h}`;return}
  q.shut=true;tag();q.n++;sel=V.byId[k+'_L']||V.byId[k];apply();setLabels();card(`在這裡：${P.zh}`,P.en,P.n,[['下一題',askNext,1]])}
/* 觸控：左右拖曳旋轉，上下留給捲動頁面，兩指縮放 */
const pt=new Map();let moved=0,t0=0,pinch=0;
cv.addEventListener('pointerdown',e=>{if(!live)return;pt.set(e.pointerId,[e.clientX,e.clientY]);if(pt.size===1){moved=0;t0=e.timeStamp}else{moved=99;pinch=0}if(e.pointerType==='mouse'){cv.setPointerCapture(e.pointerId);cv.style.cursor='grabbing'}});
cv.addEventListener('pointermove',e=>{const a=pt.get(e.pointerId);if(!a||!live)return;const dx=e.clientX-a[0],dy=e.clientY-a[1],g=V.goal,[W,H]=V.size;
  if(pt.size===1){moved+=Math.abs(dx)+Math.abs(dy);if(moved>5){g.yaw-=dx*.0085;if(e.pointerType==='mouse')g.pitch=Math.max(-.9,Math.min(1.2,g.pitch+dy*.006));Object.assign(V.cam,{yaw:g.yaw,pitch:g.pitch});V.kick()}}
  a[0]=e.clientX;a[1]=e.clientY;
  if(pt.size===2){const[p,q]=[...pt.values()],d=Math.hypot(p[0]-q[0],p[1]-q[1]),mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2;
    if(pinch){g.H=Math.max(140,Math.min(2000,g.H*pinch.d/d));const k=g.H/H,c=Math.cos(g.yaw),s=Math.sin(g.yaw),ux=(mx-pinch.x)*k,uy=(my-pinch.y)*k;g.t[0]-=ux*c;g.t[2]+=ux*s;g.t[1]=Math.max(-840,Math.min(840,g.t[1]+uy));V.cam.H=g.H;V.cam.t=g.t.slice();press(id('views'),null);setLabelsSoon();V.kick()}
    pinch={d,x:mx,y:my}}});
let soon=0;const setLabelsSoon=()=>{clearTimeout(soon);soon=setTimeout(setLabels,160)};
const up=e=>{const had=pt.delete(e.pointerId);cv.style.cursor='';pinch=0;if(!had||e.type!=='pointerup'||moved>9||e.timeStamp-t0>600||pt.size)return;
  const r=cv.getBoundingClientRect(),p=V.at(e.clientX-r.left,e.clientY-r.top,e.pointerType==='mouse'?3:11);if(quiz){if(p)answer(p)}else pickPart(p===sel?null:p)};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('wheel',e=>{if(!e.ctrlKey||!live)return;e.preventDefault();V.goal.H=Math.max(140,Math.min(2000,V.goal.H*Math.exp(e.deltaY*.01)));V.kick()},{passive:false});
const zoom=f=>{if(!V)return;const g=V.goal;if(sel&&f<1)g.t=sel.c.slice();g.H=Math.max(140,Math.min(2000,g.H*f));press(id('views'),null);setLabels();V.kick()};
id('zin').onclick=()=>zoom(.68);id('zout').onclick=()=>zoom(1.45);
id('views').onclick=e=>{const b=e.target.closest('button');if(!b||!V)return;const v=b.dataset.v;
  if(v==='flip'){V.goal.yaw+=Math.PI;V.kick();b.textContent=Math.cos(V.goal.yaw)<0?'正面':'背面';return}
  press(id('views'),b);const[H,t]=VIEW[v];V.goal.H=H;V.goal.t=t.slice();V.kick();setLabels()};
id('tMus').onclick=()=>{if(hrt){hrt=false;mus=true}else mus=!mus;if(sel&&sel.layer==='muscle'&&!mus)pickPart(null);apply();if(V)setLabels()};
id('tHeart').onclick=()=>{hrt=!hrt;if(!V)return;if(quiz)endQuiz();if(hrt){pickPart(null);fly(HOME.H,HOME.t,-.2);press(id('views'),null)}else{pickPart(null);fly(...VIEW.up,-.42);press(id('views'),$('[data-v=up]'))}apply();setLabels()};
id('ask').onclick=()=>{if(!V||!live)return;quiz?endQuiz():chooseQuiz()};
/* 找部位 */
const find=id('find'),grp=(n,f)=>{const o=document.createElement('optgroup');o.label=n;for(const k in PARTS)if(f(k)){const x=document.createElement('option');x.value=k;x.textContent=PARTS[k].zh+'　'+PARTS[k].en;o.append(x)}find.append(o)};
const ks=Object.keys(PARTS),m0=ks.indexOf('masseter'),h0=ks.indexOf('heart'),o0=ks.indexOf('lung');grp('骨骼',k=>ks.indexOf(k)<m0);grp('肌肉',k=>ks.indexOf(k)>=m0&&ks.indexOf(k)<h0);grp('心血管',k=>ks.indexOf(k)>=h0&&ks.indexOf(k)<o0);grp('內臟',k=>ks.indexOf(k)>=o0);
find.onchange=()=>{const k=find.value,P=PARTS[k];if(!P)return;const p=V&&live&&(V.byId[k+'_L']||V.byId[k]);if(!p){info(P,P.zh,P.en);return}
  if(quiz)endQuiz();if(p.layer==='muscle'){mus=true;hrt=false}else hrt=p.layer==='heart'||p.layer==='organ';pickPart(p);zoomTo(p);setLabels()};
/* 載入 */
idle();
if(V)(async()=>{try{
  const get=n=>fetch('model/'+n+'.json'+VER).then(r=>{if(!r.ok)throw 0;return r.json()}),A=get('bones'),B=get('soft');A.catch(()=>{});B.catch(()=>{});
  for(const L of[A,B]){const R=await L;for(let i=0;i<R.length;i++){V.add(R[i]);if(i%8===7)await new Promise(r=>setTimeout(r))}}
  live=true;if(!calm){V.cam.yaw=-.95}V.goal.yaw=-.42;apply();stage.closest('.hero').classList.add('live');if(!sel)idle();setLabels();document.fonts?.ready.then(setLabels);
  get('organs').then(R=>{R.forEach(V.add);apply();setLabels()}).catch(()=>{}); // 內臟晚一點載入，不拖慢第一個畫面
}catch{card('模型沒有載入成功','重新整理再試一次','下面的章節和互動圖都還能用。')}})();
const theme=()=>{if(V)V.field=dark()?'#0a3b47':'#0b4f5e'};new MutationObserver(theme).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});matchMedia('(prefers-color-scheme:dark)').addEventListener('change',theme);
}

/* ================= 心臟：Simaan 左心模型，隱式解 ================= */
const heart={};
{
const Rm=.005,Ra=.001,Rc=.0398,Cr=4.4,Cs=1.33,Ca=.08,Ls=.0005,Emin=.06,V0=10;
const En=t=>{const a=(t/.7)**1.9;return 1.55*a/(1+a)/(1+(t/1.17)**21.9)};
const A=new Float64Array(30);
function solve(x){ // 5×5 高斯消去，A 的第 6 欄是右手邊
  for(let i=0;i<5;i++){let p=i;for(let r=i+1;r<5;r++)if(Math.abs(A[r*6+i])>Math.abs(A[p*6+i]))p=r;
    if(p!==i)for(let c=i;c<6;c++){const t=A[i*6+c];A[i*6+c]=A[p*6+c];A[p*6+c]=t}
    for(let r=i+1;r<5;r++){const f=A[r*6+i]/A[i*6+i];if(f)for(let c=i;c<6;c++)A[r*6+c]-=f*A[i*6+c]}}
  for(let i=4;i>=0;i--){let s=A[i*6+5];for(let c=i+1;c<5;c++)s-=A[i*6+c]*x[c];x[i]=s/A[i*6+i]}
}
heart.run=function({hr,e,r,v},beats=16){
  const tc=60/hr,n=Math.round(tc/.001),d=tc/n,T=.2+.15*tc,E=new Float64Array(n);for(let i=0;i<n;i++)E[i]=(e-Emin)*En(((i+1)%n)*d/T)+Emin;
  const x=[0,8,80,80,0];x[0]=v-Cr*8-Cs*80-Ca*80;const y=x.slice(),R={V:[],P:[],A:[],L:[],m:[],a:[],E:[],n,tc};let m=false,a=false;
  for(let b=0;b<beats;b++)for(let i=0;i<n;i++){const k=E[i];
    for(let q=0;q<4;q++){const g=m?1/Rm:0,h=a?1/Ra:0;A.fill(0);
      A[0]=1+d*(g+h)*k;A[1]=-d*g;A[3]=-d*h;A[5]=x[0];
      A[6]=-d*g*k/Cr;A[7]=1+d*(1/(r*Cr)+g/Cr);A[8]=-d/(r*Cr);A[11]=x[1];
      A[13]=-d/(r*Cs);A[14]=1+d/(r*Cs);A[16]=-d/Cs;A[17]=x[2];
      A[18]=-d*h*k/Ca;A[21]=1+d*h/Ca;A[22]=d/Ca;A[23]=x[3];
      A[26]=d/Ls;A[27]=-d/Ls;A[28]=1+d*Rc/Ls;A[29]=x[4];
      solve(y);const p=k*y[0],m2=y[1]>p,a2=p>y[3];if(m2===m&&a2===a)break;m=m2;a=a2}
    for(let j=0;j<5;j++)x[j]=y[j];
    if(b===beats-1){R.V.push(x[0]+V0);R.P.push(k*x[0]);R.A.push(x[3]);R.L.push(x[1]);R.m.push(m);R.a.push(a);R.E.push(k)}}
  const mx=a=>Math.max(...a),mn=a=>Math.min(...a);R.edv=mx(R.V);R.esv=mn(R.V);R.sv=R.edv-R.esv;R.ef=R.sv/R.edv*100;R.co=R.sv*hr/1000;R.sys=mx(R.A);R.dia=mn(R.A);R.lap=R.L.reduce((s,v)=>s+v,0)/n;R.hr=hr;R.e=e;return R};
heart.PRE={rest:{hr:75,e:2.8,r:1,v:258},run:{hr:140,e:3.8,r:.45,v:309},htn:{hr:75,e:2.8,r:1.6,v:258},hf:{hr:95,e:.8,r:1.25,v:330}};
const SAY={rest:'這是課本的休息值。左心室每一下推出大約六成的血，剩下的留在裡面。',
run:'心率和收縮力上升，周邊血管放鬆，每分鐘的輸出量變成休息時的兩倍多。',
htn:'只把周邊阻力調到 1.6 倍，其他沒動。壓力升高，每一下推出去的血反而變少。剛剛猜對了嗎？',
hf:'收縮力掉到三分之一以下，身體留住水分把心室撐大來補償。射出分率只剩兩成多，血往左心房和肺的方向積。'};
const pv=id('lvPV'),tm=id('lvT'),beat=id('lvBeat'),ctl={hr:id('hr'),e:id('em'),r:id('sr'),v:id('vt')};
const rest=heart.run(heart.PRE.rest);let cur=rest,mode='rest';
const path=(X,Y)=>X.map((x,i)=>(i?'L':'M')+x.toFixed(1)+' '+Y[i].toFixed(1)).join('');
function drawPV(){const w=pv.clientWidth,h=innerWidth<900?244:320;if(!w)return;pv.setAttribute('height',h);const L=40,R=8,T=26,B=42,xm=Math.max(200,Math.ceil(cur.edv/50)*50),ym=Math.max(150,Math.ceil(Math.max(...cur.P)/50)*50),X=v=>L+(w-L-R)*v/xm,Y=p=>h-B-(h-T-B)*p/ym;
  const st=Math.max(1,Math.floor(cur.n/260)),loop=r=>{const a=[],b=[];for(let i=0;i<r.n;i+=st){a.push(X(r.V[i]));b.push(Y(r.P[i]))}return path(a,b)+'Z'};
  let g='';for(let p=0;p<=ym;p+=50)g+=`<line x1="${L}" x2="${w-R}" y1="${Y(p)}" y2="${Y(p)}" stroke="#fff" stroke-opacity="${p?.14:.5}"/><text x="${L-7}" y="${Y(p)+5}" text-anchor="end">${p}</text>`;
  for(let v=0;v<=xm;v+=50)g+=`<text x="${X(v)}" y="${h-B+19}" text-anchor="${v===xm?'end':'middle'}">${v}</text>`;
  const pe=ym*.97,ve=pe/cur.e+V0,cut=ve>xm?(xm-V0)*cur.e:pe,vx=Math.min(ve,xm);
  g+=`<line x1="${X(V0)}" y1="${Y(0)}" x2="${X(vx)}" y2="${Y(cut)}" stroke="var(--cy)" stroke-width="1.5" stroke-dasharray="5 5"/>`;
  const lx=X(vx)+7,right=lx+110<w;g+=`<text x="${right?lx:X(vx)-7}" y="${Y(cut)+ (right?9:-7)}" ${right?'':'text-anchor="end"'} style="fill:var(--cy)">斜率＝收縮力</text>`;
  if(cur!==rest)g+=`<path d="${loop(rest)}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.5"/>`;
  g+=`<path d="${loop(cur)}" fill="var(--coral)" fill-opacity=".2" stroke="var(--coral)" stroke-width="3" stroke-linejoin="round"/>`;
  const mxv=(cur.edv+cur.esv)/2,my=Y(Math.max(...cur.P)*.42);g+=`<text class="t" x="${X(mxv)}" y="${my}" text-anchor="middle" style="fill:var(--on)">${Math.round(cur.sv)} mL</text>`;
  const i=Math.min(cur.n-1,Math.round(beat.value/100*(cur.n-1)));g+=`<circle cx="${X(cur.V[i])}" cy="${Y(cur.P[i])}" r="8" fill="var(--bone)" stroke="var(--dark)" stroke-width="2"/>`;
  g+=`<text x="0" y="13">左心室壓力 mmHg</text><text x="${w-R}" y="${h-4}" text-anchor="end">左心室體積 mL</text>`;pv.innerHTML=g}
function drawT(){const w=tm.clientWidth,h=186;if(!w)return;const L=40,R=8,T=28,B=26,ym=Math.max(150,Math.ceil(Math.max(...cur.P)/50)*50),X=i=>L+(w-L-R)*i/(cur.n-1),Y=p=>h-B-(h-T-B)*p/ym,st=Math.max(1,Math.floor(cur.n/300));
  const ln=a=>{const p=[],q=[];for(let i=0;i<cur.n;i+=st){p.push(X(i));q.push(Y(a[i]))}return path(p,q)};let g='';
  for(let p=0;p<=ym;p+=50)g+=`<line x1="${L}" x2="${w-R}" y1="${Y(p)}" y2="${Y(p)}" stroke="#fff" stroke-opacity="${p?.14:.5}"/><text x="${L-7}" y="${Y(p)+5}" text-anchor="end">${p}</text>`;
  g+=`<path d="${ln(cur.A)}" fill="none" stroke="var(--cy)" stroke-width="2.5"/><path d="${ln(cur.P)}" fill="none" stroke="var(--coral)" stroke-width="3"/>`;
  g+=`<text x="0" y="13">壓力 mmHg</text><text x="${w-R-58}" y="13" text-anchor="end" style="fill:var(--coral)">左心室</text><text x="${w-R}" y="13" text-anchor="end" style="fill:var(--cy)">主動脈</text>`;
  const i=Math.min(cur.n-1,Math.round(beat.value/100*(cur.n-1)));g+=`<line x1="${X(i)}" x2="${X(i)}" y1="${T}" y2="${h-B}" stroke="var(--bone)" stroke-width="2"/><text x="${L}" y="${h-6}">0</text><text x="${w-R}" y="${h-6}" text-anchor="end">${cur.tc.toFixed(2)} 秒</text>`;tm.innerHTML=g}
function phase(){const i=Math.min(cur.n-1,Math.round(beat.value/100*(cur.n-1))),up=cur.E[Math.min(cur.n-1,i+1)]>=cur.E[i];
  const[a,b]=cur.a[i]?['射血期','主動脈瓣開，二尖瓣關。心室壓力超過主動脈，血被推出去。']:cur.m[i]?['充填期','二尖瓣開，主動脈瓣關。血從左心房流進來，體積變大。']:up?['等容收縮期','兩個瓣膜都關著。心肌用力，壓力快速上升，體積不變。']:['等容舒張期','兩個瓣膜都關著。心肌放鬆，壓力快速下降，體積不變。'];
  id('lvPh').textContent=a;id('lvValve').textContent=b}
function show(){
  outs(id('lvOut'),[['心搏量',Math.round(cur.sv),'mL'],['射出分率',Math.round(cur.ef),'%'],['心輸出量',cur.co.toFixed(1),'L/min'],['血壓<span class="thin"> mmHg</span>',Math.round(cur.sys)+'/'+Math.round(cur.dia),'<span class="wide">mmHg</span>']]);
  unit('hrO',ctl.hr.value,'bpm');unit('emO',Math.round(ctl.e.value/2.8*100),'%');unit('srO',Math.round(ctl.r.value*100),'%');unit('vtO',Math.round(ctl.v.value/258*100),'%');
  const s=(d,u)=>Math.abs(d)<1?'差不多':(d>0?'多':'少')+' '+Math.abs(Math.round(d))+' '+u;
  id('lvSay').textContent=SAY[mode]||`跟休息時比，心搏量${s(cur.sv-rest.sv,'mL')}，收縮壓${Math.abs(cur.sys-rest.sys)<1?'差不多':(cur.sys>rest.sys?'高 ':'低 ')+Math.abs(Math.round(cur.sys-rest.sys))+' mmHg'}。白線是休息時的迴圈。`;
  drawPV();drawT();phase()}
const live=()=>{cur=heart.run({hr:+ctl.hr.value,e:+ctl.e.value,r:+ctl.r.value,v:+ctl.v.value});show()};
let raf=0;for(const k in ctl)ctl[k].addEventListener('input',()=>{mode='';press(id('lvPre'),null);cancelAnimationFrame(raf);raf=requestAnimationFrame(live)});
id('lvPre').onclick=e=>{const b=e.target.closest('button');if(!b)return;mode=b.dataset.p;press(id('lvPre'),b);const p=heart.PRE[mode];for(const k in ctl){ctl[k].value=p[k];fill(ctl[k])}cur=mode==='rest'?rest:heart.run(p);show()};
beat.addEventListener('input',()=>{drawPV();drawT();phase()});chart(pv,drawPV);chart(tm,drawT);show();
}

/* ================= 神經：霍奇金－赫胥黎 ================= */
{
const ia=id('ia'),gp=id('gp'),el=id('hhC'),T=45,dt=.01,t1=4;let tr=[],hit=[false,false],pk=0;
function run(I,gap){let v=-65,m=.0529,h=.5961,n=.3177;const N=T/dt,V=new Float64Array(N);hit=[false,false];pk=-99;const t2=t1+gap;
  for(let i=0;i<N;i++){const t=i*dt,am=Math.abs(v+40)<1e-6?1:.1*(v+40)/(1-Math.exp(-(v+40)/10)),bm=4*Math.exp(-(v+65)/18),ah=.07*Math.exp(-(v+65)/20),bh=1/(1+Math.exp(-(v+35)/10)),an=Math.abs(v+55)<1e-6?.1:.01*(v+55)/(1-Math.exp(-(v+55)/10)),bn=.125*Math.exp(-(v+65)/80);
    m+=dt*(am*(1-m)-bm*m);h+=dt*(ah*(1-h)-bh*h);n+=dt*(an*(1-n)-bn*n);
    const s=(t>=t1&&t<t1+1)||(t>=t2&&t<t2+1)?I:0,o=v;v+=dt*(s-120*m**3*h*(v-50)-36*n**4*(v+77)-.3*(v+54.387));V[i]=v;if(o<0&&v>=0)hit[t<t2?0:1]=true;if(v>pk)pk=v}return V}
function draw(){const w=el.clientWidth,h=300;if(!w)return;const L=40,R=8,TT=26,B=58,X=t=>L+(w-L-R)*t/T,Y=v=>TT+(50-v)/140*(h-TT-B);let g='';
  for(const v of[40,0,-40,-80])g+=`<line x1="${L}" x2="${w-R}" y1="${Y(v)}" y2="${Y(v)}" stroke="#fff" stroke-opacity=".14"/><text x="${L-7}" y="${Y(v)+5}" text-anchor="end">${v<0?'−'+-v:v}</text>`;
  g+=`<line x1="${L}" x2="${w-R}" y1="${Y(-55)}" y2="${Y(-55)}" stroke="var(--cy)" stroke-width="1.5" stroke-dasharray="5 5"/><text x="${w-R}" y="${Y(-55)-7}" text-anchor="end" style="fill:var(--cy)">課本門檻 −55 mV</text>`;
  let d='';for(let i=0;i<tr.length;i+=12)d+=(i?'L':'M')+X(i*dt).toFixed(1)+' '+Y(tr[i]).toFixed(1);g+=`<path d="${d}" fill="none" stroke="var(--coral)" stroke-width="3" stroke-linejoin="round"/>`;
  const y=h-34,hh=6+ia.value/30*20;const tight=X(+gp.value)-X(0)<50;for(const[t,n]of[[t1,'第一次'],[t1+ +gp.value,'第二次']])g+=`<rect x="${X(t)}" y="${y-hh}" width="${Math.max(4,X(1)-X(0))}" height="${hh}" fill="var(--bone)"/><text x="${X(t)+(tight&&t===t1?8:0)}" y="${y+16}" ${tight&&t===t1?'text-anchor="end"':''} style="fill:var(--on)">${n}</text>`;
  g+=`<text x="0" y="13">膜電位 mV</text><text x="${w-R}" y="13" text-anchor="end">全長 ${T} 毫秒</text>`;el.innerHTML=g}
const go=()=>{tr=run(+ia.value,+gp.value);unit('iaO',(+ia.value).toFixed(1),'µA/cm²');unit('gpO',(+gp.value).toFixed(1),'毫秒');
  outs(id('hhOut'),[['第一次',hit[0]?'有觸發':'沒觸發'],['第二次',hit[1]?'有觸發':'沒觸發']]);
  id('hhSay').textContent=!hit[0]&&!hit[1]?'刺激太弱，電壓抬起一點就退回去了。往右拉，找出剛好觸發的門檻。':!hit[0]?'第一次差一點，第二次疊在它的餘波上才跨過門檻。這叫時間加成。':hit[1]?`兩次都觸發。最高點 ${pk>0?'+':''}${Math.round(pk)} mV。把電流再加大，尖峰幾乎不會更高；把間隔縮短，看第二次什麼時候叫不動它。`:'第二次來得太快，鈉通道還沒恢復，同樣的刺激叫不動它。這段時間叫不反應期。';draw()};
ia.addEventListener('input',go);gp.addEventListener('input',go);chart(el,draw);go();
}

/* ================= 肌肉：肌節長度、縮短速度 ================= */
{
const small=()=>innerWidth<900;
const sl=id('sl'),fl=id('flS'),FL=[[1.27,0],[1.67,.84],[2.05,1],[2.25,1],[3.65,0]];
const force=x=>{if(x<=FL[0][0])return 0;for(let i=1;i<FL.length;i++)if(x<=FL[i][0]){const[a,b]=FL[i-1],[c,d]=FL[i];return b+(d-b)*(x-a)/(c-a)}return 0};
function drawFL(){const w=fl.clientWidth;if(!w)return;const h=small()?300:340,L=+sl.value,s=Math.min((w-10)/3.75,150),cx=w/2,y=64,half=L/2*s,X=v=>cx+v*s;fl.setAttribute('height',h);
  let g=`<text x="0" y="13" style="fill:var(--coral)">粗肌絲</text><text x="56" y="13" style="fill:var(--cy)">細肌絲</text><text x="${w}" y="13" text-anchor="end">兩端直線是肌節的邊界</text>`;
  const cross=L<2.05?2.5:0,rows=[y-26,y,y+26];
  for(const r of rows)for(const d of[-1,1])g+=`<line x1="${X(d*L/2)}" x2="${X(d*(L/2-1))}" y1="${r+d*cross}" y2="${r+d*cross}" stroke="var(--cy)" stroke-width="3.5" stroke-linecap="round"/>`;
  const t=Math.min(.8,L/2-.03);
  for(const r of[y-13,y+13]){for(let k=0;k<9;k++)for(const d of[-1,1]){const q=.1+k*.0875;if(q>t)continue;const on=q>=L/2-1;g+=`<path d="M${X(d*q)} ${r-3}l${d*2.5} -6M${X(d*q)} ${r+3}l${d*2.5} 6" stroke="${on?'var(--bone)':'#fff'}" stroke-opacity="${on?1:.28}" stroke-width="2.4" fill="none"/>`}
    g+=`<line x1="${X(-t)}" x2="${X(t)}" y1="${r}" y2="${r}" stroke="var(--coral)" stroke-width="7" stroke-linecap="round"/>`}
  for(const d of[-1,1])g+=`<line x1="${X(d*L/2)}" x2="${X(d*L/2)}" y1="${y-37}" y2="${y+37}" stroke="var(--bone)" stroke-width="3"/>`;
  const l=40,R=8,T=132,B=42,PX=v=>l+(w-l-R)*(v-1)/3,PY=f=>h-B-(h-T-B)*f;
  for(const f of[0,.5,1])g+=`<line x1="${l}" x2="${w-R}" y1="${PY(f)}" y2="${PY(f)}" stroke="#fff" stroke-opacity="${f?.14:.5}"/><text x="${l-7}" y="${PY(f)+5}" text-anchor="end">${f*100}</text>`;
  for(const v of[1,2,3,4])g+=`<text x="${PX(v)}" y="${h-B+19}" text-anchor="${v===4?'end':'middle'}">${v}</text>`;
  const p=FL.map(([a,b],i)=>(i?'L':'M')+PX(a).toFixed(1)+' '+PY(b).toFixed(1)).join('');
  g+=`<path d="${p}Z" fill="var(--coral)" fill-opacity=".16"/><path d="${p}" fill="none" stroke="var(--coral)" stroke-width="3" stroke-linejoin="round"/><line x1="${PX(L)}" x2="${PX(L)}" y1="${PY(force(L))}" y2="${PY(0)}" stroke="var(--bone)" stroke-width="1.5" stroke-dasharray="4 4"/><circle cx="${PX(L)}" cy="${PY(force(L))}" r="8" fill="var(--bone)" stroke="var(--dark)" stroke-width="2"/>`;
  g+=`<text x="0" y="${T-11}">出力 %</text><text x="${w-R}" y="${h-4}" text-anchor="end">肌節長度 µm</text>`;fl.innerHTML=g}
function goL(){const L=+sl.value,f=Math.round(force(L)*100),r=Math.round(Math.max(0,Math.min(1,(3.65-L)/1.4))*100);unit('slO',L.toFixed(2),'µm');outs(id('flOut'),[['出力',f,'%'],['搭得到細肌絲的橫橋',r,'%']]);
  id('flSay').textContent=L>=3.65?'拉過頭了：粗細肌絲完全沒有重疊，主動的力是零。':L>2.25?`拉得有點長，只剩 ${r}% 的橫橋搭得到細肌絲，力就剩 ${f}%。`:L>=2.05?'剛剛好。每個橫橋都搭得到細肌絲，力最大。':L>=1.67?'有點短。左右兩邊的細肌絲疊在一起互相干擾，力開始往下掉。':`太短了。粗肌絲頂到肌節的兩端，力掉得很快，只剩 ${f}%。`;drawFL()}
sl.addEventListener('input',goL);chart(fl,drawFL);goL();
const vs=id('vs'),fv=id('fvS'),F=v=>(1-v)/(1+4*v),PM=.0955;
function drawFV(){const w=fv.clientWidth;if(!w)return;const h=small()?244:290,l=40,R=8,T=30,B=42,X=v=>l+(w-l-R)*v,Y=f=>h-B-(h-T-B)*f,v=vs.value/100;fv.setAttribute('height',h);let g='';
  for(const f of[0,.5,1])g+=`<line x1="${l}" x2="${w-R}" y1="${Y(f)}" y2="${Y(f)}" stroke="#fff" stroke-opacity="${f?.14:.5}"/><text x="${l-7}" y="${Y(f)+5}" text-anchor="end">${f*100}</text>`;
  for(const x of[0,.25,.5,.75,1])g+=`<text x="${X(x)}" y="${h-B+19}" text-anchor="${x===1?'end':'middle'}">${x*100}</text>`;
  const path=fn=>{let d='';for(let i=0;i<=60;i++)d+=(i?'L':'M')+X(i/60).toFixed(1)+' '+Y(fn(i/60)).toFixed(1);return d},pw=x=>x*F(x)/PM;
  g+=`<line x1="${X(0)}" y1="${Y(1)}" x2="${X(1)}" y2="${Y(0)}" stroke="#fff" stroke-opacity=".6" stroke-width="1.5" stroke-dasharray="5 5"/><text x="${X(.4)}" y="${Y(.4)}" style="fill:var(--on)">直流馬達</text>`;
  g+=`<path d="${path(pw)}" fill="none" stroke="var(--cy)" stroke-width="3"/><path d="${path(F)}" fill="none" stroke="var(--coral)" stroke-width="3"/><line x1="${X(v)}" x2="${X(v)}" y1="${T}" y2="${Y(0)}" stroke="var(--bone)" stroke-width="1.5"/>`;
  for(const f of[pw(v),F(v)])g+=`<circle cx="${X(v)}" cy="${Y(f)}" r="7" fill="var(--bone)" stroke="var(--dark)" stroke-width="2"/>`;
  g+=`<text x="0" y="13">占最大值 %</text><text x="${w-R-46}" y="13" text-anchor="end" style="fill:var(--coral)">力</text><text x="${w-R}" y="13" text-anchor="end" style="fill:var(--cy)">功率</text><text x="${w-R}" y="${h-4}" text-anchor="end">縮短速度，占最快速度 %</text>`;fv.innerHTML=g}
function goV(){const n=+vs.value,v=n/100,f=Math.round(F(v)*100),p=Math.round(v*F(v)/PM*100);unit('vsO',n,'%');outs(id('fvOut'),[['出力，占最大等長力',f,'%'],['功率，占最大功率',p,'%']]);
  id('fvSay').textContent=n<2?'完全不縮短，力最大，但沒有移動就沒有做功。撐住不動的收縮叫等長收縮。':n<24?`力還有 ${f}%。再快一點，功率會更高。`:n<=38?'功率最高的地方：速度大約是最快的三成，力也剩三成左右。騎車換檔，就是讓腿待在這附近。':n<96?`力剩 ${f}%，功率掉到 ${p}%。放慢一點，功率反而更高。`:'快到極限了，幾乎出不了力。';drawFV()}
vs.addEventListener('input',goV);chart(fv,drawFV);goV();
}

/* ================= 呼吸：RC 模型、血氧曲線 ================= */
{
const small=()=>innerWidth<900;
const c={C:id('cC'),R:id('cR'),f:id('cF'),P:id('cP')},el=id('rcS'),PRE={ok:{C:54,R:13},ards:{C:39,R:12},copd:{C:59,R:22}};let mode='ok';
/* 固定壓力打氣的穩態：吸氣往 C×P 充，吐氣往 0 放，時間常數都是 R×C */
function calc(){const C=c.C.value/1000,R=+c.R.value,f=+c.f.value,P=+c.P.value,T=60/f,Ti=T/3,Te=T-Ti,tau=R*C,a=Math.exp(-Ti/tau),b=Math.exp(-Te/tau),V=C*P,lo=V*(1-a)*b/(1-a*b),hi=lo+(V-lo)*(1-a);
  const at=t=>{const x=t%T,v=x<Ti?V+(lo-V)*Math.exp(-x/tau):hi*Math.exp(-(x-Ti)/tau);return[v,((x<Ti?P:0)-v/C)/R]};return{C,R,f,P,T,Ti,Te,tau,lo,hi,vt:hi-lo,at}}
function draw(){const w=el.clientWidth;if(!w)return;const h=small()?244:330,k=calc(),l=44,R=8,W=12,X=t=>l+(w-l-R)*t/W,T=26,m=Math.round(h*.57),B=24;el.setAttribute('height',h);
  const vm=[.8,1.2,1.6,2.4,3.2].find(v=>v>=k.hi)||3.2,fm=[1,2,4,8].find(v=>v>=k.P/k.R)||8,Y=v=>m-(m-T)*v/vm,z=(m+30+h-B)/2,Q=q=>z-(h-B-m-30)/2*q/fm;let g='';
  for(let t=0;t<W;t+=k.T)g+=`<rect x="${X(t)}" y="${T}" width="${Math.max(0,Math.min(X(W),X(t+k.Ti))-X(t))}" height="${h-B-T}" fill="#fff" fill-opacity=".055"/>`;
  for(const v of[0,vm/2,vm])g+=`<line x1="${l}" x2="${w-R}" y1="${Y(v)}" y2="${Y(v)}" stroke="#fff" stroke-opacity="${v?.14:.5}"/><text x="${l-7}" y="${Y(v)+5}" text-anchor="end">${Math.round(v*1000)}</text>`;
  g+=`<line x1="${l}" x2="${w-R}" y1="${z}" y2="${z}" stroke="#fff" stroke-opacity=".5"/><text x="${l-7}" y="${z+5}" text-anchor="end">0</text>`;
  let a='',b='';const n=Math.min(700,Math.max(300,Math.round(w)));for(let i=0;i<=n;i++){const t=W*i/n,[v,q]=k.at(t);a+=(i?'L':'M')+X(t).toFixed(1)+' '+Y(v).toFixed(1);b+=(i?'L':'M')+X(t).toFixed(1)+' '+Q(q).toFixed(1)}
  g+=`<path d="${a}L${X(W)} ${Y(0)}L${X(0)} ${Y(0)}Z" fill="var(--coral)" fill-opacity=".16"/><path d="${a}" fill="none" stroke="var(--coral)" stroke-width="3" stroke-linejoin="round"/><path d="${b}" fill="none" stroke="var(--cy)" stroke-width="2.5" stroke-linejoin="round"/>`;
  if(k.lo>.025)g+=`<rect x="${l}" y="${Y(k.lo)}" width="${w-l-R}" height="${Y(0)-Y(k.lo)}" fill="var(--bone)" fill-opacity=".4"/><line x1="${l}" x2="${w-R}" y1="${Y(k.lo)}" y2="${Y(k.lo)}" stroke="var(--bone)" stroke-width="1.5" stroke-dasharray="5 4"/>`;
  g+=`<text x="0" y="13" style="fill:var(--coral)">肺裡多出的氣 mL</text><text x="${w-R}" y="13" text-anchor="end">淺色底是吸氣</text><text x="0" y="${m+22}" style="fill:var(--cy)">流量，往上是吸、往下是吐</text><text x="${l}" y="${h-5}">0</text><text x="${w-R}" y="${h-5}" text-anchor="end">12 秒</text>`;el.innerHTML=g}
function go(){const k=calc(),vt=Math.round(k.vt*1000),lo=Math.round(k.lo*1000),r=k.Te/k.tau;unit('cCO',c.C.value,'mL/cmH₂O');unit('cRO',c.R.value,'cmH₂O/(L/s)');unit('cFO',c.f.value,'次');unit('cPO',c.P.value,'cmH₂O');
  outs(id('rcOut'),[['潮氣量',vt,'mL'],['每分鐘',(k.vt*k.f).toFixed(1),'L'],['時間常數',k.tau.toFixed(2),'秒'],['沒吐完',lo,'mL']]);
  const t=k.tau.toFixed(2),e=k.Te.toFixed(1);
  id('rcSay').textContent=mode==='ards'?`肺像變厚的氣球，同樣的壓力只推得進 ${vt} mL。硬把壓力加上去會撐傷肺泡，所以臨床上寧可用比較小的潮氣量。`:k.lo/k.vt>.05?`吐氣有 ${e} 秒，只有時間常數 ${t} 秒的 ${r.toFixed(1)} 倍。氣還沒吐完下一口就來了，肺裡一直多留 ${lo} mL，叫空氣滯留。把次數調慢試試看。`:`阻力乘順應性就是時間常數，${t} 秒。吐氣有 ${e} 秒，是它的 ${r.toFixed(1)} 倍，氣吐得很乾淨。${mode==='ok'?'把次數往上拉，看什麼時候開始吐不完。':''}`;draw()}
let raf=0;for(const k in c)c[k].addEventListener('input',()=>{mode='';press(id('rcPre'),null);cancelAnimationFrame(raf);raf=requestAnimationFrame(go)});
id('rcPre').onclick=e=>{const b=e.target.closest('button');if(!b)return;mode=b.dataset.p;press(id('rcPre'),b);const p={f:15,P:12,...PRE[mode]};for(const k in c){c[k].value=p[k];fill(c[k])}go()};
chart(el,draw);go();
const po=id('po'),od=id('odS'),S=p=>100/(1+23400/(p**3+150*p));
function drawO(){const w=od.clientWidth;if(!w)return;const h=small()?244:290,l=40,R=8,T=26,B=42,X=p=>l+(w-l-R)*p/110,Y=s=>h-B-(h-T-B)*s/100,p=+po.value,s=S(p);od.setAttribute('height',h);let g='';
  for(const v of[0,50,100])g+=`<line x1="${l}" x2="${w-R}" y1="${Y(v)}" y2="${Y(v)}" stroke="#fff" stroke-opacity="${v?.14:.5}"/><text x="${l-7}" y="${Y(v)+5}" text-anchor="end">${v}</text>`;
  for(const v of[0,20,40,60,80,100])g+=`<text x="${X(v)}" y="${h-B+19}" text-anchor="middle">${v}</text>`;
  if(p<98)g+=`<rect x="${l}" y="${Y(S(100))}" width="${X(p)-l}" height="${Y(s)-Y(S(100))}" fill="var(--bone)" fill-opacity=".17"/>`;
  g+=`<line x1="${l}" x2="${w-R}" y1="${Y(90)}" y2="${Y(90)}" stroke="var(--cy)" stroke-width="1.5" stroke-dasharray="5 5"/><text x="${l+8}" y="${Y(90)+17}" style="fill:var(--cy)">90%</text>`;
  let d='';for(let i=1;i<=110;i++)d+=(i>1?'L':'M')+X(i).toFixed(1)+' '+Y(S(i)).toFixed(1);g+=`<path d="${d}" fill="none" stroke="var(--coral)" stroke-width="3"/>`;
  for(const[v,n,q]of[[40,'組織',1],[100,'動脈血',-1]])g+=`<circle cx="${X(v)}" cy="${Y(S(v))}" r="4" fill="var(--coral)"/><text x="${X(v)+(q>0?9:0)}" y="${Y(S(v))+(q>0?18:-11)}" ${q>0?'':'text-anchor="middle"'} style="fill:var(--on)">${n}</text>`;
  g+=`<line x1="${X(p)}" x2="${X(p)}" y1="${Y(s)}" y2="${Y(0)}" stroke="var(--bone)" stroke-width="1.5"/><circle cx="${X(p)}" cy="${Y(s)}" r="8" fill="var(--bone)" stroke="var(--dark)" stroke-width="2"/><text x="0" y="13">血氧飽和度 %</text><text x="${w-R}" y="${h-4}" text-anchor="end">氧分壓 mmHg</text>`;od.innerHTML=g}
function goO(){const p=+po.value,s=S(p),d=Math.max(0,Math.round(S(100))-Math.round(s));unit('poO',p,'mmHg');outs(id('odOut'),[['血氧飽和度',Math.round(s),'%'],['比動脈血少載了',d,'個百分點']]);
  id('odSay').textContent=p>=80?'這一段很平。氧分壓從 100 掉到 80，飽和度只少兩三個百分點，身體有緩衝。':p>=60?'還在平坦的肩膀上，不過已經到邊緣：60 mmHg 大約就是 90%，再往下是陡坡。':p>=32?'掉進陡坡了。氧分壓每少一點，飽和度就少很多。組織大約 40 mmHg，血紅素剛好在這裡把氧卸下來。':'用力的肌肉可以低到 20 mmHg 左右，血紅素把大半的氧都放出來。';drawO()}
po.addEventListener('input',goO);chart(od,drawO);goO();
}

/* ================= 腎臟：過濾壓、透析器 ================= */
{
const small=()=>innerWidth<900;
const gP=id('gP'),gB=id('gB'),gO=id('gO'),gf=id('gfS'),net=()=>gP.value-gB.value-gO.value;
function drawG(){const w=gf.clientWidth;if(!w)return;const h=176,a=+gP.value,b=+gB.value,o=+gO.value,n=net(),X=v=>w*v/Math.max(72,b+o);gf.setAttribute('height',h);
  let g=`<text x="0" y="14" style="fill:var(--on)">往外推：血壓</text><rect x="0" y="24" width="${X(a)}" height="40" rx="3" fill="var(--coral)"/><text class="t" x="${X(a)-9}" y="51" text-anchor="end" style="fill:#08333d">${a}</text>`;
  g+=`<text x="0" y="94" style="fill:var(--on)">往回：囊內壓和膠體滲透壓</text><rect x="0" y="104" width="${X(b)}" height="40" rx="3" fill="var(--on2)"/><rect x="${X(b)+1.5}" y="104" width="${X(o)-1.5}" height="40" rx="3" fill="var(--cy)"/><text class="t" x="${X(b)-9}" y="131" text-anchor="end" style="fill:#08333d">${b}</text><text class="t" x="${X(b+o)-9}" y="131" text-anchor="end" style="fill:#08333d">${o}</text>`;
  if(n>0)g+=`<rect x="${X(b+o)+1.5}" y="104" width="${X(n)-1.5}" height="40" rx="3" fill="none" stroke="var(--bone)" stroke-width="2.5" stroke-dasharray="5 4"/><line x1="${X(a)}" x2="${X(a)}" y1="66" y2="102" stroke="var(--bone)" stroke-width="1.5"/><text x="${Math.min(w,X(a))}" y="166" text-anchor="end" style="fill:var(--bone)">剩下 ${n} mmHg 在推過濾</text>`;
  else g+=`<text x="0" y="166" style="fill:var(--bone)">往回的比較大，過濾停住</text>`;gf.innerHTML=g}
function goG(){const n=Math.max(0,net()),r=12.5*n;unit('gPO',gP.value,'mmHg');unit('gBO',gB.value,'mmHg');unit('gOO',gO.value,'mmHg');outs(id('gfOut'),[['淨過濾壓',n,'mmHg'],['過濾率',Math.round(r),'mL/min'],['一天濾出',Math.round(r*1.44),'L']]);
  const std=gB.value==15&&gO.value==30;id('gfSay').textContent=n===0?(+gP.value<50?'過濾完全停住。嚴重脫水或大出血時血壓撐不住，腎臟就會停工。':+gB.value>=22?'過濾完全停住。下游被堵死，囊裡的水排不出去，壓力就頂了回來。':'往回的力追上了血壓，過濾停住。'):n===10&&std&&gP.value==55?'這是課本的正常值。只動第一個滑桿，把 55 改成 50 看看。':std&&gP.value==50?'只少 5 mmHg，過濾量就少一半。因為真正在推的只有相減剩下的那一點。':+gB.value>=22&&net()<10?'囊內壓變高，常見的原因是下游被結石堵住，尿排不出去，過濾也跟著變少。':+gO.value<=25&&net()>10?'血漿蛋白變少，往回拉的力變弱，濾出去的水就變多。':`淨過濾壓是正常的 ${(n/10).toFixed(1)} 倍，過濾率也是 ${(n/10).toFixed(1)} 倍。`;drawG()}
for(const e of[gP,gB,gO])e.addEventListener('input',goG);chart(gf,drawG);goG();
id('wb').innerHTML=[['近曲小管撿回',0,67],['亨利氏環撿回',67,82],['遠曲小管撿回',82,90],['集尿管撿回，由 ADH 決定',90,99],['變成尿',99,100]].map(([n,a,b],i)=>`<div><span>${n}</span><b>${b-a}%</b><i style="--a:${i===4?98.6:a}%;--b:${b}%${i===4?';--c:var(--red)':''}"></i></div>`).join('');

/* 透析器：逆流和順流的一維質傳，入口濃度當成 100 */
const qb=id('qb'),qd=id('qd'),ht=id('ht'),hd=id('hdS'),KA=800,VOL=38.5;let way='counter';
function dial(B,D,m){const e=Math.exp,N=KA;if(m==='co'){const z=N/B+N/D,k=x=>(1-e(-z*x))/z;return{b:x=>100*(1-N/B*k(x)),d:x=>100*N/D*k(x),K:B*N/B*k(1)}}
  const z=N/B-N/D,k=x=>Math.abs(z)<1e-6?x:(1-e(-z*x))/z,d0=100/(e(-z)+N/B*k(1)),b=x=>100-N/B*d0*k(x);return{b,d:x=>b(x)-d0*e(-z*x),K:B*(100-b(1))/100}}
function drawH(){const w=hd.clientWidth;if(!w)return;const h=small()?244:300,l=40,R=8,T=26,B=46,X=x=>l+(w-l-R)*x,Y=c=>h-B-(h-T-B)*c/100,m=dial(+qb.value,+qd.value,way);hd.setAttribute('height',h);let g='';
  for(const v of[0,50,100])g+=`<line x1="${l}" x2="${w-R}" y1="${Y(v)}" y2="${Y(v)}" stroke="#fff" stroke-opacity="${v?.14:.5}"/><text x="${l-7}" y="${Y(v)+5}" text-anchor="end">${v}</text>`;
  let p='',q='',r='';for(let i=0;i<=50;i++){const x=i/50;p+=(i?'L':'M')+X(x).toFixed(1)+' '+Y(m.b(x)).toFixed(1);q+=(i?'L':'M')+X(x).toFixed(1)+' '+Y(m.d(x)).toFixed(1);r='L'+X(x).toFixed(1)+' '+Y(m.d(x)).toFixed(1)+r}
  g+=`<path d="${p}${r}Z" fill="var(--bone)" fill-opacity=".16"/><path d="${q}" fill="none" stroke="var(--cy)" stroke-width="3"/><path d="${p}" fill="none" stroke="var(--coral)" stroke-width="3"/>`;
  const ar=(x,y,d,c)=>`<path d="M${x-d*26} ${y}H${x}m${-d*7} -5l${d*7} 5l${-d*7} 5" fill="none" stroke="${c}" stroke-width="2.5"/>`,dir=way==='co'?1:-1;
  g+=ar(X(.5)+14,Y(m.b(.5))-12,1,'var(--coral)')+ar(X(.5)+dir*14,Y(m.d(.5))+14,dir,'var(--cy)');
  g+=`<text x="0" y="13">尿素濃度 %</text><text x="${w-R-62}" y="13" text-anchor="end" style="fill:var(--coral)">血液</text><text x="${w-R}" y="13" text-anchor="end" style="fill:var(--cy)">透析液</text><text x="${l}" y="${h-B+20}">血進來</text><text x="${w-R}" y="${h-B+20}" text-anchor="end">血出去</text><text x="${(l+w-R)/2}" y="${h-6}" text-anchor="middle">沿著透析器走</text>`;hd.innerHTML=g}
function goH(){const B=+qb.value,D=+qd.value,t=+ht.value,K=dial(B,D,way).K,kt=K*t*60/1000/VOL,u=100*(1-Math.exp(-kt)),o=dial(B,D,way==='co'?'counter':'co').K;unit('qbO',B,'mL/min');unit('qdO',D,'mL/min');unit('htO',t,'小時');outs(id('hdOut'),[['清除率',Math.round(K),'mL/min'],['Kt/V',kt.toFixed(2),''],['尿素少掉',Math.round(u),'%']]);
  id('hdSay').textContent=(way==='co'?`順流時兩邊的濃度很快就接近，後半段幾乎沒在工作。同樣的條件改成逆流，清除率可以到 ${Math.round(o)}。`:'逆流時，整條管子從頭到尾都有濃度差。')+(kt>=1.4?'這樣洗一次，有達到每週三次的目標 1.4。':kt>=1.2?'過了最低的 1.2，還沒到目標 1.4。':'還不到最低的 1.2，最直接的辦法是洗久一點。');drawH()}
for(const e of[qb,qd,ht])e.addEventListener('input',goH);id('hdSel').onclick=e=>{const b=e.target.closest('button');if(b){way=b.dataset.m;press(id('hdSel'),b);goH()}};chart(hd,drawH);goH();
}

/* ================= 回授 ================= */
{
const box=id('loop'),go=k=>{const l=LOOPS[k];box.innerHTML=`<i aria-hidden="true"></i><div><span>設定值，和量到的值相減</span><b>${l.set}</b></div><div><span>控制器</span><b>${l.ctl}</b></div><div><span>致動器</span><b>${l.act}</b><span>${l.how}</span></div><div><span>受控體</span><b>${l.plant}</b><em>${l.dis}</em></div><div class="sen"><span>感測器</span><b>${l.sen}</b></div>`;id('lpSay').textContent=l.say;id('lpNote').hidden=k!=='bp'};
id('lpSel').onclick=e=>{const b=e.target.closest('button');if(b){press(id('lpSel'),b);go(b.dataset.l)}};go('bp');
}

/* ================= 受力 ================= */
{
const kg=id('kg'),r3=id('r3'),r1=id('r1'),el=id('armS'),G=9.8,MF=2.5,R2=16;
const arrow=(x1,y1,x2,y2)=>{const a=Math.atan2(y2-y1,x2-x1),L=Math.hypot(x2-x1,y2-y1),s=Math.min(11,L*.9),bx=x2-Math.cos(a)*s*.8,by=y2-Math.sin(a)*s*.8,p=t=>`${(x2-Math.cos(a+t)*s).toFixed(1)},${(y2-Math.sin(a+t)*s).toFixed(1)}`,h=`${x2},${y2} ${p(.5)} ${p(-.5)}`;
  return`<line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" stroke="#08333d" stroke-width="8"/><polygon points="${h}" fill="#08333d" stroke="#08333d" stroke-width="5" stroke-linejoin="round"/><line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" stroke="#fff" stroke-width="4"/><polygon points="${h}" fill="#fff"/>`};
function calc(){const m=+kg.value,a=+r1.value,b=+r3.value,wa=MF*G,wb=m*G,fb=(wa*R2+wb*b)/a;return{m,a,b,wa,wb,fb,fe:fb-wa-wb}}
function draw(){const w=el.clientWidth;if(!w)return;const k=w/550,X=x=>(85+x)*k,c=calc(),s=.19*k,y0=338*k;let g='';
  const hy=(c.b<=24?322:322-(c.b-24)*2.1)*k,sz=(c.m?14+Math.cbrt(c.m)*13:0)*k;
  if(c.m)g+=`<rect x="${X(c.b*10)-sz*.75}" y="${hy-sz}" width="${sz*1.5}" height="${sz}" rx="3" fill="var(--cy)" stroke="#08333d" stroke-width="2"/><text x="${X(c.b*10)}" y="${hy-sz-8}" text-anchor="middle">${c.m} kg</text>`;
  g+=arrow(X(c.a*10),333*k,X(c.a*10),333*k-c.fb*s)+arrow(X(0),y0-c.fe*s,X(0),y0);
  g+=`<text x="${X(c.a*10)+13}" y="${Math.min(333*k-c.fb*s+6,333*k-60)}">肌肉 ${comma(c.fb)} N</text><text x="${X(-24)}" y="${Math.max(16,y0-c.fe*s*.55-2)}" text-anchor="end" style="font-size:17px">關節</text><text x="${X(-24)}" y="${Math.max(34,y0-c.fe*s*.55+17)}" text-anchor="end" style="font-size:17px">${comma(c.fe)} N</text>`;
  const ry=418*k;g+=`<line x1="${X(0)}" x2="${X(c.b*10)}" y1="${ry}" y2="${ry}" stroke="var(--on2)" stroke-width="1.5"/>`;for(const[r,t]of[[0,'轉軸'],[c.a*10,''],[c.b*10,c.b+' cm']])g+=`<line x1="${X(r)}" x2="${X(r)}" y1="${ry-8}" y2="${ry+8}" stroke="var(--on2)" stroke-width="1.5"/>`+(t?`<text x="${X(r)}" y="${ry+26}" text-anchor="middle">${t}</text>`:'');
  g+=`<text x="${X(c.a*10)+5}" y="${ry-9}">${c.a} cm</text>`;el.innerHTML=g}
const go=()=>{const c=calc();unit('kgO',c.m,'kg');unit('r3O',c.b,'cm');unit('r1O',c.a,'cm');outs(id('armOut'),[['肱二頭肌要出的力',comma(c.fb),'N'],['手肘關節承受',comma(c.fe),'N']]);
  id('armSay').textContent=c.m?`肌肉的力是重物的 ${(c.fb/c.wb).toFixed(0)} 倍。手的移動速度則是肌腱縮短速度的 ${(c.b/c.a).toFixed(1)} 倍。`+(c.a>4?'肌腱接得越遠越省力，手也越慢，和換齒輪比一樣。':''):'空手時，肌肉還是得撐住前臂自己的重量。';draw()};
for(const e of[kg,r3,r1])e.addEventListener('input',go);chart(el,draw);go();
const bw=id('bw'),hip=()=>{const m=+bw.value;unit('bwO',m,'kg');id('hipBars').innerHTML=HIP.map(([n,v])=>`<div><span>${n}</span><span><b>${comma(v*m*9.81)}</b><small>N，${v} 倍</small></span><i style="--w:${v/8.7*100}%;--bw:${1/8.7*100}%"></i></div>`).join('')};bw.addEventListener('input',hip);hip();
}

/* ================= 材料 ================= */
{
const p=v=>(Math.log10(v)+2)/5*100,rg=(a,b)=>a===b?''+a:a+'–'+b,box=id('mods');
box.style.setProperty('--l0',p(15)+'%');box.style.setProperty('--l1',p(30)-p(15)+'%');
box.innerHTML=MODS.map(([n,a,b,u,c])=>`<div><span><b>${n}</b> ${u}</span><b>${rg(a,b)}</b><i style="--a:${p(a)}%;--z:${p(b)-p(a)}%${c?';--c:var(--red)':''}"></i></div>`).join('');
const ds=id('ds'),el=id('shS');let m='CoCr';
const calc=()=>{const d=+ds.value,Ab=784-d*d,As=d*d,E=STEM[m][1],s=20*Ab/(20*Ab+E*As)*100;return{d,s}};
function draw(){const w=el.clientWidth,h=190;if(!w)return;const{d,s}=calc(),R=Math.min(w/2-4,72),cx=w/2,cy=78,r=R*d/28;
  el.innerHTML=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="var(--bone)"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="${m==='PEEK'?'#b99a72':'#8fa3ab'}" stroke="#08333d" stroke-width="2"/><text class="t" x="${cx}" y="${cy+6}" text-anchor="middle" style="fill:#08333d">柄 ${Math.round(100-s)}%</text><text class="t" x="${cx}" y="${cy-(R+r)/2+6}" text-anchor="middle" style="fill:#08333d;font-size:${R-r>19?17:13}px">骨 ${Math.round(s)}%</text><text x="${cx}" y="${cy+R+22}" text-anchor="middle">股骨中段橫切面</text>`}
const go=()=>{const{d,s}=calc();unit('dsO',d,'mm');outs(id('shOut'),[['骨頭分到',Math.round(s),'%'],['柄分到',Math.round(100-s),'%']]);
  id('shSay').textContent=m==='PEEK'?'骨頭幾乎照常受力。代價是柄彎得比較多，跟骨頭之間的滑動和剪力變大，骨頭不容易長上去，所以純 PEEK 的柄沒有成為主流。':`沒有植入物時，這段骨頭承擔 100%。裝上${STEM[m][0]}柄以後剩 ${Math.round(s)}%。把柄改細，或換成比較不硬的材料，比例會回升。`;draw()};
ds.addEventListener('input',go);id('shSel').onclick=e=>{const b=e.target.closest('button');if(b){m=b.dataset.m;press(id('shSel'),b);go()}};chart(el,draw);go();
const w=id('bcW'),t=id('bcT');w.innerHTML=BC.map((b,i)=>`<option value="${i}"${i===6?' selected':''}>${b[0]}</option>`).join('');
const bc=()=>{const b=BC[w.value],on=new Set(b[2].slice(0,+t.value+1).flat());id('bcL').innerHTML=EP.map((n,i)=>`<li class="${on.has(i)?'on':''}">${n}</li>`).join('');id('bcSay').textContent=`例如${b[1]}。要考慮的有 ${on.size} 項，亮起來的就是。`};w.onchange=t.onchange=bc;bc();
}

/* ================= 血流 ================= */
{
const st=id('st'),el=id('stS');
function draw(){const w=el.clientWidth,h=210;if(!w)return;const k=1-st.value/100,D=66,x0=4,x1=w-4,tube=(y,r,n)=>{const H=D*r,u=r*r,L=(x1-x0)*.62*u,sx=x0+26;let g=`<rect x="${x0}" y="${y-H/2}" width="${x1-x0}" height="${H}" fill="var(--coral)" fill-opacity=".22"/><line x1="${x0}" x2="${x1}" y1="${y-H/2}" y2="${y-H/2}" stroke="var(--coral)" stroke-width="3"/><line x1="${x0}" x2="${x1}" y1="${y+H/2}" y2="${y+H/2}" stroke="var(--coral)" stroke-width="3"/>`;
    let d=`M${sx} ${y-H/2}`;for(let i=0;i<=20;i++){const q=i/10-1;d+=`L${(sx+L*(1-q*q)).toFixed(1)} ${(y+q*H/2).toFixed(1)}`}g+=`<path d="${d}Z" fill="var(--bone)" fill-opacity=".9"/>`;
    return g+`<text x="${x0}" y="${y-H/2-9}" style="fill:var(--on)">${n}</text>`};
  el.innerHTML=tube(58,1,'原本的管徑，淺色是流速分布')+tube(164,k,'變細以後，壓差和長度不變')}
const go=()=>{const s=+st.value,k=1-s/100,q=k**4*100,f=v=>v>=10?Math.round(v):v.toFixed(1);unit('stO',s,'%');
  outs(id('stOut'),[['截面積剩',f(k*k*100),'%'],['平均流速剩',f(k*k*100),'%'],['流量剩',f(q),'%'],['要維持原流量，壓差要',(1/k**4)>=10?Math.round(1/k**4):(1/k**4).toFixed(1),'倍']]);
  id('stSay').textContent=s<3?'往右拉，看管子變細時流量怎麼掉。':`截面積剩 ${f(k*k*100)}%，流速也剩 ${f(k*k*100)}%，兩個相乘，流量剩 ${f(q)}%。四次方就是這樣來的。`;draw()};
st.addEventListener('input',go);chart(el,draw);go();
}

/* 固定的亂數：每次打開，圖都一樣 */
const rnd=s=>()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},gauss=r=>Math.sqrt(-2*Math.log(1-r()))*Math.cos(2*Math.PI*r());

/* ================= 微流體：並排的兩股水、水道底的細胞、液滴 ================= */
{
const small=()=>innerWidth<900,num=v=>v>=100?comma(v):v>=9.95?String(Math.round(v)):v>=.995?v.toFixed(1).replace('.0',''):v>=.0995?v.toFixed(2).replace(/0$/,''):String(+v.toPrecision(1));
const say=([v,u])=>v+' '+u+(u==='mm'?' ':''),far=mm=>mm<10?[num(mm),'mm']:mm<1e3?[num(mm/10),'公分']:mm<1e6?[num(mm/1e3),'公尺']:[num(mm/1e6),'公里'],long=s=>s<100?[num(s),'秒']:s<6e3?[num(s/60),'分']:s<172800?[num(s/3600),'小時']:[num(s/86400),'天'];

/* --- 兩股水並排流。c：離上面那道牆 y（0 到 1）的濃度；z = 擴散係數 × 距離 ÷（流速 × 寬度²）。界線還窄的時候用誤差函數加兩邊的鏡像，寬了改用餘弦級數 --- */
{
const WS=[20,30,50,70,100,150,200,300,500],US=[.1,.2,.5,1,2,5,10,20,50,100],NAME={2000:'離子',40:'蛋白質',2:'病毒',.02:'細胞'},LEN=10,mw=id('mxW'),mu=id('mxU'),cv=id('mxC'),el=id('mxS'),nx=200,ny=48,tile=document.createElement('canvas');let D=40,W,U,L,moved=false;tile.width=nx;tile.height=ny;
const erf=x=>{const a=x*x,q=.147*a;return Math.sign(x)*Math.sqrt(1-Math.exp(-a*(4/Math.PI+q)/(1+q)))};
const conc=(y,z)=>{let c=.5;if(z<.08){const s=2*Math.sqrt(z)+1e-9;c=0;for(const k of[-2,0,2])c+=(erf((y-k+.5)/s)-erf((y-k-.5)/s))/2}else for(let n=1,g=1;n<8;n+=2,g=-g)c+=2*g/(n*Math.PI)*Math.cos(n*Math.PI*y)*Math.exp(-n*n*Math.PI*Math.PI*z);return c};
const A=[255,161,149],B=[143,203,212]; // 上面那股、下面那股的顏色
function draw(){const w=el.clientWidth;if(!w)return;const sm=small(),h=sm?186:270,H=Math.sqrt(W/500)*(sm?112:170),J=sm?58:104,cy=h/2-2,up=Math.min(J*.62,cy-H/2-20),dpr=Math.min(2,devicePixelRatio||1),g=cv.getContext('2d');
  el.setAttribute('height',h);cv.width=w*dpr;cv.height=h*dpr;cv.style.width=w+'px';cv.style.height=h+'px';g.scale(dpr,dpr);
  for(const[s,c]of[[-1,A],[1,B]]){g.fillStyle=`rgb(${c})`;g.beginPath();g.moveTo(0,cy+s*(H/2+up));g.lineTo(J+1,cy+s*H/2);g.lineTo(J+1,cy);g.lineTo(0,cy+s*up);g.fill()}
  const t=tile.getContext('2d'),m=t.createImageData(nx,ny),k=D*LEN*1e3/(U*1e3*W*W);for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const c=conc((j+.5)/ny,k*(i+.5)/nx),o=(j*nx+i)*4;for(let q=0;q<3;q++)m.data[o+q]=B[q]+(A[q]-B[q])*c;m.data[o+3]=255}
  t.putImageData(m,0,0);g.drawImage(tile,J,cy-H/2,w-J,H);
  let s='';for(const q of[-1,1])s+=`<path d="M0 ${cy+q*(H/2+up)}L${J} ${cy+q*H/2}H${w}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.5"/>`;
  s+=`<text x="0" y="13" style="fill:var(--coral)">有${NAME[D]}的水</text><text x="0" y="${h-4}" style="fill:var(--cy)">清水</text>`;for(const q of[0,5,10])s+=`<text x="${J+(w-J)*q/LEN}" y="${h-4}" text-anchor="${q===10?'end':q?'middle':'start'}">${q===10?'流了 10 mm':q}</text>`;
  const x=J+(w-J)*L/LEN;if(L<=LEN)s+=`<line x1="${x}" x2="${x}" y1="20" y2="${cy+H/2+7}" stroke="#fff" stroke-width="2" stroke-dasharray="5 4"/><text x="${x>w-80?w:Math.max(J+52,x)}" y="13" text-anchor="${x>w-80?'end':'start'}" style="fill:var(--on)">到這裡混勻</text>`;else s+=`<text x="${w}" y="13" text-anchor="end" style="fill:var(--on)">流到 ${say(far(L))}才混勻</text>`;el.innerHTML=s}
function go(){W=WS[mw.value];U=US[mu.value];const t=.328*W*W/D,Re=U*W/1e3,f=far(L=U*t),fs=say(f);unit('mxWO',W,'µm');unit('mxUO',U,'mm/s');outs(id('mxOut'),[['雷諾數',num(Re),''],['混勻要',...long(t)],['要流',...f]]);
  id('mxSay').textContent=D<1?`細胞太大，幾乎不會自己擴散，要流 ${fs}才會混。小分子卻早就跑到對面，所以不用濾網，並排流一段就能把兩種分開。`:(L<=LEN?`流 ${fs}就混勻了。`:`流完這一公分還看得到界線，要流 ${fs}才混勻。`)+(moved?'寬度減半，距離剩四分之一；流速減半，距離剩一半。擴散的時間跟距離的平方成正比。':'把寬度往左拉，看距離怎麼變。');draw()}
let raf=0;mw.oninput=mu.oninput=e=>{moved||=e.target===mw;cancelAnimationFrame(raf);raf=requestAnimationFrame(go)};id('mxPre').onclick=e=>{const b=e.target.closest('button');if(b){press(id('mxPre'),b);D=+b.dataset.v;go()}};chart(el,()=>W&&draw());go();
}

/* --- 水道底的內皮細胞：隨機撒點，每顆細胞占離它最近的那塊地（維諾圖），再照剪應力拉長 --- */
{
const QS=[1,2,5,10,20,50,100,200,500,1e3],ql=id('wsQ'),hl=id('wsH'),el=id('wsS');let tau,lost;
const cells=(()=>{const r=rnd(11),S=34,C=[];for(let j=-8;j<8;j++)for(let i=-13;i<13;i++)C.push([(i+.5+(j%2?.25:-.25)+(r()-.5)*.6)*S,(j+.5+(r()-.5)*.6)*S*.88,r()]);
  return C.map(([x,y,u])=>{let P=[[-70,-70],[70,-70],[70,70],[-70,70]];for(const[X,Y]of C){const a=X-x,b=Y-y,m=(a*a+b*b)/2;if(!m||m>3500)continue;const Q=[];P.forEach((p,i)=>{const q=P[(i+1)%P.length],c=p[0]*a+p[1]*b-m,d=q[0]*a+q[1]*b-m;if(c<=0)Q.push(p);if(c*d<0)Q.push([p[0]+(q[0]-p[0])*c/(c-d),p[1]+(q[1]-p[1])*c/(c-d)])});P=Q}return{x,y,u,P}})})();
function draw(){const w=el.clientWidth;if(!w)return;const sm=small(),h=sm?244:338,T=22,B=h-70,cx=w/2,cy=(T+B)/2,s=Math.sqrt(1+1.6*tau**2/(tau**2+.7)),Xt=t=>w*(Math.log10(t)+3)/6;el.setAttribute('height',h);
  let g=`<defs><clipPath id="wsC"><rect x="0" y="${T}" width="${w}" height="${B-T}" rx="3"/></clipPath></defs><rect x="0" y="${T}" width="${w}" height="${B-T}" rx="3" fill="var(--deep)"/><g clip-path="url(#wsC)">`,a='',n='';
  for(const c of cells){const x=cx+c.x*s,y=cy+c.y/s;if(Math.abs(x-cx)>w/2+80||Math.abs(y-cy)>(B-T)/2+50)continue;if(c.u<lost){if(c.u<lost*.16)n+=`<circle cx="${(x+26).toFixed(1)}" cy="${y.toFixed(1)}" r="8" fill="var(--bone)" fill-opacity=".5"/>`;continue}
    a+=c.P.map((p,i)=>(i?'L':'M')+(x+p[0]*.93*s).toFixed(1)+' '+(y+p[1]*.93/s).toFixed(1)).join('')+'Z';n+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(5.4*s).toFixed(1)}" ry="${(5.4/s).toFixed(1)}" fill="var(--coral)"/>`}
  g+=`<path d="${a}" fill="var(--bone)" fill-opacity=".24" stroke="var(--bone)" stroke-opacity=".8" stroke-width="1.3" stroke-linejoin="round"/>${n}</g><text x="0" y="13">從上往下看，水往右流</text><path d="M${w-46} 9h38m-9 -5l9 5l-9 5" fill="none" stroke="var(--on2)" stroke-width="1.8"/>`;
  const y=h-33;g+=`<line x1="0" x2="${w}" y1="${y}" y2="${y}" stroke="#fff" stroke-opacity=".5"/>`;for(const[p,q,t,c]of[[.1,.6,'靜脈','var(--cy)'],[1,7,'動脈','var(--coral)']])g+=`<rect x="${Xt(p)}" y="${y-9}" width="${Xt(q)-Xt(p)}" height="9" fill="${c}"/><text x="${(Xt(p)+Xt(q))/2}" y="${y-15}" text-anchor="middle" style="fill:${c}">${t}</text>`;
  for(const[t,v]of[[.01,'0.01'],[.1,'0.1'],[1,'1'],[10,'10'],[100,'100 Pa']])g+=`<line x1="${Xt(t)}" x2="${Xt(t)}" y1="${y}" y2="${y+5}" stroke="#fff" stroke-opacity=".5"/><text x="${Xt(t)}" y="${h-4}" text-anchor="middle">${v}</text>`;
  g+=`<path d="M${Xt(tau).toFixed(1)} ${y-11}v14l-7.5 11h15l-7.5 -11z" fill="var(--on)" stroke="var(--on)" stroke-width="2" stroke-linejoin="round"/>`;el.innerHTML=g}
function go(){const Q=QS[ql.value],h=+hl.value,q=Q*1e-9/60,H=h*1e-6,m=.7e-3;tau=6*m*q/(1e-3*H*H);lost=tau<=10?0:Math.min(.95,.88*(Math.log10(tau)-1));const P=12*m*.01*q/(1e-3*H**3*(1-.63*h/1e3)),kp=P>=1e3;unit('wsQO',comma(Q),'µL/min');unit('wsHO',h,'µm');
  outs(id('wsOut'),[['剪應力',num(tau),'Pa'],['平均流速',num(q/(1e-3*H)*1e3),'mm/s'],['推水的壓差',num(kp?P/1e3:P),kp?'kPa':'Pa']]);
  id('wsSay').textContent=tau>=50?`${num(tau)} Pa，細胞抓不住，整片被沖走。`+(P>5e4?`壓差也到了 ${num(P/1e3)} kPa，等於 ${num(P/9806)} 公尺高的水柱，管子的接頭會先漏。`:'換培養液的時候開太快，常常就是這樣。'):tau>10?'比正常的動脈高很多，黏得不牢的細胞開始剝落。':tau>7?'超過正常動脈的範圍，血管狹窄的地方才會這麼高。高度減半，流速變兩倍，水從零加速的距離又只剩一半，所以剪應力是四倍。':tau>=1?'跟動脈差不多。內皮細胞在這裡會慢慢拉長，順著水流排好。'
    :tau>.6?'比靜脈高、比動脈低，細胞剛開始變長。':tau>=.1?'跟靜脈差不多。細胞短短胖胖的，沒有固定的方向。':'比靜脈還緩。平常靜靜養在盤子裡，剪應力幾乎是零。';draw()}
let raf=0;ql.oninput=hl.oninput=()=>{press(id('wsPre'),null);cancelAnimationFrame(raf);raf=requestAnimationFrame(go)};id('wsPre').onclick=e=>{const b=e.target.closest('button');if(!b)return;press(id('wsPre'),b);[ql.value,hl.value]=b.dataset.v.split(',');fill(ql);fill(hl);go()};chart(el,()=>tau&&draw());go();
}

/* --- 一百顆液滴：每顆照卜瓦松分布決定裝幾顆細胞，比例跟算出來的一樣，只是位置打散 --- */
{
const LS=[.05,.1,.2,.3,.5,.7,1,1.5,2],sl=id('dpL'),el=id('dpS'),rank=(()=>{const r=rnd(4),a=[...Array(100).keys()];for(let i=99;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a.map(v=>(v+.5)/100)})();let l;
function draw(){const w=el.clientWidth;if(!w)return;const s=w/10,R=s*.43,c=s*.135;el.setAttribute('height',w);let g='';rank.forEach((u,i)=>{let k=0,p=Math.exp(-l),q=p;while(u>q){k++;p*=l/k;q+=p}const x=(i%10+.5)*s,y=((i/10|0)+.5)*s,o=k>1?'var(--coral)':'var(--bone)';
    g+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${R.toFixed(1)}" fill="${o}" fill-opacity="${k?.2:.05}" stroke="${o}" stroke-opacity="${k?1:.34}" stroke-width="${k?1.6:1.2}"/>`;for(let j=0;j<k;j++){const a=j/k*2*Math.PI+u*6,d=k>1?R*.48:0;g+=`<circle cx="${(x+d*Math.cos(a)).toFixed(1)}" cy="${(y+d*Math.sin(a)).toFixed(1)}" r="${c.toFixed(1)}" fill="${o}"/>`}});el.innerHTML=g}
function go(){l=LS[sl.value];const p0=Math.exp(-l),p1=l*p0,p2=1-p0-p1,f=v=>v*100>=9.5?Math.round(v*100):num(v*100),q=Math.round(p2/(1-p0)*100);unit('dpLO',l,'顆');outs(id('dpOut'),[['空的',f(p0),'%'],['剛好一顆',f(p1),'%'],['兩顆以上',f(p2),'%']]);
  id('dpSay').textContent=l<=.1?`${f(p0)}% 的液滴是空的，看起來很浪費。可是有細胞的液滴裡，只有 ${q}% 擠了兩顆以上，資料才乾淨。單細胞實驗會故意放得這麼稀。`:l===1?`平均一顆，剛好一顆的卻只有 ${f(p1)}%，跟空的一樣多。有細胞的液滴裡，${q}% 擠了兩顆以上，條碼全部混在一起。`:`有細胞的液滴裡，${q}% 擠了兩顆以上，就是粉紅色那些。放得越多，空的越少，混在一起的也越多。`;draw()}
sl.oninput=go;chart(el,()=>l&&draw());go();
}
/* 肺晶片的剖面圖：看得到的時候才動 */
new IntersectionObserver(e=>id('brS').classList.toggle('on',e.at(-1).isIntersecting)).observe(id('brS'));
}

/* ================= 訊號：從雜訊裡撈心電圖、肌電圖的包絡線 ================= */
{
const small=()=>innerWidth<900,FS=1000; // 每秒 1000 點
/* 二階巴特沃斯濾波器，用雙線性轉換做成數位的。gain：高通和低通串起來，頻率 f 剩下幾倍 */
const bw=(x,f,up)=>{const k=Math.tan(Math.PI*f/FS),n=1/(1+Math.SQRT2*k+k*k),b=up?n:k*k*n,c=up?-2*b:2*b,a1=2*(k*k-1)*n,a2=(1-Math.SQRT2*k+k*k)*n,y=new Float64Array(x.length);let x1=0,x2=0,y1=0,y2=0;for(let i=0;i<x.length;i++){const v=b*(x[i]+x2)+c*x1-a1*y1-a2*y2;x2=x1;x1=x[i];y2=y1;y1=v;y[i]=v}return y};
const hp=(x,f)=>bw(x,f,1),lp=(x,f)=>bw(x,f),tw=f=>Math.tan(Math.PI*f/FS),gain=(f,h,l)=>1/Math.sqrt(1+(tw(h)/tw(f))**4)/Math.sqrt(1+(tw(f)/tw(l))**4),rms=x=>Math.sqrt(x.reduce((s,v)=>s+v*v,0)/x.length);
/* 心電圖用 ECGSYN 的方程式，調成 V5 導程的樣子，每分鐘 72 下；PR 段當零，R 波頂點 1 mV。前面多算 30 下，讓高通濾波穩定 */
const PER=Math.round(FS*60/72),LEAD=PER*30,WIN=2400,N=LEAD+WIN,IN=Math.round(PER*.32);
const beat=(()=>{const D=Math.PI/180,W=[[-70,.65,.25],[-15,-1.5,.1],[0,30,.1],[15,-1.5,.1],[105,.75,.32]],b=new Float64Array(PER);let z=0;
  for(let i=0;i<PER*6;i++){const th=2*Math.PI*(i%PER)/PER-Math.PI;let d=-z;for(const[t,a,s]of W){let q=th-t*D;q-=2*Math.PI*Math.round(q/2/Math.PI);d-=a*q*Math.exp(-q*q/2/s/s)}z+=d/FS;b[i%PER]=z}
  const pr=b[Math.round(PER*140/360)],R=Math.max(...b);return b.map(v=>(v-pr)/(R-pr))})();
const PK=beat.indexOf(1),ST=75,PR=Math.round(PER/9),ecg=Float64Array.from({length:N},(_,i)=>beat[(i+IN)%PER]); // ST 段量在 J 點，R 波後 75 毫秒
const r1=rnd(7),mus=lp(hp(Float64Array.from({length:N},()=>gauss(r1)),30),180),mk=.02/rms(mus),HP=[.05,.1,.15,.25,.5,.67,1,1.5,2,3],CM=1500,WAN=.3,WF=.25; // 肌肉雜訊 0.02 mV；兩片電極一起被抬高 1500 mV；呼吸飄動 0.3 mV、每分鐘 15 次
const c={m:id('sgM'),h:id('sgH'),l:id('sgL')},el=id('sgS');let K;
function calc(){const h=HP[c.h.value],l=+c.l.value,sig=lp(hp(ecg,h),l),mu=lp(hp(mus,h),l);let at=LEAD;for(let i=LEAD;i<LEAD+PER;i++)if(sig[i]>sig[at])at=i;
  const base=sig[at-PR];K={h,l,sig,mu,ac:CM*10**(-c.m.value/20)*gain(60,h,l),dr:WAN*gain(WF,h,l),r:sig[at]-base,st:sig[at+ST]-base-beat[(PK+ST)%PER]}}
function draw(){const w=el.clientWidth;if(!w)return;const h=small()?232:330,T=26,B=22,X=i=>w*i/WIN,Y=v=>T+(h-T-B)*(1.4-v)/2;el.setAttribute('height',h);let g=`<defs><clipPath id="sgC"><rect x="0" y="${T}" width="${w}" height="${h-T-B}"/></clipPath></defs>`;
  for(let i=0;i<=WIN;i+=200)g+=`<line x1="${X(i)}" x2="${X(i)}" y1="${T}" y2="${h-B}" stroke="var(--coral)" stroke-opacity=".2"/>`;for(let v=-.5;v<=1;v+=.5)g+=`<line x1="0" x2="${w}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--coral)" stroke-opacity="${v?.2:.42}"/>`;
  const line=f=>{let d='';for(let i=0;i<=WIN-2;i+=2)d+=(i?'L':'M')+X(i).toFixed(1)+' '+Y(f(i)).toFixed(1);return d},s=2*Math.PI/FS,slow=i=>K.sig[LEAD+i]+K.dr*Math.sin(WF*s*(i-300)),R=PK-IN+PER;
  if(Math.abs(K.st)>.045&&K.dr<.1)for(const r of[R-PER,R,R+PER]){let a='',b='';for(let i=r+45;i<=r+160;i+=5){a+=(a?'L':'M')+X(i)+' '+Y(slow(i));b='L'+X(i)+' '+Y(ecg[LEAD+i])+b}g+=`<path d="${a}${b}Z" fill="var(--coral)" fill-opacity=".5"/>`} // 被拉低的 ST 段塗滿
  g+=`<g clip-path="url(#sgC)" fill="none" stroke-linejoin="round"><path d="${line(i=>slow(i)+mk*K.mu[LEAD+i]+K.ac*Math.sin(60*s*i))}" stroke="var(--on)" stroke-width="2"/><path d="${line(i=>ecg[LEAD+i])}" stroke="var(--coral)" stroke-width="1.8" stroke-dasharray="1.5 4" stroke-linecap="round"/></g>`;
  /* 波的名字：放在兩條線的外側，不蓋到線 */
  if(K.ac<.13)for(const[n,i,q,o]of[['P',R-162,40,-9],['R',R+26,0,0],['T',R+243,50,-9],['ST 段',R+100,55,19]]){let y=o>0?-1e9:1e9;for(let k=i-q;k<=i+q;k+=5)for(const v of[slow(k),ecg[LEAD+k]])y=o>0?Math.max(y,Y(v)):Math.min(y,Y(v));g+=`<text x="${X(i)}" y="${n==='R'?Y(.95):Math.min(y+o,h-B-3)}" text-anchor="${n==='R'?'start':'middle'}" style="fill:var(--coral)">${n}</text>`}
  g+=`<text x="0" y="14" style="fill:var(--on)">螢幕上看到的</text><text x="${w}" y="14" text-anchor="end" style="fill:var(--coral)">點線：心臟真正的訊號</text><text x="0" y="${h-5}">一格 0.2 秒、0.5 mV</text>`;el.innerHTML=g}
const mv=v=>Math.abs(v)<.005?'0':(v<0?'−':'')+Math.abs(v).toFixed(2),au=v=>v>=.995?[v.toFixed(1),'mV']:[v>=.01?Math.round(v*1000):(v*1000).toFixed(1),'µV'];
function go(){calc();const[a,b]=au(K.ac),lost=Math.round((1-K.r)*100);unit('sgMO',c.m.value,'dB');unit('sgHO',K.h,'Hz');unit('sgLO',K.l,'Hz');
  outs(id('sgOut'),[['60 Hz',a,b],['R 波高',K.r.toFixed(2),'mV'],['ST 段偏移',mv(K.st),'mV'],['基線飄動',K.dr.toFixed(2),'mV']]);
  id('sgSay').textContent=K.ac>.1?`60 Hz 還剩 ${a} ${b}，${K.ac>.8?'整條線都被蓋住':'小小的 P 波已經看不出來'}。把 CMRR 往右拉，每 20 dB 少十倍。`:K.st<-.045?`線平穩了，ST 段卻被拉低 ${Math.abs(K.st).toFixed(2)} mV。真的低 0.05 mV 就要懷疑心肌缺血，這裡卻是高通濾波做出來的假象。${lost>=15?`R 波也被削矮 ${lost}%。`:''}`
    :lost>=10?`R 波被削矮 ${lost}%。尖峰是很多高頻疊出來的，低通壓得太低，尖峰就鈍了。`:K.dr>.15?'波形是對的，只是跟著呼吸上下飄。要量 ST 段的時候，寧可留著飄動，也不要弄歪形狀。':'雜訊、飄動、變形都不大。';draw()}
let raf=0;for(const k in c)c[k].addEventListener('input',()=>{press(id('sgPre'),null);cancelAnimationFrame(raf);raf=requestAnimationFrame(go)});
id('sgPre').onclick=e=>{const b=e.target.closest('button');if(!b)return;press(id('sgPre'),b);const v=b.dataset.v.split(',');['m','h','l'].forEach((k,i)=>{c[k].value=v[i];fill(c[k])});go()};
chart(el,draw);go();
/* 肌電圖：20 Hz 以上的隨機雜訊，乘上出力大小。三次用力，單位毫秒 */
const EN=2400,PRE=600,sg=x=>1/(1+Math.exp(-x)),push=B=>Float64Array.from({length:EN+PRE},(_,i)=>B.reduce((s,[a,b,h])=>s+h*sg((i-PRE-a)/14)*sg((b-i+PRE)/14),0)),A=push([[180,620,1],[900,1010,.55],[1420,1900,.8]]),A2=push([[900,1010,.55]]);
const r2=rnd(21),wn=hp(Float64Array.from({length:EN+PRE+20000},()=>gauss(r2)),20),ws=rms(wn),raw=A.map((a,i)=>(a+.03)*wn[i]/ws),rec=raw.map(Math.abs),flat=wn.subarray(EN+PRE).map(v=>Math.abs(v)/ws),TOP=Math.max(...A2),ef=id('emF'),es=id('emS');let how='env',env;
function drawE(){const w=es.clientWidth;if(!w)return;const h=small()?212:290,T=26,B=22,hi=how==='env'?1.45:3.1,lo=how==='raw'?-3.1:0,X=i=>w*i/EN,Y=v=>T+(h-T-B)*(hi-v)/(hi-lo),line=(f,s)=>{let d='';for(let i=0;i<EN;i+=s)d+=(i?'L':'M')+X(i).toFixed(1)+' '+Y(f[PRE+i]).toFixed(1);return d};es.setAttribute('height',h);let g='';
  for(let t=0;t<=EN;t+=400)g+=`<line x1="${X(t)}" x2="${X(t)}" y1="${T}" y2="${h-B}" stroke="#fff" stroke-opacity=".12"/>`;g+=`<line x1="0" x2="${w}" y1="${Y(0)}" y2="${Y(0)}" stroke="#fff" stroke-opacity=".5"/>`;
  g+=`<path d="${line(A,8)}L${w} ${Y(0)}L0 ${Y(0)}Z" fill="var(--cy)" fill-opacity=".34"/>`+(how==='env'?`<path d="${line(rec.map(v=>v*.42),3)}" fill="none" stroke="var(--on2)" stroke-opacity=".34" stroke-width="1"/><path d="${line(env,6)}" fill="none" stroke="var(--coral)" stroke-width="3" stroke-linejoin="round"/>`:`<path d="${line(how==='raw'?raw:rec,2)}" fill="none" stroke="var(--coral)" stroke-width="1.2"/>`);
  g+=`<text x="0" y="14" style="fill:var(--coral)">${{raw:'貼片量到的',rec:'整流後',env:'包絡線'}[how]}</text><text x="${w}" y="14" text-anchor="end" style="fill:var(--cy)">淺藍：肌肉真正出的力</text><text x="0" y="${h-5}">0</text><text x="${w}" y="${h-5}" text-anchor="end">2.4 秒</text>`;es.innerHTML=g}
function goE(){const f=+ef.value,k=Math.sqrt(Math.PI/2);env=lp(rec,f).map(v=>v*k);const q=lp(flat,f).subarray(2000),m=q.reduce((s,v)=>s+v,0)/q.length,jit=Math.round(rms(q.map(v=>v-m))/m*100),late=Math.round(Math.SQRT1_2/Math.PI/f*1000),top=Math.round(Math.max(...lp(A2,f))/TOP*100);
  unit('emFO',f,'Hz');outs(id('emOut'),[['晚了',late,'毫秒'],['上下抖動',jit,'%'],['短的那下看到',top,'%']]);
  id('emSay').textContent=how==='raw'?'有正有負，平均起來是零。現在就拿去平滑，只會得到一條平線。':how==='rec'?'負的翻成正的以後，用力的時候明顯比較高，不過還是一根一根的。':f<=3?`太平滑了。曲線晚了 ${late} 毫秒，中間那一下短的只看到 ${top}%。走路時很多肌肉就是短短出力一下。`:f>=15?`跟得很緊，可是一直抖 ${jit}%，分不出是出力在變，還是雜訊。`:`三次用力都看得出來，也不太抖。晚的 ${late} 毫秒是濾波器造成的，錄完之後倒著再濾一次就抵消了。`;drawE()}
const pickE=k=>{how=k;press(id('emSel'),$(`[data-k=${k}]`,id('emSel')));goE()};id('emSel').onclick=e=>{const b=e.target.closest('button');if(b)pickE(b.dataset.k)};ef.addEventListener('input',()=>pickE('env'));chart(es,drawE);goE();
}

/* ================= 神經工程：電流叫得醒多遠、從一群神經元猜方向 ================= */
{
const small=()=>innerWidth<900;
/* --- 電刺激：門檻電流 = K × 距離²，脈寬越短門檻越高 --- */
{
const PW=[30,60,90,120,180,240,330,450],AR=[.3,.5,.75,1,1.5,2,3,4,6],K=p=>483*(1+229/p)/(1+229/200),EDGE=2.4,c={i:id('smI'),p:id('smP'),a:id('smA')},el=id('smS');let I,P,S,r,q,d,k;
/* 神經元：排成格子再各自推歪一點，每顆的門檻高低不一樣 */
const N=(()=>{const g=rnd(8),o=[];for(let j=-7;j<7;j++)for(let i=-19;i<19;i++){const n={x:(i+.5+(g()-.5)*.8)*.5,y:(j+.5+(g()-.5)*.8)*.5,f:Math.exp(.3*gauss(g)),a:g()*6.283};if(Math.abs(n.x)>.78)o.push(n)}return o})();
function draw(){const w=el.clientWidth;if(!w)return;const sm=w<560,h=sm?262:360,B=h-(sm?66:74),s=Math.min(w/9.4,B/5.1),cx=w*.46,cy=B/2,X=x=>cx+x*s,Y=y=>cy+y*s,f=v=>v.toFixed(1);el.setAttribute('height',h);
  let g=`<defs><clipPath id="smC"><rect x="0" y="0" width="${w}" height="${B}" rx="3"/></clipPath></defs><g clip-path="url(#smC)"><rect width="${w}" height="${B}" fill="var(--deep)"/><path d="M${f(X(EDGE-.4))} 0H${w}V${B}H${f(X(EDGE+.4))}Z" fill="#fff" fill-opacity=".1"/>`;
  for(let j=0;j<9;j++)g+=`<path d="M${f(X(EDGE-.05+j*.42))} 0l${f(.8*s)} ${B}" stroke="#fff" stroke-opacity=".13"/>`; // 內囊裡一條一條的神經束
  g+=`<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(1.95*s)}" ry="${f(1.5*s)}" fill="var(--cy)" fill-opacity=".14" stroke="var(--cy)" stroke-width="1.6" stroke-dasharray="5 4"/><circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r*s)}" fill="var(--coral)" fill-opacity=".2" stroke="var(--coral)" stroke-width="2"/>`;
  for(const n of N){if(X(n.x)<-9||X(n.x)>w+9)continue;const on=(n.x*n.x+n.y*n.y)*n.f<=r*r,u=on?1:.32,a=X(n.x),b=Y(n.y);g+=`<path d="M${f(a)} ${f(b)}l${f(Math.cos(n.a)*s*.25)} ${f(Math.sin(n.a)*s*.25)}" stroke="${on?'var(--bone)':'#fff'}" stroke-opacity="${u}" stroke-width="1.4"/><circle cx="${f(a)}" cy="${f(b)}" r="${f(s*(on?.085:.07))}" fill="${on?'var(--bone)':'#fff'}" fill-opacity="${u}"/>`}
  const L=1.27*s,z=Math.sqrt(S/6);g+=`<rect x="${f(cx-L/2)}" y="-2" width="${f(L)}" height="${B+4}" fill="var(--dark)" stroke="var(--on2)" stroke-opacity=".7"/>`;for(const y of[-4,-2,0,2])g+=`<rect x="${f(cx-L/2)}" y="${f(Y(y)-.75*s)}" width="${f(L)}" height="${f(1.5*s)}" fill="var(--on2)" fill-opacity="${y?.42:.12}"/>`;
  g+=`<rect x="${f(cx-L/2*z)}" y="${f(cy-.75*s*z)}" width="${f(L*z)}" height="${f(1.5*s*z)}" fill="var(--coral)"/><text x="${f(X(-1.95)-4)}" y="${f(Y(-1.12))}" text-anchor="end" class="lit" style="fill:var(--cy)">目標</text><text x="${w-8}" y="20" text-anchor="end" class="lit" style="fill:var(--on)">內囊</text><path d="M10 ${B-10}h${f(s)}m0 -4v8m${f(-s)} 0v-8" stroke="var(--on)" stroke-width="1.5" fill="none"/><text x="${f(18+s)}" y="${B-6}" class="lit" style="fill:var(--on)">1 mm</text></g>`;
  const y=h-33,Xd=v=>w*(Math.log10(Math.min(1e3,Math.max(.1,v)))+1)/4;g+=`<line x1="0" x2="${w}" y1="${y}" y2="${y}" stroke="#fff" stroke-opacity=".5"/><rect x="${f(Xd(35))}" y="${y-9}" width="${f(w-Xd(35))}" height="9" fill="var(--coral)" fill-opacity=".45"/><rect x="${f(Xd(100))}" y="${y-9}" width="${f(w-Xd(100))}" height="9" fill="var(--coral)"/><text x="${w}" y="${y-15}" text-anchor="end" style="fill:var(--coral)">白金換不過來</text>`;
  for(const[t,v]of[[.1,'0.1'],[1,'1'],[10,'10'],[100,'100'],[1e3,'µC/cm²']])g+=`<text x="${f(Xd(t))}" y="${h-3}" text-anchor="${t<1?'start':t>100?'end':'middle'}">${v}</text>`;g+=`<path d="M${f(Xd(d))} ${y-11}v14l-7.5 11h15l-7.5 -11z" fill="var(--on)" stroke="var(--on)" stroke-width="2" stroke-linejoin="round"/>`;el.innerHTML=g}
function go(){I=+c.i.value;P=PW[c.p.value];S=AR[c.a.value];q=I*P/1e3;d=q/(S/100);r=Math.sqrt(I*1e3/K(P));k=Math.log10(d)+Math.log10(q);unit('smIO',I.toFixed(1),'mA');unit('smPO',P,'微秒');unit('smAO',S,'mm²');
  outs(id('smOut'),[['叫醒的半徑',r.toFixed(1),'mm'],['每下的電荷',q.toFixed(2),'µC'],['電荷密度',d>=10?Math.round(d):d.toFixed(1),'µC/cm²']]);const hit=r>=EDGE-.02;
  id('smSay').textContent=d>100?`每平方公分要換 ${Math.round(d)} 微庫侖，光滑的白金換不過來，多的會電解水、腐蝕電極。接點要這麼小，表面就得磨粗，或鍍別的材料。`:k>1.85?`Shannon 的公式 k = log D + log Q 算出來是 ${k.toFixed(2)}，超過 1.85。動物實驗裡，刺激到這個程度，組織會受傷。`:d>30?`電荷密度超過 30 µC/cm²，腦部刺激習慣不越過這條線。叫醒的範圍跟大接點一樣，電荷卻擠在更小的地方。`
    :hit?'碰到內囊了，手腳或臉會抽緊。醫師會把電流降回來，或換另一個接點。':r<.85?'太弱，只叫得醒貼著電極的那幾顆。':P>=180?`脈寬拉長，同樣的電流叫得醒更遠的神經，不過每一下的電荷也多了。短脈衝用的電荷比較省。`:I>=3.5?`半徑 ${r.toFixed(1)} mm。電流變兩倍，半徑只變 1.4 倍，因為門檻跟距離的平方成正比，越外面越難叫醒。`:'還沒碰到內囊。醫師多半從 60 微秒、130 Hz 開始，電流一次加一點，加到症狀緩下來，或出現副作用為止。';draw()}
let raf=0;for(const j in c)c[j].oninput=()=>{press(id('smPre'),null);cancelAnimationFrame(raf);raf=requestAnimationFrame(go)};id('smPre').onclick=e=>{const b=e.target.closest('button');if(!b)return;press(id('smPre'),b);const v=b.dataset.v.split(',');['i','p','a'].forEach((j,i)=>{c[j].value=v[i];fill(c[j])});go()};chart(el,()=>I&&draw());go();
}

/* --- 族群向量：每顆神經元的放電率 = 20 + 15 × cos(手的方向 − 偏好的方向)，放電次數照卜瓦松分布 --- */
{
const NS=[1,2,5,10,20,50,100,200],TS=[20,50,100,200,500],TOP=.5,box=id('pvD'),es=id('pvS'),er=id('pvR'),nl=id('pvN'),tl=id('pvT'),r0=rnd(155),pref=Array.from({length:200},()=>r0()*2*Math.PI),rate=(a,b)=>20+15*Math.cos(a-b),DIR=['右','右上','上','左上','左','左下','下','右下'];let to=1,n=0,sp,N,T,out,avg={};
const ang=(x,y)=>Math.abs(x)+Math.abs(y)<1e-9?pref[0]:Math.atan2(y,x); // 剛好抵消，就猜第一顆偏好的方向
const turn=a=>Math.abs((a+Math.PI*3)%(2*Math.PI)-Math.PI)*180/Math.PI; // 兩個方向差幾度
const btns=DIR.map((t,i)=>{const b=document.createElement('button'),a=i*Math.PI/4;b.setAttribute('aria-label','手往'+t);b.style.left=50+40*Math.cos(a)+'%';b.style.top=50-40*Math.sin(a)+'%';b.onclick=()=>{n++;to=i;listen();go()};box.append(b);return b});
/* 動一次：先把 0.5 秒的放電全部排好，拉滑桿只是多聽或少聽一點 */
function listen(){const g=rnd(97*n+to+2772),a=to*Math.PI/4;sp=pref.map(p=>{const o=[],f=rate(a,p)/35;for(let t=0;;){t-=Math.log(1-g())/35;if(t>TOP)return o;if(g()<f)o.push(t)}})}
function mean(){const g=rnd(3),M=240;let s=0;for(let m=0;m<M;m++){const a=g()*2*Math.PI;let x=0,y=0;for(let i=0;i<N;i++){const l=Math.exp(-rate(a,pref[i])*T);let j=0,p=g();while(p>l){j++;p*=g()}const v=j/T-20;x+=v*Math.cos(pref[i]);y+=v*Math.sin(pref[i])}s+=turn(ang(x,y)-a)}return s/M}
function drawS(){const w=es.clientWidth;if(!w)return;const c=w/2,R=c*.8-(w<300?28:32),f=v=>v.toFixed(1),a=to*Math.PI/4;es.setAttribute('viewBox',`0 0 ${w} ${w}`);let g=`<circle cx="${c}" cy="${c}" r="${f(c*.8)}" fill="none" stroke="#fff" stroke-opacity=".2"/>`,d='';
  for(let i=0;i<N;i++){const v=Math.max(-1,Math.min(1,(out.c[i]/T-20)/25))*R;d+=`M${f(c)} ${f(c)}L${f(c+v*Math.cos(pref[i]))} ${f(c-v*Math.sin(pref[i]))}`}
  g+=`<path d="${d}" stroke="var(--on2)" stroke-opacity="${N>60?.5:.85}" stroke-width="${N>60?1:1.6}"/><line x1="${c}" y1="${c}" x2="${f(c+(R+4)*Math.cos(a))}" y2="${f(c-(R+4)*Math.sin(a))}" stroke="var(--cy)" stroke-width="2.5" stroke-dasharray="3 5" stroke-linecap="round"/>`;
  const X=c+R*Math.cos(out.a),Y=c-R*Math.sin(out.a),h=q=>`${f(X-13*Math.cos(out.a+q))} ${f(Y+13*Math.sin(out.a+q))}`;g+=`<line x1="${c}" y1="${c}" x2="${f(X-6*Math.cos(out.a))}" y2="${f(Y+6*Math.sin(out.a))}" stroke="var(--coral)" stroke-width="5" stroke-linecap="round"/><path d="M${f(X)} ${f(Y)}L${h(.5)}L${h(-.5)}Z" fill="var(--coral)" stroke="var(--coral)" stroke-width="2" stroke-linejoin="round"/>`;es.innerHTML=g}
function drawR(){const w=er.clientWidth;if(!w)return;const h=small()?104:130,A=20,B=h-20,a=to*Math.PI/4,m=Math.min(N,40),L=pref.slice(0,N).map((p,i)=>i).sort((x,y)=>turn(pref[x]-a)-turn(pref[y]-a)),e=(B-A)/m,X=t=>w*t/TOP;er.setAttribute('height',h);let d='';
  for(let j=0;j<m;j++){const y=A+e*j+e*.12,q=Math.min(e*.76,14);for(const t of sp[L[Math.floor((j+.5)*N/m)]])d+=`M${X(t).toFixed(1)} ${(y+(e*.76-q)/2).toFixed(1)}v${q.toFixed(1)}`}
  er.innerHTML=`<defs><clipPath id="pvC"><rect x="0" y="0" width="${X(T)}" height="${h}"/></clipPath></defs><rect x="0" y="${A}" width="${w}" height="${B-A}" fill="var(--deep)"/><rect x="0" y="${A}" width="${X(T)}" height="${B-A}" fill="#fff" fill-opacity=".12"/><path d="${d}" stroke="#fff" stroke-opacity=".28" stroke-width="1.4"/><path d="${d}" stroke="var(--bone)" stroke-width="1.6" clip-path="url(#pvC)"/><line x1="${X(T)}" x2="${X(T)}" y1="${A-4}" y2="${B}" stroke="var(--coral)" stroke-width="2"/><text x="0" y="13">一列一顆，越上面越偏好這個方向</text><text x="0" y="${h-4}">0</text><text x="${w}" y="${h-4}" text-anchor="end">0.5 秒</text>`}
function go(){N=NS[nl.value];T=TS[tl.value]/1e3;const c=sp.map(o=>o.filter(t=>t<=T).length);let x=0,y=0;for(let i=0;i<N;i++){const v=c[i]/T-20;x+=v*Math.cos(pref[i]);y+=v*Math.sin(pref[i])}out={c,a:ang(x,y)};const e=Math.round(turn(out.a-to*Math.PI/4)),m=Math.round(avg[N+'/'+T]??=mean()),ms=T*1e3,hz=1/T,go8=(Math.round(out.a/(Math.PI/4))+8)%8;
  unit('pvNO',N,'顆');unit('pvTO',Math.round(ms),'毫秒');outs(id('pvOut'),[['這次偏了',e,'度'],['平均偏',m,'度'],['每秒更新',Math.round(hz),'次']]);btns.forEach((b,i)=>{b.setAttribute('aria-pressed',i===to);b.classList.toggle('at',i===go8)});
  id('pvSay').textContent=N<=2?`只聽 ${N} 顆，頂多知道手偏向它喜歡的那邊，還是反邊，平均偏 ${m} 度。`:m<10&&ms<=100?`平均只偏 ${m} 度，八個方向幾乎不會認錯，一秒更新 ${Math.round(hz)} 次，游標跟得上手。`:m<10?`很準，可是一秒只更新 ${Math.round(hz)} 次，游標會慢半拍，像網路很慢的遊戲。`:ms<=20?`每次只聽 ${Math.round(ms)} 毫秒，一顆平均放不到一下，多一下少一下就差很多。聽久一點，或多聽幾顆。`:`平均偏 ${m} 度。多聽幾顆、聽久一點都會更準：兩個相乘變四倍，誤差大約減半。`;drawS();drawR()}
let raf=0;nl.oninput=tl.oninput=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(go)};listen();chart(es,()=>out&&drawS());chart(er,()=>out&&drawR());go();
}
}

/* ================= 影像：CT 重建、MRI 對比、超音波 ================= */
{
const small=()=>innerWidth<900;
/* 切面圖存在 data.js，灰階除以 25 是組織編號。快捲到的時候才算，不拖慢開頁 */
const cut=k=>new Promise((ok,no)=>{const m=new Image;m.onerror=no;m.onload=()=>{const c=document.createElement('canvas');c.width=m.width;c.height=m.height;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(m,0,0);const d=g.getImageData(0,0,m.width,m.height).data;ok(Uint8Array.from({length:d.length/4},(_,i)=>Math.round(d[i*4]/25)))};m.src='data:image/png;base64,'+CUTS[k]});
const near=(e,fn)=>{const o=new IntersectionObserver(r=>{if(r.some(x=>x.isIntersecting)){o.disconnect();fn()}},{rootMargin:'900px 0px'});o.observe(e)},rest=()=>new Promise(r=>setTimeout(r));
const put=(cv,w,h,f)=>{if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}const g=cv.getContext('2d'),m=g.createImageData(w,h);for(let i=0,j=0;i<w*h;i++,j+=4){m.data[j]=m.data[j+1]=m.data[j+2]=f(i);m.data[j+3]=255}g.putImageData(m,0,0);cv.parentElement.classList.add('on')};

/* --- CT：平行射束，每 1° 一張影子，共 180 張。影子和濾波先算好，動滑桿只重做「抹回去」 --- */
{
const n=192,M=272,K=180,PX=1.75,TOP=22,H=150,c0=(n-1)/2,m0=(M-1)/2,STEP=[2,3,4,5,6,9,10,12,15,18,20,30,36,45,60,90,180],I0=2.5e5,HU=[-1000,-100,45,-800,100,230,110,300,1000],WIN={soft:[40,400],lung:[-700,1500],bone:[300,2000]};
const ca=id('ctA'),cd=id('ctD'),cv=id('ctC'),sv=id('ctP'),C=new Float32Array(K),D=new Float32Array(K),img=new Float32Array(n*H),roi=[];let P,F,G,E,win='soft',way='fbp';
for(let k=0;k<K;k++){C[k]=Math.cos(k*Math.PI/K);D[k]=Math.sin(k*Math.PI/K)}for(let y=0;y<H;y++)for(let x=0;x<n;x++)if((x-97.5)**2+(y+TOP-67.5)**2<64)roi.push(y*n+x); // 量雜訊的地方：心腔裡一塊均勻的血
function say(sd){const N=STEP[ca.value],d=cd.value/100;unit('ctAO',N,'個');unit('ctDO',cd.value,'%');outs(id('ctOut'),[['心臟裡的雜訊',sd==null?'–':'±'+Math.round(sd),sd==null?'':'HU'],['劑量',(6.1*d).toFixed(1),'mSv'],['天然背景輻射',(6.1*d/2.37).toFixed(1),'年']]);
  id('ctSay').textContent=way!=='fbp'?(N<=12?`只有 ${N} 張影子，抹回去就是幾條交叉的光帶。`:'張數夠了，還是糊成一團。每個點都被抹成一圈光暈，疊起來就沒有邊緣。按「先濾波再抹」比比看。'):N<=10?`只有 ${N} 個角度，光暈抵消得不乾淨，到處都是放射狀的條紋。這叫條狀假影。`:N<=45?'輪廓清楚了：兩邊黑的是肺，中間亮的是心臟，下面是脊椎。條紋還在，再多照幾個角度。':d<=.3?`條紋不見了，換成滿滿的顆粒。雜訊跟劑量的平方根成反比，剩 ${cd.value}% 的劑量，雜訊是 ${(1/Math.sqrt(d)).toFixed(1)} 倍。`
    :win==='lung'?'肺窗：肺裡的血管和支氣管跑出來了，其他地方全部變白。':win==='bone'?'骨窗：看得出骨頭外面硬、裡面鬆，心臟和肌肉的灰階擠在一起。':'軟組織窗：打了顯影劑的血最亮，中間那道斜的是心室中隔。肺太黑，換成肺窗才看得到裡面。'}
function go(){if(!F)return say();const N=STEP[ca.value],j=K/N,a=Math.PI/N,s=Math.sqrt(N/K/I0/cd.value*100),fb=way==='fbp',S0=fb?F:P,S1=fb?E:G;img.fill(0); // 總劑量固定，張數越多，每張分到的光子越少
  for(let k=0;k<K;k+=j){const o=k*M,ck=C[k],dk=D[k];for(let y=0;y<H;y++){let t=(y+TOP-c0)*dk-c0*ck+m0,b=y*n;for(let x=0;x<n;x++,b++,t+=ck){const i=t|0,f=t-i,q=o+i;img[b]+=(S0[q]+s*S1[q])*(1-f)+(S0[q+1]+s*S1[q+1])*f}}}
  if(fb){const[l,w]=WIN[win];put(cv,n,H,i=>((img[i]*a-1)*1000-l+w/2)/w*255)}else{let lo=1e9,hi=-1e9;for(const v of img){if(v<lo)lo=v;if(v>hi)hi=v}put(cv,n,H,i=>(img[i]-lo)/(hi-lo)*255)}
  put(sv,M,K,i=>(i/M|0)%j?16:18+P[i]*1.75);
  let q=0,z=0;for(const i of roi){const v=img[i]*a*1000;q+=v;z+=v*v}q/=roi.length;say(fb?Math.sqrt(Math.max(0,z/roi.length-q*q)):null)}
near(cv,async()=>{const L=await cut('chest'),mu=new Float32Array(n*n);for(let y=0;y<n;y++)for(let x=0;x<n;x++){let s=0;for(const a of[0,1])for(const b of[0,1])s+=HU[L[(2*y+a)*2*n+2*x+b]];mu[y*n+x]=1+s/4000} // 吸收係數，水是 1
  const p=new Float32Array(K*M),e=new Float32Array(K*M),r=rnd(5),h=i=>i?i%2?-1/(Math.PI*i)**2:0:.25,ker=new Float32Array(2*M);for(let i=1-M;i<M;i++)ker[M+i]=h(i)/2+(h(i-1)+h(i+1))/4; // 斜坡濾波器，乘上 Hann 視窗
  for(let k=0;k<K;k++){const o=k*M,ck=C[k],dk=D[k],u=(ck+dk)/4,w=(ck-dk)/4,sub=[u,w,-w,-u];for(let y=0;y<n;y++)for(let x=0,t=(y-c0)*dk-c0*ck+m0;x<n;x++,t+=ck){const v=mu[y*n+x]/4;if(v>.001)for(let q=0;q<4;q++){const s=t+sub[q],i=s|0,f=s-i;p[o+i]+=v*(1-f);p[o+i+1]+=v*f}}
    for(let i=0;i<M;i++)e[o+i]=gauss(r)*Math.exp(.01*PX*p[o+i])/(.02*PX);if(k%30===29)await rest()} // 每個像素拆成四小塊，分給最近的兩格偵測器。e：光子數的統計雜訊，水的吸收係數取 0.02 /mm
  const filt=async p=>{const o=new Float32Array(K*M);for(let k=0;k<K;k++){for(let i=0;i<M;i++){let s=0;for(let j=0;j<M;j++)s+=p[k*M+j]*ker[M+i-j];o[k*M+i]=s}if(k%20===19)await rest()}return o};
  E=await filt(e);G=e;P=p;F=await filt(p);go()});
let raf=0;ca.oninput=cd.oninput=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(go)};
for(const[b,f]of[['ctWay',k=>way=k],['ctWin',k=>win=k]])id(b).onclick=e=>{const x=e.target.closest('button');if(x){press(id(b),x);f(x.dataset.k);if(b==='ctWin'&&way!=='fbp'){way='fbp';press(id('ctWay'),$('[data-k=fbp]',id('ctWay')))}go()}};say();
}

/* --- MRI：自旋回波的訊號公式，T1、T2、質子密度用 BrainWeb 的組織參數 --- */
{
const W=320,H=384,T1=[1,2569,833,500,350,900,1],T2=[1,329,83,70,70,47,1],PD=[0,1,.86,.77,1,1,0],NM=['','腦脊髓液','灰質','白質'],CO=['','var(--cy)','var(--coral)','var(--bone)'],LT=[200,250,300,400,500,600,800,1000,1250,1500,2000,2500,3000,4000,5000,6000],tr=id('mrR'),te=id('mrE'),cv=id('mrC'),el=id('mrS');let L,z1,z2,R,E,s;
const up=(k,t)=>PD[k]*(1-Math.exp(-t/T1[k]));
function draw(){const w=el.clientWidth;if(!w)return;const h=small()?150:200,T=24,B=20,gap=22,wl=(w-gap)*.6,x1=wl+gap,X=t=>wl*Math.sqrt(t/6000),Z=t=>x1+(w-x1)*Math.sqrt(t/200),Y=v=>T+(h-T-B)*(1-v);el.setAttribute('height',h);let g='';
  for(const[a,b]of[[0,wl],[x1,w]])g+=`<line x1="${a}" x2="${b}" y1="${Y(0)}" y2="${Y(0)}" stroke="#fff" stroke-opacity=".5"/>`;
  for(const k of[1,2,3]){const ln=(f,a,b,Q)=>{let d='';for(let i=0;i<=40;i++){const t=(Math.sqrt(a)+(Math.sqrt(b)-Math.sqrt(a))*i/40)**2;d+=(i?'L':'M')+Q(t).toFixed(1)+' '+Y(f(t)).toFixed(1)}return d},m=up(k,R),dn=t=>m*Math.exp(-t/T2[k]);
    for(const[f,a,b,Q,o]of[[t=>up(k,t),0,R,X,1],[t=>up(k,t),R,6000,X,.28],[dn,0,E,Z,1],[dn,E,200,Z,.28]])g+=`<path d="${ln(f,a,b,Q)}" fill="none" stroke="${CO[k]}" stroke-width="2.4" stroke-opacity="${o}"/>`}
  for(const x of[X(R),Z(E)])g+=`<line x1="${x}" x2="${x}" y1="${T}" y2="${Y(0)}" stroke="#fff" stroke-opacity=".7" stroke-width="1.5" stroke-dasharray="4 4"/>`;for(const k of[1,2,3])g+=`<circle cx="${Z(E)}" cy="${Y(s[k])}" r="4.5" fill="${CO[k]}" stroke="var(--dark)" stroke-width="1.5"/>`;
  g+=`<text x="0" y="13">隔 TR 再打：慢慢長回來</text><text x="${w}" y="13" text-anchor="end">等 TE 才聽：散掉</text>`;
  for(const[p,t,n,a]of[[X,0,'0','start'],[X,500,'0.5','middle'],[X,2000,'2','middle'],[X,6000,'6 秒','end'],[Z,0,'0','start'],[Z,50,w<330?'':'0.05','middle'],[Z,200,'0.2 秒','end']])g+=`<text x="${p(t)}" y="${h-4}" text-anchor="${a}">${n}</text>`;el.innerHTML=g}
function go(){R=LT[tr.value];E=+te.value;s=T1.map((_,k)=>up(k,R)*Math.exp(-E/T2[k]));const mx=Math.max(s[1],s[2],s[3]);unit('mrRO',comma(R),'毫秒');unit('mrEO',E,'毫秒');
  id('mrBar').innerHTML=[1,2,3].map(k=>`<div><span>${NM[k]}</span><b>${Math.round(s[k]*100)}%</b><i style="--b:${(s[k]*100).toFixed(1)}%;--c:${CO[k]}"></i></div>`).join('');
  id('mrSay').textContent=mx<.12?'等太久，訊號幾乎散光了，畫面只剩顆粒。':R<=800&&E<=30?'T1 加權：腦脊髓液最黑，白質比灰質亮，適合看構造。正中間黑黑的是腦室，裡面裝的就是腦脊髓液。':R>=2500&&E>=70?'T2 加權：黑白反過來，水最亮。水腫、發炎的地方水比較多，病灶會自己跳出來。':R>=2500&&E<=30?'質子密度加權：隔得夠久、聽得夠早，T1 和 T2 都插不上手，只剩氫的多寡，所以差別很小。':s[3]/s[2]>.92&&s[3]/s[2]<1.08?'灰質和白質變得一樣亮，分不出來了。T1 讓白質亮，T2 讓灰質亮，兩個剛好打平。':'在中間。把 TR、TE 往兩端推，黑白的差別會更明顯。';
  draw();if(!L)return;const v=Float32Array.from(L,k=>s[k]),sg=.012;
  put(cv,W,H,i=>{const x=i%W,y=i/W|0;let a=v[i]*4;a+=(x?v[i-1]:0)+(x<W-1?v[i+1]:0)+(y?v[i-W]:0)+(y<H-1?v[i+W]:0);return Math.hypot(a/8+sg*z1[i],sg*z2[i])/mx*238})}
let raf=0;tr.oninput=te.oninput=()=>{press(id('mrPre'),null);cancelAnimationFrame(raf);raf=requestAnimationFrame(go)};
id('mrPre').onclick=e=>{const b=e.target.closest('button');if(!b)return;press(id('mrPre'),b);[tr.value,te.value]=b.dataset.v.split(',');fill(tr);fill(te);go()};
near(cv,async()=>{const l=await cut('head'),r=rnd(9);z1=Float32Array.from(l,()=>gauss(r));z2=Float32Array.from(l,()=>gauss(r));L=l;go()});chart(el,draw);go();
}

/* --- 超音波：隨機的散射點乘上組織的回音強弱，用跟波長成正比的脈衝去模糊，再加衰減和電子雜訊 --- */
{
const nx=200,nz=560,DX=.5,DZ=.25,DB=[-60,2,-7,-9,0,-5,6,-34,16,10],AT=[.5,.5,.5,.5,.5,.5,.5,.2,14,12],uf=id('usF'),cv=id('usC'),ln=id('usL'); // 組織編號：1 皮膚 2 脂肪 3 肌肉 4 肝 5 腎皮質 6 腎竇 7 血管 8 骨頭 9 腸子裡的氣
let re,im,n1,n2,at,ed;const bell=s=>{const R=Math.max(1,Math.ceil(2.6*s)),k=[];let q=0;for(let i=-R;i<=R;i++){const v=Math.exp(-i*i/2/s/s);k.push(v);q+=v*v}return[R,k.map(v=>v/Math.sqrt(q))]};
function go(){const f=+uf.value/2,lam=1.54/f,deep=60/f,show=f%1?f.toFixed(1):f;unit('usFO',show,'MHz');outs(id('usOut'),[['波長',lam.toFixed(2),'mm'],['看得到多深',Math.round(deep),'公分'],['回音要等',Math.round(deep*2/100/1540*1e6),'微秒']]);
  ln.hidden=deep>=13.5;ln.style.top=deep/14*100+'%';id('usSay').textContent=deep>=13.5?`${show} MHz 看得到肝臟後面的腎臟，掃肚子多半用這一段。代價是顆粒粗：比一個波長（${lam.toFixed(2)} mm）小的東西分不開。`:deep>=8.5?'腎臟快聽不到了。頻率越高看得越細，可是深處的回音一來一回都被組織吃掉。':`看得很細，但只到 ${Math.round(deep)} 公分，腎臟整個不見。高頻留給淺的地方：甲狀腺、肌腱、手腳的血管。`;
  if(!re)return;const[Rz,kz]=bell(Math.max(.35,.5*lam/DZ)),[Rx,kx]=bell(Math.max(.35,1.5*lam/DX)),q=nx*nz,a0=new Float32Array(q),b0=new Float32Array(q),a1=new Float32Array(q),b1=new Float32Array(q);
  for(let i=0;i<q;i++){const g=10**(-at[i]*f/20);let a=re[i],b=im[i];if(ed[i]){const p=4*Math.PI*(i/nx|0)*DZ/lam,m=ed[i]>1?9:3.2;a+=m*Math.cos(p);b+=m*Math.sin(p)}a0[i]=a*g;b0[i]=b*g}
  for(let z=0;z<nz;z++)for(let x=0;x<nx;x++){let a=0,b=0;for(let u=Math.max(-Rz,-z);u<=Rz&&z+u<nz;u++){const w=kz[u+Rz],i=(z+u)*nx+x;a+=a0[i]*w;b+=b0[i]*w}a1[z*nx+x]=a;b1[z*nx+x]=b}
  put(cv,nx,nz,i=>{const x=i%nx;let a=n1[i]*.001,b=n2[i]*.001;for(let u=Math.max(-Rx,-x);u<=Rx&&x+u<nx;u++){const w=kx[u+Rx];a+=a1[i+u]*w;b+=b1[i+u]*w}return(20*Math.log10(Math.hypot(a,b)+1e-9)+Math.min(50,(i/nx|0)*DZ/10*f)+30)*5.1})} // 電子雜訊在 −60 dB；深處的回音最多補回 50 dB
near(cv,async()=>{const L=await cut('side'),r=rnd(3),q=nx*nz,lab=i=>L[(i/nx>>1)*nx+i%nx],mk=f=>Float32Array.from({length:q},(_,i)=>gauss(r)*Math.SQRT1_2*f(i));at=new Float32Array(q);ed=new Uint8Array(q);const amp=i=>10**(DB[lab(i)]/20);im=mk(amp);n1=mk(()=>1);n2=mk(()=>1);
  for(let i=0;i<q;i++){at[i]=(i<nx?0:at[i-nx])+AT[lab(i)]*2*DZ/10;if(i>=nx*3&&lab(i)!==lab(i-nx))ed[i]=lab(i)>7?2:1}re=mk(amp);go()}); // at：每 MHz 來回一共衰減幾 dB
let raf=0;uf.oninput=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(go)};go();
}
}

/* ================= 字卡 ================= */
let openMiss;const refresh=[];
const NEW=12,card={open:false,w:null,last:[],early:null}; // 一天最多 12 張新的
const today=()=>{const d=day(Date.now());if(S.fresh.d!==d)S.fresh={d,n:0,x:0};return S.fresh}; // n 今天看過的新卡，x 今天多要的
const show=(o)=>{for(const k of['fcShow','fcNo','fcYes','fcRest','fcMiss','fcMore','fcEarly'])id(k).hidden=!o.includes(k)};
const word=(t,l)=>{const e=id('fcW');e.lang=l;e.textContent=t;fit()},fit=()=>{const e=id('fcW');e.style.fontSize='';const k=e.clientWidth/e.scrollWidth;if(k<1)e.style.fontSize=parseFloat(getComputedStyle(e).fontSize)*k*.985+'px'}; // 太長的字縮小，不從中間斷開
chart(id('fcW'),fit);
/* 正面：字根和詞彙看英文猜意思，部位看圖說英文 */
function front(d){id('fc').dataset.k=d.k;id('fcC').textContent=d.k==='term'?CH[d.c]:'';id('fcS').replaceChildren();id('fcI').replaceChildren();id('fcT').textContent='';
  word(d.k==='part'?'這是哪裡？':d.en,d.k==='part'?'zh-Hant':'en');id('fcZ').className='zh q';id('fcZ').textContent=d.k==='root'?'先猜意思，再拆開':d.k==='term'?'先猜意思':'亮起來的部位，英文怎麼說？';id('fcShow').textContent=d.k==='root'?'拆開看答案':'看答案';
  if(d.k==='part'){const m=new Image(600,522);m.alt='人體模型，要認的部位是亮的';m.onerror=()=>{id('fcI').replaceChildren();if(card.w===d&&!card.open)id('fcZ').textContent=`${d.zh}，英文怎麼說？`};m.src=`img/parts/${d.i}.webp`;id('fcI').append(m)}}
function back(d){if(d.k==='root')id('fcS').innerHTML=d.s.map(([a,b])=>`<div><b lang="en">${a}</b><span>${b}</span></div>`).join('');if(d.k==='part'){word(d.en,'en');id('fcT').textContent=d.n;const m=$('img',id('fcI'));if(m)m.alt=d.zh}
  id('fcZ').textContent=d.zh;id('fcZ').className='zh'}
function nextCard(){
  const f=today(),all=DECK.filter(d=>S.from==='all'||d.k===S.from).map(d=>({d,r:S.cards[d.key]})),due=all.filter(x=>x.r&&wait(x.r)<=0).sort((a,b)=>a.r.l-b.r.l||a.r.t-b.r.t),neu=all.filter(x=>!x.r),left=Math.max(0,Math.min(neu.length,NEW+f.x-f.n));
  let p=due.find(x=>!card.last.includes(x.d));if(!p&&left)p=neu[Math.floor(Math.random()*neu.length)];
  if(!p&&card.early){p=all.filter(x=>x.r&&wait(x.r)>0&&!card.early.has(x.d)).sort((a,b)=>wait(a.r)-wait(b.r)||a.r.t-b.r.t)[0];if(p)card.early.add(p.d)}if(!p)p=due[0];
  const n=all.filter(x=>x.r?.l>0).length;id('fcM').style.setProperty('--w',n/all.length*100+'%');
  if(!p){card.w=null;card.early=null;const g={};for(const x of all)if(x.r)g[wait(x.r)]=(g[wait(x.r)]||0)+1;const o=cardsDue().length,m=missDue().length; // o：別種的還有幾張到期
    id('fc').dataset.k='done';for(const k of['fcC','fcT','fcZ'])id(k).textContent='';id('fcI').replaceChildren();word('今天的做完了','zh-Hant');id('fcS').innerHTML=Object.keys(g).map(Number).sort((a,b)=>a-b).slice(0,4).map(k=>`<div><b>${g[k]}</b><span>${later(k)}再考</span></div>`).join('');
    id('fcRest').textContent=`別種的還有 ${o} 張要複習`;id('fcMiss').textContent=`接著複習錯題 ${m} 題`;id('fcMore').textContent=`再來 ${Math.min(NEW,neu.length)} 張新的`;show([o&&'fcRest',!o&&m&&'fcMiss',neu.length&&'fcMore',neu.length<all.length&&'fcEarly']);id('fcN').textContent=`記得 ${n}／${all.length} 張。`;hello();return}
  card.w=p.d;card.last=[...card.last,p.d].slice(-4);card.open=false;front(p.d);show(['fcShow']);
  id('fcN').textContent=card.early&&p.r&&wait(p.r)>0?`這張${later(wait(p.r))}才要考。記得就照原本的日期，忘了就從頭算。`:`記得 ${n}／${all.length} 張。今天還有 ${[due.length&&due.length+' 張要複習',left&&left+' 張新的'].filter(Boolean).join('、')}。`;hello()}
id('fcShow').onclick=()=>{card.open=true;const r=S.cards[card.w.key];back(card.w);show(['fcNo','fcYes']);
  id('fcYes').innerHTML='記得了'+(r&&wait(r)>0?'':`<small>${later(GAP[Math.min(6,(r?.l||0)+1)])}再考</small>`);id('fcYes').focus({preventScroll:true})};
const rate=ok=>{const k=card.w.key,c=S.cards[k],t=Date.now();if(!c)today().n++;if(!ok)S.cards[k]={l:0,t};else if(!c||wait(c)<=0)S.cards[k]={l:Math.min(6,(c?.l||0)+1),t};save();me();nextCard();$('button:not([hidden])',id('fcB')).focus({preventScroll:true})};
id('fcYes').onclick=()=>rate(true);id('fcNo').onclick=()=>rate(false);
id('fcMore').onclick=()=>{today().x+=NEW;save();nextCard()};id('fcEarly').onclick=()=>{card.early=new Set;nextCard()};
/* 只練一種 */
const kinds=id('fcK');kinds.innerHTML=['all',...Object.keys(KIND)].map(k=>`<button data-f="${k}">${KIND[k]||'全部'} ${DECK.filter(d=>k==='all'||d.k===k).length}</button>`).join('');
const from=k=>{S.from=k;save();press(kinds,$(`[data-f=${k}]`,kinds));card.last=[];card.early=null;nextCard()};
kinds.onclick=e=>{const b=e.target.closest('button');if(b)from(b.dataset.f)};id('fcRest').onclick=()=>from('all');press(kinds,$(`[data-f=${S.from}]`,kinds));

/* ================= 自測：選擇題、計算題 ================= */
{
const box=id('qz'),kind=id('qzKind'),chs=id('qzCh');let mode='mix',ch='heart',only='',list,i,bad,last=null,ok=0,did=0;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const btn=(x,f,alt)=>{const b=el('button','nx'+(alt?' alt':''),x);b.type='button';b.onclick=f;return b};
const row=(...b)=>{const r=el('div','row');r.append(...b);return r};
const inCh=k=>QUIZ.filter(q=>q.c===k),keys=[...new Set(QUIZ.map(q=>q.c))],calcs=[...new Set(CALC.map(q=>q.c))];
function chips(){chs.hidden=mode==='mix'||mode==='miss';if(chs.hidden)return;
  chs.innerHTML=(mode==='calc'?`<button data-c="">全部</button>`:'')+(mode==='calc'?calcs:keys).map(k=>{const r=mode==='ch'&&S.qz[k];return`<button data-c="${k}">${CH[k]}${r?` ${r.s}/${r.n}`:''}</button>`}).join('');
  press(chs,$(`[data-c="${mode==='ch'?ch:only}"]`,chs))}
function start(){if(mode==='miss'&&!missDue().length)mode='mix';press(kind,$(`[data-k=${mode}]`,kind));chips();missBtn();if(mode==='calc'){ok=did=0;return calc()}
  list=mode==='mix'?shuffle(keys.map(k=>shuffle(inCh(k))[0])):mode==='miss'?shuffle(missDue()):shuffle(inCh(ch));i=0;bad=[];ask()}
/* 答錯的隔天再考，之後隔 2、4 天；連對三次就移出 */
function mark(q,yes){const k=qid(q),r=S.miss[k],t=Date.now();if(!yes)S.miss[k]={l:1,t};else if(r&&r.l<OUT&&wait(r)<=0)S.miss[k]={l:r.l>=3?OUT:r.l+1,t};else return;save();missBtn();me();hello()}
const missBtn=()=>{const n=missDue().length,b=id('qzMiss');b.textContent=n?`複習錯題 ${n}`:'複習錯題';b.hidden=!n&&mode!=='miss'};
function ask(){const q=list[i],o=el('div','opt'),done=(b,t)=>{const yes=t===q.a;$$('button',o).forEach(x=>{x.disabled=true;if(x.textContent===q.a)x.classList.add('ok')});mark(q,yes);if(!yes){b.classList.add('no');bad.push(q)}
    const e=el('div','ex'),n=btn(i<list.length-1?'下一題':'看結果',()=>{i++;i<list.length?ask():end()});e.append(el('p','',(yes?'答對了。':'正確答案是「'+q.a+'」。')+q.e),n);box.append(e);e.setAttribute('role','status');n.focus({preventScroll:true})};
  shuffle([q.a,...q.w]).forEach(t=>{const b=el('button','',t);b.onclick=()=>done(b,t);o.append(b)});
  box.replaceChildren(el('div','ref',`第 ${i+1}／${list.length} 題，出自「${CH[q.c]}」`),el('p','q',q.q),o)}
function end(){const n=list.length,s=n-bad.length,t=Date.now(),gone=list.filter(q=>S.miss[qid(q)]?.l===OUT).length;
  if(mode==='mix'){if(!S.best||s/n>S.best.s/(S.best.n||12))S.best={s,n,t}}else if(mode==='ch'){const o=S.qz[ch];if(!o||s/n>=o.s/o.n)S.qz[ch]={s,n,t}}save();chips();me();
  const r=[el('div','score',`${s}/${n}`),el('p','',s===n?'全部答對。'+(mode!=='miss'?'':(gone<n?`${n-gone} 題過幾天再考一次。`:'')+(gone?`${gone} 題連對三次，之後不再考。`:'')):'答錯的記下來了，明天會再考。先回對應的章節看一次：')];
  if(bad.length){const u=el('ul','wrong');bad.forEach(q=>{const l=el('li'),k=el('a','',CH[q.c]);k.href='#'+q.c;l.append(k,'：'+q.q);u.append(l)});r.push(u)}
  if(mode==='mix'){r.push(el('p','ref',`最好成績 ${S.best.s}／${S.best.n||12}`),row(btn('換一組題目',start)))}
  else if(mode==='miss')r.push(row(btn('做一組混合題',()=>{mode='mix';start()})));
  else{const nx=keys[(keys.indexOf(ch)+1)%keys.length],b=[btn('再做一次',start)];if(calcs.includes(ch))b.push(btn('這章的計算題',()=>{mode='calc';only=ch;start()},1));b.push(btn(`下一章：${CH[nx]}`,()=>{ch=nx;start()},1));r.push(row(...b))}
  box.replaceChildren(...r)}
/* 計算題：數字隨機，誤差 2% 以內算對 */
function calc(same){const pool=CALC.filter(x=>!only||x.c===only),t=same?last:(shuffle(pool.length>1?pool.filter(x=>x!==last):pool))[0];last=t;const q=t.mk(),f=el('form','cal'),l=el('label'),inp=el('input'),go=el('button','nx','對答案');
  inp.inputMode='decimal';inp.autocomplete='off';inp.setAttribute('aria-label','答案，單位 '+(q.u||'無'));l.append(inp,el('span','',q.u));f.append(l,go);
  f.onsubmit=e=>{e.preventDefault();const v=parseFloat(inp.value.replace(/[０-９．－]/g,c=>String.fromCharCode(c.charCodeAt(0)-65248)).replace(/−/g,'-').replace(/[,，\s]/g,''));if(!isFinite(v)){inp.focus();return}
    const yes=Math.abs(Math.abs(v)-q.a)<=Math.max(q.a*.02,.51*10**-q.d);did++;if(yes)ok++;inp.disabled=go.disabled=true;go.hidden=true;
    const x=el('div','ex'),more=btn('換一題',()=>calc());x.setAttribute('role','status');x.append(el('p','',(yes?'對。':`答案是 ${q.a.toFixed(q.d)}${q.u?' '+q.u:''}。`)+q.s),el('p','ref',`這次做了 ${did} 題，對 ${ok} 題`),row(more,btn('同一題，換數字',()=>calc(1),1)));box.append(x);more.focus({preventScroll:true})};
  box.replaceChildren(el('div','ref',`${t.n}，出自「${CH[t.c]}」`),el('p','q',q.q),f)}
kind.onclick=e=>{const b=e.target.closest('button');if(b){mode=b.dataset.k;start()}};
chs.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(mode==='ch')ch=b.dataset.c;else only=b.dataset.c;start()};
$$('[data-qz]').forEach(b=>b.onclick=()=>{mode='ch';ch=b.dataset.qz;start();id('quiz').scrollIntoView({behavior:calm?'auto':'smooth'})});
openMiss=()=>{mode='miss';start();id('quiz').scrollIntoView()};id('fcMiss').onclick=openMiss;refresh.push(()=>{chips();missBtn()});
start();
}
/* ================= 進度：一覽、匯出、匯入、接著上次讀 ================= */
function me(){const d=READ.filter(k=>S.done[k]?.v).length,c=DECK.filter(d=>S.cards[d.key]?.l>0).length,m=missAll().length,t=S.saved&&new Date(S.saved);
  id('meL').innerHTML=[['讀完的章節',d,`／${READ.length}`],['記得的字卡',c,`／${DECK.length}`],['混合測驗最好成績',S.best?S.best.s:'–',S.best?`／${S.best.n||12}`:'還沒做過'],['還在複習的錯題',m,'題'],['上次匯出',t?`${t.getMonth()+1}/${t.getDate()}`:'–',t?'':'還沒匯出過']].map(([a,v,u])=>`<div><dt>${a}</dt><dd>${v}<small>${u}</small></dd></div>`).join('')}
function hello(){const box=id('again');if(!box)return;const b=[],mk=(t,f,go)=>{const x=document.createElement('button');x.textContent=t;x.onclick=f;if(go)x.className='go';b.push(x)},open=READ.filter(k=>!S.done[k]?.v);
  let a=S.at&&READ.includes(S.at.k)?S.at:null;if(a&&S.done[a.k]?.v){const k=open.find(k=>READ.indexOf(k)>READ.indexOf(a.k))||open[0];a=k?{k,h:''}:null}
  if(a)mk(`接著讀：${CH[a.k]}`,()=>{const x=a.h&&parts(a.k).flatMap(s=>$$('h2,h3',s)).find(x=>x.textContent===a.h);(x||id(a.k)).scrollIntoView()},1);
  const c=cardsDue().length,m=missDue().length;if(c+m)mk(`今天複習 ${c+m} 個`,()=>{if(!c)return openMiss();if(S.from!=='all')from('all');id('words').scrollIntoView()},!a);
  box.replaceChildren(...b);box.hidden=!b.length;box.parentElement.classList.toggle('back',!!b.length)}
{
const msg=t=>{id('meM').textContent=t},num=(v,a,b)=>typeof v==='number'&&isFinite(v)?Math.min(b,Math.max(a,v)):null;
id('meS').hidden=!/Version\/.+Safari/.test(navigator.userAgent)||/Android/.test(navigator.userAgent); // 只有 Safari 要提醒；從主畫面圖示打開時沒有這串字
id('expB').onclick=async()=>{const d=new Date().toLocaleDateString('sv'),name=`人體規格書進度_${d}.json`,f=new File([JSON.stringify({app:'biomedical-engineering',v:1,date:d,data:S})],name,{type:'application/json'}),done=()=>{S.saved=Date.now();save();me();msg('已匯出。到另一台裝置打開這一頁，按「匯入紀錄」選這個檔案。')};
  if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]});return done()}catch(e){if(e.name==='AbortError')return}} // 手機開分享選單：存到檔案、傳到 LINE
  const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);done()};
/* 匯入：每一筆比作答時間，新的留下來 */
function merge(o){const now=Date.now(),T=v=>num(v?.t,0,now)??0,map=(k,f)=>{if(o[k]&&typeof o[k]==='object')for(const[n,v]of Object.entries(o[k])){if(n==='__proto__'||n.length>80||!v||typeof v!=='object')continue;const x=f(v);if(x&&(!S[k][n]||x.t>S[k][n].t))S[k][n]=x}};
  map('done',v=>({v:v.v?1:0,t:T(v)}));const lv=v=>{const l=num(v.l,0,OUT);return l===null?null:{l:Math.round(l),t:T(v)}};map('cards',lv);map('miss',lv);map('qz',v=>{const s=num(v.s,0,99),n=num(v.n,1,99);return s===null||n===null?null:{s,n,t:T(v)}});
  const b=o.best,s=num(b?.s,0,99),n=num(b?.n??12,1,99);if(s!==null&&n&&(!S.best||s/n>S.best.s/(S.best.n||12)))S.best={s,n,t:T(b)};
  if(o.at&&READ.includes(o.at.k)&&(!S.at||T(o.at)>S.at.t))S.at={k:o.at.k,h:String(o.at.h||'').slice(0,60),t:T(o.at)};
  const f=o.fresh;if(f&&f.d===today().d)S.fresh.n=Math.max(S.fresh.n,num(f.n,0,99)??0)}
id('impB').onclick=()=>id('impF').click();
id('impF').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{const j=JSON.parse(await f.text());if(j?.app!=='biomedical-engineering'||!j.data||typeof j.data!=='object')throw 0;merge(j.data);save();paint();card.last=[];nextCard();refresh.forEach(f=>f());hello();msg('匯入完成，和這台原有的紀錄合併了。')}catch{msg('這個檔案不是從這裡匯出的紀錄，沒有匯入任何東西。')}};
}
nextCard();
paint();
/* 分頁開著過夜，回來時換成新的一天 */
let shown=day(Date.now());document.addEventListener('visibilitychange',()=>{const d=day(Date.now());if(document.hidden||d===shown)return;shown=d;nextCard();refresh.forEach(f=>f());hello()});
/* 數字和單位不要拆成兩行。內文已經用不斷行空格，這裡補上即時產生的說明、題目和詳解。選項不動，因為對答案時要比對選項的字 */
{
const U=/(\d) (?=(?:mm|µm|cm|nm|µC|mPa|kPa|MPa|GPa|Pa|kHz|MHz|Hz|mV|µV|mA|µA|mL|mmHg|kg|N|mSv|HU|dB|mOsm|°C|m\/s|微米|奈米|毫秒|微秒|公分|公尺|公里|公升|公斤|分鐘|小時)(?![A-Za-z]))/g;
const tie=p=>{const w=document.createTreeWalker(p,4);for(let n;n=w.nextNode();){if(n.parentElement.closest('button'))continue;const t=n.data.replace(U,'$1\u00a0');if(t!==n.data)n.data=t}},look=new MutationObserver(l=>new Set(l.map(r=>r.target)).forEach(tie));
for(const p of $$('.hint,.note[id],#loop,#qz')){tie(p);look.observe(p,{childList:true,subtree:true})}
}
}
