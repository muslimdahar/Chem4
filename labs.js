/* المسائل الواضحات — مختبرات الرياضيات (full screen) */
{
const NS='http://www.w3.org/2000/svg';
const $=(t,a={},h='')=>{const e=document.createElement(t);for(const k in a)e.setAttribute(k,a[k]);if(h)e.innerHTML=h;return e};
const S=(t,a={})=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);return e};
const fx=(v,d=2)=>(+v).toFixed(d);
const FT='font-family="Crimson Text,serif" font-style="italic"';

/* modal shell */
const lab=$('div',{class:'lab',role:'dialog','aria-modal':'true'});
lab.innerHTML='<header><span class="ic">🔬</span><div><b></b><small></small></div><button class="x" aria-label="إغلاق"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg></button></header><div class="lb"><div class="stage"></div><div class="panel"></div></div>';
document.body.append(lab);
const stage=lab.querySelector('.stage'),panel=lab.querySelector('.panel');
let stop=null;
function close(){lab.classList.remove('open');if(stop)stop();stop=null;stage.innerHTML='';panel.innerHTML=''}
lab.querySelector('.x').onclick=close;
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&lab.classList.contains('open'))close()});
function open(key){const L=LABS[key];if(!L)return;
  lab.querySelector('header b').textContent=L.t;lab.querySelector('header small').textContent=L.s;
  stage.innerHTML='';panel.innerHTML='';lab.classList.add('open');stop=L.init()||null}
document.addEventListener('click',e=>{const b=e.target.closest('.labbtn');if(b&&!b.closest('.th'))open(b.dataset.lab)});

/* panel helpers */
const card=(title,html='',cls='')=>{const c=$('div',{class:'card '+cls},(title?'<h4>'+title+'</h4>':'')+html);panel.append(c);return c};
const slider=(c,label,min,max,step,val,unit,cb)=>{
  const l=$('label',{},label+' <span class="v"></span>');const r=$('input',{type:'range',min,max,step,value:val});l.append(r);c.append(l);
  const v=l.querySelector('.v');v.textContent=val+(unit?' '+unit:'');const f=()=>{v.textContent=r.value+(unit?' '+unit:'');cb(+r.value)};r.oninput=f;
  return{set:x=>{r.value=x;f()},get:()=>+r.value,el:r,fire:f}};
const btns=(c,list)=>{const w=$('div',{class:'btns'});list.forEach(([t,f,cls])=>{const b=$('button',{type:'button',class:cls||''},t);b.onclick=()=>f(b);w.append(b)});c.append(w);return w};
const ro=(c,items)=>{const w=$('div',{class:'ro'});const o={};items.forEach(([k,t])=>{const d=$('div',{},t+'<b>–</b>');w.append(d);o[k]=d.querySelector('b')});c.append(w);return o};
const sum=html=>card('الخلاصة',html,'sum');
const svg=(vb)=>{const s=S('svg',{viewBox:vb});stage.append(s);return s};


