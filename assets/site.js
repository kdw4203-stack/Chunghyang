(() => {
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const m=$('.menu'),n=$('nav');
m.onclick=()=>{const o=n.classList.toggle('open');m.setAttribute('aria-expanded',o);m.textContent=o?'닫기':'메뉴'};

// 휴대폰: 긴 페이지를 탭으로 나눔 (PC 화면은 style.css 에서 모두 보이게 함)
const ph=matchMedia('(max-width:820px)'),ts=$$('[data-tab]');
if(ts.length){const names=[...new Set(ts.map(e=>e.dataset.tab))],par=[...new Set(ts.map(e=>e.closest('section')).filter(s=>s&&!s.dataset.tab))],first=ts[0].closest('section'),
  mk=(t,c,x)=>{const e=document.createElement(t);e.className=c;if(x)e.textContent=x;return e},top=mk('div','tab-top'),bar=mk('nav','tabs'),in_=mk('div','tabs-in'),foot=mk('div','tab-next'),nb=mk('button','btn line');
 bar.setAttribute('aria-label','이 페이지의 내용');nb.type='button';let cur=0;
 const show=i=>{cur=i;ts.forEach(e=>e.classList.toggle('on',e.dataset.tab===names[i]));par.forEach(s=>s.classList.toggle('off',!s.querySelector('.on')));
  $$('button',in_).forEach((b,j)=>{if(j===i)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});const b=in_.children[i];in_.scrollTo({left:b.offsetLeft-(in_.clientWidth-b.offsetWidth)/2});
  foot.hidden=i===names.length-1;nb.textContent='다음: '+(names[i+1]||'')};
 const go=i=>{show(i);history.replaceState({...history.state,tab:i},'');if(ph.matches&&top.getBoundingClientRect().top<66)scrollTo({top:top.offsetTop-65,behavior:'instant'})};
 names.forEach((n,i)=>{const b=mk('button','',n);b.type='button';b.onclick=()=>go(i);in_.append(b)});nb.onclick=()=>{go(cur+1);in_.children[cur].focus({preventScroll:true})};
 bar.append(in_);foot.append(nb);first.before(top,bar);ts[ts.length-1].closest('section').after(foot);document.body.classList.add('tabbed');
 const byHash=()=>{let e=null;try{e=location.hash.length>1&&document.getElementById(decodeURIComponent(location.hash.slice(1)))}catch{}const s=e&&e.closest('[data-tab]');if(!s)return false;show(names.indexOf(s.dataset.tab));if(ph.matches)requestAnimationFrame(()=>e.scrollIntoView({block:'start'}));return true};
 if(!byHash())show(Math.min(names.length-1,Math.max(0,history.state?.tab||0)));addEventListener('hashchange',byHash)}

// 본인부담금 계산 (보건복지부 2026년 기준)
const c=$('#calc');
if(c){const won=v=>v.toLocaleString('ko-KR')+'원';
 const run=()=>{const p=+c.elements.price.value,r=+c.elements.rate.value;$('#per').textContent=won(p*r/100);$('#tot').textContent=won(p*r/100*8);$('#gov').textContent=won(p*8*(100-r)/100)};
 c.oninput=run;run()}

// 마음 점검: 답은 저장하거나 보내지 않음. 결과(이름, 점수)는 신청 단추를 누를 때만 이 탭에 잠시 두고, 신청서에서 본인이 체크해야 전송됨
const F4=['전혀 아니다','여러 날 동안','일주일 이상','거의 매일'],D4=['거의 드물게 (1일 이하)','때로 (1~2일)','상당히 (3~4일)','대부분 (5~7일)'],YN=['예','아니오'];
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
  move=d=>{const i=near(at,d);if(i<0||i>=T[k].q.length)return;turn(i);const y=$('.prog',f).getBoundingClientRect().top;if(ph.matches&&(y<120||y>innerHeight*.5))scrollTo({top:scrollY+y-140,behavior:'instant'})};
 const pts=(t,i,j)=>t.o?(Array.isArray(t.o[i][j])?t.o[i][j][1]:j):t.yn?((t.rev.includes(i)?j===1:j===0)?1:0):t.rev&&t.rev.includes(i)?3-j:j;
 const skip=i=>k==='audit'&&i>0&&i<8&&$('[name=q0]:checked',f)?.dataset.j==='0';
 const draw=()=>{const t=T[k];$$('.kinfo').forEach(x=>x.hidden=x.dataset.k!==k);$('#lead').textContent=t.lead;$('#src').textContent='출처: '+t.src;
  $('#qs').innerHTML=t.q.map((q,i)=>`<fieldset class="q"><legend>${i+1}. ${q}</legend><div class="seg">${(t.o?t.o[i]:t.a).map((a,j)=>`<label><input type="radio" name="q${i}" data-j="${j}" value="${pts(t,i,j)}"><span>${Array.isArray(a)?a[0]:a}</span></label>`).join('')}</div></fieldset>`).join('');
  $('#res').hidden=true;$('#cerr').textContent='';prog();turn(0)};
 const prog=()=>{const n=T[k].q.length;let d=0;T[k].q.forEach((_,i)=>{const h=skip(i);$$('.q',f)[i].hidden=h;if(h||$(`[name=q${i}]:checked`,f))d++});$('#prog').textContent=`${n}문항 중 ${d}개 답함`;$('#bar').style.width=d/n*100+'%'};
 $$('[name=kind]').forEach(r=>r.onchange=()=>{k=r.value;draw()});
 $('#qs').addEventListener('pointerdown',()=>{tap=Date.now()});$('#qs').onchange=()=>{$('#res').hidden=true;$('#cerr').textContent='';prog();turn(at);if(ph.matches&&Date.now()-tap<800){clearTimeout(tm);tm=setTimeout(()=>move(1),260)}};
 $('#qp').onclick=()=>move(-1);$('#qn').onclick=()=>move(1);
 const want=location.hash.slice(1);if(Object.hasOwn(T,want)){k=want;$(`[name=kind][value=${k}]`).checked=true}
 draw();
 $('#go').onclick=()=>{try{sessionStorage.setItem('chk',JSON.stringify(last))}catch{}};
 f.onsubmit=e=>{e.preventDefault();const t=T[k],v=t.q.map((_,i)=>skip(i)?0:$(`[name=q${i}]:checked`,f)),x=v.indexOf(null);
  if(x>=0){$('#cerr').textContent=`${x+1}번 문항에 답해 주세요.`;turn(x);$(`[name=q${x}]`,f).focus();return}
  $('#cerr').textContent='';const s=v.reduce((a,i)=>a+(i?+i.value:0),0),[,lv,msg]=t.b.find(z=>s<=z[0]);
  last={n:t.n,s,max:t.max};$('#rname').textContent=t.n;$('#score').textContent=`${s}점 / ${t.max}점`;$('#mean').textContent=msg;$('#rbar').style.width=s/t.max*100+'%';
  const al=k==='audit';
  $('#next').textContent=al?['지금의 음주 습관을 잘 지켜 주세요. 여성과 65세 이상은 더 적은 양에도 영향을 받을 수 있습니다.','지금 줄이면 문제를 막을 수 있습니다. 술을 마시게 되는 이유를 상담에서 함께 찾아볼 수 있습니다.','혼자 줄이기 어렵다면 도움을 받으실 때입니다. 센터나 아래 전문기관에 연락해 주세요.','전주시중독관리통합지원센터나 정신건강의학과에 먼저 연락해 주세요. 오래 많이 드셨다면 갑자기 끊을 때 몸이 떨리거나 경련이 올 수 있으니 의료진과 함께 줄이시는 것이 안전합니다.'][lv]
   :['점수가 낮아도 힘든 마음이 이어진다면 상담을 받아 보실 수 있습니다.','힘든 상태가 2주 넘게 이어지거나 일상이 버겁다면 상담을 권합니다.','전문가와 이야기해 보시기를 권합니다. 정부가 비용을 지원하는 심리상담을 이용하실 수 있는지 센터가 함께 확인해 드립니다.','혼자 견디지 마시고 전문가의 도움을 받으시기를 권합니다. 센터에 연락하시면 상담과 진료 가운데 필요한 도움을 함께 찾겠습니다.'][lv];
  $('#adc').hidden=!(al&&lv>0);$('#risk').hidden=!(k==='phq'&&+v[8].value>0);
  $('#go').href='apply.html?s='+t.s;const r=$('#res');r.hidden=false;r.focus({preventScroll:true});r.scrollIntoView({block:'start'})}}

// 신청서
const MAIL='https://script.google.com/macros/s/AKfycbwP2LYtGCuPUcDLyoEi5oI-OOk1Btr_kKmny4Rctxo0AUZZ0afmf75OXxfLvLkN413G/exec';
const a=$('#apply');
if(a){const want=new URLSearchParams(location.search).get('s');if(want){const i=$(`[name=service][data-k="${CSS.escape(want)}"]`,a);if(i)i.checked=true}
 let ck=null;try{ck=JSON.parse(sessionStorage.getItem('chk'))}catch{}
 if(ck&&ck.n){$('#chk-box').hidden=false;$('#chk-text').textContent=`${ck.n} ${ck.s}점 / ${ck.max}점`}
 const bad=(el,msg)=>{const e=$('#e-'+el);e.textContent=msg;const i=$(`[name=${el}]`,a);i.setAttribute('aria-invalid',!!msg);return msg?i:null};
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
  $('#back').onclick=()=>{k.hidden=true;a.hidden=false;$('#name').focus()};
  let fail=false;
  if(d.get('agree2')){const b=$('button[type=submit]',a);if(b.disabled)return;b.disabled=true;b.textContent='보내는 중입니다';
   let ok=false;try{const r=await fetch(MAIL,{method:'POST',body:JSON.stringify({text:x}),signal:AbortSignal.timeout(20000)});ok=(await r.json()).ok===true}catch{}
   b.disabled=false;b.textContent='상담 신청하기';
   if(ok){try{sessionStorage.removeItem('chk')}catch{}const o=$('#ok');a.hidden=true;o.hidden=false;o.focus({preventScroll:true});o.scrollIntoView({block:'start'});return}fail=true}
  $('#why').textContent=(fail?'메일이 제대로 전달됐는지 확인하지 못했습니다. ':'아직 접수되지 않았습니다. ')+'아래 단추를 누르면 신청 내용이 적힌 문자나 메일이 열립니다. 거기서 「보내기」를 누르시면 센터로 전달됩니다.';
  try{sessionStorage.removeItem('chk')}catch{}a.hidden=true;k.hidden=false;k.focus({preventScroll:true});k.scrollIntoView({block:'start'})}}

