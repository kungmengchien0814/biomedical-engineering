/* 互動：3D 模型、心臟、神經、回授、受力、材料、血流、字卡、自測、進度。內容資料在 data.js。 */
{
const VER=new URL(document.currentScript.src).search; // 模型跟著這個檔案的 ?v= 換版本
const id=i=>document.getElementById(i),$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const press=(box,b)=>$$('button',box).forEach(x=>x.setAttribute('aria-pressed',x===b));
const outs=(el,rows)=>{el.innerHTML=rows.map(([k,v,u])=>`<div><dt>${k}</dt><dd>${v}<small>${u||''}</small></dd></div>`).join('')};
const comma=v=>Math.round(v).toLocaleString('en-US');
const fill=e=>e.style.setProperty('--p',(e.value-e.min)/(e.max-e.min)*100+'%');
const unit=(i,v,u)=>{id(i).innerHTML=`${v}<small>${u}</small>`};
/* 圖隨寬度重畫 */
const redraw=new Map(),ro=new ResizeObserver(es=>es.forEach(e=>redraw.get(e.target)?.()));
const chart=(el,fn)=>{redraw.set(el,fn);ro.observe(el)};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

/* ================= 進度：只存在這個瀏覽器 ================= */
const KEY='biomedical-engineering-v1',S={done:{},cards:{},best:null};
try{const o=JSON.parse(localStorage.getItem(KEY));for(const k in S)if(o?.[k])S[k]=o[k]}catch{}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}}
/* 目錄與「讀完了」 */
const sheet=id('sheet'),bar=id('bar');
sheet.innerHTML=id('toc').innerHTML+'<a href="#top"><b>3D 模型</b><span>回到最上面</span></a><p>讀完的章節會打勾。</p>';
const openToc=v=>{sheet.hidden=!v;bar.setAttribute('aria-expanded',v)};
bar.onclick=()=>openToc(sheet.hidden);sheet.onclick=e=>{if(e.target.closest('a'))openToc(false)};
document.addEventListener('pointerdown',e=>{if(!sheet.hidden&&!e.target.closest('#sheet,#bar'))openToc(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!sheet.hidden){openToc(false);bar.focus()}});
/* 手機上方那一條：捲過目錄才出現，寫著現在在哪一章 */
{
const links=$$('a[href^="#"]',id('toc')).map(a=>[a,id(a.hash.slice(1))]),toc=id('toc');let at=null,tick=0;
const where=()=>{tick=0;const past=toc.getBoundingClientRect().bottom<0;bar.hidden=!past;if(!past)return openToc(false);
  let now=links[0][0];for(const[a,s]of links)if(s.getBoundingClientRect().top<140)now=a;if(now===at)return;at=now;
  id('barN').textContent=$('b',now).textContent;id('barS').textContent=$('span',now).textContent;$$('a',sheet).forEach(a=>a.hash===now.hash?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))};