/* ---------- chemistry helpers ---------- */
const NA='6.023\u200E×\u200E10²³';
const sci=(x,d=3)=>{if(x===0)return '0';const e=Math.floor(Math.log10(Math.abs(x)));if(e>=-2&&e<5)return (+x.toFixed(Math.max(0,d-1-e))).toString();const m=x/Math.pow(10,e);return m.toFixed(d-1)+'×10<sup>'+e+'</sup>'};
const r2=(x,d=2)=>(+x.toFixed(d)).toString();
const SUBS=s=>s.replace(/(?<=[A-Za-z)])(\d+)/g,'<sub>$1</sub>');
const SUBV=s=>s.replace(/(?<=[A-Za-z)])(\d+)/g,'<tspan baseline-shift="-22%" font-size="72%">$1</tspan>');
const ICO={play:'<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>',pause:'<path d="M6 4h4.5v16H6zM13.5 4H18v16h-4.5z" fill="currentColor"/>',reset:'<path d="M5 12a7 7 0 1 0 2.2-5.1" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M3.8 3.5v5.2H9" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',fire:'<path d="M12 2.5c.6 3.4 4.8 5.6 4.8 10.6a4.8 4.8 0 0 1-9.6 0c0-2.4 1.3-3.8 2.3-4.9.2 1.6.9 2.6 2 3 .1-3.4-.4-5.6.5-8.7z" fill="#ff8a3d"/><path d="M12 12.2c.4 1.6 2.3 2.5 2.3 4.6a2.3 2.3 0 0 1-4.6 0c0-1.3.8-2 1.4-2.6.2.6.5 1 .9 1.1z" fill="#ffd166"/>',clip:'<rect x="5" y="4.5" width="14" height="17" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><rect x="8.5" y="2.5" width="7" height="4" rx="1.3" fill="currentColor"/><path d="M8.5 11h7M8.5 15h5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'};
const ic=(k,t)=>'<span style="display:inline-flex;align-items:center;gap:8px"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" style="flex:none">'+ICO[k]+'</svg><span>'+t+'</span></span>';
const ARR='<svg width="18" height="12" viewBox="0 0 18 12" style="vertical-align:middle;margin:0 4px" aria-hidden="true"><path d="M17 6H2M7 1L2 6l5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const NUM=n=>'<span style="display:inline-grid;place-items:center;width:22px;height:22px;border-radius:50%;background:#f1d48a;color:#10243a;font:700 13px Inter;margin:0 4px;vertical-align:middle">'+n+'</span>';
const AC={H:'#f1f5f9',O:'#ef4444',Cl:'#22c55e',N:'#3b82f6',C:'#64748b',Na:'#a78bfa',Hg:'#cbd5e1',Sn:'#cbd5e1',Fe:'#b45309',S:'#facc15',K:'#c084fc',Ti:'#94a3b8'};
const AR={H:1,C:12,N:14,O:16,Na:23,S:32,Cl:35.5,K:39,Ti:48,Fe:56,Hg:200.6,Sn:118.7};
const atom=(x,y,r,el,lbl=true)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${AC[el]||'#94a3b8'}" stroke="#031827" stroke-width="1.5"/>`+(lbl&&r>=9?`<text x="${x}" y="${y+4}" text-anchor="middle" font-size="${Math.min(12,r)}" font-weight="700" font-family="Inter" fill="${el==='H'||el==='S'?'#0f172a':'#fff'}">${el}</text>`:'');
const mix=(a,b,t)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));const A=p(a),B=p(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
/* draw a small molecule centred at x,y. kind: 'H2','Cl2','O2','N2','HCl','H2O','NH3' */
function mol(x,y,k,s=1){const r=9*s,R=13*s;switch(k){
  case 'H2':return atom(x-6*s,y,r,'H',0)+atom(x+6*s,y,r,'H',0);
  case 'Cl2':return atom(x-9*s,y,R,'Cl',0)+atom(x+9*s,y,R,'Cl',0);
  case 'O2':return atom(x-8*s,y,R*.9,'O',0)+atom(x+8*s,y,R*.9,'O',0);
  case 'N2':return atom(x-8*s,y,R*.9,'N',0)+atom(x+8*s,y,R*.9,'N',0);
  case 'HCl':return atom(x+8*s,y,R,'Cl',0)+atom(x-9*s,y,r,'H',0);
  case 'H2O':return atom(x,y,R,'O',0)+atom(x-11*s,y+7*s,r*.85,'H',0)+atom(x+11*s,y+7*s,r*.85,'H',0);
  case 'NH3':return atom(x,y,R,'N',0)+atom(x-12*s,y+6*s,r*.8,'H',0)+atom(x+12*s,y+6*s,r*.8,'H',0)+atom(x,y-13*s,r*.8,'H',0);
}return ''}
let raf=null;const anim=f=>{cancelAnimationFrame(raf);let t0=null;const st=t=>{if(t0===null)t0=t;const go=f((t-t0)/1000);if(go!==false)raf=requestAnimationFrame(st)};raf=requestAnimationFrame(st);return()=>cancelAnimationFrame(raf)};

const LABS={

/* ---------------- 1. conservation of mass ---------------- */
mass:{t:'مختبر قانون حفظ الكتلة',s:'سخّني الفلز في وعاء مغلق وراقبي قراءة الميزان، ثم جرّبي الوعاء المفتوح',init(){
  const s=svg('0 0 640 440');
  const RX={hg:{n:'الزئبق Hg',ox:'أوكسيد الزئبق HgO',Ar:200.6,c0:'#cbd5e1',c1:'#dc2626',who:'تجربة المجريطي'},sn:{n:'القصدير Sn',ox:'أوكسيد القصدير SnO',Ar:118.7,c0:'#cbd5e1',c1:'#4b5563',who:'تجربة لافوازيه'}};
  let rx='hg',m=20,closed=true,p=0,heat=false;const GLASS=150,AIR=12,O2=2.8;
  const c1=card('التجربة');
  const rb=btns(c1,[['الزئبق (المجريطي)',b=>setR('hg',b),'on'],['القصدير (لافوازيه)',b=>setR('sn',b)]]);
  function setR(k,b){rx=k;[...rb.children].forEach(x=>x.classList.toggle('on',x===b));reset()}
  const sm=slider(c1,'كتلة الفلز',5,40,1,m,'g',v=>{m=v;reset()});
  const c2=card('التحكم');
  const hb=btns(c2,[[ic('fire','ابدئي التسخين'),b=>{heat=!heat;b.classList.toggle('on',heat);b.innerHTML=heat?ic('pause','أوقفي التسخين'):ic('fire','ابدئي التسخين')}],[ic('reset','من جديد'),()=>reset(),'alt']]);
  const vb=btns(c2,[['الوعاء مغلق',b=>setV(true,b),'on'],['الوعاء مفتوح',b=>setV(false,b),'alt']]);
  function setV(c,b){closed=c;[...vb.children].forEach(x=>x.classList.toggle('on',x===b));reset()}
  const o=ro(card('القراءات'),[['b','قراءة الميزان (g)'],['m','الفلز المتبقي (g)'],['x','الأوكسيد الناتج (g)'],['o','الأوكسجين المتحد (g)']]);
  sum('<p>في الوعاء <b>المغلق</b> لا تتغير قراءة الميزان مهما سخّنا، لأن كتلة المادة لا تفنى ولا تُخلق: <b>كتل المواد المتفاعلة = كتل المواد الناتجة</b>.</p><p>في الوعاء <b>المفتوح</b> يدخل أوكسجين جديد من الهواء ويتحد مع الفلز، فتزداد القراءة، ولهذا أجرى العلماء التجربة في وعاء مغلق.</p>');
  function reset(){p=0;heat=false;const b=hb.children[0];b.classList.remove('on');b.innerHTML=ic('fire','ابدئي التسخين');draw()}
  function state(){const R=RX[rx];const need=m*16/R.Ar;let oUsed=closed?Math.min(p*need,O2):p*need;const used=oUsed/16*R.Ar;
    return {R,oUsed,metal:m-used,oxide:used+oUsed,total:GLASS+AIR+m+(closed?0:oUsed),f:used/m}}
  function draw(){const S0=state(),R=S0.R;const col=mix(R.c0,R.c1,Math.min(1,S0.f*1.3));
    let h=`<defs><radialGradient id="glw"><stop offset="0" stop-color="#fb923c" stop-opacity=".55"/><stop offset="1" stop-color="#fb923c" stop-opacity="0"/></radialGradient></defs>`;
    if(heat)h+=`<ellipse cx="320" cy="250" rx="${150+8*Math.sin(Date.now()/150)}" ry="120" fill="url(#glw)"/>`;
    // balance
    h+=`<rect x="170" y="360" width="300" height="22" rx="8" fill="#0d3d5c"/><rect x="200" y="382" width="240" height="44" rx="10" fill="#082a43" stroke="#1b5578"/>
    <rect x="250" y="390" width="140" height="28" rx="6" fill="#031827"/><text x="320" y="410" text-anchor="middle" font-family="Inter" font-weight="700" font-size="19" fill="#4ade80">${S0.total.toFixed(2)} g</text>`;
    // flask
    h+=`<path d="M290 120 V210 Q205 235 205 290 Q205 358 320 358 Q435 358 435 290 Q435 235 350 210 V120 Z" fill="rgba(191,243,238,.08)" stroke="#9fd8e0" stroke-width="3"/>`;
    h+=`<path d="M215 318 Q225 352 320 352 Q415 352 425 318 Z" fill="${col}" opacity=".95"/>`;
    for(let i=0;i<14;i++){const x=232+i*13,y=334+((i*7)%9);h+=`<circle cx="${x}" cy="${y}" r="${3+(i%3)}" fill="${mix(R.c0,R.c1,Math.min(1,S0.f*1.3+(i%4)*.05))}" opacity=".9"/>`}
    // air molecules (O2) inside
    const nO=closed?Math.round(8*(1-S0.oUsed/O2)):8;for(let i=0;i<nO;i++){const x=245+(i%4)*48+((i*13)%20),y=235+Math.floor(i/4)*38;h+=mol(x,y,'O2',.55)}
    if(closed)h+=`<rect x="282" y="104" width="76" height="24" rx="6" fill="#b45309"/><text direction="rtl" x="320" y="96" text-anchor="middle" font-size="13" fill="#fcd34d" font-family="IBM Plex Sans Arabic">سدادة محكمة</text>`;
    else{h+=`<text direction="rtl" x="455" y="84" text-anchor="middle" font-size="13" fill="#9fd8e0" font-family="IBM Plex Sans Arabic">فتحة: يدخل هواء جديد</text>`;for(let i=0;i<3;i++)h+=`<path d="M${300+i*20} 60 v35" stroke="#7fe3da" stroke-width="2" marker-end="url(#ah)" opacity=".7"/>`;
      h+=`<defs><marker id="ah" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8Z" fill="#7fe3da"/></marker></defs>`}
    h+=`<text x="320" y="30" text-anchor="middle" font-size="16" font-weight="700" fill="#f1d48a" font-family="IBM Plex Sans Arabic">${R.who}: ${R.n}</text>
    <text direction="rtl" x="320" y="52" text-anchor="middle" font-size="14" fill="#9fd8e0" font-family="IBM Plex Sans Arabic">كتلة الوعاء ${GLASS} g + الهواء داخله ${AIR} g</text>`;
    s.innerHTML=h;
    o.b.textContent=S0.total.toFixed(2);o.m.textContent=S0.metal.toFixed(2);o.x.textContent=S0.oxide.toFixed(2);o.o.textContent=S0.oUsed.toFixed(2)}
  const stopA=anim(dt=>{if(heat){p=Math.min(1,p+0.004);if(p>=1&&closed){}}draw()});
  draw();return stopA}},

/* ---------------- 2. constant composition ---------------- */
ratio:{t:'مختبر قانون التراكيب الثابتة',s:'فكّكي عينات مختلفة من المركب نفسه وقارني نسبة كتلتي العنصرين',init(){
  const s=svg('0 0 640 420');
  const CP={H2O:{a:'O',b:'H',ma:16,mb:2,n:'الماء'},NH3:{a:'N',b:'H',ma:14,mb:3,n:'الأمونيا'},CO2:{a:'O',b:'C',ma:32,mb:12,n:'ثنائي أوكسيد الكاربون'},NaCl:{a:'Cl',b:'Na',ma:35.5,mb:23,n:'كلوريد الصوديوم'}};
  const SRC=['ماء مطر','ماء بحر بعد تنقيته','ماء محضّر في المختبر','عينة من مصنع'];
  let k='H2O',m=18,src=0,rows=[];
  const c1=card('المركب');const cb=btns(c1,Object.keys(CP).map((x,i)=>[SUBS(x),b=>{k=x;rows=[];[...cb.children].forEach(y=>y.classList.toggle('on',y===b));draw()},i?'':'on']));
  slider(c1,'كتلة العينة',2,100,1,m,'g',v=>{m=v;draw()});
  const c2=card('مصدر العينة');const sb=btns(c2,SRC.map((t,i)=>[t,b=>{src=i;[...sb.children].forEach(y=>y.classList.toggle('on',y===b));draw()},i?'alt':'on']));
  btns(c2,[[ic('clip','سجّلي هذه العينة'),()=>{const C=CP[k],ma=m*C.ma/(C.ma+C.mb);rows.push([SRC[src],m,ma,m-ma]);if(rows.length>5)rows.shift();draw()}],['امسحي الجدول',()=>{rows=[];draw()},'alt']]);
  const o=ro(card('النتيجة'),[['a','كتلة العنصر الأول (g)'],['b','كتلة العنصر الثاني (g)'],['r','النسبة بين الكتلتين']]);
  sum('<p>مهما تغيّر <b>مصدر</b> العينة أو <b>كتلتها</b> تبقى نسبة كتلتي العنصرين ثابتة، وهذا هو <b>قانون التراكيب الثابتة</b> (برواست): جميع العينات لمركب معين تمتلك نفس النسب من العناصر المكوّنة له.</p>');
  function draw(){const C=CP[k],ma=m*C.ma/(C.ma+C.mb),mb=m-ma,R=C.ma/C.mb;
    let h=`<text direction="rtl" x="320" y="34" text-anchor="middle" font-size="17" font-weight="700" fill="#f1d48a" font-family="IBM Plex Sans Arabic">${C.n} ${SUBV(k)} · ${SRC[src]}</text>`;
    // sample beaker
    const sz=20+Math.sqrt(m)*5;
    h+=`<rect x="250" y="60" width="140" height="110" rx="14" fill="rgba(191,243,238,.08)" stroke="#9fd8e0" stroke-width="2.5"/><circle cx="320" cy="115" r="${sz/1.6}" fill="#2ad4c9" opacity=".55"/><text x="320" y="120" text-anchor="middle" font-family="Inter" font-weight="700" font-size="16" fill="#fff">${m} g</text>`;
    h+=`<path d="M300 175 L200 225 M340 175 L440 225" stroke="#9fd8e0" stroke-width="2.5" stroke-dasharray="6 5"/><text direction="rtl" x="320" y="210" text-anchor="middle" font-size="13" fill="#9fd8e0" font-family="IBM Plex Sans Arabic">تفكيك</text>`;
    const pa=12+Math.sqrt(ma)*4.2,pb=12+Math.sqrt(mb)*4.2;
    h+=atom(180,270,pa,C.a,false)+`<text x="180" y="${270+pa+22}" text-anchor="middle" font-family="Inter" font-weight="700" font-size="15" fill="#fff">${C.a} : ${r2(ma)} g</text>`;
    h+=atom(460,270,pb,C.b,false)+`<text x="460" y="${270+pb+22}" text-anchor="middle" font-family="Inter" font-weight="700" font-size="15" fill="#fff">${C.b} : ${r2(mb)} g</text>`;
    h+=`<text x="320" y="282" text-anchor="middle" font-family="Inter" font-weight="700" font-size="22" fill="#4ade80">${C.a}/${C.b} = ${r2(R)}</text>`;
    if(rows.length){h+=`<g font-family="Inter" font-size="12.5" fill="#cfe6fb">`;rows.forEach((r,i)=>{const y=350+i*15;h+=`<text x="600" y="${y}" text-anchor="end" font-family="IBM Plex Sans Arabic">${r[0]}</text><text x="380" y="${y}" text-anchor="middle">${r[1]} g</text><text x="250" y="${y}" text-anchor="middle">${r2(r[2])} / ${r2(r[3])}</text><text x="80" y="${y}" text-anchor="middle" fill="#4ade80">${r2(r[2]/r[3])}</text>`});h+='</g>'}
    s.innerHTML=h;o.a.textContent=C.a+' = '+r2(ma);o.b.textContent=C.b+' = '+r2(mb);o.r.textContent=r2(R)}
  draw()}},

/* ---------------- 3. Gay-Lussac & Avogadro ---------------- */
gaylussac:{t:'مختبر غي-لوساك وفرضية أفوكادرو',s:'اختاري التفاعل وشاهدي كيف تتحد الحجوم بنسب عددية بسيطة',init(){
  const s=svg('0 0 640 465');
  const RX={hcl:{r:[[1,'H2','هيدروجين'],[1,'Cl2','كلور']],p:[2,'HCl','كلوريد الهيدروجين'],eq:'H2 + Cl2 = 2HCl'},
            h2o:{r:[[2,'H2','هيدروجين'],[1,'O2','أوكسجين']],p:[2,'H2O','بخار ماء'],eq:'2H2 + O2 = 2H2O'},
            nh3:{r:[[3,'H2','هيدروجين'],[1,'N2','نتروجين']],p:[2,'NH3','أمونيا'],eq:'N2 + 3H2 = 2NH3'}};
  let k='hcl',V=1,t=1,run=false;
  const c1=card('التفاعل');const bb=btns(c1,[['H<sub>2</sub> + Cl<sub>2</sub>',b=>setK('hcl',b),'on'],['2H<sub>2</sub> + O<sub>2</sub>',b=>setK('h2o',b)],['N<sub>2</sub> + 3H<sub>2</sub>',b=>setK('nh3',b)]]);
  function setK(x,b){k=x;[...bb.children].forEach(y=>y.classList.toggle('on',y===b));t=0;run=false;draw()}
  slider(c1,'حجم الوعاء الواحد',1,10,1,V,'L',v=>{V=v;draw()});
  btns(card('التحكم'),[[ic('play','ابدئي التفاعل'),()=>{t=0;run=true}],[ic('reset','قبل التفاعل'),()=>{t=0;run=false;draw()},'alt']]);
  const o=ro(card('الحجوم (نفس الضغط ودرجة الحرارة)'),[['a','المتفاعل الأول'],['b','المتفاعل الثاني'],['c','الناتج'],['r','النسبة']]);
  sum('<p><b>غي-لوساك:</b> تتناسب حجوم الغازات المتفاعلة والناتجة تناسباً عددياً بسيطاً إذا قيست تحت نفس الظروف من الضغط ودرجة الحرارة.</p><p><b>أفوكادرو:</b> الحجوم المتساوية من الغازات المختلفة (في نفس الظروف) تحوي أعداداً متساوية من الجزيئات؛ لاحظي أن كل وعاء فيه <b>4 جزيئات</b> دائماً، وأن جزيئات العناصر الغازية <b>ثنائية الذرة</b>.</p>');
  t=0;
  function jar(x,y,kind,label,alpha){let h=`<g opacity="${alpha}"><rect x="${x}" y="${y}" width="78" height="110" rx="10" fill="rgba(191,243,238,.07)" stroke="#9fd8e0" stroke-width="2"/>`;
    [[22,30],[56,30],[22,78],[56,78]].forEach(([a,b])=>h+=mol(x+a,y+b,kind,.62));
    return h+`<text direction="rtl" x="${x+39}" y="${y+130}" text-anchor="middle" font-size="12.5" fill="#cfe6fb" font-family="IBM Plex Sans Arabic">${label}</text></g>`}
  function draw(){const R=RX[k];const n1=R.r[0][0],n2=R.r[1][0],n3=R.p[0];const EQ=R.eq.split(' = ');let h=`<g font-family="Inter" font-weight="700" font-size="22" fill="#f1d48a"><text x="298" y="36" text-anchor="end" direction="ltr">${SUBV(EQ[0])}</text><path d="M306 29h26m-7-6l7 6-7 6" fill="none" stroke="#f1d48a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><text x="342" y="36" text-anchor="start" direction="ltr">${SUBV(EQ[1])}</text></g>`;
    const a=Math.max(0,1-t*1.4),b=Math.min(1,Math.max(0,t*1.4-.4));
    const tot=n1+n2;let x=320-(tot*88-10+24)/2;
    for(let i=0;i<n1;i++){h+=jar(x,70,R.r[0][1],R.r[0][2],a);x+=88}
    h+=`<text x="${x+2}" y="135" font-size="26" fill="#cfe6fb" opacity="${a}">+</text>`;x+=24;
    for(let i=0;i<n2;i++){h+=jar(x,70,R.r[1][1],R.r[1][2],a);x+=88}
    h+=`<path d="M320 230 v40" stroke="#f1d48a" stroke-width="3"/><path d="M310 262 L320 280 L330 262Z" fill="#f1d48a"/>`;
    const w=n3*88-10;let px=320-w/2;for(let i=0;i<n3;i++){h+=jar(px,290,R.p[1],R.p[2],b);px+=88}
    h+=`<text direction="rtl" x="320" y="452" text-anchor="middle" font-size="14" fill="#9fd8e0" font-family="IBM Plex Sans Arabic">${n1+n2} حجوم من الغازات المتفاعلة تعطي ${n3} حجم من الغاز الناتج</text>`;
    s.innerHTML=h;
    o.a.textContent=n1*V+' L';o.b.textContent=n2*V+' L';o.c.textContent=n3*V+' L';o.r.textContent=n1+' : '+n2+' : '+n3}
  const st=anim(()=>{if(run){t=Math.min(1,t+0.012);draw();if(t>=1)run=false}});
  draw();return st}},

/* ---------------- 4. the mole ---------------- */
mole:{t:'مختبر المول والكتلة المولية',s:'غيّري كتلة المادة واحسبي عدد المولات وعدد الجسيمات',init(){
  const s=svg('0 0 640 420');
  const SB={C:{n:'كاربون',f:{C:1}},Fe:{n:'حديد',f:{Fe:1}},H2O:{n:'ماء',f:{H:2,O:1}},CO2:{n:'ثنائي أوكسيد الكاربون',f:{C:1,O:2}},NH3:{n:'أمونيا',f:{N:1,H:3}},CH4:{n:'ميثان',f:{C:1,H:4}},H2SO4:{n:'حامض الكبريتيك',f:{H:2,S:1,O:4}},NaCl:{n:'كلوريد الصوديوم',f:{Na:1,Cl:1}}};
  let k='H2O',m=36;
  const c1=card('المادة');const bb=btns(c1,Object.keys(SB).map((x,i)=>[SUBS(x),b=>{k=x;[...bb.children].forEach(y=>y.classList.toggle('on',y===b));draw()},x==='H2O'?'on':'']));
  const sm=slider(c1,'الكتلة m',1,300,1,m,'g',v=>{m=v;draw()});
  btns(c1,[['كتلة مول واحد',()=>sm.set(Math.round(M()))],['2 مول',()=>sm.set(Math.round(2*M()))],['نصف مول',()=>sm.set(Math.round(M()/2))]]);
  const cM=card('الكتلة المولية M');const mx=$('div',{class:'m',style:'direction:ltr;font-size:16px;line-height:1.7;white-space:normal'});cM.append(mx);
  const o=ro(card('النتائج'),[['n','عدد المولات n (mol)'],['N','عدد الجزيئات (أو الذرات)'],['A','عدد الذرات الكلي'],['m1','كتلة جسيمة واحدة (g)']]);
  sum('<p><b dir="ltr" style="unicode-bidi:isolate">n = m ÷ M</b> ، و<b>عدد الجسيمات = <span dir="ltr" style="unicode-bidi:isolate">n × N<sub>A</sub></span></b> حيث <span dir="ltr" style="unicode-bidi:isolate">N<sub>A</sub> = '+NA+'</span>.</p><p>المول الواحد من أي مادة يحوي عدد أفوكادرو من الجسيمات، لكن كتلته تختلف من مادة لأخرى لأنها تساوي الكتلة المولية.</p>');
  function M(){const f=SB[k].f;return Object.entries(f).reduce((a,[e,c])=>a+c*AR[e],0)}
  function draw(){const f=SB[k].f,Mv=M(),n=m/Mv,N=n*6.023e23,atoms=N*Object.values(f).reduce((a,b)=>a+b,0);
    mx.innerHTML='M('+SUBS(k)+') = '+Object.entries(f).map(([e,c])=>c+'×'+AR[e]).join(' + ')+' = <b style="color:#4ade80">'+r2(Mv,1)+' g/mol</b>';
    let h=`<text direction="rtl" x="320" y="34" text-anchor="middle" font-size="17" font-weight="700" fill="#f1d48a" font-family="IBM Plex Sans Arabic">${SB[k].n} ${SUBV(k)} · ${m} g</text>`;
    // mole bags
    const full=Math.floor(n),part=n-full,show=Math.min(10,Math.ceil(n));
    for(let i=0;i<show;i++){const x=70+(i%5)*110,y=70+Math.floor(i/5)*150,fr=i<full?1:part;
      h+=`<path d="M${x} ${y+30} Q${x} ${y+120} ${x+40} ${y+120} Q${x+80} ${y+120} ${x+80} ${y+30} Z" fill="#0d3d5c" stroke="#9fd8e0" stroke-width="2"/>`;
      h+=`<clipPath id="bc${i}"><path d="M${x} ${y+30} Q${x} ${y+120} ${x+40} ${y+120} Q${x+80} ${y+120} ${x+80} ${y+30} Z"/></clipPath><rect x="${x}" y="${y+120-90*fr}" width="80" height="${90*fr}" fill="#2ad4c9" opacity=".75" clip-path="url(#bc${i})"/>`;
      h+=`<path d="M${x+18} ${y+30} Q${x+40} ${y+8} ${x+62} ${y+30}" fill="none" stroke="#f1d48a" stroke-width="3"/><text x="${x+40}" y="${y+142}" text-anchor="middle" font-family="Inter" font-size="12.5" fill="#cfe6fb">${i<full?'1 mol':r2(part)+' mol'}</text>`}
    if(n>10)h+=`<text direction="rtl" x="320" y="400" text-anchor="middle" font-size="14" fill="#fcd34d" font-family="IBM Plex Sans Arabic">(تظهر أول 10 مولات فقط)</text>`;
    h+=`<text direction="rtl" x="320" y="${n>10?380:400}" text-anchor="middle" font-size="13" fill="#9fd8e0" font-family="IBM Plex Sans Arabic">كل كيس ممتلئ = مول واحد، فيه ${NA} جسيمة وكتلته ${r2(Mv,1)} g</text>`;
    s.innerHTML=h;o.n.textContent=r2(n,3);o.N.innerHTML=sci(N);o.A.innerHTML=sci(atoms);o.m1.innerHTML=sci(Mv/6.023e23)}
  draw()}},

/* ---------------- 5. empirical & molecular formula ---------------- */
formula:{t:'مختبر الصيغة الوضعية والجزيئية',s:'من النسب المئوية إلى الصيغة الوضعية ثم الجزيئية خطوة بخطوة',init(){
  stage.innerHTML='';const box=$('div',{style:'width:100%;height:100%;overflow:auto;padding:6px 8px;color:#e8f6fa;font-size:15px;line-height:1.7'});stage.append(box);
  const PR={gas:{n:'غاز (مثال 16-1)',p:{C:80,H:20},M:0},chol:{n:'الكوليستيرول (مثال 17-1)',p:{C:83.87,H:11.99,O:4.14},M:0},acid:{n:'حامض عضوي (مثال 18-1)',p:{C:40,H:6.7,O:53.3},M:60},
    caf:{n:'الكافيين (تمرين 11-1)',p:{C:49.48,H:5.15,N:28.87,O:16.49},M:194},tio:{n:'صبغة الطلاء (تمرين 9-1)',p:{Ti:59.9,O:40.1},M:0},kcl:{n:'مسحوق أبيض (سؤال 19-1)',p:{K:31.9,Cl:28.9,O:39.2},M:122.5}};
  let k='acid',cus={C:40,H:6.7,N:0},Mc=60,mode='p';
  const c1=card('اختاري المركب');const bb=btns(c1,Object.keys(PR).map(x=>[PR[x].n,b=>{k=x;mode='p';[...bb.children].forEach(y=>y.classList.toggle('on',y===b));draw()},x==='acid'?'on':'alt']));
  const c2=card('أو صمّمي مركباً (كاربون، هيدروجين، نتروجين، والباقي أوكسجين)');
  slider(c2,'C %',0,90,0.5,cus.C,'',v=>{cus.C=v;mode='c';draw()});slider(c2,'H %',0,20,0.1,cus.H,'',v=>{cus.H=v;mode='c';draw()});slider(c2,'N %',0,40,0.5,cus.N,'',v=>{cus.N=v;mode='c';draw()});
  slider(c2,'الكتلة المولية (0 = غير معلومة)',0,300,1,Mc,'g/mol',v=>{Mc=v;mode='c';draw()});
  sum('<p><b>الخطوات:</b> '+NUM(1)+' النسبة المئوية ÷ الكتلة الذرية = نسبة عدد الذرات '+NUM(2)+' نقسم على أصغر نسبة ونقرّب لأقرب عدد صحيح '+ARR+' <b>الصيغة الوضعية</b> '+NUM(3)+' وحدات الصيغة الوضعية = الكتلة المولية للمادة ÷ الكتلة المولية للصيغة الوضعية '+NUM(4)+' الصيغة الجزيئية = الصيغة الوضعية × الوحدات.</p>');
  const fm=(o)=>Object.entries(o).filter(([e,c])=>c>0).map(([e,c])=>e+(c>1?'<sub>'+c+'</sub>':'')).join('');
  function draw(){let P,M;if(mode==='p'){P=PR[k].p;M=PR[k].M}else{const o=Math.max(0,100-cus.C-cus.H-cus.N);P={C:cus.C,H:cus.H,N:cus.N,O:+o.toFixed(2)};M=Mc}
    const els=Object.keys(P).filter(e=>P[e]>0);if(els.length<2){box.innerHTML='<p>اختاري عنصرين على الأقل.</p>';return}
    const rat=els.map(e=>P[e]/AR[e]),mn=Math.min(...rat);let q=rat.map(r=>r/mn);
    let mult=1;for(const t of [1,2,3,4]){if(q.every(v=>Math.abs(v*t-Math.round(v*t))<0.12)){mult=t;break}}
    const ints=q.map(v=>Math.max(1,Math.round(v*mult)));const emp={};els.forEach((e,i)=>emp[e]=ints[i]);
    const Me=els.reduce((a,e)=>a+emp[e]*AR[e],0);
    let h='<table style="width:100%;border-collapse:collapse;direction:rtl;font-size:15px" class="ft"><tr style="color:#f1d48a"><th>العنصر</th><th>النسبة %</th><th>÷ الكتلة الذرية</th><th>نسبة عدد الذرات</th><th>÷ أصغر نسبة</th><th>العدد الصحيح</th></tr>';
    els.forEach((e,i)=>h+=`<tr><td style="text-align:center"><svg width="34" height="34" viewBox="0 0 34 34">${atom(17,17,14,e)}</svg></td><td class="m">${P[e]}</td><td class="m">÷ ${AR[e]}</td><td class="m">${r2(rat[i],3)}</td><td class="m">${r2(q[i],2)}${mult>1?' × '+mult:''}</td><td class="m" style="color:#4ade80;font-weight:700">${ints[i]}</td></tr>`);
    h+='</table>';
    if(mult>1)h+=`<p style="color:#fcd34d">النسب ليست أعداداً صحيحة، فضربناها جميعاً في ${mult}.</p>`;
    h+=`<p style="font-size:18px">الصيغة الوضعية: <b class="m" style="color:#4ade80;font-size:22px">${fm(emp)}</b> ، كتلتها المولية = <span class="m">${r2(Me,1)} g/mol</span></p>`;
    if(M>0){const u=Math.max(1,Math.round(M/Me));const mo={};els.forEach(e=>mo[e]=emp[e]*u);
      h+=`<p style="font-size:17px">وحدات الصيغة الوضعية = <span class="m">${M} ÷ ${r2(Me,1)} = ${Math.abs(M/Me-u)<0.02?u:r2(M/Me,2)+'</span> ونقرّبها إلى <span class="m">'+u}</span></p><p style="font-size:18px">الصيغة الجزيئية = <span class="m">(${fm(emp)}) × ${u}</span> = <b class="m" style="color:#f1d48a;font-size:24px">${fm(mo)}</b></p>`;
      let ax='';let x=20;Object.entries(mo).forEach(([e,c])=>{for(let i=0;i<Math.min(c,30);i++){ax+=atom(x,22,10,e,false);x+=19}});h+=`<svg viewBox="0 0 ${Math.max(200,x+10)} 44" style="width:100%;max-height:60px">${ax}</svg>`}
    else h+='<p style="color:#9fd8e0">الكتلة المولية غير معلومة، فنكتفي بالصيغة الوضعية.</p>';
    box.innerHTML=h;box.querySelectorAll('td,th').forEach(c=>{c.style.padding='4px 6px';c.style.borderBottom='1px solid #0d3d5c';c.style.textAlign='center'})}
  draw()}},

};

/* ================= الفصل الثاني: الغازات ================= */
/* particle helper: n particles inside box, speed scale sp */
function gas(n,col){const P=[];for(let i=0;i<n;i++){const a=Math.random()*6.283;P.push({x:Math.random(),y:Math.random(),vx:Math.cos(a),vy:Math.sin(a),c:col})}return P}
function stepGas(P,dt,sp){P.forEach(p=>{p.x+=p.vx*dt*sp;p.y+=p.vy*dt*sp;if(p.x<0){p.x=-p.x;p.vx=-p.vx}if(p.x>1){p.x=2-p.x;p.vx=-p.vx}if(p.y<0){p.y=-p.y;p.vy=-p.vy}if(p.y>1){p.y=2-p.y;p.vy=-p.vy}})}
const drawGas=(P,x,y,w,h,r=5)=>P.map(p=>`<circle cx="${(x+r+p.x*(w-2*r)).toFixed(1)}" cy="${(y+r+p.y*(h-2*r)).toFixed(1)}" r="${r}" fill="${p.c}"/>`).join('');
const SQ=x=>'<span class="sq"><svg viewBox="0 0 10 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0 12 L3 11 L6 19 L10 1" fill="none" stroke="currentColor" stroke-width="1.4"/></svg><span>'+x+'</span></span>';
const TX=(x,y,t,o='')=>`<text direction="rtl" x="${x}" y="${y}" text-anchor="middle" font-family="IBM Plex Sans Arabic" ${o}>${t}</text>`;
const TL=(x,y,t,o='')=>`<text direction="ltr" x="${x}" y="${y}" font-family="Inter" ${o}>${t}</text>`;
/* small x-y plot frame: returns {h, X(v), Y(v)} */
function frame(x0,y0,w,h,xmin,xmax,ymin,ymax,xl,yl,xt,yt){
  const X=v=>x0+(v-xmin)/(xmax-xmin)*w,Y=v=>y0+h-(v-ymin)/(ymax-ymin)*h;
  let s=`<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="rgba(255,255,255,.03)" stroke="#2c4a63"/>`;
  xt.forEach(v=>s+=`<line x1="${X(v)}" y1="${y0}" x2="${X(v)}" y2="${y0+h}" stroke="#1d3650"/>`+TL(X(v)-8,y0+h+16,v,'font-size="11" fill="#8fb3c9"'));
  yt.forEach(v=>s+=`<line x1="${x0}" y1="${Y(v)}" x2="${x0+w}" y2="${Y(v)}" stroke="#1d3650"/>`+`<text x="${x0-6}" y="${Y(v)+4}" text-anchor="end" font-family="Inter" font-size="11" fill="#8fb3c9">${v}</text>`);
  s+=TL(x0+w-40,y0+h+34,xl,'font-size="13" font-weight="700" fill="#cfe6fb"')+TL(x0-34,y0-10,yl,'font-size="13" font-weight="700" fill="#cfe6fb"');
  return{h:s,X,Y}}

const L2={
/* ---------------- 6. Boyle ---------------- */
boyle:{t:'مختبر قانون بويل',s:'زيدي الضغط على المكبس وراقبي حجم الغاز وحاصل ضرب P × V',init(){
  const s=svg('0 0 640 440');let P=1;const k=4;const G=gas(26,'#2ad4c9');
  const c1=card('الضغط المسلّط');const sp=slider(c1,'الضغط P',0.5,4,0.1,P,'atm',v=>{P=v});
  btns(c1,[['<bdi dir="ltr">1 atm</bdi>',()=>sp.set(1)],['<bdi dir="ltr">2 atm</bdi>',()=>sp.set(2)],['<bdi dir="ltr">4 atm</bdi>',()=>sp.set(4)]]);
  const o=ro(card('القراءات (درجة الحرارة وكمية الغاز ثابتتان)'),[['p','الضغط P (atm)'],['v','الحجم V (L)'],['pv','P × V'],['r','الحجم الجديد ÷ الحجم عند <bdi dir="ltr">1 atm</bdi>']]);
  sum('<p><b>قانون بويل:</b> يتناسب حجم الغاز عكسياً مع الضغط المسلط عليه عند ثبوت درجة الحرارة وكمية الغاز.</p><p dir="ltr" style="text-align:center;font:700 18px Inter">P<sub>1</sub>V<sub>1</sub> = P<sub>2</sub>V<sub>2</sub></p><p>لاحظي أن مضاعفة الضغط تجعل الحجم <b>نصف</b> ما كان، وأن <b>P × V</b> يبقى ثابتاً.</p>');
  let Vs=k/P;
  return anim(t=>{Vs+=(k/P-Vs)*0.12;const V=Vs;
    const top=70,bot=400,H=(bot-top)*V/8,py=bot-H;stepGas(G,0.016,0.9);
    let h=`<rect x="58" y="${top-6}" width="184" height="${bot-top+12}" rx="8" fill="none" stroke="#9fd8e0" stroke-width="3"/>`;
    h+=`<rect x="62" y="${py}" width="176" height="${H}" fill="rgba(42,212,201,.10)"/>`+drawGas(G,64,py+2,172,H-4,5);
    h+=`<rect x="60" y="${py-16}" width="180" height="16" rx="3" fill="#94a3b8"/><rect x="144" y="${py-70}" width="12" height="54" fill="#64748b"/>`;
    const nW=Math.round(P*2);for(let i=0;i<nW;i++)h+=`<rect x="${110}" y="${py-84-i*14}" width="80" height="12" rx="3" fill="#d9a94e" stroke="#7a5a1c"/>`;
    h+=TX(150,30,'كل ثقل يمثل نصف جو','font-size="13" fill="#9fd8e0"');
    const F=frame(340,70,260,300,0,8,0,4,'V (L)','P (atm)',[0,2,4,6,8],[0,1,2,3,4]);h+=F.h;
    let d='';for(let v=1;v<=8.01;v+=0.1)d+=(d?'L':'M')+F.X(v).toFixed(1)+' '+F.Y(k/v).toFixed(1);
    h+=`<path d="${d}" fill="none" stroke="#f1d48a" stroke-width="2.5"/><circle cx="${F.X(V)}" cy="${F.Y(k/V)}" r="7" fill="#4ade80" stroke="#fff" stroke-width="2"/>`;
    h+=`<rect x="${F.X(0)}" y="${F.Y(k/V)}" width="${F.X(V)-F.X(0)}" height="${F.Y(0)-F.Y(k/V)}" fill="rgba(74,222,128,.12)" stroke="#4ade80" stroke-dasharray="4 4"/>`;
    h+=TX(470,425,'مساحة المستطيل = P × V ثابتة دائماً','font-size="13" fill="#9fd8e0"');
    s.innerHTML=h;o.p.textContent=r2(P,2);o.v.textContent=r2(k/P,2);o.pv.textContent=r2(P*(k/P),2)+' atm·L';o.r.textContent='× '+r2(1/P,2)})}},

/* ---------------- 7. Charles ---------------- */
charles:{t:'مختبر قانون شارل',s:'سخّني الغاز أو برّديه تحت ضغط ثابت وراقبي حجمه',init(){
  const s=svg('0 0 640 440');let tc=27;const G=gas(22,'#f59e0b');
  const c1=card('درجة الحرارة');const sl=slider(c1,'درجة الحرارة t',-250,300,1,tc,'°C',v=>{tc=v});
  btns(c1,[['ماء مثلج <bdi dir="ltr">0 °C</bdi>',()=>sl.set(0)],['الغرفة <bdi dir="ltr">27 °C</bdi>',()=>sl.set(27)],['ماء يغلي <bdi dir="ltr">100 °C</bdi>',()=>sl.set(100)]]);
  const o=ro(card('القراءات (الضغط وكمية الغاز ثابتان)'),[['t','t (°C)'],['T','T = t + 273 (K)'],['v','الحجم V (L)'],['k','V ÷ T']]);
  sum('<p><b>قانون شارل:</b> يتناسب حجم كمية محدودة من الغاز تناسباً طردياً مع درجة الحرارة المقاسة <b>بالكلفن</b> عند ثبوت الضغط وكمية الغاز.</p><p dir="ltr" style="text-align:center;font:700 18px Inter">V<sub>1</sub> / T<sub>1</sub> = V<sub>2</sub> / T<sub>2</sub></p><p>لو مددنا الخط إلى الحجم صفر لوصلنا إلى <b><bdi dir="ltr">−273 °C</bdi></b> وهي <b>الصفر المطلق</b> <bdi dir="ltr">(0 K)</bdi>.</p>');
  let Vs=3;
  return anim(()=>{const T=tc+273,V=T/100;Vs+=(V-Vs)*0.12;stepGas(G,0.016,0.35+0.9*Math.sqrt(T/300));
    const top=80,bot=380,H=(bot-top)*Vs/6,py=bot-H;
    let h=`<rect x="58" y="${top-6}" width="184" height="${bot-top+12}" rx="8" fill="none" stroke="#9fd8e0" stroke-width="3"/>`;
    const col=tc>27?mix('#0b2a3f','#7c2d12',Math.min(1,(tc-27)/270)):mix('#0b2a3f','#1e3a8a',Math.min(1,(27-tc)/270));
    h+=`<rect x="62" y="${py}" width="176" height="${H}" fill="${col}"/>`+drawGas(G,64,py+2,172,H-4,5);
    h+=`<rect x="60" y="${py-16}" width="180" height="16" rx="3" fill="#94a3b8"/><rect x="110" y="${py-30}" width="80" height="14" rx="3" fill="#d9a94e"/>`;
    h+=TX(150,40,'ثقل ثابت فوق المكبس = ضغط ثابت','font-size="13" fill="#9fd8e0"');
    if(tc>40)for(let i=0;i<5;i++)h+=`<path d="M${80+i*35} 418 q8 -14 0 -24 q14 10 6 24z" fill="#f97316" opacity="${Math.min(1,(tc-40)/150)}"/>`;
    if(tc<-5)h+=TX(150,415,'تبريد','font-size="14" fill="#93c5fd" font-weight="700"');
    const F=frame(340,70,260,290,-300,300,0,6,'t (°C)','V (L)',[-273,-100,0,100,300].filter(v=>v!==-273).concat([]),[0,2,4,6]);h+=F.h;
    h+=`<line x1="${F.X(-273)}" y1="${F.Y(0)}" x2="${F.X(-200)}" y2="${F.Y(0.73)}" stroke="#f1d48a" stroke-width="2" stroke-dasharray="5 5"/><line x1="${F.X(-200)}" y1="${F.Y(0.73)}" x2="${F.X(300)}" y2="${F.Y(5.73)}" stroke="#f1d48a" stroke-width="2.5"/>`;
    h+=`<circle cx="${F.X(-273)}" cy="${F.Y(0)}" r="5" fill="#ef4444"/>`+TL(F.X(-273)-6,F.Y(0)-12,'−273','font-size="12" font-weight="700" fill="#fca5a5"');
    h+=`<circle cx="${F.X(tc)}" cy="${F.Y(V)}" r="7" fill="#4ade80" stroke="#fff" stroke-width="2"/>`;
    h+=TX(470,425,'الصفر المطلق: الحجم النظري = صفر','font-size="13" fill="#fca5a5"');
    s.innerHTML=h;o.t.textContent=tc;o.T.textContent=T;o.v.textContent=r2(V,2);o.k.textContent=(V/T).toFixed(4)})}},

/* ---------------- 8. Gay-Lussac (pressure–temperature) ---------------- */
gayp:{t:'مختبر قانون غي-لوساك (الضغط ودرجة الحرارة)',s:'سخّني علبة معطّر الجو المغلقة وراقبي ضغط الغاز داخلها',init(){
  const s=svg('0 0 640 440');let tc=17;const G=gas(28,'#a78bfa');
  const c1=card('درجة حرارة العلبة (الحجم ثابت)');const sl=slider(c1,'درجة الحرارة t',-50,500,1,tc,'°C',v=>{tc=v});
  btns(c1,[['<bdi dir="ltr">17 °C</bdi>',()=>sl.set(17)],['<bdi dir="ltr">187 °C</bdi> (مثال 2-7)',()=>sl.set(187)],['<bdi dir="ltr">400 °C</bdi>',()=>sl.set(400)]]);
  const o=ro(card('القراءات'),[['T','T (K)'],['p','الضغط P (atm)'],['k','P ÷ T'],['s','الحالة']]);
  sum('<p><b>قانون غي-لوساك:</b> يتغير ضغط كتلة معينة من الغاز تغيراً طردياً مع درجة حرارته المقاسة <b>بالكلفن</b> إذا كانت كميته وحجمه ثابتين.</p><p dir="ltr" style="text-align:center;font:700 18px Inter">P<sub>1</sub> / T<sub>1</sub> = P<sub>2</sub> / T<sub>2</sub></p><p>لهذا يُنصح بعدم رمي علب المعطرات في النار: ترتفع الطاقة الحركية للجزيئات فتزداد اصطداماتها بالجدران ويرتفع الضغط حتى تنفجر العلبة.</p>');
  return anim(()=>{const T=tc+273,P=3*T/290;stepGas(G,0.016,0.35+0.9*Math.sqrt(T/300));const danger=P>6;
    let h=`<rect x="80" y="110" width="150" height="270" rx="22" fill="${danger?'#4c1d1d':'#14324a'}" stroke="${danger?'#ef4444':'#9fd8e0'}" stroke-width="3"/><rect x="128" y="80" width="54" height="32" rx="6" fill="#64748b"/><rect x="146" y="64" width="18" height="18" rx="3" fill="#94a3b8"/>`;
    h+=drawGas(G,86,116,138,258,5);
    if(tc>40)for(let i=0;i<4;i++)h+=`<path d="M${100+i*34} 428 q8 -16 0 -28 q15 12 6 28z" fill="#f97316" opacity="${Math.min(1,(tc-40)/200)}"/>`;
    const cx=440,cy=200,R=120,ang=a=>Math.PI*(1.15-1.3*Math.min(1,a/8));
    h+=`<circle cx="${cx}" cy="${cy}" r="${R+12}" fill="#0b2235" stroke="#2c4a63" stroke-width="3"/>`;
    for(let v=0;v<=8;v++){const a=ang(v);h+=`<line x1="${cx+Math.cos(a)*(R-14)}" y1="${cy-Math.sin(a)*(R-14)}" x2="${cx+Math.cos(a)*R}" y2="${cy-Math.sin(a)*R}" stroke="${v>=6?'#ef4444':'#9fd8e0'}" stroke-width="3"/><text x="${cx+Math.cos(a)*(R-32)}" y="${cy-Math.sin(a)*(R-32)+5}" text-anchor="middle" font-family="Inter" font-size="14" fill="${v>=6?'#fca5a5':'#cfe6fb'}">${v}</text>`}
    const a=ang(P);h+=`<line x1="${cx}" y1="${cy}" x2="${cx+Math.cos(a)*(R-20)}" y2="${cy-Math.sin(a)*(R-20)}" stroke="#f1d48a" stroke-width="5" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="9" fill="#f1d48a"/>`;
    h+=TL(cx-18,cy+50,'atm','font-size="15" fill="#8fb3c9"');
    h+=`<text x="${cx}" y="${cy+90}" text-anchor="middle" font-family="Inter" font-weight="700" font-size="26" fill="${danger?'#f87171':'#4ade80'}">${r2(P,2)} atm</text>`;
    if(danger)h+=TX(cx,410,'خطر! الضغط مرتفع جداً وقد تنفجر العلبة','font-size="16" font-weight="700" fill="#f87171"');
    s.innerHTML=h;o.T.textContent=T;o.p.textContent=r2(P,2);o.k.textContent=r2(P/T,4);o.s.textContent=danger?'خطر انفجار':'آمنة'})}},

/* ---------------- 9. ideal gas ---------------- */
ideal:{t:'مختبر معادلة الغاز المثالي',s:'غيّري عدد المولات ودرجة الحرارة والحجم واحسبي الضغط من PV = nRT',init(){
  const s=svg('0 0 640 440');let n=1,T=273,V=22.4;const R=0.082;let G=gas(12,'#2ad4c9');
  const c1=card('المتغيرات');
  const sn=slider(c1,'عدد المولات n',0.2,3,0.1,n,'mol',v=>{n=v;const m=Math.round(v*12);while(G.length<m)G.push(...gas(1,'#2ad4c9'));G.length=m});
  const sT=slider(c1,'درجة الحرارة T',100,600,1,T,'K',v=>{T=v});
  const sV=slider(c1,'الحجم V',5,50,0.1,V,'L',v=>{V=v});
  btns(c1,[['الظروف القياسية STP',()=>{sn.set(1);sT.set(273);sV.set(22.4)}]]);
  const o=ro(card('النتيجة'),[['p','الضغط P = nRT ÷ V'],['pt','بوحدة Torr'],['vm','الحجم المولي V ÷ n'],['g','الحالة']]);
  sum('<p dir="ltr" style="text-align:center;font:700 20px Inter">PV = nRT</p><p dir="ltr" style="text-align:center;font:600 15px Inter">R = 0.082 atm·L / mol·K</p><p>نستعمل دائماً: الضغط بوحدة <bdi dir="ltr">atm</bdi> ، الحجم باللتر <bdi dir="ltr">L</bdi> ، عدد المولات بالمول، ودرجة الحرارة بالكلفن <bdi dir="ltr">K</bdi>.</p><p>في الظروف القياسية <bdi dir="ltr">(STP: 0 °C , 1 atm)</bdi> يشغل المول الواحد من أي غاز <bdi dir="ltr">22.4 L</bdi>.</p>');
  return anim(()=>{const P=n*R*T/V;stepGas(G,0.016,0.3+0.9*Math.sqrt(T/300));
    const W=120+V/50*380,x=320-W/2,y=90,H=250;
    let h=`<rect x="${x}" y="${y}" width="${W}" height="${H}" rx="10" fill="rgba(42,212,201,.06)" stroke="#9fd8e0" stroke-width="3"/>`+drawGas(G,x+4,y+4,W-8,H-8,6);
    h+=`<text x="320" y="50" text-anchor="middle" font-family="Inter" font-weight="700" font-size="22" fill="#f1d48a">P = ${r2(n,2)} × 0.082 × ${T} / ${r2(V,1)} = ${r2(P,3)} atm</text>`;
    const bw=Math.min(560,P/4*560);h+=`<rect x="40" y="380" width="560" height="18" rx="9" fill="#0b2235"/><rect x="40" y="380" width="${bw}" height="18" rx="9" fill="${P>3?'#ef4444':'#4ade80'}"/>`;
    h+=TX(320,425,'مقياس الضغط من صفر إلى 4 جو','font-size="13" fill="#9fd8e0"');
    s.innerHTML=h;o.p.textContent=r2(P,3)+' atm';o.pt.textContent=r2(P*760,1)+' Torr';o.vm.textContent=r2(V/n,2)+' L/mol';
    o.g.textContent=(Math.abs(n-1)<0.01&&T===273&&Math.abs(V-22.4)<0.05)?'STP':'—'})}},

/* ---------------- 10. Dalton ---------------- */
dalton:{t:'مختبر قانون دالتون للضغوط الجزئية',s:'افتحي الصمام بين الوعاءين واحسبي الضغط الجزئي لكل غاز والضغط الكلي',init(){
  const s=svg('0 0 640 440');let V1=1,P1=720,V2=2,P2=540,open=0,go=false;
  const A=gas(14,'#94a3b8'),B=gas(20,'#3b82f6');
  const c1=card('الوعاء الأول: CO<sub>2</sub>');slider(c1,'الحجم',0.5,3,0.5,V1,'L',v=>{V1=v;rs()});slider(c1,'الضغط',100,900,10,P1,'Torr',v=>{P1=v;rs()});
  const c2=card('الوعاء الثاني: N<sub>2</sub>');slider(c2,'الحجم',0.5,3,0.5,V2,'L',v=>{V2=v;rs()});slider(c2,'الضغط',100,900,10,P2,'Torr',v=>{P2=v;rs()});
  btns(card('الصمام'),[[ic('play','افتحي الصمام'),()=>{go=true}],[ic('reset','أغلقيه من جديد'),()=>rs(),'alt']]);
  function rs(){go=false;open=0}
  const o=ro(card('بعد فتح الصمام (درجة الحرارة ثابتة)'),[['a','الضغط الجزئي لـ CO<sub>2</sub>'],['b','الضغط الجزئي لـ N<sub>2</sub>'],['v','الحجم الكلي V'],['t','الضغط الكلي PT']]);
  sum('<p><b>قانون دالتون:</b> الضغط الكلي لخليط من الغازات يساوي مجموع الضغوط الجزئية لكل غاز في الخليط، على شرط ألّا يحدث تفاعل بينها.</p><p dir="ltr" style="text-align:center;font:700 18px Inter">P<sub>T</sub> = P<sub>1</sub> + P<sub>2</sub> + P<sub>3</sub> + …</p><p>عند فتح الصمام يتمدد كل غاز ليشغل الحجم الكلي، فنحسب ضغطه الجديد بقانون بويل ثم نجمع.</p>');
  return anim(()=>{if(go)open=Math.min(1,open+0.01);stepGas(A,0.016,0.8);stepGas(B,0.016,0.8);
    const Vt=V1+V2,w1=60+V1*50,w2=60+V2*50,x1=320-30-w1,x2=350,y=110,H=200;
    let h=`<rect x="${x1}" y="${y}" width="${w1}" height="${H}" rx="14" fill="rgba(148,163,184,.06)" stroke="#9fd8e0" stroke-width="3"/><rect x="${x2}" y="${y}" width="${w2}" height="${H}" rx="14" fill="rgba(59,130,246,.06)" stroke="#9fd8e0" stroke-width="3"/>`;
    h+=`<rect x="${x1+w1}" y="${y+H/2-8}" width="${x2-x1-w1}" height="16" fill="#1e3a52" stroke="#9fd8e0"/><circle cx="${(x1+w1+x2)/2}" cy="${y+H/2}" r="12" fill="${open>0?'#4ade80':'#ef4444'}" stroke="#fff" stroke-width="2"/>`;
    const fa=1-open*V2/Vt,fb=1-open*V1/Vt;
    h+=A.map((p,i)=>{const inL=i<A.length*fa;const bx=inL?x1:x2,bw=inL?w1:w2;return `<circle cx="${bx+8+p.x*(bw-16)}" cy="${y+8+p.y*(H-16)}" r="6" fill="#94a3b8"/>`}).join('');
    h+=B.map((p,i)=>{const inR=i<B.length*fb;const bx=inR?x2:x1,bw=inR?w2:w1;return `<circle cx="${bx+8+p.x*(bw-16)}" cy="${y+8+p.y*(H-16)}" r="6" fill="#3b82f6"/>`}).join('');
    const pa=P1*V1/Vt,pb=P2*V2/Vt;
    h+=`<text x="${x1+w1/2}" y="${y-14}" text-anchor="middle" font-family="Inter" font-weight="700" font-size="16" fill="#cbd5e1">CO${'<tspan baseline-shift="-22%" font-size="72%">2</tspan>'} · ${V1} L · ${P1} Torr</text>`;
    h+=`<text x="${x2+w2/2}" y="${y-14}" text-anchor="middle" font-family="Inter" font-weight="700" font-size="16" fill="#93c5fd">N${'<tspan baseline-shift="-22%" font-size="72%">2</tspan>'} · ${V2} L · ${P2} Torr</text>`;
    if(open>=1){const sc=560/1200;h+=`<rect x="40" y="360" width="${pa*sc}" height="26" fill="#94a3b8"/><rect x="${40+pa*sc}" y="360" width="${pb*sc}" height="26" fill="#3b82f6"/>`;
      h+=`<text x="${40+(pa+pb)*sc+8}" y="379" font-family="Inter" font-weight="700" font-size="15" fill="#f1d48a">P = ${r2(pa,1)} + ${r2(pb,1)} = ${r2(pa+pb,1)} Torr</text>`;
      h+=TX(320,420,'الشريط الرمادي = الضغط الجزئي لثنائي أوكسيد الكاربون ، والأزرق = الضغط الجزئي للنتروجين','font-size="13" fill="#9fd8e0"')}
    else h+=TX(320,385,'الصمام مغلق: كل غاز في وعائه','font-size="15" fill="#9fd8e0"');
    s.innerHTML=h;const done=open>=1;o.a.textContent=done?r2(pa,1)+' Torr':'–';o.b.textContent=done?r2(pb,1)+' Torr':'–';o.v.textContent=Vt+' L';o.t.textContent=done?r2(pa+pb,1)+' Torr':'–'})}},

/* ---------------- 11. Graham ---------------- */
graham:{t:'مختبر قانون الانتشار لكراهام',s:'أطلقي غازين من طرفي الأنبوب وشاهدي أين يلتقيان',init(){
  const s=svg('0 0 640 440');
  const PR={nh:['NH3',17,'#3b82f6','HCl',36.5,'#22c55e','أمونيا','كلوريد الهيدروجين'],ho:['H2',2,'#f1f5f9','O2',32,'#ef4444','هيدروجين','أوكسجين'],hs:['He',4,'#facc15','SO2',64,'#f97316','هيليوم','ثنائي أوكسيد الكبريت'],cn:['CO',28,'#94a3b8','N2',28,'#3b82f6','أحادي أوكسيد الكاربون','نتروجين']};
  let k='nh',t=0,run=false;
  const c1=card('الغازان');const bb=btns(c1,Object.keys(PR).map((x,i)=>[SUBS(PR[x][0])+' و '+SUBS(PR[x][3]),b=>{k=x;t=0;run=false;[...bb.children].forEach(y=>y.classList.toggle('on',y===b))},i?'':'on']));
  btns(card('التحكم'),[[ic('play','أطلقي الغازين'),()=>{t=0;run=true}],[ic('reset','من جديد'),()=>{t=0;run=false},'alt']]);
  const o=ro(card('الحساب'),[['m','الكتلتان الموليتان'],['r','نسبة سرعتي الانتشار r<sub>1</sub> ÷ r<sub>2</sub>'],['d','نسبة المسافتين'],['w','الأسرع']]);
  sum('<p><b>قانون كراهام:</b> سرعة انتشار الغازات النافذة خلال الثقوب الصغيرة تتناسب عكسياً مع الجذر التربيعي لكتلتها المولية (أو لكثافتها).</p><p dir="ltr" style="text-align:center;font:700 17px Inter">r<sub>1</sub> / r<sub>2</sub> = t<sub>2</sub> / t<sub>1</sub> = '+SQ('M<sub>2</sub> / M<sub>1</sub>')+'</p><p>الغاز الأخف ينتشر أسرع ويقطع مسافة أكبر، لذلك تتكون الحلقة البيضاء من <b>NH<sub>4</sub>Cl</b> أقرب إلى طرف <b>HCl</b>.</p>');
  const D1=[],D2=[];for(let i=0;i<40;i++){D1.push([Math.random(),Math.random()]);D2.push([Math.random(),Math.random()])}
  return anim(()=>{const R=PR[k],M1=R[1],M2=R[4],r1=1/Math.sqrt(M1),r2v=1/Math.sqrt(M2),f1=r1/(r1+r2v);
    if(run){t=Math.min(1,t+0.006);if(t>=1)run=false}
    const x0=60,x1=580,L=x1-x0,y=170,H=60,meet=x0+f1*L;
    let h=`<rect x="${x0}" y="${y}" width="${L}" height="${H}" rx="30" fill="rgba(255,255,255,.04)" stroke="#9fd8e0" stroke-width="3"/>`;
    h+=`<rect x="${x0-30}" y="${y+8}" width="36" height="${H-16}" rx="8" fill="#e2e8f0"/><rect x="${x1-6}" y="${y+8}" width="36" height="${H-16}" rx="8" fill="#e2e8f0"/>`;
    const a1=t*f1*L,a2=t*(1-f1)*L;
    D1.forEach(([u,v])=>{const xx=x0+u*a1;h+=`<circle cx="${xx}" cy="${y+10+v*(H-20)}" r="4.5" fill="${R[2]}" opacity="${1-u*0.5}"/>`});
    D2.forEach(([u,v])=>{const xx=x1-u*a2;h+=`<circle cx="${xx}" cy="${y+10+v*(H-20)}" r="4.5" fill="${R[5]}" opacity="${1-u*0.5}"/>`});
    h+=`<text x="${x0}" y="${y-18}" text-anchor="middle" font-family="Inter" font-weight="700" font-size="18" fill="${R[2]}">${SUBV(R[0])}</text><text x="${x1}" y="${y-18}" text-anchor="middle" font-family="Inter" font-weight="700" font-size="18" fill="${R[5]}">${SUBV(R[3])}</text>`;
    h+=TX(x0+70,y+H+30,R[6]+' ('+M1+')','font-size="13" fill="#cfe6fb"')+TX(x1-80,y+H+30,R[7]+' ('+M2+')','font-size="13" fill="#cfe6fb"');
    if(t>=1){h+=k==='nh'?`<rect x="${meet-7}" y="${y-4}" width="14" height="${H+8}" rx="6" fill="#fff" opacity=".95"/>`:`<line x1="${meet}" y1="${y-8}" x2="${meet}" y2="${y+H+8}" stroke="#f1d48a" stroke-width="3" stroke-dasharray="5 4"/>`;
      h+=TX(meet,y+H+62,k==='nh'?'حلقة بيضاء من كلوريد الأمونيوم':'نقطة الالتقاء','font-size="15" font-weight="700" fill="#f1d48a"');
      h+=`<line x1="${x0}" y1="350" x2="${meet}" y2="350" stroke="${R[2]}" stroke-width="4"/><line x1="${meet}" y1="350" x2="${x1}" y2="350" stroke="${R[5]}" stroke-width="4"/>`;
      h+=`<text x="${(x0+meet)/2}" y="380" text-anchor="middle" font-family="Inter" font-weight="700" font-size="15" fill="${R[2]}">${r2(f1*100,1)}%</text><text x="${(meet+x1)/2}" y="380" text-anchor="middle" font-family="Inter" font-weight="700" font-size="15" fill="${R[5]}">${r2((1-f1)*100,1)}%</text>`;
      h+=TX(320,420,'المسافة التي يقطعها كل غاز من طول الأنبوب','font-size="13" fill="#9fd8e0"')}
    s.innerHTML=h;o.m.innerHTML=SUBS(R[0])+' = '+M1+' ، '+SUBS(R[3])+' = '+M2;o.r.textContent=r2(Math.sqrt(M2/M1),3);o.d.textContent=r2(f1/(1-f1),3);
    o.w.innerHTML=M1===M2?'متساويان عملياً':SUBS(M1<M2?R[0]:R[3])})}},
};
Object.assign(LABS,L2);


/* deep link: lab.html#lab=KEY or index.html#lab=KEY opens that lab directly (QR codes in the printed copy) */
function hashLab(){const m=location.hash.match(/lab=([A-Za-z0-9_]+)/);if(!m||!LABS[m[1]])return;
  const b=document.querySelector('#pages [data-lab="'+m[1]+'"]');if(b){const w=b.closest('.pw')||b;w.scrollIntoView({block:'start'})}open(m[1])}
window.addEventListener('hashchange',hashLab);
if(document.readyState==='complete')setTimeout(hashLab,300);else window.addEventListener('load',()=>setTimeout(hashLab,300));
}