// 마음 정보 게시판: 분류, 찾기, 페이지 넘기기
const bd=$('#board');
if(bd){const it=$$('.posts li',bd),q=$('#bq'),pg=$('.pager',bd),PER=8;let n=1;
 const draw=()=>{const c=$('[name=cat]:checked',bd).value,k=q.value.replace(/\s/g,'').toLowerCase(),hit=it.filter(l=>(c==='전체'||l.dataset.c===c)&&(!k||l.textContent.replace(/\s/g,'').toLowerCase().includes(k))),last=Math.max(1,Math.ceil(hit.length/PER));n=Math.min(n,last);
  it.forEach(l=>{const i=hit.indexOf(l);l.hidden=i<(n-1)*PER||i>=n*PER});$('#bn').textContent=hit.length?`글 ${hit.length}개, ${n} / ${last}쪽`:'찾는 글이 없습니다. 다른 낱말로 찾아보세요.';
  pg.replaceChildren(...(last>1?[...Array(last)].map((_,i)=>{const b=document.createElement('button');b.type='button';b.textContent=i+1;b.setAttribute('aria-label',i+1+'쪽');if(i+1===n)b.setAttribute('aria-current','page');b.onclick=()=>{n=i+1;draw();bd.scrollIntoView();$('[aria-current]',pg).focus({preventScroll:true})};return b}):[]))};
 q.oninput=()=>{n=1;draw()};$$('[name=cat]',bd).forEach(r=>r.onchange=()=>{n=1;$$('.cat-info',bd).forEach(x=>x.hidden=x.dataset.c!==r.value);draw()});draw()}