addEventListener('scroll',()=>{if(!tick)tick=requestAnimationFrame(where)},{passive:true});addEventListener('resize',where);where();
}
function paint(){
  $$('.toc a,#sheet a').forEach(a=>a.classList.toggle('done',!!S.done[a.hash.slice(1)]?.v));
  $$('[data-done]').forEach(b=>{const v=!!S.done[b.dataset.done]?.v;b.setAttribute('aria-pressed',v);b.textContent=v?'讀完了 ✓':'這章讀完了'});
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
const mat=(i,l)=>l==='skeleton'?(i==='disc'||i==='costal'?['#cfe3e0','#4a7f86',.05]:['#fff4de','#7a5038',.07]):i==='heart'?['#c8323a','#3f0c16',.25]:l==='heart'?['#e0443f','#5a0f18',.2]:i==='achilles'?['#efe3d2','#8a6a58',.1]:['#cf4440','#4a0f18',.16];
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
    let g=1;if(p.layer==='muscle'&&(!mus||hrt))g=0;if(hrt&&/^(ribs|sternum|costal)$/.test(p.id))g=.2;
    const on=sel===p;p.sel=on;p.ghost=on?1:g;p.dim=sel&&!on?1:0;
  }
  id('tMus').setAttribute('aria-pressed',mus&&!hrt);id('tHeart').setAttribute('aria-pressed',hrt);V.kick();
}
/* 標註線 */
const SHOW=[['deltoid',[-205,455,10]],['forearm_flex',[-235,130,10],'前臂屈肌'],['humerus_L',[204,370,-20]],['ribs',[120,330,60]],['hip_L',[112,75,0]]];
let labels=[];
function setLabels(){
  const free=!sel&&!quiz&&!hrt&&mus&&live&&Math.abs(V.goal.H-1010)<2&&V.goal.t[1]===345;
  const L=sel?[[sel,sel.c]]:free?SHOW.map(([i,c,s])=>[V.byId[i],c,s]).filter(x=>x[0]):[];
  lab.innerHTML=L.map(([p])=>`<g><line/><circle r="3.5" fill="#fff"/><text></text></g>`).join('');
  labels=L.map(([p,c,s],i)=>{const g=lab.children[i],t=$('text',g);t.textContent=sel?nameOf(p)[0]:s||PARTS[base(p.id)].zh;if(sel)t.style.fontSize='18px';return{c,g,t,w:t.getComputedTextLength()}});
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
const idle=()=>card('點一塊骨頭或肌肉',live?(fine?'拖曳旋轉，按 ＋ － 縮放':'左右拖曳旋轉，兩指縮放'):V?'模型載入中…':'這個瀏覽器沒辦法顯示 3D，可以用「找部位」看說明','模型的右半身留著主要肌肉，左半身只有骨骼。點下去會看到名稱，以及它在力學上做什麼。');
const jump=k=>()=>id(k).scrollIntoView({behavior:calm?'auto':'smooth'});
function info(P,zh,en,p){card(zh,en,P.n,[...(p?[['靠近看',()=>zoomTo(p)]]:[]),...(P.go?[[`去看「${CH[P.go]}」這章`,jump(P.go)]]:[])])}
function pickPart(p){sel=p;apply();setLabels();V.kick();if(p){const[a,b,P]=nameOf(p);info(P,a,b,p)}else idle();id('find').value=p?base(p.id):''}
function zoomTo(p){const k=base(p.id),s=p.c[0]<-12?-1:p.c[0]>12?1:0,yaw=BACK.has(k)?s<0?-2.55:s>0?2.55:Math.PI:s*.4;
  fly(Math.max(170,Math.min(1200,p.r*2.7)),p.c,yaw,/talus|calcaneus|tarsals|metatarsals|toes/.test(k)?.32:.05);press(id('views'),null)}
/* 考認骨頭 */
const REG=[[['skull','mandible','cervical'],430,[0,690,0],.45],[['thoracic','sternum','ribs','costal','clavicle','humerus'],690,[40,450,0],.3],[['scapula'],640,[0,450,0],2.7],[['radius','ulna','carpals','metacarpals','fingers'],500,[262,40,0],.25],[['lumbar','sacrum','hip'],520,[0,140,0],.25],[['femur','patella','tibia','fibula'],1000,[70,-400,0],.35],[['talus','calcaneus','metatarsals','toes'],300,[92,-745,20],.7]];
function startQuiz(){mus=false;hrt=false;sel=null;quiz={list:shuffle(Object.keys(PARTS).filter(k=>PARTS[k].h&&V.parts.some(p=>base(p.id)===k))),i:-1,ok:0,n:0};id('ask').textContent='結束';id('ask').setAttribute('aria-pressed',true);press(id('views'),null);askNext()}
function tag(P){const t=id('askTag');t.hidden=!P;if(P){t.textContent='點出'+P.zh;const e=document.createElement('span');e.textContent=P.en;t.append(e)}}
function endQuiz(){const q=quiz;quiz=null;tag();id('ask').textContent='考我';id('ask').setAttribute('aria-pressed',false);sel=null;mus=true;apply();setLabels();
  if(q&&q.n)card(`認對 ${q.ok}／${q.n}`,'每次出題順序都不同','認錯的骨頭可以用「找部位」再看一次說明。');else idle()}
function askNext(){const q=quiz;q.i++;if(q.i>=q.list.length)return endQuiz();const k=q.list[q.i],P=PARTS[k];q.miss=0;q.shut=false;sel=null;apply();setLabels();tag(P);
  const r=REG.find(r=>r[0].includes(k));fly(r[1],r[2],r[3],r[1]===300?.35:.05);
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
id('tHeart').onclick=()=>{hrt=!hrt;if(!V)return;if(quiz)endQuiz();if(hrt){pickPart(V.byId.heart||null);fly(440,[14,455,0],-.3)}else{pickPart(null);fly(...VIEW.up,-.42);press(id('views'),$('[data-v=up]'))}apply();setLabels()};
id('ask').onclick=()=>{if(!V||!live)return;quiz?endQuiz():startQuiz()};
/* 找部位 */
const find=id('find'),grp=(n,f)=>{const o=document.createElement('optgroup');o.label=n;for(const k in PARTS)if(f(k)){const x=document.createElement('option');x.value=k;x.textContent=PARTS[k].zh+'　'+PARTS[k].en;o.append(x)}find.append(o)};
const ks=Object.keys(PARTS),m0=ks.indexOf('masseter'),h0=ks.indexOf('heart');grp('骨骼',k=>ks.indexOf(k)<m0);grp('肌肉',k=>ks.indexOf(k)>=m0&&ks.indexOf(k)<h0);grp('心血管',k=>ks.indexOf(k)>=h0);
find.onchange=()=>{const k=find.value,P=PARTS[k];if(!P)return;const p=V&&live&&(V.byId[k+'_L']||V.byId[k]);if(!p){info(P,P.zh,P.en);return}
  if(quiz)endQuiz();if(p.layer==='muscle'){mus=true;hrt=false}else hrt=p.layer==='heart';pickPart(p);zoomTo(p);setLabels()};
/* 載入 */
idle();
if(V)(async()=>{try{
  const get=n=>fetch('model/'+n+'.json'+VER).then(r=>{if(!r.ok)throw 0;return r.json()}),A=get('bones'),B=get('soft');A.catch(()=>{});B.catch(()=>{});
  for(const L of[A,B]){const R=await L;for(let i=0;i<R.length;i++){V.add(R[i]);if(i%8===7)await new Promise(r=>setTimeout(r))}}
  live=true;if(!calm){V.cam.yaw=-.95}V.goal.yaw=-.42;apply();stage.closest('.hero').classList.add('live');if(!sel)idle();setLabels();document.fonts?.ready.then(setLabels);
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

/* ================= 回授 ================= */
{
const box=id('loop'),go=k=>{const l=LOOPS[k];box.innerHTML=`<i aria-hidden="true"></i><div><span>設定值，和量到的值相減</span><b>${l.set}</b></div><div><span>控制器</span><b>${l.ctl}</b></div><div><span>致動器</span><b>${l.act}</b><span>${l.how}</span></div><div><span>受控體</span><b>${l.plant}</b><em>${l.dis}</em></div><div class="sen"><span>感測器</span><b>${l.sen}</b></div>`;id('lpSay').textContent=l.say};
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

/* ================= 字卡 ================= */
const card={open:false,w:null,last:[]};
function nextCard(){
  const now=WORDS.map((w,i)=>({w,i,s:S.cards[w[0]]||{l:0,t:0}})).filter(x=>!card.last.includes(x.i)).sort((a,b)=>a.s.l-b.s.l||a.s.t-b.s.t||a.i-b.i);
  const low=now.filter(x=>x.s.l===now[0].s.l&&x.s.t===now[0].s.t),x=low[Math.floor(Math.random()*low.length)];
  card.w=x.w;card.last=[...card.last,x.i].slice(-4);card.open=false;
  id('fcW').textContent=x.w[0];id('fcS').replaceChildren();id('fcZ').textContent='先猜意思，再拆開';id('fcZ').className='zh q';id('fcShow').hidden=false;id('fcNo').hidden=id('fcYes').hidden=true;meter()}
function meter(){const n=WORDS.filter(w=>S.cards[w[0]]?.l>0).length;id('fcM').style.setProperty('--w',n/WORDS.length*100+'%');id('fcN').textContent=n===WORDS.length?`${WORDS.length} 個都記得了，繼續按會從最久沒看的開始複習。`:`已經記得 ${n}／${WORDS.length} 個。按「再看一次」的字會比較快再出現。`}
id('fcShow').onclick=()=>{card.open=true;const[w,s,z]=card.w;id('fcS').innerHTML=s.map(([a,b])=>`<div><b lang="en">${a}</b><span>${b}</span></div>`).join('');id('fcZ').textContent=z;id('fcZ').className='zh';id('fcShow').hidden=true;id('fcNo').hidden=id('fcYes').hidden=false;id('fcYes').focus({preventScroll:true})};
const rate=ok=>{const k=card.w[0],c=S.cards[k]||{l:0};S.cards[k]={l:ok?Math.min(5,c.l+1):0,t:Date.now()};save();nextCard()};
id('fcYes').onclick=()=>rate(true);id('fcNo').onclick=()=>rate(false);nextCard();

/* ================= 自測 ================= */
{
const box=id('qz');let list,i,bad;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
function start(){list=shuffle(QUIZ);i=0;bad=[];ask()}
function ask(){const q=list[i],o=el('div','opt'),done=(b,t)=>{const ok=t===q.a;$$('button',o).forEach(x=>{x.disabled=true;if(x.textContent===q.a)x.classList.add('ok')});if(!ok){b.classList.add('no');bad.push(q)}
    const e=el('div','ex'),n=el('button','nx',i<list.length-1?'下一題':'看結果');e.append(el('p','',(ok?'答對了。':'正確答案是「'+q.a+'」。')+q.e));n.onclick=()=>{i++;i<list.length?ask():end()};e.append(n);box.append(e);e.setAttribute('role','status');n.focus({preventScroll:true})};
  shuffle([q.a,...q.w]).forEach(t=>{const b=el('button','',t);b.onclick=()=>done(b,t);o.append(b)});
  box.replaceChildren(el('div','ref',`第 ${i+1}／${list.length} 題，出自「${CH[q.c]}」`),el('p','q',q.q),o)}
function end(){const s=list.length-bad.length;if(!S.best||s>S.best.s){S.best={s,t:Date.now()};save()}
  const a=el('button','nx','再做一次');a.onclick=start;const r=[el('div','score',`${s}/${list.length}`),el('p','',s===list.length?'全部答對。可以去翻 OpenStax 的章末題了。':'答錯的題目，回對應的章節再看一次：')];
  if(bad.length){const u=el('ul','wrong');bad.forEach(q=>{const l=el('li'),k=el('a','',CH[q.c]);k.href='#'+q.c;l.append(k,'：'+q.q);u.append(l)});r.push(u)}
  if(S.best)r.push(el('p','ref',`最好成績 ${S.best.s}／${QUIZ.length}`));box.replaceChildren(...r,a)}
start();
}
paint();
}
