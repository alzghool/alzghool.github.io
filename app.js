{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const EN={menu:'Menu',n0:'About',n1:'Challenge yourself',n2:'Free lessons',n3:'Booklets',n4:'Lesson cards',n5:'Students say',n6:'Where to buy',n7:'Contact',
pill:'Jordanian Tawjihi Chemistry · Class of 2009',h1:'<span>Full marks</span><em>are within reach.</em>',
lead:'30+ years making chemistry simple for Tawjihi students. Start with today’s question and see how much easier it gets.',
cta1:'⏱ Challenge yourself in 30 seconds',cta2:'What students say',s1:'years teaching chemistry',s2:'bookshops across Jordan',s3v:'Free',s3:'lessons on YouTube',
chip1:'⚗️ Chemistry is our game',chip2:'💯 Full marks',cap:'Mr. Mohammad Alzghool',
yrs:'years',elname:'Alzghool · element of success',a0:'Meet the teacher',a1:'Mr. Mohammad Alzghool',
a2:'Decades of turning the hardest chemistry units into clear ideas, with an engaging style and practice questions shaped like the real exam.',
f1:'30+ years of experience',f1s:'teaching chemistry',f2:'Teacher on Hisas Online',f2s:'lesson cards for both semesters',f3:'Teacher at Zarqa University Schools',f3s:'classroom experience with students',f4:'Free lessons on YouTube',f4s:'foundations, explanations, reviews',
st1:'Explanations',st2:'Questions',st3:'Exams',
q0:'Gases',q1:'Challenge yourself',q2:'30 seconds per question, and a new question from Mr. Alzghool’s booklet on every visit. Questions are in Arabic, as in the Tawjihi exam.',q3:'⏱ Challenge',
retry:'Try again',
l1:'Foundations & free lessons',l2:'Start with the foundation lessons or pick your unit to review and solve questions.',l3:'▶ Free foundation lessons',
l4:'Acids & Bases',l5:'Tables and questions from the question‑bank booklet.',l6:'Watch the tables lesson',l7:'Gases',l8:'Review the unit and practise e‑exam questions.',l9:'Gas lessons on the channel',l10:'Liquid state',l11:'Review the lesson ideas with a solved e‑exam.',l12:'Liquid state exam solution',
c0:'Class of 2009 · Second year',c1:'Chemistry booklets',c2:'Mr. Alzghool’s unit booklets and the first‑semester intensive.',c3:'Unit 1 booklet',c4:'View in the teacher’s booklets',c5:'Unit 2 booklet',c6:'Booklet details',c7:'Unit 3 booklet',c8:'Unit 4 booklet',c9:'Booklet details · Health stream',c10:'Intensive & question bank',c11:'First semester',c12:'View in the teacher’s booklets',c13:'Browse booklets on Dabrni',
b0:'Tawjihi 2009',b1:'Lesson cards',b2:'Choose the card that fits your study with Mr. Alzghool.',b3:'First semester card',b4:'Chemistry lessons for the first semester.',b5:'First semester details',b6:'Second semester card',b7:'Chemistry lessons for the second semester.',b8:'Second semester details',b9:'Intensive explanation card',b10:'Explanation and solutions of the question‑bank intensive. Start with semester one; semester two is added later on the same card.',b11:'28 JD for both semesters',b12:'Call to order',b13:'Watch a sample lesson',
v0:'From Tawjihi 2008 students’ comments',v1:'In their words, not ours',v2:'After a full year of chemistry we asked the class of 2008: what did you think, and what’s your advice for 2009? Here are some replies (translated from Arabic).',
v4:'Swipe to see more →',v3:'Comments are from <a href="https://www.instagram.com/p/Dcn9pZWtvfu/" target="_blank" rel="noopener">the teacher’s Instagram post</a>; read them all there.',
p0:'Where to find booklets & cards',p1:'Bookshops across Jordan',p2:'Pick your governorate to see the nearest bookshops. Call before visiting to check availability.',p9:'📍 Show bookshops',p10:'Hide bookshops',p3:'bookshops shown',p4:'Hisas Online',p5:'Card orders and platform questions',p6:'Dabrni',p7:'Orders and delivery',p8:'Some addresses come from the <a href="https://www.hisas.online/selling-points" target="_blank" rel="noopener">Hisas Online selling‑points directory</a>.',
k1:'Contact the teacher',k2:'Instagram',k3:'Facebook',k4:'Mr. Alzghool’s page',k5:'WhatsApp group',k6:'Join for chemistry updates',k7:'Call the teacher',
ft1:'Alzghool Chemistry · Back to top',ft2:'Teacher’s YouTube channel',ft3:'Design by RASINA'};
const ATTR={home:['الرئيسية','Home'],logo:['شعار محمد الزغول','Mohammad Alzghool logo'],photo:['الأستاذ محمد الزغول','Mr. Mohammad Alzghool'],ph:['مثلاً: إربد، صويلح، الزرقاء…','e.g. إربد، صويلح، الزرقاء…']};
const VOICES=[
['والله استاذ محمد أحسن واشطر استاذ كيمياء خلى الصعب سهل وحفر المعلومات بعقولنا بطريقة ممتعة وحلوة. بنصحكم ما تراكمو ابدا حتى لو كان اشي بسيط','Honestly, Mr. Mohammad is the best chemistry teacher. He made the hard stuff easy and carved the information into our minds in a fun, lovely way. My advice: never let things pile up, even something small.','طالبة من جيل 2008','A 2008 student',1],
['افضل استاذ ممكن يدرس كيميا فيكي يا اردن ❤️','The best teacher who could ever teach chemistry in you, Jordan ❤️','من طلاب جيل 2008','A 2008 student',0],
['انا وليه أمر… فعليا الاستاذ محمد ببسط الماده وما بهول أنه الماده صعبه… وبعلمك طرق تقدر بأبسط الطرق اطلع الجواب. لا تراكموا الماده نهائي وحلوا المكثف','As a parent… Mr. Mohammad really simplifies the subject and never makes it sound scary… he teaches you the simplest ways to reach the answer. Don’t let it pile up, and solve the intensive booklet.','وليّة أمر طالب','A student’s parent',0],
['الاستاذ اللي خلى الكيمياء اسهل واجمل مادة 🎓','The teacher who made chemistry the easiest and most beautiful subject 🎓','من طلاب جيل 2008','A 2008 student',0],
['كثير حلو المكثف تبع الاستاذ محمد لانه اسئلته قويه جدا بدها تركيز و سرعه','Mr. Mohammad’s intensive booklet is really good because its questions are very strong, they need focus and speed.','من طلاب جيل 2008','A 2008 student',1],
['والله عن تجربة انو أحسن استاذ كيمياء 💙 وبتابع طلابه','From experience, he’s the best chemistry teacher 💙 and he follows up with his students.','من طلاب جيل 2008','A 2008 student',0],
['يا ريت كل اساتذة مثلك يا استاذ 🎓','I wish every teacher were like you, sir 🎓','من طلاب جيل 2008','A 2008 student',0]];
const AR={};for(const el of $$('[data-i]'))AR[el.dataset.i]=el.innerHTML;
let lang='ar';try{lang=localStorage.getItem('zg-lang')||'ar'}catch(e){}if(location.hash==='#en')lang='en';if(location.hash==='#ar')lang='ar';
const L=()=>lang==='en';
function voices(){
 $('#vgrid').innerHTML=VOICES.map(v=>`<figure class="voice rv in${v[4]?' hl':''}"><blockquote>${esc(L()?v[1]:v[0])}</blockquote><footer><span class="av">${L()?'★':'★'}</span>${esc(L()?v[3]:v[2])}</footer></figure>`).join('');
 const t=VOICES.map(v=>`<span>${esc(L()?v[1]:v[0]).slice(0,90)}</span>`).join('');
 $('#tick').innerHTML=t+t;
 $$('#tick span').forEach(s=>s.style.direction=L()?'ltr':'rtl');
}
function apply(){
 const en=L();document.documentElement.lang=en?'en':'ar';document.documentElement.dir=en?'ltr':'rtl';
 document.title=en?'Alzghool Chemistry | Jordanian Tawjihi':'كيمياء الزغول | توجيهي الأردن';
 for(const el of $$('[data-i]'))el.innerHTML=en?(EN[el.dataset.i]??AR[el.dataset.i]):AR[el.dataset.i];
 for(const el of $$('[data-i-alt]'))el.alt=ATTR[el.dataset.iAlt][en?1:0];
 for(const el of $$('[data-i-aria]'))el.setAttribute('aria-label',ATTR[el.dataset.iAria][en?1:0]);
 for(const el of $$('[data-i-ph]'))el.placeholder=ATTR[el.dataset.iPh][en?1:0];
 const b=$('#lang');b.textContent=en?'عربي':'EN';b.setAttribute('aria-label',en?'التبديل إلى العربية':'Switch to English');
 voices();renderStores();if(!$('#feedback').hidden)showFeedback(lastPick);
}
$('#lang').addEventListener('click',()=>{lang=L()?'ar':'en';try{localStorage.setItem('zg-lang',lang)}catch(e){}apply()});
/* menu */
const hdr=$('header'),menu=$('.menu');
menu.addEventListener('click',()=>{const o=!hdr.hasAttribute('data-open');hdr.toggleAttribute('data-open',o);menu.setAttribute('aria-expanded',o)});
$('#site-nav').addEventListener('click',e=>{if(e.target.closest('a')){hdr.removeAttribute('data-open');menu.setAttribute('aria-expanded','false')}});
document.addEventListener('click',e=>{if(hdr.hasAttribute('data-open')&&!e.target.closest('header')){hdr.removeAttribute('data-open');menu.setAttribute('aria-expanded','false')}});
/* stores: grouped by governorate, shown on demand */
const GOV=[['عمّان','Amman'],['إربد','Irbid'],['الزرقاء','Zarqa'],['البلقاء','Balqa'],['مادبا','Madaba'],['المفرق','Mafraq'],['جرش','Jerash'],['عجلون','Ajloun'],['الكرك','Karak'],['الطفيلة','Tafilah'],['معان','Ma’an'],['العقبة','Aqaba']];
const govName=g=>{const r=GOV.find(x=>x[0]===g);return r?(L()?r[1]:r[0]):g};
let gsel='';
const norm=s=>s.replace(/[إأآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ّ/g,'').toLowerCase();
const telOk=p=>/^(07\d{8}|0[56]\d{7})$/.test(p);
const num=n=>n.toLocaleString(L()?'en':'ar-JO');
const panel=$('#libPanel'),showBtn=$('#showLibs');
showBtn.addEventListener('click',()=>{const open=panel.hidden;panel.hidden=!open;showBtn.setAttribute('aria-expanded',open);showBtn.classList.toggle('on',open);renderStores();if(open)setTimeout(()=>panel.scrollIntoView({behavior:'smooth',block:'start'}),60)});
$('#govs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;gsel=gsel===b.dataset.g?'':b.dataset.g;$('#q').value='';renderStores();if(gsel)setTimeout(()=>$('#govHead').scrollIntoView({behavior:'smooth',block:'start'}),60)});
$('#q').addEventListener('input',()=>{gsel='';renderStores()});
function card([n,p,g,a]){const ph=p.split('/').map(x=>x.trim()).filter(Boolean).map(x=>telOk(x)?`<a href="tel:+962${x.slice(1)}">☎ ${esc(x)}</a>`:'').filter(Boolean).join('');
 return`<article class="store"><h3>${esc(n)}</h3><p class="where"><b>${esc(govName(g))}</b> – ${esc(a)}</p>${ph?`<div class="tels">${ph}</div>`:`<p class="nocall">${L()?'Call the hotline above':'اتصل بالأرقام أعلاه'}</p>`}</article>`}
function renderStores(){
 $('#libTotal').textContent=num(LIBS.length);
 $('#showTxt').textContent=panel.hidden?(L()?EN.p9:'📍 اعرض المكتبات'):(L()?EN.p10:'إخفاء المكتبات');
 $('#govs').innerHTML=GOV.map(([a,e])=>{const c=LIBS.filter(x=>x[2]===a).length;return c?`<button type="button" data-g="${a}" aria-pressed="${gsel===a}"><span>${L()?e:a}</span><small>${num(c)}</small></button>`:''}).join('');
 const t=norm($('#q').value.trim());let list=[],head='';
 if(t){list=LIBS.filter(x=>norm(x[0]+' '+x[2]+' '+x[3]+' '+govName(x[2])).includes(t));head=list.length?(L()?`${num(list.length)} results for your search`:`${num(list.length)} نتيجة للبحث`):(L()?'No matches. Try another area name.':'ما في نتائج. جرّب اسم منطقة ثاني.')}
 else if(gsel){list=LIBS.filter(x=>x[2]===gsel).sort((x,y)=>x[3].localeCompare(y[3],'ar'));head=L()?`Bookshops in ${govName(gsel)} (${num(list.length)})`:`مكتبات ${gsel} (${num(list.length)})`}
 else head=L()?'Pick your governorate 👆 or search by area':'اختار محافظتك 👆 أو ابحث باسم منطقتك';
 $('#govHead').textContent=head;
 $('#stores').innerHTML=list.map(card).join('');
}
$('#libCount').dataset.to=Math.floor(LIBS.length/10)*10;
/* quiz with timer */
const T=30;let left=T,iv=null,lastPick=null,started=false;
function tickT(){left--;$('#timer').textContent=left;$('#tbar').style.width=(left/T*100)+'%';if(left<=0){clearInterval(iv);iv=null;if(!lastPick){lastPick='time';$$('.answer').forEach(a=>a.classList.toggle('correct',a.dataset.k===String(Q.a)));showFeedback('time')}}}
function startT(){if(iv||lastPick)return;started=true;left=T;$('#timer').textContent=T;$('#tbar').style.width='100%';iv=setInterval(tickT,1000)}
/* a different question on each visit: walk a shuffled deck saved in localStorage so all questions come up before any repeats */
const LET=['أ','ب','ج','د'];
function pickQ(){let d=[],i=0;try{const st=JSON.parse(localStorage.getItem('zg-qdeck')||'null');if(st&&st.n===QS.length){d=st.d;i=st.i}}catch(e){}
 if(!d.length||i>=d.length){const last=d[d.length-1];d=QS.map((_,k)=>k);for(let k=d.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[d[k],d[j]]=[d[j],d[k]]}if(d[0]===last&&d.length>1)[d[0],d[1]]=[d[1],d[0]];i=0}
 try{localStorage.setItem('zg-qdeck',JSON.stringify({n:QS.length,d,i:i+1}))}catch(e){}return d[i]}
const qi=pickQ(),Q=QS[qi];
$('#qtext').innerHTML=`<span class="qnum">${qi+1}</span> ${Q.q}`;$('#qfig').innerHTML=Q.f?QFIG[Q.f]:'';$('#qfig').hidden=!Q.f;
$$('.answer').forEach((a,i)=>a.innerHTML=`<b>${LET[i]})</b> <span>${Q.o[i]}</span>`);
function showFeedback(v){const ok=v===String(Q.a),f=$('#feedback');const used=T-left;
 const right=`<bdi dir="rtl">${LET[Q.a]}) ${Q.o[Q.a]}</bdi>`;
 f.innerHTML=v==='time'?`<strong>${L()?'Time’s up! The answer is':'خلص الوقت! الإجابة الصحيحة'}</strong> ${right}`:ok?`<strong>${L()?`Correct in ${used}s! 🎉`:`إجابتك صح بـ ${used} ثانية! 🎉`}</strong>`:`<strong>${L()?'Not quite, the answer is':'مش هي، الإجابة الصحيحة'}</strong> ${right}`;
 f.hidden=false;$('#retry').hidden=false}
$$('.answer').forEach(btn=>btn.addEventListener('click',e=>{if(lastPick)return;lastPick=btn.dataset.k;clearInterval(iv);iv=null;const c=String(Q.a);
 $$('.answer').forEach(a=>{a.classList.toggle('correct',a.dataset.k===c);a.classList.toggle('incorrect',a===btn&&lastPick!==c)});
 showFeedback(lastPick);if(lastPick===c)burst(e.clientX,e.clientY)}));
$('#retry').addEventListener('click',()=>{lastPick=null;$$('.answer').forEach(a=>a.classList.remove('correct','incorrect'));$('#feedback').hidden=true;$('#retry').hidden=true;iv=null;startT()});
$('#startChallenge').addEventListener('click',()=>setTimeout(startT,500));
function burst(x,y){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const s=['H⁺','OH⁻','e⁻','⚛','O₂','✦'];
 for(let i=0;i<14;i++){const d=document.createElement('span');d.className='boom';d.textContent=s[i%s.length];d.style.left=x+'px';d.style.top=y+'px';
 const a=Math.random()*Math.PI*2,r=80+Math.random()*120;d.style.setProperty('--x',Math.cos(a)*r+'px');d.style.setProperty('--y',Math.sin(a)*r+'px');document.body.appendChild(d);setTimeout(()=>d.remove(),1300)}}
/* reveal + counters + nav highlight */
const revealObs=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('in');revealObs.unobserve(e.target)}},{threshold:.12});
$$('.rv').forEach(el=>revealObs.observe(el));
const cntObs=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){cntObs.unobserve(e.target);const to=+e.target.dataset.to,t0=performance.now();
 const step=n=>{const k=Math.min(1,(n-t0)/1400);e.target.textContent=Math.round(to*(1-(1-k)**3));if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}});