// 마음 쉼터
const bg=$('#bgo');
if(bg){let t,run=false;const br=$('#br'),bt=$('#bt'),stop=m=>{clearTimeout(t);run=false;br.className='breath';bt.textContent=m;bg.textContent='다시 하기'};
 bg.onclick=()=>{if(run)return stop('편할 때 다시 시작해 주세요');run=true;bg.textContent='멈추기';br.className='breath';let i=0;const step=()=>{if(i===12)return stop('수고하셨습니다');const on=i%2===0;br.className='breath '+(on?'in':'outb');bt.textContent=on?'천천히 들이쉬세요':'길게 내쉬세요';i++;t=setTimeout(step,on?4000:6000)};bt.textContent='편하게 앉아 주세요';t=setTimeout(step,1500)};
 const W=['오늘 하루도 버텨 낸 것만으로 충분합니다.','천천히 가도 괜찮습니다.','힘들다고 말하는 것은 약한 것이 아닙니다.','지금의 마음이 언제까지나 이대로는 아닙니다.','쉬는 것도 오늘 해야 할 일입니다.','도움을 받아도 되는 사람입니다, 당신은.'];let w=0;$('#wgo').onclick=()=>{$('#word').textContent=W[w=(w+1)%W.length]}}

// 휴대폰에서 글 표를 카드 모양으로
const stack=r=>$$('table',r).forEach(t=>{const h=$$('thead tr',t);if(h.length!==1||$('.n',t))return;const n=$$('th',h[0]).map(x=>x.textContent);if(n.length<3)return;t.classList.add('stack');$$('tbody tr',t).forEach(r=>[...r.children].forEach((c,j)=>{if(j)c.dataset.l=n[j]}))});stack(document);

