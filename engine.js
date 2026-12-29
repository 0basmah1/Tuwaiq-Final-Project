/* يعرض شاشات صفحة «العرض · اختيار الرحلة» كما هي في Figma: نفس المقاسات والألوان والنصوص والروابط.
   نموذج طلابي غير رسمي، وكل البيانات وهمية. */
const D=JSON.parse(document.getElementById('data').textContent);
const START='1468:12650';
const at=q=>typeof q==='number'?D.t[q]:q;            // العناصر المتكررة محفوظة مرة واحدة
const phone=document.getElementById('phone'),back=document.getElementById('back'),root=document.documentElement;

/* ---------- الألوان: كل متغير له قيمة للفاتح وقيمة للداكن ---------- */
const byName=n=>D.v.find(v=>v[0]===n);
const mem={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
let dark=mem.get('mode')==='dark';
function paintMode(){const i=dark?2:1;D.v.forEach((v,n)=>root.style.setProperty('--c'+n,v[i]));for(const [k,n] of [['--page','surface/page'],['--ink','brand/ink'],['--sec','text/secondary']])root.style.setProperty(k,byName(n)[i]);root.style.colorScheme=dark?'dark':'light'}
const col=c=>typeof c==='number'?`var(--c${c})`:Array.isArray(c)?`color-mix(in srgb,var(--c${c[0]}) ${c[1]*100}%,transparent)`:c;
function grad(g,w,h){const [[a,b,c]]=g.t,x=a/w,y=b/h,m=Math.hypot(x,y)||1e-6,t=Math.atan2(x,-y),L=Math.abs(w*Math.sin(t))+Math.abs(h*Math.cos(t)),g0=a/2+b/2+c;
  if(g.g==='R')return `radial-gradient(${g.s.map(s=>col(s[1])+' '+s[0]*100+'%').join(',')})`;
  return `linear-gradient(${(t*180/Math.PI).toFixed(1)}deg,${g.s.map(s=>`${col(s[1])} ${(50+(s[0]-g0)/m/L*100).toFixed(1)}%`).join(',')})`}
const fill=(f,w,h)=>typeof f==='object'&&!Array.isArray(f)?(f.i?`url(${ASSETS[f.i]}) center/100% 100% no-repeat`:grad(f,w,h)):`linear-gradient(${col(f)},${col(f)})`;

/* ---------- بناء العنصر ---------- */
const WT={Regular:400,Medium:500,SemiBold:600,Semibold:600,'Semi Bold':600,Bold:700,Light:300};
const JUST={MIN:'flex-start',CENTER:'center',MAX:'flex-end',SPACE_BETWEEN:'space-between'};
const AL={MIN:'flex-start',CENTER:'center',MAX:'flex-end',BASELINE:'baseline'};
const NS='http://www.w3.org/2000/svg';
let vis={...D.b};
function make(q,inFlex,over){
  const o=at(q),[x,y,w,h]=o.b;let e;
  const abs=!inFlex||o.a;
  if(o.k==='V'){e=document.createElementNS(NS,'svg');e.setAttribute('width',Math.max(w,.1));e.setAttribute('height',Math.max(h,.1));e.setAttribute('aria-hidden','true');
    for(const [g,f,ev] of [[o.g,o.gf,o.ev],[o.sg,o.sf]])if(g!=null&&f!=null){const p=document.createElementNS(NS,'path');p.setAttribute('d',D.p[g]);p.style.fill=typeof f==='object'&&f.s?col(f.s[0][1]):col(f);if(ev)p.setAttribute('fill-rule','evenodd');e.append(p)}
  }else e=document.createElement('div');
  const s=e.style;e.o=o;
  if(abs){e.classList.add('a');s.left=x+'px';s.top=y+'px'}
  s.width=w+'px';if(!(o.hv&&o.l)&&!(o.k==='T'&&o.w==='H'))s.height=h+'px';
  if(o.m){s.transform=`matrix(${o.m.join()},0,0)`;s.transformOrigin='0 0'}
  if(o.o!=null)s.opacity=o.o;
  if(o.v){e.dataset.v=o.v;if(!vis[o.v])e.classList.add('hid')}
  if(o.k==='R'){const i=new Image;i.src=ASSETS[o.r];i.alt='';i.draggable=false;e.append(i)}
  if(o.k==='T')text(e,o,over);
  if(o.k==='F'){
    if(o.f){if(o.f.length===1&&typeof o.f[0]!=='object')s.background=col(o.f[0]);else if(o.f.length===1&&Array.isArray(o.f[0]))s.background=col(o.f[0]);else s.background=o.f.slice().reverse().map(f=>fill(f,w,h)).join(',')}
    if(o.c)s.borderRadius=Array.isArray(o.c)?o.c.map(v=>v+'px').join(' '):Math.min(o.c,Math.max(w,h))+'px';
    if(o.st!=null){const c=col(typeof o.st==='object'&&o.st.s?o.st.s[0][1]:o.st),k=o.sw;e.classList.add('k');
      if(o.d){e.classList.add('kd');s.setProperty('--kd',`${k}px dashed ${c}`)}
      else s.setProperty('--k',Array.isArray(k)?[k[0]&&`inset 0 ${k[0]}px ${c}`,k[1]&&`inset -${k[1]}px 0 ${c}`,k[2]&&`inset 0 -${k[2]}px ${c}`,k[3]&&`inset ${k[3]}px 0 ${c}`].filter(Boolean).join(',')||'none':o.sa==='O'?`0 0 0 ${k}px ${c}`:o.sa==='C'?`0 0 0 ${k/2}px ${c},inset 0 0 0 ${k/2}px ${c}`:`inset 0 0 0 ${k}px ${c}`)}
    if(o.cl&&!o.ov)s.overflow='hidden';
    if(o.ov==='V')e.classList.add('ov');if(o.ov==='H')e.classList.add('oh');
    if(o.l){const [d,gap,pt,pr,pb,pl,ja,al,si,wr,rz]=o.l,k=si&&o.st!=null?(Array.isArray(o.sw)?o.sw:[o.sw,o.sw,o.sw,o.sw]):[0,0,0,0];
      s.display='flex';s.flexDirection=d==='V'?'column':'row';s.justifyContent=JUST[ja]||'flex-start';s.alignItems=AL[al]||'flex-start';s.padding=`${pt+k[0]}px ${pr+k[1]}px ${pb+k[2]}px ${pl+k[3]}px`;
      if(gap>0&&ja!=='SPACE_BETWEEN')s[d==='V'?'rowGap':'columnGap']=gap+'px';if(wr>=0){s.flexWrap='wrap';s.rowGap=wr+'px'}
      e.gap=gap<0?gap:0;e.rz=rz}
  }
  if(o.e){const v=o.e.map(z=>`${z[0]}px ${z[1]}px ${z[2]}px ${z[3]}px ${col(z[4])}`).join(',');if(o.k==='F'&&o.f)s.boxShadow=v;else s.filter=o.e.map(z=>`drop-shadow(${z[0]}px ${z[1]}px ${z[2]/2}px ${col(z[4])})`).join(' ')}
  if(o.bb){s.backdropFilter=s.webkitBackdropFilter=`blur(${Math.min(o.bb,16)}px)`}
  if(o.lb)s.filter=`blur(${o.lb/2}px)`;
  if(o.ch){let first=true,n=o.ch.length;o.ch.forEach((c,i)=>{const k=make(c,!!o.l,over);if(o.l&&!at(c).a){if(e.gap&&!first)k.style[o.l[0]==='V'?'marginTop':'marginLeft']=e.gap+'px';first=false;if(e.rz)k.style.zIndex=n-i}e.append(k)})}
  wire(e,o,over);return e}
function text(e,o,over){
  const al=o.al,s=e.style,lh=o.s[0]?.[5];e.classList.add('t');
  const lines=o.s.map(z=>z[0]).join('').split('\n').length;
  if(o.w==='H'&&lh&&o.b[3]>lh*lines*1.2)e.classList.add('w');
  s.textAlign={L:'left',C:'center',R:'right',J:'justify'}[al[0]];
  if(lh)s.lineHeight=lh+'px';
  if(o.w==='N'&&al[1]!=='T'){s.display='flex';s.flexDirection='column';s.justifyContent=al[1]==='C'?'center':'flex-end'}
  let segs=o.s;const n=over&&over.text&&over.text[o.n];if(n!=null){segs=[[n,...o.s[0].slice(1)]];if(o.w==='H')e.classList.add('w')}
  if(o.w==='W'&&n!=null){s.width='auto'}
  for(const [t,z,wt,c,dc,l,fam] of segs){const p=segs.length>1?document.createElement('span'):e;p.append(t.replace(/\u2028/g,'\n'));const q=p.style;q.fontSize=z+'px';q.fontWeight=WT[wt]||400;if(c!=null)q.color=typeof c==='object'&&c.s?col(c.s[0][1]):col(c);if(dc)q.textDecoration=dc===1?'underline':'line-through';if(fam)q.fontFamily=/SF/.test(fam)?'-apple-system,"SF Pro",system-ui,sans-serif':`"${fam}","IBM Plex Sans Arabic",sans-serif`;if(p!==e)e.append(p)}}
const words=o=>o.k==='T'?o.s.map(z=>z[0]).join(''):o.k==='V'&&o.n.length>3&&/[\u0600-\u06ff]/.test(o.n)&&!/شكل|سهم|أيقونة/.test(o.n)?o.n:(o.ch||[]).map(c=>words(at(c))).join(' ').trim();
function wire(e,o,over){
  const night=/^منطقة لمس · (ليلي|نهاري)/.exec(o.n);
  let x=o.x;const lk=over&&over.links&&over.links[o.n];if(x&&lk)x=x.map(i=>i[1].some(a=>a[0]==='NAVIGATE_TO')?(lk.find(j=>j[0]===i[0])||i):i);
  if(night){e.tap=()=>setMode(night[1]==='ليلي');label(e,night[1]==='ليلي'?'الوضع الداكن':'الوضع الفاتح');return}
  if(!x)return;
  for(const [t,acts,delay] of x){
    if(t==='ON_CLICK'){e.tap=()=>run(acts,e);label(e,words(o)||o.n.replace(/^.*\/\s*/,''))}
    if(t==='ON_DRAG'){e.drag=()=>run(acts,e);e.dataset.drag=1}
    if(t==='AFTER_DELAY')e.later=[delay||0,()=>run(acts,e)]}}
const label=(e,t)=>{e.dataset.tap=1;e.setAttribute('role','button');e.tabIndex=0;e.setAttribute('aria-label',t.replace(/\s+/g,' ').slice(0,90))};

/* ---------- الشاشة: تتمدد مع طول الجوال ---------- */
let H=844,scale=1,cur=null,curEl=null,stack=[],timers=[],pos={};
function anchor(e){for(const c of e.children){const o=c.o;if(!o||!c.classList.contains('a'))continue;const [x,y,w,h]=o.b,dy=H-844;
    if(y<0)continue;
    if(o.ov==='V'||(o.n==='المحتوى'&&y+h>=830)){c.style.height=Math.max(H-y,100)+'px';if(H<844)c.classList.add('ov')}
    else if(y<=1&&h>=830){c.style.height=H+'px';if(!o.l)anchor(c)}
    else if(y+h>=700&&y>=80){let t=y+dy;if(t<40&&h>300){t=40;c.style.height=H-40+'px';c.style.overflowY='auto'}c.style.top=t+'px'}}}
function build(id){const s=D.s[id],e=document.createElement('div');e.className='scr';const whole=H<800&&/^متميز الأسبوع/.test(s.t);e.o=s;if(s.f)e.style.background=s.f.length===1&&typeof s.f[0]!=='object'?col(s.f[0]):s.f.slice().reverse().map(f=>fill(f,390,H)).join(',');
  for(const c of s.ch)e.append(make(c,false));if(whole){e.style.inset='auto';e.style.width='390px';e.style.height='844px';e.style.transformOrigin='50% 0';e.style.transform=`scale(${H/844})`;e.style.boxShadow='0 0 0 200px '+(e.style.background||'var(--page)')}else anchor(e);if(!root.classList.contains('desk'))for(const n of e.querySelectorAll('div'))if(n.o&&n.o.n==='شريط الحالة')n.style.visibility='hidden';wire(e,{n:s.t,x:s.x||s.fi});return e}
function arm(e){timers.forEach(clearTimeout);timers=[];for(const n of [e,...e.querySelectorAll('*')])if(n.later)timers.push(setTimeout(()=>n.isConnected&&n.later[1](),Math.max(n.later[0]*1000,30)))}
const key=()=>curEl&&curEl.querySelector('.ov');
function show(id,tr,dur,keep){
  const old=curEl,s=key();if(s&&cur)pos[cur]=s.scrollTop;
  const e=build(id);phone.insertBefore(e,back);curEl=e;cur=id;const n=key();if(n&&keep!==undefined)n.scrollTop=keep;
  if(old){old.style.pointerEvents='none';const ms=(dur||.2)*1000;
    if(tr==='SMART_ANIMATE'){morph(old,e,ms);setTimeout(()=>old.remove(),40)}
    else if(tr==='DISSOLVE'){e.animate([{opacity:0},{opacity:1}],{duration:ms,easing:'ease-out'}).finished.finally(()=>old.remove())}
    else old.remove()}
  document.getElementById('note').hidden=id!==START;back.hidden=id===START;arm(e)}
/* الحركة الذكية: كل عنصر له نفس الاسم ينتقل من مكانه القديم */
function morph(a,b,ms){const A={},R=e=>e.getBoundingClientRect(),opt={duration:ms,easing:'cubic-bezier(.2,.7,.2,1)'};const kids=e=>[...e.children].filter(c=>c.o);
  for(const c of kids(a))(A[c.o.n]=A[c.o.n]||[]).push(c);
  for(const c of kids(b)){const p=(A[c.o.n]||[]).shift();if(!p){c.animate([{opacity:0},{opacity:getComputedStyle(c).opacity}],opt);continue}
    if(c.o.m)continue;const r=R(p),q=R(c);if(!q.width||!r.width)continue;const dx=(r.left-q.left)/scale,dy=(r.top-q.top)/scale,sx=r.width/q.width,sy=r.height/q.height;
    const moved=Math.abs(dx)>.5||Math.abs(dy)>.5,sized=Math.abs(sx-1)>.01||Math.abs(sy-1)>.01;
    if(moved||(sized&&c.o.f))c.animate([{transform:`translate(${dx}px,${dy}px) scale(${c.o.k==='T'?1:sx},${c.o.k==='T'?1:sy})`,transformOrigin:'0 0'},{transform:'none',transformOrigin:'0 0'}],opt);
    else if(p.children.length&&c.children.length&&!c.classList.contains('ov'))morph(p,c,ms)}}

/* ---------- الأفعال ---------- */
function run(acts,e){for(const [t,a,b,dur] of acts){
  if(t==='SET_VARIABLE'){vis[a]=b;for(const n of curEl.querySelectorAll('[data-v]'))n.classList.toggle('hid',!vis[n.dataset.v])}
  else if(t==='NAVIGATE_TO'&&D.s[a]){const same=D.s[a].t&&D.s[cur].t===D.s[a].t;stack.push(cur);push();show(a,b,dur)}
  else if(t==='GO_BACK')goBack();
  else if(t==='OPEN_URL'){const l=document.createElement('a');l.href=a;l.target='_blank';l.rel='noopener';document.body.append(l);l.click();l.remove()}
  else if(t==='CHANGE_TO')swap(e,a,b,dur)}}
function swap(e,id,tr,dur){
  let v=D.c[id];if(!v)return;const o=e.o;
  const over=e.over||{text:null,links:{}};
  if(!e.over){const pr=o.pr;if(pr){over.text={...pr};if(pr['قبل'])over.text['اضغط']=pr['قبل'];if(pr['بعد'])over.text['تم']=pr['بعد'];if(pr['الملف'])over.text['صورة.jpg']=pr['الملف']}
    (function g(q){const k=at(q);if(k.x)over.links[k.n]=k.x;(k.ch||[]).forEach(g)})({ch:o.ch})}
  const inFlex=!e.classList.contains('a');v={...v,n:o.n,b:[o.b[0],o.b[1],o.b[2],v.b[3]],a:o.a,v:o.v,pr:o.pr};
  if(v.b[2]!==D.c[id].b[2]&&v.ch)v.ch=v.ch.map(c=>{const k=at(c),dw=v.b[2]-D.c[id].b[2];return v.l&&!k.a&&v.l[0]==='V'&&Math.abs(k.b[2]-(D.c[id].b[2]-v.l[3]-v.l[5]))<4?{...k,b:[k.b[0],k.b[1],k.b[2]+dw,k.b[3]]}:k});
  const n=make(v,inFlex,over);n.over=over;n.style.marginTop=e.style.marginTop;n.style.top=e.style.top;n.style.zIndex=e.style.zIndex;
  const old=e;e.replaceWith(n);
  if(tr==='SMART_ANIMATE'&&/الهيرو/.test(o.n)){curEl.append(old);old.style.visibility='hidden';const r=n.getBoundingClientRect(),c=curEl.getBoundingClientRect();old.classList.add('a');old.style.left=(r.left-c.left)/scale+'px';old.style.top=(r.top-c.top)/scale+'px';morph(old,n,(dur||.4)*1000);old.remove()}
  else n.animate([{opacity:.4},{opacity:1}],{duration:160});
  if(n.later)timers.push(setTimeout(()=>n.isConnected&&n.later[1](),n.later[0]*1000));
  if(n.dataset.tap&&document.activeElement===document.body)n.focus({preventScroll:true,focusVisible:false})}
function setMode(d){dark=d;mem.set('mode',d?'dark':'light');paintMode()}
function goBack(){const id=stack.pop();if(id)show(id,'DISSOLVE',.15,pos[id]||0);else show(START,'DISSOLVE',.15)}
const push=()=>{try{history.pushState(1,'')}catch(e){}};
addEventListener('popstate',goBack);
back.onclick=()=>{stack=[];vis={...D.b};show(START,'DISSOLVE',.2)};

/* الضغط والسحب ولوحة المفاتيح */
let down=null,skip=false;
const up=(n,k)=>{while(n&&n!==phone){if(n[k])return n;n=n.parentNode}return null};
phone.addEventListener('click',e=>{if(skip){skip=false;return}const n=up(e.target,'tap');if(n&&curEl.contains(n))n.tap()});
phone.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.tap){e.preventDefault();e.target.tap()}});
phone.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY,up(e.target,'drag')];skip=false});
phone.addEventListener('pointerup',e=>{if(!down||!down[2])return;const dx=e.clientX-down[0],dy=e.clientY-down[1];if(Math.abs(dx)>30&&Math.abs(dx)>Math.abs(dy)){skip=true;setTimeout(()=>skip=false,60);if(down[2].isConnected)down[2].drag()}down=null});

/* المقاس */
function fit(){const W=innerWidth,V=innerHeight,desk=W>=560;root.classList.toggle('desk',desk);
  if(desk){H=844;scale=Math.min(1,(V-48)/844);phone.style.transform=`translate(-50%,-50%) scale(${scale})`;phone.style.transformOrigin='50% 50%'}
  else{scale=W/390;H=Math.max(V/scale,560);phone.style.transform=`scale(${scale})`;phone.style.transformOrigin='0 0'}
  phone.style.width='390px';phone.style.height=H+'px';if(desk){phone.style.overflow='visible'}else phone.style.overflow='hidden';
  {const n=document.getElementById('note');n.style.top=(H>=800?576:H-26)+'px';n.style.color=H>=800?'':'#fff'}
  if(cur){const s=key(),y=s?s.scrollTop:0,id=cur;curEl.remove();curEl=null;show(id,null,0,y)}}
let last='';addEventListener('resize',()=>{const k=innerWidth+'x'+innerHeight;if(k!==last&&!/^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName)){last=k;fit()}});
paintMode();fit();show(START);
