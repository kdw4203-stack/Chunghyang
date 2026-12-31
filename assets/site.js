(() => {
// kro.kr 주소로 들어오면 같은 페이지의 보안 주소로 넘김
if(location.hostname==='chunghyang.kro.kr'){location.replace('https://chunghyang.pages.dev'+location.pathname+location.search+location.hash);return}
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const m=$('.menu'),n=$('nav');
// 뒤로 가기: 화면 안에서 옮길 때마다 방문 기록(history)을 남겨, 뒤로 가면 바로 앞에 보던 곳으로 감
// 기록에 담는 것: n 이 페이지에서 몇 걸음째인지, y 스크롤, q 찾는 말(qb 찾기를 시작한 걸음), menu 메뉴 열림, toc 직원 목차 열림, 나머지는 화면마다
const ST=()=>history.state||{},subs=[];let prev={},lastU='',leave=null,word=null;
const setS=p=>{history.replaceState({...ST(),...p},'');prev=ST();lastU=location.href},live=()=>setS({y:scrollY,...(ST().q&&word?{q:word()}:{})});
const menuUI=o=>{n.classList.toggle('open',o);m.setAttribute('aria-expanded',o);m.textContent=o?'닫기':'메뉴'};
const push=(p,u)=>{const {menu,toc,y,qb,...s}=ST(),over=menu||toc;if(!over)live();if(over){menuUI(false);history.replaceState({...s,...p},'',u)}else history.pushState({...s,...p,n:s.n+1},'',u);prev=ST();lastU=location.href};
{const {menu,toc,...s}=ST();history.replaceState({...s,n:s.n||0},'');prev=ST();lastU=location.href}
const fresh=()=>{if(history.state)return;const {menu,toc,y,qb,...s}=prev;setS({...s,n:s.n+(menu||toc||location.href===lastU?0:1)});menuUI(false);subs.forEach(f=>f(ST(),true))};
addEventListener('popstate',()=>{if(leave)return leave();if(!history.state)return fresh();const s=prev=ST();lastU=location.href;menuUI(!!s.menu);subs.forEach(f=>f(s,false));if(s.y!=null){const go=()=>scrollTo({top:s.y,behavior:'instant'});go();requestAnimationFrame(go)}});
addEventListener('hashchange',fresh);addEventListener('pagehide',()=>{if(!leave)live()});
m.onclick=()=>{if(!n.classList.contains('open')){push({menu:1});menuUI(true)}else if(ST().menu)history.back();else menuUI(false)};
document.addEventListener('click',e=>{const l=e.target.closest('a[href]');if(!l||e.defaultPrevented||l.target||l.hasAttribute('download')||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||!/^(https?|file):$/.test(l.protocol))return;if(ST().menu){e.preventDefault();menuUI(false);location.replace(l.href)}else live()});
// 찾기 칸: 찾기를 시작하면 한 걸음. 뒤로 가면 찾기 전 화면
const finder=(w,run)=>{let clr=false;word=()=>w.value;w.oninput=()=>{const on=!!w.value.trim();if(on&&!ST().q)push({q:w.value,qb:1});else if(!on&&ST().q){if(ST().qb){clr=true;history.back()}else setS({q:''})}run()};
 return s=>{if(clr){clr=false;if(w.value.trim())push({q:w.value,qb:1});return true}const v=s.q||'';if(w.value!==v){w.value=v;run()}}};

// 휴대폰: 옆으로 밀어 넘기기. 옆으로 미는 표나 입력 칸 위에서는 하지 않음
function swipe(f){let x,y,t=0;const M=$('#main');M.addEventListener('touchstart',e=>{t=0;if(e.touches.length>1||e.target.closest('input,select,textarea,.tabs,.seg,.stage'))return;for(let n=e.target;n&&n!==M;n=n.parentElement)if(n.scrollWidth>n.clientWidth+4&&/auto|scroll/.test(getComputedStyle(n).overflowX))return;x=e.touches[0].clientX;y=e.touches[0].clientY;if(x>24&&x<innerWidth-24)t=Date.now()},{passive:true});
 M.addEventListener('touchend',e=>{if(!t||Date.now()-t>700||!ph.matches)return;const c=e.changedTouches[0],dx=c.clientX-x,dy=c.clientY-y;t=0;if(Math.abs(dx)>64&&Math.abs(dx)>Math.abs(dy)*2)f(dx<0?1:-1)},{passive:true})}
// 휴대폰: 긴 페이지를 탭으로 나눔 (PC 화면은 style.css 에서 모두 보이게 함)
const still=matchMedia('(prefers-reduced-motion:reduce)'),ph=matchMedia('(max-width:820px)'),ts=$$('[data-tab]');
if(ts.length){const names=[...new Set(ts.map(e=>e.dataset.tab))],par=[...new Set(ts.map(e=>e.closest('section')).filter(s=>s&&!s.dataset.tab))],first=ts[0].closest('section'),
  mk=(t,c,x)=>{const e=document.createElement(t);e.className=c;if(x)e.textContent=x;return e},top=mk('div','tab-top'),bar=mk('nav','tabs'),in_=mk('div','tabs-in'),foot=mk('div','tab-next'),nb=mk('button','btn line');
 bar.setAttribute('aria-label','이 페이지의 내용');nb.type='button';let cur=0;
 const show=i=>{cur=i;ts.forEach(e=>e.classList.toggle('on',e.dataset.tab===names[i]));par.forEach(s=>s.classList.toggle('off',!s.querySelector('.on')));
  $$('button',in_).forEach((b,j)=>{if(j===i)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});const b=in_.children[i];in_.scrollTo({left:b.offsetLeft-(in_.clientWidth-b.offsetWidth)/2});
  foot.hidden=i===names.length-1;nb.textContent='다음: '+(names[i+1]||'')};
 const go=i=>{const d=i>cur?1:-1;if(i!==cur&&ph.matches)push({tab:i,qd:0},location.pathname+location.search);show(i);if(ph.matches&&!still.matches)ts.forEach(e=>e.classList.contains('on')&&e.animate([{opacity:.25,transform:`translateX(${d*26}px)`},{opacity:1,transform:'none'}],{duration:210,easing:'cubic-bezier(.2,.7,.3,1)'}));setS({tab:i});if(ph.matches){const h=$('header.top').offsetHeight;scrollTo({top:top.offsetTop-h+1,behavior:still.matches||top.getBoundingClientRect().top<h?'instant':'smooth'})}};
 names.forEach((n,i)=>{const b=mk('button','',n);b.type='button';b.onclick=()=>go(i);in_.append(b)});nb.onclick=()=>{go(cur+1);in_.children[cur].focus({preventScroll:true})};
 bar.append(in_);foot.append(nb);first.before(top,bar);if(names.length<5)bar.classList.add('few');swipe(d=>{const i=cur+d;if(i>=0&&i<names.length)go(i)});ts[ts.length-1].closest('section').after(foot);document.body.classList.add('tabbed');
 const byHash=()=>{let e=null;try{e=location.hash.length>1&&document.getElementById(decodeURIComponent(location.hash.slice(1)))}catch{}const s=e&&e.closest('[data-tab]');if(!s)return false;show(names.indexOf(s.dataset.tab));if(ph.matches)requestAnimationFrame(()=>e.scrollIntoView({block:'start'}));return true};
 if(ST().tab!=null||!byHash())show(Math.min(names.length-1,Math.max(0,ST().tab||0)));setS({tab:cur});subs.push((s,f)=>{if(f){byHash();setS({tab:cur})}else if(s.tab!=null&&s.tab!==cur)show(s.tab)})}

// 본인부담금 계산 (보건복지부 2026년 기준)
const c=$('#calc');
if(c){const won=v=>v.toLocaleString('ko-KR')+'원';
 const run=()=>{const p=+c.elements.price.value,r=+c.elements.rate.value;$('#per').textContent=won(p*r/100);$('#tot').textContent=won(p*r/100*8);$('#gov').textContent=won(p*8*(100-r)/100)};
 c.oninput=run;run()}

// 마음 점검: 답은 저장하거나 보내지 않음. 결과(이름, 점수)는 신청 단추를 누를 때만 이 탭에 잠시 두고, 신청서에서 본인이 체크해야 전송됨
const F4=['전혀 아니다','여러 날 동안','일주일 이상','거의 매일'],D4=['거의 드물게 (1일 이하)','때로 (1~2일)','상당히 (3~4일)','대부분 (5~7일)'],YN=['예','아니요'];
const M5=['전혀 없다','한 달에 1번 미만','한 달에 한 번','일주일에 한 번','거의 매일'],Y3=[['없었다',0],['있지만 지난 1년간에는 없었다',2],['지난 1년간 있었다',4]];
const T={
phq:{n:'우울 (PHQ-9)',lead:'지난 2주 동안 아래 문제로 얼마나 자주 불편을 겪으셨나요?',src:'PHQ-9 (Kroenke, Spitzer, Williams, 2001) 한국어판',max:27,s:'voucher',a:F4,q:['일 또는 여가 활동을 하는 데 흥미나 즐거움을 느끼지 못함','기분이 가라앉거나, 우울하거나, 희망이 없음','잠이 들거나 계속 잠을 자는 것이 어려움, 또는 잠을 너무 많이 잠','피곤하다고 느끼거나 기운이 거의 없음','입맛이 없거나 과식을 함','자신을 부정적으로 봄, 또는 자신이 실패자라고 느끼거나 자신 또는 가족을 실망시킴','신문을 읽거나 텔레비전을 보는 것과 같은 일에 집중하는 것이 어려움','다른 사람들이 알아챌 정도로 너무 느리게 움직이거나 말을 함, 또는 너무 안절부절못해서 평소보다 많이 돌아다님','자신이 죽는 것이 더 낫다고 생각하거나 어떤 식으로든 자신을 해칠 것이라고 생각함'],
 b:[[4,0,'우울 증상이 거의 없는 편입니다.'],[9,1,'가벼운 우울 증상이 있을 수 있습니다.'],[14,2,'중간 정도의 우울 증상이 의심됩니다.'],[19,3,'다소 심한 우울 증상이 의심됩니다.'],[27,3,'심한 우울 증상이 의심됩니다.']]},
cesd:{n:'우울 (CES-D)',lead:'오늘을 포함해 지난 일주일 동안 느끼고 행동한 것과 가장 가까운 답을 골라 주세요.',src:'통합적 한국판 CES-D (Radloff, 1977. 전겸구, 최상진, 양병창, 2001)',max:60,s:'voucher',a:D4,rev:[16,17,18,19],
 q:['평소에는 아무렇지도 않던 일들이 귀찮게 느껴졌다.','먹고 싶지 않았다. 입맛이 없었다.','가족이나 친구가 도와주더라도 울적한 기분을 떨쳐버릴 수 없었다.','무슨 일을 하든 정신을 집중하기가 힘들었다.','우울했다.','하는 일마다 힘들게 느껴졌다.','내 인생은 실패작이라는 생각이 들었다.','두려움을 느꼈다.','잠을 설쳤다. 잠을 잘 이루지 못했다.','평소보다 말을 적게 했다. 말수가 줄었다.','세상에 홀로 있는 듯한 외로움을 느꼈다.','사람들이 나에게 차갑게 대하는 것 같았다.','갑자기 울음이 나왔다.','슬픔을 느꼈다.','사람들이 나를 싫어하는 것 같았다.','도무지 무엇을 시작할 기운이 나지 않았다.','다른 사람들만큼 능력이 있다고 느꼈다.','미래에 대하여 희망적으로 느꼈다.','행복했다.','생활이 즐거웠다.'],
 b:[[15,0,'우울 증상이 적은 편입니다.'],[20,1,'우울 증상을 살펴볼 필요가 있는 점수입니다.'],[24,2,'우울 증상이 의심되는 점수입니다.'],[60,3,'전문가와 상담이 필요한 우울 증상이 의심됩니다.']]},
gds:{n:'어르신 우울 (GDS-15)',lead:'요즘 자신의 상태와 가까운 답을 골라 주세요. 만 65세 이상 어르신께 맞는 점검입니다.',src:'단축형 노인우울척도 (Sheikh, Yesavage, 1986. 한국어 문항: 허준수, 유수현, 2002)',max:15,s:'voucher',a:YN,yn:1,rev:[0,4,6,10,12],
 q:['현재의 생활에 대체적으로 만족하십니까?','요즘 들어 활동량이나 의욕이 많이 떨어지셨습니까?','자신이 헛되이 살고 있다고 느끼십니까?','생활이 지루하게 느껴질 때가 많습니까?','평소에 기분은 상쾌한 편이십니까?','자신에게 불길한 일이 닥칠 것 같아 불안하십니까?','대체로 마음이 즐거운 편이십니까?','절망적이라는 느낌이 자주 드십니까?','바깥에 나가기가 싫고 집에만 있고 싶습니까?','비슷한 나이의 다른 노인들보다 기억력이 더 나쁘다고 느끼십니까?','현재 살아 있다는 것이 즐겁게 생각되십니까?','지금의 내 자신이 아무 쓸모없는 사람이라고 느끼십니까?','기력이 좋은 편이십니까?','지금 자신의 처지가 아무런 희망도 없다고 느끼십니까?','자신이 다른 사람들의 처지보다 더 못하다고 생각하십니까?'],
 b:[[5,0,'우울 증상이 적은 편입니다.'],[7,1,'가벼운 우울 증상이 있을 수 있습니다.'],[15,3,'전문가와 상담이 필요한 우울 증상이 의심됩니다.']]},
gad:{n:'불안 (GAD-7)',lead:'지난 2주 동안 아래 문제로 얼마나 자주 불편을 겪으셨나요?',src:'GAD-7 (Spitzer, Kroenke, Williams, Löwe, 2006) 한국어판',max:21,s:'voucher',a:F4,q:['초조하거나 불안하거나 조마조마하게 느낌','걱정하는 것을 멈추거나 조절할 수가 없음','여러 가지 것들에 대해 걱정을 너무 많이 함','편하게 있기가 어려움','너무 안절부절못해서 가만히 있기가 힘듦','쉽게 짜증이 나거나 쉽게 성을 내게 됨','마치 끔찍한 일이 생길 것처럼 두렵게 느낌'],
 b:[[4,0,'불안 증상이 거의 없는 편입니다.'],[9,1,'가벼운 불안 증상이 있을 수 있습니다.'],[14,2,'중간 정도의 불안 증상이 의심됩니다.'],[21,3,'심한 불안 증상이 의심됩니다.']]},
audit:{n:'음주 (AUDIT-K)',lead:'지난 1년 동안의 음주 습관을 떠올리며 답해 주세요.',src:'세계보건기구(WHO) 승인 공개 도구 AUDIT (Saunders 외, 1993). 한국어판: 이병욱 외, 2000',max:40,s:'any',
 q:['술을 얼마나 자주 마십니까?','평소 술을 마시는 날 몇 잔 정도나 마십니까?','한 번 술을 마실 때 소주 1병 또는 맥주 4병 이상의 음주는 얼마나 자주 하십니까?','지난 1년간 술을 한 번 마시기 시작하면 멈출 수 없다는 것을 안 때가 얼마나 자주 있었습니까?','지난 1년간 평소 같으면 할 수 있었던 일을 음주 때문에 실패한 적이 얼마나 자주 있었습니까?','지난 1년간 술을 마신 다음 날 아침에 일을 나가기 위해 해장술이 필요했던 적이 얼마나 자주 있었습니까?','지난 1년간 음주 후에 죄책감이 들거나 후회를 한 적이 얼마나 자주 있었습니까?','지난 1년간 음주 때문에 전날 밤에 있었던 일이 기억나지 않았던 적이 얼마나 자주 있었습니까?','음주로 인해 자신이나 다른 사람이 다친 적이 있었습니까?','친척이나 친구, 또는 의사가 당신이 술 마시는 것을 걱정하거나 술 끊기를 권유한 적이 있습니까?'],
 o:[['전혀 안 마신다','월 1회 이하','월 2~4회','주 2~3회','주 4회 이상'],['1~2잔','3~4잔','5~6잔','7~9잔','10잔 이상'],M5,M5,M5,M5,M5,M5,Y3,Y3],
 b:[[7,0,'음주 문제의 위험이 낮은 편입니다.'],[15,1,'건강을 해칠 수 있는 위험 음주가 의심됩니다.'],[19,2,'이미 문제가 생기고 있는 해로운 음주가 의심됩니다.'],[40,3,'알코올 의존이 의심되어 전문가의 평가가 필요합니다.']]}};
const f=$('#check');
if(f){let k='phq',last=null,at=0,tap=0,tm=0;
 // 휴대폰: 한 문항씩 보여 주고, 손으로 고르면 다음 문항으로
 const qs=()=>$$('.q',f),near=(i,d)=>{const n=T[k].q.length;do i+=d;while(i>=0&&i<n&&skip(i));return i},
  turn=i=>{clearTimeout(tm);at=i;qs().forEach((q,j)=>q.classList.toggle('cur',j===i));$('#qp').disabled=near(i,-1)<0;$('#qn').disabled=near(i,1)>=T[k].q.length;const end=$('#qn').disabled||qs().every((q,j)=>skip(j)||$(`[name=q${j}]:checked`,f));f.classList.toggle('end',end)},
  move=d=>{const i=near(at,d);if(i<0||i>=T[k].q.length)return;if(d<0&&ST().qd>0){clearTimeout(tm);history.back();return}if(d>0&&ph.matches)push({at:i,qd:(ST().qd||0)+1});else setS({at:i});turn(i);const y=$('.prog',f).getBoundingClientRect().top;if(ph.matches&&(y<120||y>innerHeight*.5))scrollTo({top:scrollY+y-140,behavior:'instant'})};
 const pts=(t,i,j)=>t.o?(Array.isArray(t.o[i][j])?t.o[i][j][1]:j):t.yn?((t.rev.includes(i)?j===1:j===0)?1:0):t.rev&&t.rev.includes(i)?3-j:j;
 const skip=i=>k==='audit'&&i>0&&i<8&&$('[name=q0]:checked',f)?.dataset.j==='0';
 const draw=()=>{const t=T[k];$$('.kinfo').forEach(x=>x.hidden=x.dataset.k!==k);$('#lead').textContent=t.lead;$('#src').textContent='출처: '+t.src;
  $('#qs').innerHTML=t.q.map((q,i)=>`<fieldset class="q"><legend>${i+1}. ${q}</legend><div class="seg">${(t.o?t.o[i]:t.a).map((a,j)=>`<label><input type="radio" name="q${i}" data-j="${j}" value="${pts(t,i,j)}"><span>${Array.isArray(a)?a[0]:a}</span></label>`).join('')}</div></fieldset>`).join('');
  $('#res').hidden=true;$('#cerr').textContent='';prog();turn(0)};
 const prog=()=>{const n=T[k].q.length;let d=0;T[k].q.forEach((_,i)=>{const h=skip(i);$$('.q',f)[i].hidden=h;if(h||$(`[name=q${i}]:checked`,f))d++});$('#prog').textContent=`${n}문항 중 ${d}개 답함`;$('#bar').style.width=d/n*100+'%'};
 $$('[name=kind]').forEach(r=>r.onchange=()=>{push({k:r.value,at:0,qd:0,res:0});k=r.value;draw()});
 $('#qs').addEventListener('pointerdown',()=>{tap=Date.now()});$('#qs').onchange=()=>{$('#res').hidden=true;if(ST().res)setS({res:0});$('#cerr').textContent='';prog();turn(at);if(ph.matches&&Date.now()-tap<800){clearTimeout(tm);tm=setTimeout(()=>move(1),260)}};
 $('#qp').onclick=()=>move(-1);$('#qn').onclick=()=>move(1);
 const want=ST().k||location.hash.slice(1);if(Object.hasOwn(T,want))k=want;$(`[name=kind][value=${k}]`).checked=true;
 draw();setS({k,at:0,qd:0,res:0});
 subs.push((s,fr)=>{if(fr){const w=location.hash.slice(1);if(Object.hasOwn(T,w)&&w!==k){k=w;$(`[name=kind][value=${k}]`).checked=true;draw();setS({k,at:0,qd:0,res:0})}return}clearTimeout(tm);if(s.k&&s.k!==k){k=s.k;$(`[name=kind][value=${k}]`).checked=true;draw()}let i=Math.min(s.at||0,T[k].q.length-1);if(skip(i))i=near(i,-1);turn(i);$('#res').hidden=!(s.res&&last&&last.n===T[k].n)});
 $('#go').onclick=()=>{try{sessionStorage.setItem('chk',JSON.stringify(last))}catch{}};
 f.onsubmit=e=>{e.preventDefault();const t=T[k],v=t.q.map((_,i)=>skip(i)?0:$(`[name=q${i}]:checked`,f)),x=v.indexOf(null);
  if(x>=0){$('#cerr').textContent=`${x+1}번 문항에 답해 주세요.`;setS({at:x});turn(x);$(`[name=q${x}]`,f).focus();return}
  $('#cerr').textContent='';const s=v.reduce((a,i)=>a+(i?+i.value:0),0),[,lv,msg]=t.b.find(z=>s<=z[0]);
  last={n:t.n,s,max:t.max};$('#rname').textContent=t.n;$('#score').textContent=`${s}점 / ${t.max}점`;$('#mean').textContent=msg;$('#rbar').style.width=s/t.max*100+'%';
  const al=k==='audit';
  $('#next').textContent=al?['지금의 음주 습관을 잘 지켜 주세요. 여성과 65세 이상은 더 적은 양에도 영향을 받을 수 있습니다.','지금 줄이면 문제를 막을 수 있습니다. 술을 마시게 되는 이유를 상담에서 함께 찾아볼 수 있습니다.','혼자 줄이기 어렵다면 도움을 받으실 때입니다. 센터나 아래 전문기관에 연락해 주세요.','전주시중독관리통합지원센터나 정신건강의학과에 먼저 연락해 주세요. 오래 많이 드셨다면 갑자기 끊을 때 몸이 떨리거나 경련이 올 수 있으니 의료진과 함께 줄이시는 것이 안전합니다.'][lv]
   :['점수가 낮아도 힘든 마음이 이어진다면 상담을 받아 보실 수 있습니다.','힘든 상태가 2주 넘게 이어지거나 일상이 버겁다면 상담을 권합니다.','전문가와 이야기해 보시기를 권합니다. 정부가 비용을 지원하는 심리상담을 이용하실 수 있는지 센터가 함께 확인해 드립니다.','혼자 견디지 마시고 전문가의 도움을 받으시기를 권합니다. 센터에 연락하시면 상담과 진료 가운데 필요한 도움을 함께 찾겠습니다.'][lv];
  $('#adc').hidden=!(al&&lv>0);const self=k==='phq'&&+v[8].value>0;$('#risk').hidden=!(self||lv===3);$('#risk1').textContent=self?'스스로를 해치고 싶은 생각이 있다고 답하셨습니다. 혼자 견디지 마시고 지금':'죽고 싶거나 스스로를 해치고 싶은 생각이 든다면 지금';
  $('#go').href='apply.html?s='+t.s;if(!ST().res)push({res:1});const r=$('#res');r.hidden=false;r.focus({preventScroll:true});r.scrollIntoView({block:'start'})}}

// 신청서
const MAIL='https://script.google.com/macros/s/AKfycbwP2LYtGCuPUcDLyoEi5oI-OOk1Btr_kKmny4Rctxo0AUZZ0afmf75OXxfLvLkN413G/exec';
const a=$('form#apply');
if(a){const want=new URLSearchParams(location.search).get('s');if(want){const i=$(`[name=service][data-k="${CSS.escape(want)}"]`,a);if(i)i.checked=true}
 let ck=null;try{ck=JSON.parse(sessionStorage.getItem('chk'))}catch{}
 if(ck&&ck.n){$('#chk-box').hidden=false;$('#chk-text').textContent=`${ck.n} ${ck.s}점 / ${ck.max}점`}
 const bad=(el,msg)=>{const e=$('#e-'+el);e.textContent=msg;const i=$(`[name=${el}]`,a);i.setAttribute('aria-invalid',!!msg);return msg?i:null};
 setS({done:0});subs.push(s=>{const k=$('#done');if(!$('#ok').hidden)return;if(!s.done&&!k.hidden){k.hidden=true;a.hidden=false;$('#name').focus({preventScroll:true})}else if(s.done&&$('#msg').textContent){a.hidden=true;k.hidden=false}});
 a.onsubmit=async e=>{e.preventDefault();const d=new FormData(a),ph=(d.get('phone')||'').replace(/\D/g,'');
  const errs=[bad('name',d.get('name').trim()?'':'성함을 입력해 주세요.'),bad('phone',/^0\d{8,10}$/.test(ph)?'':'연락받으실 전화번호를 확인해 주세요.'),bad('region',d.get('region')?'':'거주 지역을 선택해 주세요.'),bad('service',d.get('service')?'':'관심 있는 서비스를 선택해 주세요.'),bad('agree1',d.get('agree1')?'':'동의하셔야 접수할 수 있습니다.')].filter(Boolean);
  if(errs.length){errs[0].focus();return}
  if(d.get('_gotcha'))return;
  // 동의하면 구글 Apps Script(MAIL)로 센터 메일에 바로 보내고, 아니거나 실패하면 문자나 메일로 직접 보냄
  const t=['[청향 상담 신청]','성함: '+d.get('name').trim(),'연락처: '+ph.replace(/^(02|\d{3})(\d+)(\d{4})$/,'$1-$2-$3'),'신청하는 분: '+d.get('who'),'거주 지역: '+d.get('region'),'관심 서비스: '+d.get('service'),'연락 희망 시간: '+d.get('time')];
  if(d.get('memo').trim())t.push('남기신 말씀: '+d.get('memo').trim());if(ck&&d.get('share'))t.push(`마음 점검: ${ck.n} ${ck.s}점 / ${ck.max}점 (본인 동의)`);t.push('개인정보 수집과 이용에 동의함');
  const x=t.join('\n'),ios=/iPhone|iPad|Macintosh/.test(navigator.userAgent),k=$('#done');
  $('#msg').textContent=x;$('#sms').href='sms:01056253156'+(ios?'&':'?')+'body='+encodeURIComponent(x);$('#eml').href='mailto:kdw4203@naver.com?subject='+encodeURIComponent('[청향] 상담 신청')+'&body='+encodeURIComponent(x.replace(/\n/g,'\r\n'));$('#cpd').textContent='';
  $('#cp').onclick=async()=>{try{await navigator.clipboard.writeText(x);$('#cpd').textContent='복사했습니다. 문자나 메일에 붙여 넣어 보내 주세요.'}catch{getSelection().selectAllChildren($('#msg'));$('#cpd').textContent='위 내용을 길게 눌러 복사해 주세요.'}};
  $('#back').onclick=()=>history.back();
  let fail=false;
  if(d.get('agree2')){const b=$('button[type=submit]',a);if(b.disabled)return;b.disabled=true;b.textContent='보내는 중입니다';
   let ok=false;try{const r=await fetch(MAIL,{method:'POST',body:JSON.stringify({text:x}),signal:AbortSignal.timeout(20000)});ok=(await r.json()).ok===true}catch{}
   b.disabled=false;b.textContent='상담 신청하기';
   if(ok){try{sessionStorage.removeItem('chk')}catch{}const o=$('#ok');a.hidden=true;o.hidden=false;o.focus({preventScroll:true});o.scrollIntoView({block:'start'});return}fail=true}
  $('#why').textContent=(fail?'메일이 제대로 전달됐는지 확인하지 못했습니다. ':'아직 접수되지 않았습니다. ')+'아래 단추를 누르면 신청 내용이 적힌 문자나 메일이 열립니다. 거기서 「보내기」를 누르시면 센터로 전달됩니다.';
  try{sessionStorage.removeItem('chk')}catch{}push({done:1});a.hidden=true;k.hidden=false;k.focus({preventScroll:true});k.scrollIntoView({block:'start'})}}

// 마음 정보 게시판: 분류, 찾기, 페이지 넘기기
const bd=$('#board');
if(bd){const it=$$('.posts li',bd),q=$('#bq'),pg=$('.pager',bd),PER=8;let n=1;
 const draw=()=>{const c=$('[name=cat]:checked',bd).value,k=q.value.replace(/\s/g,'').toLowerCase(),hit=it.filter(l=>(c==='전체'||l.dataset.c===c)&&(!k||l.textContent.replace(/\s/g,'').toLowerCase().includes(k))),last=Math.max(1,Math.ceil(hit.length/PER));n=Math.min(n,last);
  it.forEach(l=>{const i=hit.indexOf(l);l.hidden=i<(n-1)*PER||i>=n*PER});$('#bn').textContent=hit.length?`글 ${hit.length}개, ${n} / ${last}쪽`:'찾는 글이 없습니다. 다른 낱말로 찾아보세요.';
  pg.replaceChildren(...(last>1?[...Array(last)].map((_,i)=>{const b=document.createElement('button');b.type='button';b.textContent=i+1;b.setAttribute('aria-label',i+1+'쪽');if(i+1===n)b.setAttribute('aria-current','page');b.onclick=()=>{if(i+1!==n)push({pg:i+1});n=i+1;draw();bd.scrollIntoView();$('[aria-current]',pg).focus({preventScroll:true})};return b}):[]))};
 const cat=v=>{$$('[name=cat]',bd).forEach(r=>r.checked=r.value===v);$$('.cat-info',bd).forEach(x=>x.hidden=x.dataset.c!==v)},C0=$('[name=cat]:checked',bd).value;
 const fd=finder(q,()=>{n=1;setS({pg:1});draw()}),back=s=>{if(fd({q:s.q}))return;cat(s.cat||C0);n=s.pg||1;draw()};
 $$('[name=cat]',bd).forEach(r=>r.onchange=()=>{push({cat:r.value,pg:1});n=1;cat(r.value);draw()});{const s=ST();q.value='';cat(s.cat||C0);if(s.q)q.value=s.q;n=s.pg||1;draw()}subs.push((s,f)=>f||back(s))}

// 마음 쉼터
const bg=$('#bgo');
if(bg){let t,run=false;const br=$('#br'),bt=$('#bt'),stop=m=>{clearTimeout(t);run=false;br.className='breath';bt.textContent=m;bg.textContent='다시 하기'};
 bg.onclick=()=>{if(run)return stop('편할 때 다시 시작해 주세요');run=true;bg.textContent='멈추기';br.className='breath';let i=0;const step=()=>{if(i===12)return stop('수고하셨습니다');const on=i%2===0;br.className='breath '+(on?'in':'outb');bt.textContent=on?'천천히 들이쉬세요':'길게 내쉬세요';i++;t=setTimeout(step,on?4000:6000)};bt.textContent='편하게 앉아 주세요';t=setTimeout(step,1500)};
 const W=['오늘 하루도 버텨 낸 것만으로 충분합니다.','천천히 가도 괜찮습니다.','힘들다고 말하는 것은 약한 것이 아닙니다.','지금의 마음이 언제까지나 이대로는 아닙니다.','쉬는 것도 오늘 해야 할 일입니다.','도움을 받아도 되는 사람입니다, 당신은.'];let w=0;$('#wgo').onclick=()=>{$('#word').textContent=W[w=(w+1)%W.length]}}

// 휴대폰에서 글 표를 카드 모양으로
const stack=r=>$$('table:not(.ws)',r).forEach(t=>{const h=$$('thead tr',t);if(h.length!==1||$('.n',t))return;const n=$$('th',h[0]).map(x=>x.textContent);if(n.length<3)return;t.classList.add('stack');$$('tbody tr',t).forEach(r=>[...r.children].forEach((c,j)=>{if(j)c.dataset.l=n[j]}))});stack(document);

// 활동지: 인쇄와 링크 보내기
const sp=$('#sprint');if(sp){sp.onclick=()=>print();$('#sshare').onclick=async()=>{const u=location.href.split('#')[0],m=$('#smg');try{if(navigator.share)await navigator.share({title:document.title,url:u});else{await navigator.clipboard.writeText(u);m.textContent='주소를 복사했습니다.'}}catch(e){if(e.name!=='AbortError')m.textContent='주소창의 주소를 복사해 주세요.'}}}

// 앱 설치 (보안 주소에서만 됨)
const HOME='https://chunghyang.pages.dev/',plain=location.protocol==='http:'&&!/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
if('serviceWorker' in navigator&&location.protocol!=='file:'&&!plain)navigator.serviceWorker.register('sw.js').catch(()=>{});
// 카카오톡 같은 앱 안의 화면에서는 설치 창이 뜨지 않으므로 크롬이나 삼성 인터넷으로 넘김
const ib=$('#inst'),ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1,droid=/Android/.test(ua),kakao=/KAKAOTALK/i.test(ua),inapp=kakao||/NAVER\(inapp|Instagram|FBAN|FBAV|Line\/|DaumApps|; wv\)/i.test(ua),sam=/SamsungBrowser/.test(ua)&&!inapp,isapp=matchMedia('(display-mode:standalone)').matches||navigator.standalone===true;let ask=null;
const APP=HOME+'app.html',hop=p=>{location.href=`intent://chunghyang.pages.dev/app.html#Intent;scheme=https;action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;package=${p};S.browser_fallback_url=${encodeURIComponent(APP+'?no='+(p.includes('chrome')?'chrome':'samsung'))};end`},out1=()=>{location.href='kakaotalk://web/openExternal?url='+encodeURIComponent(APP)};
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;if(ib){ib.hidden=false;$('#instmsg').textContent='설치할 준비가 됐습니다. 단추를 눌러 주세요.'}});
const put=async()=>{if(!ask)return false;const a=ask;ask=null;a.prompt();const r=await a.userChoice.catch(()=>null);return r?r.outcome:'?'};
if(ib){const im=$('#instmsg'),box=$('#instb'),no=new URLSearchParams(location.search).get('no'),add=(t,f)=>{const b=document.createElement('button');b.type='button';b.className='btn line';b.textContent=t;b.onclick=f;box.append(b)};
 addEventListener('appinstalled',()=>{box.hidden=true;im.textContent='설치했습니다. 홈 화면에서 청향을 찾아보세요.'});
 if(isapp){box.hidden=true;im.textContent='이미 앱으로 보고 계십니다.'}
 else if(plain){im.textContent='누르면 설치할 수 있는 보안 주소로 옮겨 갑니다.';ib.onclick=()=>location.href=APP}
 else if(inapp&&droid){ib.textContent='크롬으로 설치하기';ib.onclick=()=>hop('com.android.chrome');add('삼성 인터넷으로 설치하기',()=>hop('com.sec.android.app.sbrowser'));im.textContent=no?`이 휴대폰에서 ${no==='chrome'?'크롬':'삼성 인터넷'}을 찾지 못했습니다. 다른 단추를 눌러 주세요.`:'쓰시는 브라우저를 고르면 그 화면으로 넘어갑니다. 넘어간 뒤 「앱 설치하기」를 한 번 더 눌러 주세요.'}
 else if(inapp&&ios){if(kakao){ib.textContent='사파리로 열기';ib.onclick=out1;im.textContent='기본 브라우저로 넘어간 뒤 공유 단추를 누르고 「홈 화면에 추가」를 골라 주세요.'}else{ib.hidden=true;im.textContent='메뉴에서 사파리로 연 뒤 공유 단추를 누르고 「홈 화면에 추가」를 골라 주세요.'}}
 else{if(ios){ib.hidden=true;im.textContent='공유 단추를 누른 뒤 「홈 화면에 추가」를 골라 주세요.'}
  if(sam)add('크롬으로 설치하기',()=>hop('com.android.chrome'));
  ib.onclick=async()=>{const r=await put();if(r==='dismissed')im.textContent='원하실 때 다시 눌러 주세요.';else if(r===false)im.textContent=sam?'설치 창이 바로 뜨지 않으면 주소창 옆 설치 그림을 누르거나, 아래 메뉴에서 「현재 페이지 추가」와 「홈 화면」을 차례로 골라 주세요.':droid?'설치 창이 바로 뜨지 않으면 오른쪽 위 점 세 개를 누르고 「홈 화면에 추가」를 골라 주세요. 이미 설치했다면 홈 화면을 확인해 주세요.':'이 브라우저에서는 단추로 설치할 수 없습니다. 아래 방법을 따라 해 주세요.'}}}