// 직원 화면: 매뉴얼은 잠긴 채로 올라와 있고, 비밀번호가 맞을 때만 이 브라우저 안에서 풀림. 비밀번호는 어디로도 보내지 않음
const vt=$('#vault');
if(vt){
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
 const raw=b64(vt.textContent.trim()),salt=raw.subarray(0,16),iv=raw.subarray(16,32),mac=raw.subarray(32,64),ct=raw.subarray(64);
 const open=k=>{const f=hmac(k),t=hmac(f(enc('mac')))(cat(salt,iv,ct));let bad=0;for(let i=0;i<32;i++)bad|=t[i]^mac[i];if(bad)return null;const s=hmac(f(enc('enc'))),o=new Uint8Array(ct.length),c=new Uint8Array(20);c.set(iv);const v=new DataView(c.buffer);for(let i=0;i<o.length;i+=32){v.setUint32(16,i/32);const x=s(c);for(let j=0;j<32&&i+j<o.length;j++)o[i+j]=ct[i+j]^x[j]}return new TextDecoder().decode(o)};
 const SK='staffkey',store=(f,d)=>{try{return f()}catch{return d}},out=()=>{store(()=>sessionStorage.removeItem(SK));location.replace(location.pathname)};
 const enter=html=>{$('#gate').remove();vt.remove();const box=document.createElement('div');box.innerHTML=html;$('#main').append(box);document.body.classList.add('manual');document.title='직원 업무 매뉴얼 | 청향심리상담센터';stack(box);
  const S=$$('.mp',box),nav=$('.man-nav',box),pick=$('#pick'),w=$('#find'),kb=$('#kb'),nb=$('#mnext');let cur=0;
  const gs=[...new Set(S.map(s=>s.dataset.g))];gs.forEach(g=>{const h=document.createElement('p');h.textContent=g;const u=document.createElement('ul'),og=document.createElement('optgroup');og.label=g;S.forEach((s,i)=>{if(s.dataset.g!==g)return;const l=document.createElement('li'),a=document.createElement('a');a.href='#'+s.id;a.textContent=s.dataset.t;a.dataset.i=i;l.append(a);u.append(l);const o=new Option(s.dataset.t,i);og.append(o)});nav.append(h,u);pick.append(og)});
  const show=(i,mv)=>{cur=i;if(w.value){w.value='';search()}S.forEach((s,j)=>s.classList.toggle('on',j===i));$$('a',nav).forEach(a=>+a.dataset.i===i?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));pick.value=i;nb.hidden=i===S.length-1;nb.textContent='다음 장: '+(S[i+1]?.dataset.t||'');if(mv){history.replaceState(null,'','#'+S[i].id);const y=kb.getBoundingClientRect().top+scrollY-(innerWidth>820?100:84);if(scrollY>y)scrollTo({top:y,behavior:'instant'});S[i].focus({preventScroll:true})}};
  const search=()=>{const k=w.value.trim().toLowerCase().split(/\s+/).filter(Boolean);kb.classList.toggle('finding',!!k.length);let n=0;S.forEach(s=>{const t=s.dataset.t.replace(/\s/g,'').toLowerCase();let c=0;$$('.mu',s).forEach(e=>{const x=e.textContent.replace(/\s/g,'').toLowerCase(),hit=!k.length||k.some(a=>x.includes(a))&&k.every(a=>x.includes(a)||t.includes(a));e.hidden=!hit;if(hit)c++});s.hidden=!c;n+=c});$('#found').textContent=!k.length?'':n?`${n}개 항목을 찾았습니다.`:'찾는 내용이 없습니다. 다른 낱말로 찾아보세요.'};
  w.oninput=search;nav.onclick=e=>{const a=e.target.closest('a');if(a){e.preventDefault();show(+a.dataset.i,true)}};pick.onchange=()=>show(+pick.value,true);nb.onclick=()=>show(cur+1,true);$('#mprint').onclick=()=>{const d=$$('details:not([open])',S[cur]);d.forEach(x=>x.open=true);print();d.forEach(x=>x.open=false)};$('#out').onclick=out;
  const byHash=()=>{const i=S.findIndex(s=>'#'+s.id===location.hash);return i<0?0:i};show(byHash());addEventListener('hashchange',()=>show(byHash(),true));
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
   bt.disabled=true;bt.textContent='확인하는 중입니다';await new Promise(z=>setTimeout(z,30));const k=await kdf(v,salt,+vt.dataset.n),h=open(k);bt.disabled=false;bt.textContent='로그인';
   if(!h)return no('비밀번호가 맞지 않습니다. 다시 확인해 주세요.');store(()=>sessionStorage.setItem(SK,btoa(String.fromCharCode(...k))));enter(h);scrollTo(0,0)}}}
})();

