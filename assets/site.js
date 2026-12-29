(() => {
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const m=$('.menu'),n=$('nav');
m.onclick=()=>{const o=n.classList.toggle('open');m.setAttribute('aria-expanded',o);m.textContent=o?'닫기':'메뉴'};

// 본인부담금 계산 (보건복지부 2026년 기준)
const c=$('#calc');
if(c){const won=v=>v.toLocaleString('ko-KR')+'원';
 const run=()=>{const p=+c.elements.price.value,r=+c.elements.rate.value;$('#per').textContent=won(p*r/100);$('#tot').textContent=won(p*r/100*8);$('#gov').textContent=won(p*8*(100-r)/100)};
 c.oninput=run;run()}

// 자가 점검: 답은 어디에도 저장하거나 보내지 않음
const T={
phq:{q:['일 또는 여가 활동을 하는 데 흥미나 즐거움을 느끼지 못함','기분이 가라앉거나, 우울하거나, 희망이 없음','잠이 들거나 계속 잠을 자는 것이 어려움, 또는 잠을 너무 많이 잠','피곤하다고 느끼거나 기운이 거의 없음','입맛이 없거나 과식을 함','자신을 부정적으로 봄, 또는 자신이 실패자라고 느끼거나 자신 또는 가족을 실망시킴','신문을 읽거나 텔레비전을 보는 것과 같은 일에 집중하는 것이 어려움','다른 사람들이 알아챌 정도로 너무 느리게 움직이거나 말을 함, 또는 너무 안절부절못해서 평소보다 많이 돌아다님','자신이 죽는 것이 더 낫다고 생각하거나 어떤 식으로든 자신을 해칠 것이라고 생각함'],
 b:[[4,'우울 증상이 거의 없는 편입니다.'],[9,'가벼운 우울 증상이 있을 수 있습니다.'],[14,'중간 정도의 우울 증상이 의심됩니다.'],[19,'다소 심한 우울 증상이 의심됩니다.'],[27,'심한 우울 증상이 의심됩니다.']]},
gad:{q:['초조하거나 불안하거나 조마조마하게 느낌','걱정하는 것을 멈추거나 조절할 수가 없음','여러 가지 것들에 대해 걱정을 너무 많이 함','편하게 있기가 어려움','너무 안절부절못해서 가만히 있기가 힘듦','쉽게 짜증이 나거나 쉽게 성을 내게 됨','마치 끔찍한 일이 생길 것처럼 두렵게 느낌'],
 b:[[4,'불안 증상이 거의 없는 편입니다.'],[9,'가벼운 불안 증상이 있을 수 있습니다.'],[14,'중간 정도의 불안 증상이 의심됩니다.'],[21,'심한 불안 증상이 의심됩니다.']]}};
const f=$('#check');
if(f){let k='phq';const A=['전혀 아니다','여러 날 동안','일주일 이상','거의 매일'];
 const draw=()=>{$('#qs').innerHTML=T[k].q.map((q,i)=>`<fieldset class="q"><legend>${i+1}. ${q}</legend><div class="seg">${A.map((a,j)=>`<label><input type="radio" name="q${i}" value="${j}"><span>${a}</span></label>`).join('')}</div></fieldset>`).join('');$('#res').hidden=true;$('#cerr').textContent=''};
 $$('[name=kind]').forEach(r=>r.onchange=()=>{k=r.value;draw()});draw();
 f.onsubmit=e=>{e.preventDefault();const v=T[k].q.map((_,i)=>$(`[name=q${i}]:checked`,f)),x=v.indexOf(null);
  if(x>=0){$('#cerr').textContent=`${x+1}번 문항에 답해 주세요.`;$(`[name=q${x}]`,f).focus();return}
  $('#cerr').textContent='';const s=v.reduce((a,i)=>a+ +i.value,0),b=T[k].b;
  $('#score').textContent=`${s}점 / ${T[k].q.length*3}점`;$('#mean').textContent=b.find(z=>s<=z[0])[1];
  $('#next').textContent=s>=10?'전문가와 이야기해 보시기를 권합니다. 센터로 연락하시면 이용할 수 있는 서비스를 함께 찾아보겠습니다.':'점수가 낮아도 힘든 마음이 이어진다면 상담을 받아 보실 수 있습니다.';
  $('#risk').hidden=!(k==='phq'&&+v[8].value>0);const r=$('#res');r.hidden=false;r.focus();r.scrollIntoView({block:'center'})}}

// 신청서
const a=$('#apply');
if(a){const want=new URLSearchParams(location.search).get('s');if(want){const i=$(`[name=service][data-k="${CSS.escape(want)}"]`,a);if(i)i.checked=true}
 const bad=(el,msg)=>{const e=$('#e-'+el);e.textContent=msg;const i=$(`[name=${el}]`,a);i.setAttribute('aria-invalid',!!msg);return msg?i:null};
 a.onsubmit=async e=>{e.preventDefault();const d=new FormData(a),ph=(d.get('phone')||'').replace(/\D/g,'');
  const errs=[bad('name',d.get('name').trim()?'':'성함을 입력해 주세요.'),bad('phone',/^0\d{8,10}$/.test(ph)?'':'연락받으실 전화번호를 확인해 주세요.'),bad('region',d.get('region')?'':'거주 지역을 선택해 주세요.'),bad('service',d.get('service')?'':'관심 있는 서비스를 선택해 주세요.'),bad('agree1',d.get('agree1')?'':'동의하셔야 접수할 수 있습니다.'),bad('agree2',d.get('agree2')?'':'동의하셔야 접수할 수 있습니다.')].filter(Boolean);
  if(errs.length){errs[0].focus();return}
  if(d.get('_gotcha'))return;
  const b=$('button[type=submit]',a),o=$('#send-err');b.disabled=true;b.textContent='보내는 중입니다';o.hidden=true;
  try{const r=await fetch(a.action,{method:'POST',headers:{Accept:'application/json','Content-Type':'application/json'},body:JSON.stringify({subject:'[청향심리상담센터] 홈페이지 상담 신청','성함':d.get('name').trim(),'연락처':ph,'신청하는 분':d.get('who'),'거주 지역':d.get('region'),'관심 서비스':d.get('service'),'연락 희망 시간':d.get('time'),'남기신 말씀':d.get('memo').trim()||'없음','동의':'필수 항목 2개 모두 동의','접수 시각':new Date().toLocaleString('ko-KR')})});
   if(!r.ok)throw 0;a.hidden=true;const k=$('#done');k.hidden=false;k.focus();k.scrollIntoView({block:'center'})}
  catch{o.hidden=false;o.focus();b.disabled=false;b.textContent='상담 신청 보내기'}}}

// 직원 업무 안내: 찾기와 만료일
const w=$('#find');
if(w){const all=$$('#kb details');
 w.oninput=()=>{const k=w.value.replace(/\s/g,'').toLowerCase();let c=0;all.forEach(d=>{const hit=!k||(d.textContent+d.closest('.kb').querySelector('h2').textContent).replace(/\s/g,'').toLowerCase().includes(k);d.hidden=!hit;if(hit)c++});
  $$('.kb').forEach(g=>g.hidden=!g.querySelector('details:not([hidden])'));$('#found').textContent=!k?'':c?`${c}개 항목을 찾았습니다.`:'찾는 내용이 없습니다. 다른 낱말로 찾아보세요.'};
 $('#made').onchange=e=>{const [y,m,d]=e.target.value.split('-').map(Number);$('#until').textContent=y?new Date(y,m-1,d+119).toLocaleDateString('ko-KR',{year:'numeric',month:'long',day:'numeric',weekday:'short'}):'날짜를 골라 주세요'}}

// 휴대폰에서 글 표를 카드 모양으로
$$('table').forEach(t=>{const h=$$('thead tr',t);if(h.length!==1||$('.n',t))return;const n=$$('th',h[0]).map(x=>x.textContent);if(n.length<3)return;t.classList.add('stack');$$('tbody tr',t).forEach(r=>[...r.children].forEach((c,j)=>{if(j)c.dataset.l=n[j]}))});
})();