// 첫 화면과 직원 로그인 화면에 설치 안내 한 줄 (닫으면 30일 동안 안 보임)
if(!ib&&!isapp&&(ios||droid)&&(document.body.classList.contains('home')||$('#vault'))){const K='inst-off',t=+(()=>{try{return localStorage.getItem(K)}catch{return 0}})()||0;if(Date.now()-t>2592e6){const d=document.createElement('div');d.className='inbar';d.innerHTML='<img src="assets/icon.png" width="34" height="34" alt=""><p><b>청향 앱</b><span>홈 화면에서 바로 열기</span></p><a class="btn" href="app.html">설치</a><button type="button" aria-label="설치 안내 닫기">×</button>';$('header.top').after(d);
 $('a',d).onclick=async e=>{if(ask&&!inapp){e.preventDefault();if(await put()==='accepted')d.remove()}};$('button',d).onclick=()=>{d.remove();try{localStorage.setItem(K,Date.now())}catch{}}}}

// 직원 화면: 매뉴얼은 잠긴 채로 올라와 있고, 비밀번호가 맞을 때만 이 브라우저 안에서 풀림.
// 서류 제출과 센터장 화면은 구글 앱스 스크립트(DROP)가 비밀번호를 확인함. 보안 주소(https)에서만 씀
const vt=$('#vault'),DROP='https://script.google.com/macros/s/AKfycbzUba8SVzF3JrFNfoylYR7kme4Ta_1XVhlsvxn7ocyfZIBMZkn9tHIlpFckCCVkm44y/exec';
if(vt&&plain)location.replace(HOME+'staff.html'+location.hash);
else if(vt){
 const TK='stafftoken',tok=v=>{try{if(v===undefined)return JSON.parse(sessionStorage.getItem(TK));v?sessionStorage.setItem(TK,JSON.stringify(v)):sessionStorage.removeItem(TK)}catch{return null}};
 const api=async o=>{if(!DROP)return{ok:false,e:'off'};try{const r=await fetch(DROP,{method:'POST',body:JSON.stringify(o),signal:AbortSignal.timeout(o.a==='up'||o.a==='get'?180000:30000)});return await r.json()}catch{return{ok:false,e:'net'}}};
 const WHY={off:'제출함을 준비하고 있습니다.',net:'인터넷 연결이 고르지 않습니다. 잠시 뒤 다시 해 주세요.',login:'로그인한 지 오래되었습니다. 로그아웃한 뒤 다시 로그인해 주세요.',wait:'여러 번 틀려 잠시 잠겼습니다. 15분 뒤에 다시 해 주세요.',pw:'비밀번호가 맞지 않습니다. 다시 확인해 주세요.',ext:'보낼 수 없는 파일 종류입니다.',size:'파일이 10MB보다 큽니다.',form:'빈칸을 채워 주세요.',many:'오늘 보낼 수 있는 수를 넘었습니다. 센터장에게 알려 주세요.'},why=r=>WHY[r.e]||'처리하지 못했습니다. 다시 해 주세요.';
 const el=(t,p={},...k)=>{const e=document.createElement(t);Object.assign(e,p);e.append(...k);return e},mb=n=>n>1048576?(n/1048576).toFixed(1)+'MB':Math.max(1,Math.round(n/1024))+'KB',ym=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;
 const KIND=['서비스제공 기록지','개별관리 일지','초기상담·회원등록카드','계약·제공계획·동의서','GAF·BPRS 검사','사례회의 자료','직원교육 자료','변경·종결 서류','본인부담금 영수증','기타'],OKX=['hwp','hwpx','xls','xlsx','doc','docx','pdf','jpg','jpeg','png','heic'];
 // 직원: 서류 보내기
 const sender=box=>{const f=el('form',{className:'box subf',noValidate:true});f.innerHTML=`<h3>서류 보내기</h3><div class="f"><label class="t" for="swho">작성자 이름</label><input type="text" id="swho" maxlength="20" autocomplete="name"></div><div class="f"><label class="t" for="skind">서류 종류</label><select id="skind"><option value="">골라 주세요</option>${KIND.map(k=>`<option>${k}</option>`).join('')}</select></div><div class="f"><label class="t" for="smon">해당하는 달</label><input type="month" id="smon"></div><div class="f"><label class="t" for="sfile">파일 (한 번에 5개, 하나에 10MB까지)</label><input type="file" id="sfile" multiple accept="${OKX.map(x=>'.'+x).join(',')}"></div><div class="f"><label class="t" for="smemo">센터장에게 남길 말 (선택)</label><input type="text" id="smemo" maxlength="200" placeholder="이용자 이름은 적지 마세요"></div><button class="btn" type="submit">센터로 보내기</button><p id="smsg" role="status"></p>`;box.append(f);
  $('#smon',f).value=ym();const msg=$('#smsg',f),bt=$('button',f);if(!DROP)msg.textContent=WHY.off;else if(!tok())msg.textContent='제출함에 연결하지 못했습니다. 로그아웃한 뒤 다시 로그인해 주세요.';
  let busy=false;addEventListener('beforeunload',e=>{if(busy)e.preventDefault()});
  f.onsubmit=async e=>{e.preventDefault();if(busy)return;const who=$('#swho',f).value.trim(),kind=$('#skind',f).value,mon=$('#smon',f).value,inp=$('#sfile',f),fs=[...inp.files];
   const no=(m,i)=>{msg.className='err';msg.textContent=m;if(i)$(i,f).focus()};if(!who)return no('작성자 이름을 적어 주세요.','#swho');if(!kind)return no('서류 종류를 골라 주세요.','#skind');if(!/^20\d\d-\d\d$/.test(mon))return no('해당하는 달을 2026-12처럼 넣어 주세요.','#smon');if(!fs.length)return no('파일을 골라 주세요.','#sfile');if(fs.length>5)return no('한 번에 5개까지 보낼 수 있습니다.','#sfile');
   for(const x of fs){if(!OKX.includes(x.name.split('.').pop().toLowerCase()))return no(`「${x.name}」은 보낼 수 없는 종류입니다.`,'#sfile');if(x.size>10485760)return no(`「${x.name}」이 10MB보다 큽니다.`,'#sfile');if(!x.size)return no(`「${x.name}」은 빈 파일입니다.`,'#sfile')}
   busy=true;bt.disabled=true;msg.className='';const t=tok(),done=[];let bad='';
   for(const [i,x] of fs.entries()){msg.textContent=`보내는 중입니다 (${i+1}/${fs.length}). 화면을 닫지 마세요.`;let data;try{data=await new Promise((y,n)=>{const r=new FileReader();r.onload=()=>y(r.result.split(',')[1]);r.onerror=n;r.readAsDataURL(x)})}catch{bad='파일을 읽지 못했습니다. 다시 골라 주세요.';break}
    const r=await api({a:'up',t:t&&t.t,who,kind,mon,name:x.name.normalize('NFC'),memo:$('#smemo',f).value.trim(),data});if(!r.ok){bad=why(r);break}done.push(x.name)}
   busy=false;bt.disabled=false;inp.value='';if(bad)return no((done.length?`${done.length}개는 보냈습니다(${done.join(', ')}). 나머지는 보내지 못했습니다. `:'')+bad);$('#smemo',f).value='';msg.className='okmsg';msg.textContent=`보냈습니다: ${done.join(', ')}`}};
 // 센터장: 받은 서류
 // 센터장 자료실: 화면을 열 때 한 번 목록을 받음. 파일은 구글 드라이브에 있고 센터장 로그인으로만 받음
 const arch=box=>{let on=0;const t=()=>(tok()||{}).t,ms=el('p',{className:'small',role:'status'}),q=el('input',{type:'search',id:'arq',placeholder:'예: 사례회의, 2025',autocomplete:'off'}),L=el('div');box.replaceChildren(el('div',{className:'f arf'},el('label',{className:'t',htmlFor:'arq',textContent:'서류 찾기'}),q),ms,L);let F=[];
  const row=x=>{const st=el('small',{role:'status'}),b=el('button',{type:'button',className:'btn',textContent:'받기'}),n=x.name.replace(/\.\w+$/,'').replace(/^\d\d /,'');b.setAttribute('aria-label',n+' 받기');
   b.onclick=async()=>{b.disabled=true;st.textContent='받는 중입니다. 사진이 많은 파일은 조금 걸립니다.';const r=await api({a:'get',t:t(),id:x.id});b.disabled=false;if(!r.ok){st.textContent=why(r);return}const u=URL.createObjectURL(new Blob([b64(r.data)],{type:'application/octet-stream'})),a=el('a',{href:u,download:r.name});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4);st.textContent='받았습니다.'};
   return el('li',{},el('span',{},el('strong',{textContent:n}),el('small',{textContent:'한글 파일, '+mb(x.size||0)}),st),el('div',{},b))};
  const draw=()=>{const w=q.value.trim().split(/\s+/).filter(Boolean),r=F.filter(x=>w.every(k=>(x.g+' '+x.name).includes(k)));L.replaceChildren(...[...new Set(r.map(x=>x.g))].map(g=>{const a=r.filter(x=>x.g===g),d=el('details',{open:w.length>0});d.append(el('summary',{textContent:g.replace(/^\d\d /,'')+' '},el('small',{textContent:a.length+'개'})),el('div',{},el('ul',{className:'fml'},...a.map(row))));return d}));ms.textContent=w.length?(r.length?r.length+'개를 찾았습니다.':'찾는 서류가 없습니다. 낱말을 줄여 보세요.'):'모두 '+F.length+'개입니다. 묶음 이름을 누르면 펼쳐집니다.'};
  const load=async()=>{if(on)return;on=1;ms.textContent='불러오는 중입니다';const r=await api({a:'alist',t:t()});if(!r.ok){on=0;ms.replaceChildren(why(r)+' ',el('button',{type:'button',className:'btn line',textContent:'다시 불러오기',onclick:load}));return}F=r.f.sort((a,b)=>a.g.localeCompare(b.g,'ko')||a.name.localeCompare(b.name,'ko',{numeric:true}));draw()};
  q.oninput=()=>{if(F.length)draw()};new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting))load()}).observe(box)};
 const boss=box=>{box.innerHTML='<div class="mu box"><h3>받은 서류</h3><div class="bf"><label>달 <select id="bmon"><option value="">모두</option></select></label><label>보기 <select id="bseen"><option value="">모두</option><option value="0">아직 안 본 것</option><option value="1">확인한 것</option></select></label><button type="button" class="btn line" id="bre">새로 고침</button></div><p id="bmsg" role="status"></p><ul class="drop" id="bl"></ul></div>';
  const ms=$('#bmsg',box),L=$('#bl',box),mo=$('#bmon',box),se=$('#bseen',box);let F=[];const t=()=>(tok()||{}).t;
  const draw=()=>{const r=F.filter(x=>(!mo.value||x.mon===mo.value)&&(!se.value||x.seen===(se.value==='1')));L.replaceChildren(...r.map(row));ms.textContent=F.length?`${r.length}건 (아직 안 본 것 ${F.filter(x=>!x.seen).length}건)`:'아직 받은 서류가 없습니다.'};
  const row=x=>{const st=el('p',{className:'small'}),op=el('button',{type:'button',className:'btn',textContent:'파일 받기'}),sn=el('button',{type:'button',className:'btn line',textContent:x.seen?'확인 취소':'확인함'}),dl=el('button',{type:'button',className:'btn line',textContent:'지우기'}),run=async(b,o,ok)=>{b.disabled=true;st.textContent='처리하는 중입니다';const r=await api({...o,t:t(),id:x.id});b.disabled=false;st.textContent=r.ok?'':why(r);if(r.ok)ok(r)};
   op.onclick=()=>run(op,{a:'get'},r=>{const u=URL.createObjectURL(new Blob([b64(r.data)],{type:'application/octet-stream'})),a=el('a',{href:u,download:r.name});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4);st.textContent='받았습니다. 다 본 뒤 컴퓨터에 남은 파일도 지워 주세요.'});
   sn.onclick=()=>run(sn,{a:'seen',v:!x.seen},()=>{x.seen=!x.seen;draw()});
   dl.onclick=()=>{if(confirm(`「${x.name}」을 지울까요? 구글 드라이브 휴지통으로 옮겨지고 30일 뒤 완전히 없어집니다.`))run(dl,{a:'del'},()=>{F=F.filter(y=>y!==x);draw()})};
   return el('li',{className:x.seen?'seen':''},el('div',{},el('b',{textContent:`${x.mon||''} ${x.kind||''}`}),el('span',{textContent:`${x.who||''} 보냄, ${new Date(x.at).toLocaleString('ko-KR',{dateStyle:'medium',timeStyle:'short'})}`}),el('span',{textContent:`${x.name||'이름 없음'} (${mb(x.size||0)})`}),...(x.memo?[el('span',{textContent:'남긴 말: '+x.memo})]:[])),el('div',{className:'dbtn'},op,sn,dl),st)};
  const load=async()=>{ms.textContent='불러오는 중입니다';const r=await api({a:'list',t:t()});if(!r.ok){ms.textContent=why(r);return}F=r.f;const v=mo.value;mo.replaceChildren(new Option('모두',''),...[...new Set(F.map(x=>x.mon))].sort().reverse().map(m=>new Option(m,m)));mo.value=[...mo.options].some(o=>o.value===v)?v:'';draw()};
  mo.onchange=se.onchange=draw;$('#bre',box).onclick=load;load()};

 const K=new Uint32Array(64),H0=new Uint32Array(8);{const frac=x=>(x-Math.floor(x))*2**32;let n=2,i=0;while(i<64){let pr=true;for(let d=2;d*d<=n;d++)if(n%d===0){pr=false;break}if(pr){if(i<8)H0[i]=frac(Math.sqrt(n));K[i++]=frac(Math.cbrt(n))}n++}}
 const W=new Uint32Array(64),comp=(h,b,o)=>{for(let i=0;i<16;i++)W[i]=b[o+i*4]<<24|b[o+i*4+1]<<16|b[o+i*4+2]<<8|b[o+i*4+3];
  for(let i=16;i<64;i++){const x=W[i-15],y=W[i-2];W[i]=W[i-16]+((x>>>7|x<<25)^(x>>>18|x<<14)^x>>>3)+W[i-7]+((y>>>17|y<<15)^(y>>>19|y<<13)^y>>>10)|0}
  let a=h[0],c=h[1],d=h[2],e=h[3],f=h[4],g=h[5],m=h[6],n=h[7];
  for(let i=0;i<64;i++){const t1=n+((f>>>6|f<<26)^(f>>>11|f<<21)^(f>>>25|f<<7))+(f&g^~f&m)+K[i]+W[i]|0,t2=((a>>>2|a<<30)^(a>>>13|a<<19)^(a>>>22|a<<10))+(a&c^a&d^c&d)|0;n=m;m=g;g=f;f=e+t1|0;e=d;d=c;c=a;a=t1+t2|0}
  h[0]+=a;h[1]+=c;h[2]+=d;h[3]+=e;h[4]+=f;h[5]+=g;h[6]+=m;h[7]+=n};
 const fin=(st,msg,pre)=>{const h=st.slice(),l=msg.length,z=new Uint8Array(l+9+63&~63);z.set(msg);z[l]=128;const v=new DataView(z.buffer),bits=(l+pre)*8;v.setUint32(z.length-8,Math.floor(bits/2**32));v.setUint32(z.length-4,bits>>>0);for(let i=0;i<z.length;i+=64)comp(h,z,i);const o=new Uint8Array(32),q=new DataView(o.buffer);h.forEach((x,i)=>q.setUint32(i*4,x));return o};
 const hmac=key=>{if(key.length>64)key=fin(H0,key,0);const mk=x=>{const b=new Uint8Array(64).fill(x);key.forEach((v,i)=>b[i]^=v);const h=H0.slice();comp(h,b,0);return h},I=mk(54),O=mk(92);return m=>fin(O,fin(I,m,64),64)};
 const enc=s=>new TextEncoder().encode(s),cat=(...a)=>{const o=new Uint8Array(a.reduce((n,x)=>n+x.length,0));let i=0;a.forEach(x=>{o.set(x,i);i+=x.length});return o},b64=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0));
 const kdf=async(pw,salt,n)=>{const f=hmac(enc(pw));let u=f(cat(salt,Uint8Array.of(0,0,0,1)));const r=u.slice();for(let i=1;i<n;i++){u=f(u);for(let j=0;j<32;j++)r[j]^=u[j];if(i%8000===0)await new Promise(z=>setTimeout(z))}return r};
 const part=e=>{const raw=b64(e.textContent.trim());return{salt:raw.subarray(0,16),iv:raw.subarray(16,32),mac:raw.subarray(32,64),ct:raw.subarray(64)}},V1=part(vt),{salt}=V1,v2=$('#vault2'),V2=v2&&part(v2);
 const open=(k,{salt,iv,mac,ct}=V1)=>{const f=hmac(k),t=hmac(f(enc('mac')))(cat(salt,iv,ct));let bad=0;for(let i=0;i<32;i++)bad|=t[i]^mac[i];if(bad)return null;const s=hmac(f(enc('enc'))),o=new Uint8Array(ct.length),c=new Uint8Array(20);c.set(iv);const v=new DataView(c.buffer);for(let i=0;i<o.length;i+=32){v.setUint32(16,i/32);const x=s(c);for(let j=0;j<32&&i+j<o.length;j++)o[i+j]=ct[i+j]^x[j]}return new TextDecoder().decode(o)};
 const SK='staffkey',store=(f,d)=>{try{return f()}catch{return d}},out=()=>{const t=tok();if(t&&DROP)navigator.sendBeacon(DROP,JSON.stringify({a:'out',t:t.t}));tok(null);store(()=>sessionStorage.removeItem(SK));$('#main').replaceChildren();const k=ST().n||0;let d=false;leave=()=>{if(d)return;d=true;location.replace(location.pathname)};if(k){history.go(-k);setTimeout(leave,600)}else leave()};
 const enter=html=>{$('#gate').remove();vt.remove();if(v2)v2.remove();const box=document.createElement('div');box.innerHTML=html;$('#main').append(box);document.body.classList.add('manual');document.title='직원 업무 매뉴얼 | 청향심리상담센터';stack(box);
  const tk=tok(),isB=!!(tk&&tk.role==='boss');if(isB){const d=el('section',{className:'mp',id:'m-boss',tabIndex:-1});d.dataset.g='센터장';d.dataset.t='받은 서류';d.innerHTML='<h2>받은 서류</h2><p class="lead">직원이 보낸 서류입니다. 센터장 비밀번호로 들어왔을 때만 보입니다.</p><div></div>';$('#kb',box).prepend(d);boss(d.lastChild);
   // 센터장만 보는 장: 열쇠는 서버가 센터장 로그인 때만 줌
   const h2=tk.bk&&V2&&store(()=>open(hmac(enc(tk.bk))(cat(V2.salt,Uint8Array.of(0,0,0,1))),V2),null);if(h2)d.insertAdjacentHTML('afterend',h2);const z=$('#arc',box);if(z)arch(z);$('.man-top h1',box).textContent='센터장 화면'}sender($('#sub',box));
  const S=$$('.mp',box),nav=$('.man-nav',box),pick=$('#pick'),w=$('#find'),kb=$('#kb'),nb=$('#mnext');let cur=0;
  // 서식별 작성법: 목차에는 넣지 않고 목록(윗장)의 단추로 엶
  const sub=i=>S[i]?.dataset.up,par=i=>sub(i)?S.findIndex(s=>s.id===S[i].dataset.up):i,step=(i,d)=>{do i+=d;while(sub(i));return i},goUp=()=>{if(ST().from)history.back();else show(par(cur),true)};
  const gs=[...new Set(S.map(s=>s.dataset.g))];gs.forEach(g=>{const h=document.createElement('p');h.textContent=g;const u=document.createElement('ul');S.forEach((s,i)=>{if(s.dataset.g!==g||s.dataset.up)return;const l=document.createElement('li'),a=document.createElement('a');a.href='#'+s.id;a.textContent=s.dataset.t;a.dataset.i=i;l.append(a);u.append(l)});nav.append(h,u)});
  // 휴대폰 목차: 아래에서 올라오는 창. 열면 한 걸음이라 뒤로 가기로 닫힘
  const toc=el('dialog',{className:'toc'}),tb=el('div',{className:'toc-b'}),chip=el('div',{className:'toc-g'}),x=el('button',{type:'button',className:'toc-x',textContent:'닫기'});toc.setAttribute('aria-label','매뉴얼 목차');
  gs.forEach((g,k)=>{const sec=el('section',{},el('h3',{textContent:g})),grid=el('div',{});if(g==='급할 때')sec.className='hot';S.forEach((s,i)=>{if(s.dataset.g!==g||s.dataset.up)return;const b=el('button',{type:'button',textContent:s.dataset.t});b.dataset.i=i;b.onclick=()=>{if(i===cur&&!w.value)return shut();show(i,true);toc.close()};grid.append(b)});sec.append(grid);tb.append(sec);
   chip.append(el('button',{type:'button',textContent:g,onclick:()=>tb.scrollTo({top:k?sec.offsetTop-tb.offsetTop:0,behavior:still.matches?'instant':'smooth'})}))});
  toc.append(el('div',{className:'toc-h'},el('b',{textContent:'목차'}),x),chip,tb);box.append(toc);
  const shut=()=>{if(ST().toc)history.back();else toc.close()},tocUI=o=>{if(o===toc.open)return;if(!o)return toc.close();$$('.toc-b button',toc).forEach(b=>+b.dataset.i===par(cur)?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));toc.showModal();x.focus({preventScroll:true});const c=$('.toc-b [aria-current]',toc);chip.scrollLeft=0;tb.scrollTop=c?Math.max(0,c.offsetTop-tb.offsetTop-tb.clientHeight/2):0},openToc=()=>{push({toc:1});tocUI(true)};
  x.onclick=shut;toc.onclick=e=>{if(e.target===toc)shut()};toc.onclose=()=>{if(ST().toc)history.back()};pick.onclick=openToc;ph.addEventListener('change',()=>toc.open&&shut());
  // 서식 내려받기: 잠근 묶음을 한 번 받아 두고 누른 것만 풀어서 줌
  let fbin;box.addEventListener('click',async e=>{const t=e.target.closest('[data-fm]');if(!t||t.disabled)return;const m=$('.fms',t.closest('.mp')),k=$('#fmk',box).dataset,[a,n]=t.dataset.fm.split(',').map(Number),old=t.textContent;t.disabled=true;t.textContent='받는 중';
   try{fbin=fbin||await fetch('assets/forms.bin?v='+k.v).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()});const c=new Uint8Array(fbin,a,n),key=await crypto.subtle.importKey('raw',Uint8Array.from(k.k.match(/../g),x=>parseInt(x,16)),'AES-GCM',false,['decrypt']),d=await crypto.subtle.decrypt({name:'AES-GCM',iv:c.slice(0,12)},key,c.slice(12)),u=URL.createObjectURL(new Blob([d],{type:t.dataset.n.endsWith('.xlsx')?'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet':'application/x-hwp'})),l=el('a',{href:u,download:t.dataset.n});document.body.append(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4);t.textContent='받았습니다';m.textContent=t.dataset.n+' 파일을 받았습니다.'}
   catch{fbin=null;t.textContent='다시 받기';m.textContent='파일을 받지 못했습니다. 인터넷 연결을 확인하고 다시 눌러 주세요.';t.disabled=false;return}
   setTimeout(()=>{t.textContent=old;t.disabled=false},1800)});
  // 지침·법령 찾기: 그 장을 처음 열 때 찾기 도구와 법 조문을 불러옴
  const lawOpen=async h=>{if(h.lawSync)return h.lawSync();if(h.dataset.ld)return;h.dataset.ld=1;const l=$('#lwl',h);l.textContent='자료를 불러오고 있습니다.';try{const [j]=await Promise.all([fetch('assets/law.json').then(r=>{if(!r.ok)throw 0;return r.json()}),window.LAW||new Promise((o,x)=>document.head.append(el('script',{src:'assets/law.js',onload:o,onerror:x})))]);window.LAW(h,{ST,setS,push,subs,el,ph,still,laws:j});const y=ST().y;if(y&&h.classList.contains('on'))scrollTo({top:y,behavior:'instant'})}catch(e){delete h.dataset.ld;l.replaceChildren('자료를 불러오지 못했습니다. 인터넷 연결을 확인해 주세요. ',el('button',{type:'button',className:'btn line',textContent:'다시 불러오기',onclick:()=>lawOpen(h)}))}};
  const show=(i,mv,rec=mv)=>{if(rec&&(i!==cur||w.value))push({q:'',f:null,lq:'',lb:0,ld:null,lt:'',ls:''},'#'+S[i].id);cur=i;if(w.value){w.value='';search()}S.forEach((s,j)=>s.classList.toggle('on',j===i));if(S[i].id==='m-law')lawOpen(S[i]);$$('a',nav).forEach(a=>+a.dataset.i===par(i)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));$('span',pick).textContent=S[i].dataset.t;$$('.quick button',box).forEach(b=>b.dataset.id===S[i].id?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));{const x=step(i,1);nb.hidden=!sub(i)&&!S[x];nb.textContent=sub(i)?'서식 목록으로':'다음 장: '+(S[x]?.dataset.t||'')}if(mv){const y=kb.getBoundingClientRect().top+scrollY-(ph.matches?$('header.top').offsetHeight+$('.pick',box).offsetHeight:100);if(scrollY>y||ph.matches)scrollTo({top:y,behavior:'instant'});if(ph.matches&&!still.matches)S[i].animate([{opacity:.3},{opacity:1}],{duration:180});S[i].focus({preventScroll:true})}};
  const search=()=>{const k=w.value.trim().toLowerCase().split(/\s+/).filter(Boolean);kb.classList.toggle('finding',!!k.length);let n=0;S.forEach(s=>{const t=s.dataset.t.replace(/\s/g,'').toLowerCase();let c=0;$$('.mu',s).forEach(e=>{const x=e.textContent.replace(/\s/g,'').toLowerCase(),hit=!k.length||k.some(a=>x.includes(a))&&k.every(a=>x.includes(a)||t.includes(a));e.hidden=!hit;if(hit)c++});s.hidden=!!k.length&&!c;n+=c});$('#found').textContent=!k.length?'':n?`${n}개 항목을 찾았습니다.`:'찾는 내용이 없습니다. 다른 낱말로 찾아보세요.'};
  // 휴대폰: 항목 제목만 모아 보여 주고 누르면 펼침 (한 번에 하나)
  const lay=S.map(s=>{const U=$$('.mu',s).filter(e=>e.matches('div')&&$('h3',e)&&$('h3',e).parentElement===e);U.forEach(e=>{const h=$('h3',e),b=document.createElement('button');b.type='button';b.className='fb';b.append(...h.childNodes);h.append(b);e.classList.add('fold');b.onclick=()=>{if(!ph.matches)return;const o=!e.classList.contains('open');setS({f:o?U.indexOf(e):-1});if(o)$$('.mu',s).forEach(x=>x!==e&&(x.matches('details')?x.open=false:fold(x,false)));fold(e,o);if(o)near(e)}});$$('details.mu',s).forEach(d=>$('summary',d).addEventListener('click',()=>{if(ph.matches&&!d.open){$$('.mu',s).forEach(x=>x!==d&&(x.matches('details')?x.open=false:fold(x,false)));requestAnimationFrame(()=>near(d))}}));return U});
  function fold(e,o){if(!e.classList.contains('fold'))return;e.classList.toggle('open',o);$('.fb',e)?.setAttribute('aria-expanded',!!o)}
  function near(e){const y=e.getBoundingClientRect().top,h=$('header.top').offsetHeight+$('.pick',box).offsetHeight+6;if(y<h||y>innerHeight*.45)scrollTo({top:scrollY+y-h,behavior:still.matches?'instant':'smooth'})}
  const lay2=()=>lay.forEach(U=>U.forEach((e,i)=>{$('.fb',e).disabled=!ph.matches;fold(e,i===0)}));lay2();ph.addEventListener('change',lay2);
  const mb=document.createElement('div');mb.className='quick';mb.setAttribute('role','navigation');mb.setAttribute('aria-label','직원 빠른 메뉴');const go2=id=>{const i=S.findIndex(s=>s.id===id);if(i>=0)show(i,true)};
  [['오늘 할 일','M5 12.5l4.500 4.500L19 7.500','m-today'],['50분','M12 7v5.500l3.500 2M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17z','m-p-how'],['위기 대응','M12 4 3.500 19.500h17zM12 10v4.500M12 17.200v.1','m-risk'],['서류 제출','M12 15V4.500M8 8l4-4 4 4M5 14v5.500h14V14','m-send'],['목차','M5 7h14M5 12h14M5 17h9','']].forEach(([t,d,id])=>{const a=document.createElement('button');a.type='button';a.innerHTML=`<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg><span>${t}</span>`;a.dataset.id=id;a.onclick=()=>{if(id)go2(id);else openToc()};mb.append(a)});
  $('.man',box).append(mb);swipe(d=>{if(S[cur].lawMove&&S[cur].classList.contains('on')){S[cur].lawMove(d);return}if(w.value)return;if(sub(cur)){if(d<0)goUp();return}const x=step(cur,d);if(S[x])show(x,true)});
  const fd=finder(w,search);nav.onclick=e=>{const a=e.target.closest('a');if(a&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){e.preventDefault();show(+a.dataset.i,true)}};nb.onclick=()=>sub(cur)?goUp():show(step(cur,1),true);$$('[data-up]',kb).forEach(b=>{if(b.matches('button'))b.onclick=goUp});$('#mprint').onclick=()=>{const d=$$('details:not([open])',S[cur]);d.forEach(x=>x.open=true);print();d.forEach(x=>x.open=false)};kb.addEventListener('click',e=>{const t=e.target.closest('[data-pp]');if(!t)return;const p=t.closest('.pst'),B=document.body,end=()=>{p.classList.remove('pon');B.classList.remove('pone')};p.classList.add('pon');B.classList.add('pone');addEventListener('afterprint',end,{once:true});print()});$('#out').onclick=out;
  const byHash=()=>{const i=S.findIndex(s=>'#'+s.id===location.hash);return i<0&&/^#m-f(m|-)/.test(location.hash)?S.findIndex(s=>s.id==='m-forms'):i};{const s=ST();show(Math.max(0,byHash()));if(s.q){w.value=s.q;search()}if(ph.matches&&s.f!=null)lay[cur].forEach((e,i)=>fold(e,i===s.f))}
  subs.push((s,fr)=>{const i=byHash();tocUI(!!s.toc);if(fr){if(i>=0){setS({q:'',f:null,from:sub(i)&&!w.value&&par(i)===cur?1:0});requestAnimationFrame(()=>show(i,true,false))}return}if(fd(s))return;const j=Math.max(0,i);if(j!==cur){show(j,s.y==null,false);if(s.q){w.value=s.q;search()}}});
  $('#made').onchange=e=>{const [y,m,d]=e.target.value.split('-').map(Number);$('#until').textContent=y?new Date(y,m-1,d+119).toLocaleDateString('ko-KR',{year:'numeric',month:'long',day:'numeric',weekday:'short'}):'날짜를 골라 주세요'};
  // 점검 표시: 이 기기에만 저장, 기간이 바뀌면 비움
  const now=new Date(),mon=new Date(now);mon.setDate(now.getDate()-(now.getDay()+6)%7);const ds=d=>`${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`,per={d:ds(now),w:ds(mon),m:`${now.getFullYear()}-${now.getMonth()+1}`,h:`${now.getFullYear()}-${now.getMonth()<6?1:2}`,y:''+now.getFullYear(),x:'x'};
  $$('.ck',box).forEach(u=>{const key='ck-'+u.dataset.ck,p=per[u.dataset.p],I=$$('input',u);const v=store(()=>JSON.parse(localStorage.getItem(key)),null);if(v&&v.p===p)v.c.forEach(i=>{if(I[i])I[i].checked=true});u.onchange=()=>store(()=>localStorage.setItem(key,JSON.stringify({p,c:I.flatMap((x,i)=>x.checked?[i]:[])})))});
  // 30분 동안 쓰지 않으면 잠금
  let last=Date.now();['pointerdown','keydown','scroll'].forEach(e=>addEventListener(e,()=>last=Date.now(),{passive:true}));const idle=()=>{if(Date.now()-last>18e5)out()};setInterval(idle,2e4);document.addEventListener('visibilitychange',()=>document.hidden||idle())};
 const kept=store(()=>sessionStorage.getItem(SK),null);let html=null;if(kept)html=store(()=>open(b64(kept)),null);
 if(html)enter(html);
 else{const f=$('#login'),pw=$('#pw'),er=$('#perr'),bt=$('button[type=submit]',f),eye=$('#eye');
  eye.onclick=()=>{const s=pw.type==='password';pw.type=s?'text':'password';eye.textContent=s?'숨기기':'보기';eye.setAttribute('aria-pressed',s);pw.focus()};
  f.onsubmit=async e=>{e.preventDefault();if(bt.disabled)return;const v=pw.value.normalize('NFC').toLowerCase().replace(/[\s-]/g,'');er.textContent='';pw.removeAttribute('aria-invalid');const no=m=>{er.textContent=m;pw.setAttribute('aria-invalid','true');pw.focus();pw.select()};if(!v)return no('비밀번호를 넣어 주세요.');
   const role=f.elements.role.value,ends=()=>{bt.disabled=false;bt.textContent='로그인'};bt.disabled=true;bt.textContent='확인하는 중입니다';await new Promise(z=>setTimeout(z,30));let key=v,k,h;
   if(role==='boss'){const r=await api({a:'login',role,pw:v});if(!r.ok){ends();return no(r.e==='off'?'센터장 화면을 준비하고 있습니다.':why(r))}tok({t:r.t,role,bk:r.bk});key=r.key}
   k=await kdf(key,salt,+vt.dataset.n);h=open(k);
   if(!h){ends();tok(null);return no(role==='boss'?'센터장 비밀번호는 맞지만 매뉴얼을 열지 못했습니다. 홈페이지를 다시 올려야 합니다.':'비밀번호가 맞지 않습니다. 다시 확인해 주세요.')}
   if(role==='staff'){const r=await api({a:'login',role,pw:v});tok(r.ok?{t:r.t,role}:null)}ends();store(()=>sessionStorage.setItem(SK,btoa(String.fromCharCode(...k))));enter(h);scrollTo(0,0)}}}
})();