// 잔잔한 음악: 누를 때만 켜짐. 켜 둔 동안은 다른 화면으로 가도 이어짐
(()=>{const b=document.getElementById('bgm');if(!b)return;const K='bgm',get=()=>{try{return JSON.parse(sessionStorage.getItem(K))}catch(e){return null}},put=v=>{try{v?sessionStorage.setItem(K,JSON.stringify(v)):sessionStorage.removeItem(K)}catch(e){}};let a=null;const t=b.querySelector('span');
const ui=on=>{b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?'잔잔한 음악 끄기':'잔잔한 음악 켜기');t.textContent=on?'음악 끄기':'잔잔한 음악 듣기'};
const play=at=>{if(!a){a=new Audio('assets/rest.mp3');a.loop=true;a.volume=.6;a.ontimeupdate=()=>{if(!a.paused)put({t:a.currentTime})};a.onpause=()=>ui(false);a.onplay=()=>ui(true);if(at)a.currentTime=at}return a.play()};
b.onclick=()=>{if(a&&!a.paused){a.pause();put(null)}else play().catch(()=>{t.textContent='음악을 켜지 못했습니다'})};
const k=get();if(k)play(k.t).catch(()=>{const go=e=>{removeEventListener('click',go,true);if(!b.contains(e.target)&&get())play(k.t).catch(()=>{})};addEventListener('click',go,true)});
addEventListener('pagehide',()=>{if(a&&!a.paused){const c=a.currentTime;a.onpause=null;a.pause();put({t:c})}});
document.addEventListener('visibilitychange',()=>{if(!a)return;if(document.hidden&&!a.paused){a.dataset.h=1;a.pause()}else if(!document.hidden&&a.dataset.h){delete a.dataset.h;a.play().catch(()=>{})}})})();