$$('.cnt').forEach(el=>cntObs.observe(el));
const quizObs=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting&&!started)startT()},{threshold:.6});quizObs.observe($('.quiz'));
const navLinks=$$('#site-nav a');
const navObs=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){navLinks.forEach(a=>a.toggleAttribute('aria-current',a.hash==='#'+e.target.id))}},{rootMargin:'-40% 0px -55% 0px'});
navLinks.forEach(a=>{const t=document.querySelector(a.hash);if(t)navObs.observe(t)});
/* chemistry decorations spread across sections */
const DECO={
atom:'<svg viewBox="-60 -60 120 120"><g fill="none" stroke="currentColor" stroke-width="1.8"><ellipse rx="54" ry="19"/><ellipse rx="54" ry="19" transform="rotate(60)"/><ellipse rx="54" ry="19" transform="rotate(120)"/></g><circle r="9" fill="currentColor"/>'+[0,60,120].map((r,i)=>`<g transform="rotate(${r})"><circle r="4.5" fill="currentColor"><animateMotion dur="${3+i}s" repeatCount="indefinite" path="M54,0 A54,19 0 1,1 -54,0 A54,19 0 1,1 54,0"/></circle></g>`).join('')+'</svg>',
benz:'<svg viewBox="0 0 120 120"><g fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"><polygon points="60,18 96,39 96,81 60,102 24,81 24,39"/><circle cx="60" cy="60" r="24"/><path d="M60 18V2M96 39l14-8M96 81l14 8M60 102v16M24 81l-14 8M24 39l-14-8"/></g><g fill="currentColor"><circle cx="60" cy="2" r="4"/><circle cx="110" cy="31" r="4"/><circle cx="110" cy="89" r="4"/><circle cx="60" cy="118" r="4"/><circle cx="10" cy="89" r="4"/><circle cx="10" cy="31" r="4"/></g></svg>',
mol:'<svg viewBox="0 0 140 120"><g stroke="currentColor" stroke-width="5" stroke-linecap="round"><path d="M70 62 30 92M70 62l40 30M70 62V18"/></g><circle cx="70" cy="62" r="20" fill="currentColor"/><circle cx="30" cy="92" r="12" fill="currentColor" opacity=".7"/><circle cx="110" cy="92" r="12" fill="currentColor" opacity=".7"/><circle cx="70" cy="18" r="12" fill="currentColor" opacity=".7"/></svg>',
bub:'<i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>'};
$$('[data-d]').forEach(el=>{el.innerHTML=DECO[el.dataset.d];el.setAttribute('aria-hidden','true');el.classList.add('d-'+el.dataset.d)});
if(matchMedia('(prefers-reduced-motion: reduce)').matches)$$('.deco svg').forEach(s=>s.pauseAnimations&&s.pauseAnimations());
/* molecule canvas */
const cv=$('#mol'),cx=cv.getContext('2d');let W,H,P=[],mouse={x:-999,y:-999};
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const LBL=['H','O','C','N','Na','Cl'];
function size(){const r=cv.parentElement.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);
 const n=Math.round(Math.min(70,W*H/16000));P=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:2+Math.random()*3,l:Math.random()<.22?LBL[Math.floor(Math.random()*LBL.length)]:''}))}
function draw(){cx.clearRect(0,0,W,H);
 for(const p of P){if(!still){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;const dx=p.x-mouse.x,dy=p.y-mouse.y,d=Math.hypot(dx,dy);if(d<120){p.x+=dx/d*1.2;p.y+=dy/d*1.2}}}
 for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const a=P[i],b=P[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<120){cx.strokeStyle=`rgba(122,156,255,${(1-d/120)*.45})`;cx.lineWidth=1;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}}
 for(const p of P){cx.fillStyle=p.l?'rgba(245,255,0,.85)':'rgba(150,180,255,.8)';cx.beginPath();cx.arc(p.x,p.y,p.l?p.r+3:p.r,0,7);cx.fill();if(p.l){cx.fillStyle='#061536';cx.font='bold 9px Alexandria,sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(p.l,p.x,p.y+.5)}}
 if(!still)requestAnimationFrame(draw)}
const heroEl=$('.hero');heroEl.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top});heroEl.addEventListener('pointerleave',()=>{mouse.x=mouse.y=-999});
const molRO=new ResizeObserver(()=>{size();if(still)draw()});molRO.observe(heroEl);size();draw();
apply();
}