// 잔잔한 음악: 누를 때만 켜짐. 켜 둔 동안은 다른 화면으로 가도 이어짐
(()=>{const b=document.getElementById('bgm');if(!b)return;const K='bgm',get=()=>{try{return JSON.parse(sessionStorage.getItem(K))}catch(e){return null}},put=v=>{try{v?sessionStorage.setItem(K,JSON.stringify(v)):sessionStorage.removeItem(K)}catch(e){}};let a=null;const top=document.querySelector('.top .wrap');
// 글자를 가리지 않게 맨 위 메뉴 옆의 작은 스피커로 둠. 꺼짐 = X, 켜짐 = 소리 물결
b.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.500 9.5z" fill="currentColor"/><path class="w" d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11"/><path class="x" d="M16 9.500l5 5M21 9.500l-5 5"/></svg>';
if(top)top.insertBefore(b,top.querySelector('.menu'));
const ui=on=>{b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.setAttribute('aria-label','잔잔한 음악');b.title=on?'음악 끄기':'음악 켜기'};
const play=at=>{if(!a){a=new Audio('assets/rest.mp3');a.loop=true;a.volume=.6;a.ontimeupdate=()=>{if(!a.paused)put({t:a.currentTime})};a.onpause=()=>ui(false);a.onplay=()=>ui(true);if(at)a.currentTime=at}return a.play()};
b.onclick=()=>{if(a&&!a.paused){a.pause();put(null)}else play().catch(()=>{b.title='음악을 켜지 못했습니다'})};
ui(false);const k=get();if(k)play(k.t).catch(()=>{const go=e=>{removeEventListener('click',go,true);if(!b.contains(e.target)&&get())play(k.t).catch(()=>{})};addEventListener('click',go,true)});
addEventListener('pagehide',()=>{if(a&&!a.paused){const c=a.currentTime;a.onpause=null;a.pause();put({t:c})}});
document.addEventListener('visibilitychange',()=>{if(!a)return;if(document.hidden&&!a.paused){a.dataset.h=1;a.pause()}else if(!document.hidden&&a.dataset.h){delete a.dataset.h;a.play().catch(()=>{})}})})();
