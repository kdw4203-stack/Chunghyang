// 센터장 「지침·법령 찾기」. 매뉴얼에서 그 장을 열 때만 불러옴. 찾는 말은 밖으로 보내지 않고 이 화면 안에서만 견줌
window.LAW=(host,{ST,setS,push,subs,el,ph,still,laws})=>{
const $=(s,r=host)=>r.querySelector(s),$$=(s,r=host)=>[...r.querySelectorAll(s)],P=JSON.parse($('#lawdata').textContent);
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),nm=s=>s.normalize('NFC').toLowerCase().replace(/[\s·ㆍ,.()「」『』“”‘’'"\-~]/g,'');
const CH='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ',JO=' ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ',cho=s=>[...s].map(c=>{const i=c.charCodeAt(0)-44032;return i>=0&&i<11172?CH[i/588|0]:c}).join(''),
 jam=s=>[...s].flatMap(c=>{const i=c.charCodeAt(0)-44032;return i>=0&&i<11172?[CH[i/588|0],'v'+((i%588)/28|0),...(i%28?[JO[i%28]]:[])]:[c]}),rx=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
// 자료 하나로 합치기: 지침 요약(P.g)과 법 조문(laws)
const D=[],DOC={};P.d.forEach(([id,s,g,f,e,u])=>DOC[id]={id,s,g,f,e,u,n:0});laws.laws.forEach(l=>DOC[l.id]={id:l.id,s:l.s,g:l.g,f:l.f,e:'시행 '+l.e,r:l.r,u:'https://www.law.go.kr/법령/'+l.f.replace(/\s/g,''),law:1,n:0});
P.g.forEach(([d,c,p,t,b,k],i)=>D.push({id:'g'+i,d,c,no:p?p.replace(/, /g,'·')+'쪽':'',t,x:b.join('\n'),b,k,w:'',us:1}));
laws.laws.forEach(l=>l.a.forEach(a=>{const N=P.n[l.id+':'+a.n],[j,z]=a.n.split('의');if(/^삭제/.test(a.t||a.x))return;D.push({id:l.id+':'+a.n,d:l.id,c:a.c||'조문',no:`제${j}조${z?'의'+z:''}`,t:a.t||a.x.slice(0,24),x:a.x,w:N?N[0]:'',k:N?N[1]:'',us:N?1:0,law:1})}));
const by={};D.forEach((r,i)=>{r.i=i;by[r.id]=r;DOC[r.d].n++;r.T=nm(r.t);r.K=r.k.split(/\s+/).filter(Boolean).map(nm);r.X=nm(r.x);r.W=nm(r.w);r.F=nm(DOC[r.d].s+DOC[r.d].f+r.c);r.TC=cho(r.T);r.KC=r.K.map(cho);r.N=nm(r.no)});
const TABS=[['all','전체'],['new','달라진 점'],['v','바우처'],['n','토탈케어'],['mh','정신건강복지법'],['use','이용권법'],['etc','함께 볼 법']],inT=(r,t)=>t==='all'||DOC[r.d].g===t;
const SY=P.s.map(g=>g.split(',').map(nm));
// 낱말 모음: 이어서 쓸 말과 오타 고치기에 씀
const V=new Map();P.h.forEach(h=>V.set(nm(h),h));D.forEach(r=>{if(r.us)r.k.split(/\s+/).concat(r.t.replace(/\([^)]*\)/g,'').length<16?[r.t.replace(/\s*\([^)]*\)/g,'')]:[]).forEach(x=>{const n=nm(x);if(n.length>1&&!V.has(n))V.set(n,x)})});P.s.forEach(g=>g.split(',').forEach(x=>{if(!V.has(nm(x)))V.set(nm(x),x)}));
const VT=[...new Set([...V.keys(),...D.flatMap(r=>r.t.split(/[\sㆍ·,()]+/).map(nm))])].filter(x=>x.length>1&&!/^\d/.test(x));
const isC=s=>/^[ㄱ-ㅎ]+$/.test(s);
// 쓰는 중인 글자까지 맞춤: 「비ㅁ」「비미」 → 비밀
const typing=t=>{const c=t[t.length-1],h=rx(t.slice(0,-1)),i=c.charCodeAt(0)-44032,R=n=>`[${String.fromCharCode(44032+n)}-${String.fromCharCode(44032+n+587)}]`;if(CH.includes(c))return h?new RegExp(h+R(CH.indexOf(c)*588)):null;if(!(i>=0&&i<11172))return null;if(i%28===0)return new RegExp(h+`[${c}-${String.fromCharCode(c.charCodeAt(0)+27)}]`);const f=CH.indexOf(JO[i%28]);return f<0?null:new RegExp(`${h}(?:${c}|${String.fromCharCode(44032+i-i%28)}${R(f*588)})`)};
const stem=t=>{const m=t.length>2&&t.match(/^(.{2,}?)(으로|에서|에게|까지|부터|하면|하는|은|는|이|가|을|를|의|에|로|와|과|도)$/);return m?m[1]:''};
const alts=t=>{const o=[[t,1]],s=stem(t);if(s)o.push([s,.9]);SY.forEach(g=>{if(g.includes(t)||s&&g.includes(s))g.forEach(x=>o.some(y=>y[0]===x)||o.push([x,.45]))});return o};
const cnt=(s,x)=>{let n=0,i=-1;while(n<5&&(i=s.indexOf(x,i+1))>=0)n++;return n};
const one=(r,x)=>{let s=0;if(r.T===x)s+=80;else if(r.T.startsWith(x))s+=52;else if(r.T.includes(x))s+=42;if(r.K.includes(x))s+=40;else if(r.K.some(k=>k.includes(x)))s+=26;if(r.W.includes(x))s+=12;if(x.length>1||/\d/.test(x)){const n=cnt(r.X,x);if(n)s+=6+n*2}if(r.F.includes(x))s+=5;return s};
const sc=(r,q)=>{if(q.art)return r.N===q.art?90:0;if(isC(q.t))return r.TC.startsWith(q.t)?50:r.KC.some(k=>k.startsWith(q.t))?46:q.t.length>1&&r.TC.includes(q.t)?34:0;let b=0,e=0;q.a.forEach(([x,w])=>{const v=w<.5?Math.min(38,one(r,x)*w):one(r,x)*w;if(w<.5)e=Math.max(e,v);else if(v>b)b=v});b=b?b+e*.2:e;if(!b&&q.re)b=q.re.test(r.T)?40:r.K.some(k=>q.re.test(k))?30:q.re.test(r.X)?6:0;return b};
const parse=v=>{const T=v.trim().toLowerCase().normalize('NFC').split(/\s+/).map(nm).filter(Boolean);return T.map((t,i)=>{const m=t.match(/^제?(\d+)조(의\d+)?$/);return{t,art:m?`제${m[1]}조${m[2]||''}`:'',a:m?[[`제${m[1]}조${m[2]||''}`,1]]:alts(t),re:i===T.length-1&&!m&&!isC(t)?typing(t):null}})};
const dist=(a,b,max)=>{if(Math.abs(a.length-b.length)>max)return 9;let p=b.map((_,i)=>i+1);p.unshift(0);for(let i=0;i<a.length;i++){const c=[i+1];let lo=i+1;for(let j=0;j<b.length;j++){const v=Math.min(p[j+1]+1,c[j]+1,p[j]+(a[i]===b[j]?0:1));c.push(v);if(v<lo)lo=v}if(lo>max)return 9;p=c}return p[b.length]};
let VJ=null;const fix=t=>{if(t.length<2||isC(t)||/\d/.test(t))return'';VJ=VJ||VT.map(x=>[x,jam(x)]);const j=jam(t),max=j.length<7?1:2;let b='',bd=max+1;VJ.forEach(([x,y])=>{const d=dist(j,y,max);if(d<bd){bd=d;b=x}});return b};
const run=v=>{let Q=parse(v),note='',say='';if(!Q.length)return null;const all=nm(v);
 const rank=(Q,any)=>D.map(r=>{let s=0,h=0;for(const q of Q){const x=sc(r,q);if(x){h++;s+=x}else if(!any)return null}if(!h)return null;if(Q.length>1){const J=[[all,1],...SY.filter(g=>g.includes(all)).flat().map(x=>[x,.6])];let b=0;J.forEach(([x,w])=>b=Math.max(b,w*(r.T.includes(x)?60:r.K.some(k=>k.includes(x))?48:r.X.includes(x)?12:0)));s+=b;if(any)s*=h/Q.length}return[r,s*(r.us?1.3:1)*(r.law?1:1.1)+(r.us?6:0)]}).filter(Boolean).sort((a,b)=>b[1]-a[1]||a[0].i-b[0].i);
 let R=rank(Q);
 // 띄어 쓴 말 전체가 비슷한 말 묶음에 있으면 그것으로도 찾음
 if(!R.length&&Q.length>1){const q=[{t:all,art:'',a:alts(all),re:null}];const r=rank(q);if(r.length){R=r;Q=q}}
 if(!R.length){let ch=false;const q=Q.map(q=>{if(q.art||D.some(r=>sc(r,q)))return q;const f=fix(q.t);if(!f)return q;ch=true;say+=(say?', ':'')+(V.get(f)||f);return{t:f,art:'',a:alts(f),re:null}});if(ch){const r=rank(q);if(r.length){R=r;Q=q;note=`찾는 말이 없어 비슷한 「${esc(say)}」(으)로 찾았습니다.`}}}
 if(!R.length&&Q.length>1){R=rank(Q,true).slice(0,40);if(R.length)note='모든 낱말이 함께 있는 항목이 없어, 일부만 맞는 항목을 보여 드립니다.'}
 return{R,Q,note}};
// 노란 표시: 띄어쓰기와 가운뎃점이 달라도 칠함
const mk=Q=>{const w=[...new Set((Q||[]).flatMap(q=>isC(q.t)?[]:q.a.map(a=>a[0])))].filter(x=>x.length>1).sort((a,b)=>b.length-a.length);return w.length?new RegExp(w.map(x=>[...x].map(rx).join('[\\s·ㆍ,]*')).join('|'),'gi'):null};
const hi=(s,re)=>{if(!re)return esc(s);let o='',p=0;for(const m of s.matchAll(re)){if(!m[0])continue;o+=esc(s.slice(p,m.index))+'<mark>'+esc(m[0])+'</mark>';p=m.index+m[0].length}return o+esc(s.slice(p))};
const snip=(r,re)=>{const s=r.x.replace(/\n/g,' ');let i=0;if(re){re.lastIndex=0;const m=re.exec(s);re.lastIndex=0;if(m)i=Math.max(0,m.index-34)}return(i?'… ':'')+hi(s.slice(i,i+118),re)+(s.length>i+118?' …':'')};
// 관련 조문: 조문 안에 적힌 「제N조」와, 이 조문을 부르는 다른 조문
const base={mhd:'mh',mhr:'mh',usd:'us',usr:'us'},dec={mhr:'mhd',usr:'usd'},ref={},back={};
D.forEach(r=>{if(!r.law)return;const o=new Set();let end=-1,skip=false;for(const m of r.x.matchAll(/(「[^」]+」\s*|같은\s*법\s*(?:시행령|시행규칙)?\s*)?(법\s*|영\s*)?제(\d+)조(의\d+)?/g)){const mid=end<0?null:r.x.slice(end,m.index),chain=mid!=null&&/^(?:제\d+[항호](?:의\d+)?|[가-하]목|각\s*호|[\s,ㆍ·]|및|또는|부터|까지|의)*$/.test(mid);skip=m[1]?true:skip&&chain;end=m.index+m[0].length;if(skip)continue;const d=m[2]?(m[2].trim()==='법'?base[r.d]:dec[r.d]):r.d,id=d&&d+':'+m[3]+(m[4]||'');if(id&&id!==r.id&&by[id])o.add(id)}ref[r.id]=[...o];o.forEach(x=>(back[x]=back[x]||[]).push(r.id))});
const rel=r=>{const o=[...(back[r.id]||[]),...(ref[r.id]||[])].filter((x,i,a)=>a.indexOf(x)===i).map(x=>by[x]);o.sort((a,b)=>b.us-a.us);const near=D.filter(x=>x!==r&&!o.includes(x)&&x.K.length&&r.K.length).map(x=>[x,x.K.filter(k=>k.length>1&&(r.K.includes(k)||r.T.includes(k))).length+r.K.filter(k=>k.length>1&&x.T.includes(k)).length]).filter(x=>x[1]>1).sort((a,b)=>b[1]-a[1]).slice(0,5).map(x=>x[0]);return[o.slice(0,8),near]};

const w=$('#lwq'),sg=$('#lws'),tb=$('#lwt'),out=$('#lwo'),st=$('#lwn'),cl=$('#lwx');let more=30,wide=false,tm=0,clr=false,cur='';
const RK='lawq',rec=()=>{try{return JSON.parse(localStorage.getItem(RK))||[]}catch{return[]}},keep=v=>{v=v.trim();if(v.length<2)return;try{localStorage.setItem(RK,JSON.stringify([v,...rec().filter(x=>x!==v)].slice(0,6)))}catch{}};
const chip=(t,f,c)=>el('button',{type:'button',className:c||'',textContent:t,onclick:f}),row=(h,...k)=>el('div',{className:'lw-row'},el('b',{textContent:h}),el('div',{},...k));
const top=()=>{const y=host.getBoundingClientRect().top+scrollY-(ph.matches?document.querySelector('header.top').offsetHeight+document.querySelector('.pick').offsetHeight:100);if(scrollY>y)scrollTo({top:y,behavior:'instant'})};
const set=v=>{keep(v);if(ST().lq&&!ST().ld)setS({lq:v});else push({lq:v,lb:ST().lq?0:1,ld:null});w.value=v;more=30;draw()};
const item=(r,re,s)=>{const b=el('button',{type:'button',className:'lw-i'}),d=DOC[r.d];b.dataset.id=r.id;b.innerHTML=`<span class="lw-m">${s?`<i>${esc(d.s)}</i>`:''}${r.no?`<em>${r.no}</em>`:''}${r.law&&r.us?'<u>우리 사업</u>':''}</span><strong>${hi(r.t,re)}</strong>${s?`<span class="lw-s">${snip(r,re)}</span>`:''}`;b.onclick=()=>{if(w.value.trim())keep(w.value);setS({lq:w.value});push({ld:r.id});draw();top();$('.lw-d h3').focus({preventScroll:true})};return b};
const list=(R,re,s)=>{const u=el('div',{className:'lw-l'});R.forEach(r=>u.append(item(r,re,s)));return u};
const tabs=(t,R)=>{const L=tb.scrollLeft;tb.replaceChildren(...TABS.map(([id,n])=>{const c=R?R.filter(x=>inT(x[0],id)).length:null,b=chip(n,()=>{if(id===(ST().lt||'all')&&!ST().ld&&!ST().ls)return;push({lt:id,ls:'',ld:null});more=30;draw()});if(c!=null)b.append(el('span',{textContent:c}));if(id===t)b.setAttribute('aria-current','true');return b}));tb.scrollLeft=L;const c=$('[aria-current]',tb);if(c&&(c.offsetLeft<tb.scrollLeft||c.offsetLeft+c.offsetWidth>tb.scrollLeft+tb.clientWidth))tb.scrollLeft=c.offsetLeft-20};
const sugg=v=>{const t=nm(v);sg.replaceChildren();if(!t||ST().ld)return;const c=isC(t),re=c?null:typing(t),o=[];V.forEach((x,n)=>{if(n===t)return;const k=c?cho(n):n,p=k.startsWith(t)?0:re&&k.search(re)===0?1:t.length>1&&k.includes(t)?2:9;if(p<9)o.push([p,n.length,x])});o.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);if(o.length)sg.append(row('이어서 찾기',...o.slice(0,6).map(x=>chip(x[2],()=>set(x[2])))))};
const detail=r=>{const d=DOC[r.d],re=mk(w.value.trim()?(run(w.value)||{}).Q:null),S=D.filter(x=>x.d===r.d),i=S.indexOf(r),box=el('article',{className:'lw-d'});
 const go=(x,p)=>{if(p)push({ld:x.id});else setS({ld:x.id});draw();top();$('.lw-d h3').focus({preventScroll:true})};
 const body=r.law?r.x.split('\n').map(l=>`<p class="${/^\s*\d+(의\d+)?\./.test(l)?'l1':/^\s*[가-하]\./.test(l)?'l2':/^\s*\d+\)/.test(l)?'l3':''}">${hi(l.trim(),re)}</p>`).join(''):`<ul class="list">${r.b.map(l=>`<li>${hi(l,re)}</li>`).join('')}</ul>`;
 const url=d.law?d.u+'/'+r.no:d.u;
 box.innerHTML=`<p class="lw-c">${esc(d.f)} <span>${esc(r.c)}</span></p><h3 tabindex="-1">${r.no&&r.law?r.no+' ':''}${hi(r.t,re)}</h3>${r.w?`<p class="lw-w"><b>우리 센터는</b>${hi(r.w,re)}</p>`:''}<div class="lw-b">${body}</div><p class="src">${d.law?`${esc(d.e)} 기준 (${esc(d.r)}). ${/별표/.test(r.x)?'별표는 원문에서 봅니다.':''}`:`${r.no?`${r.no}. `:''}${esc(d.e)}.${r.d==='new'?'':' 센터가 짧게 줄인 글이니 처리하기 전에 원문을 확인합니다.'}`}</p>`;
 const cp=chip('글 복사',async()=>{try{await navigator.clipboard.writeText(`${d.f} ${r.no}${r.t?` (${r.t})`:''}\n${r.x}\n${d.e}`);cp.textContent='복사했습니다'}catch{cp.textContent='복사하지 못했습니다'}setTimeout(()=>cp.textContent='글 복사',1800)},'btn line'),bt=el('div',{className:'lw-bt'});if(url)bt.append(el('a',{className:'btn line',href:url,target:'_blank',rel:'noopener',textContent:'원문 보기'}));bt.append(cp);box.append(bt);
 const[a,n]=rel(r);[['관련 조문',a],['함께 보면 좋은 것',n]].forEach(([h,L])=>{if(!L.length)return;const u=el('div',{className:'lw-r'},el('h4',{textContent:h}));L.forEach(x=>{const b=chip('',()=>go(x,true));b.innerHTML=`<i>${esc(DOC[x.d].s)}${x.no?' '+x.no:''}</i>${esc(x.t)}`;u.append(b)});box.append(u)});
 const pn=el('div',{className:'lw-pn'});[[S[i-1],'앞'],[S[i+1],'다음']].forEach(([x,t])=>{const b=chip('',()=>go(x));if(x)b.innerHTML=`<i>${t}</i>${esc((x.law?x.no+' ':'')+x.t)}`;else b.hidden=true;pn.append(b)});box.append(pn);
 host.lawMove=k=>{const x=S[i+k];if(x)go(x);return true};return box};
const openDoc=d=>{push({lt:d.g,ls:d.id,ld:null,lq:'',lb:0});w.value='';draw();top()};
const draw=()=>{const s=ST(),v=w.value,t=s.lt||'all',r=s.ld&&by[s.ld];host.classList.toggle('one',!!r);cl.hidden=!v;host.lawMove=null;sugg(v);
 if(r){st.textContent='';out.replaceChildren(chip(v.trim()?'‹ 찾은 목록으로':'‹ 목록으로',()=>{if(s.n>0)history.back();else{setS({ld:null});draw()}},'lw-back'),detail(r));return}
 const f=v.trim()?run(v):null;tabs(t,f&&f.R);
 if(f){const R=f.R.filter(x=>inT(x[0],t)),re=mk(f.Q);cur=v;st.innerHTML=R.length?`${f.note?f.note+' ':''}${R.length}개를 찾았습니다. 가장 가까운 것부터 보여 드립니다.`:'';out.replaceChildren();
  {const q=alts(nm(v)).map(a=>a[0]).filter(x=>x.length>2),L=q.length?Object.values(DOC).filter(d=>q.some(x=>nm(d.s).startsWith(x)||nm(d.f).startsWith(x))).slice(0,3):[];if(L.length)out.append(row('문서 바로 가기',...L.map(d=>chip(d.s,()=>{setS({lq:v});openDoc(d)}))))}
  if(!R.length){const e=el('div',{className:'lw-0'},el('p',{textContent:f.R.length?`이 칸에는 없고, 전체에는 ${f.R.length}개가 있습니다.`:'찾는 내용이 없습니다. 짧은 낱말로 바꾸거나 아래에서 골라 보세요.'}));if(f.R.length)e.append(chip('전체에서 보기',()=>{push({lt:'all',ls:'',ld:null});draw()},'btn'));else e.append(row('많이 찾는 말',...P.h.map(h=>chip(h,()=>set(h)))));out.append(e);return}
  out.append(list(R.slice(0,more).map(x=>x[0]),re,true));if(R.length>more)out.append(chip(`${R.length-more}개 더 보기`,()=>{more+=30;draw()},'btn line lw-more'));return}
 st.textContent='';out.replaceChildren();
 if(t==='all'){const q=rec();if(q.length)out.append(row('최근 찾은 말',...q.map(x=>chip(x,()=>set(x))),chip('지우기',()=>{try{localStorage.removeItem(RK)}catch{}draw()},'lw-del')));out.append(row('많이 찾는 말',...P.h.map(h=>chip(h,()=>set(h)))));
  const g=el('div',{className:'lw-g'});Object.values(DOC).forEach(d=>{const b=el('button',{type:'button',onclick:()=>openDoc(d)});b.innerHTML=`<strong>${esc(d.s)}</strong><span>${esc(d.law?d.e:d.e)}</span><em>${d.law?`${d.n}개 조문`:`${d.n}개 항목`}</em>`;g.append(b)});out.append(el('h3',{className:'lw-h',textContent:'문서별로 보기'}),g);return}
 const ds=Object.values(DOC).filter(d=>d.g===t),d1=ds.find(d=>d.id===s.ls)||ds[0];if(ds.length>1){const c=el('div',{className:'lw-ds'});ds.forEach(d=>{const b=chip(d.s,()=>{if(d===d1)return;push({ls:d.id,ld:null});draw()});if(d===d1)b.setAttribute('aria-current','true');c.append(b)});out.append(c)}
 const A=D.filter(r=>r.d===d1.id),U=A.filter(r=>r.us),B=!d1.law||wide||U.length===A.length?A:U,hd=el('div',{className:'lw-hd'});hd.innerHTML=`<p><b>${esc(d1.f)}</b><span>${esc(d1.e)}</span></p>`;
 if(d1.law&&U.length&&U.length<A.length){const sw=el('div',{className:'lw-sw'});[[`우리 사업 ${U.length}개`,false],[`모든 조문 ${A.length}개`,true]].forEach(([n,x])=>{const b=chip(n,()=>{wide=x;draw()});b.setAttribute('aria-pressed',wide===x);sw.append(b)});hd.append(sw)}if(d1.u)hd.append(el('a',{href:d1.u,target:'_blank',rel:'noopener',textContent:'원문 전체 보기'}));out.append(hd);
 const G=[];B.forEach(r=>{const l=G[G.length-1];if(l&&l[0]===r.c)l[1].push(r);else G.push([r.c,[r]])});G.forEach(([c,L])=>{const x=el('details',{className:'lw-t',open:G.length<9||L.length<4},el('summary',{},el('b',{textContent:c}),el('span',{textContent:L.length})));x.append(list(L));out.append(x)})};
const type=()=>{const on=!!w.value.trim();more=30;if(on&&(!ST().lq||ST().ld))push({lq:w.value,lb:ST().lq?0:1,ld:null});else if(!on&&ST().lq){if(ST().lb){clr=true;history.back();return}setS({lq:''})}draw();clearTimeout(tm);tm=setTimeout(()=>{if(!ST().ld&&ST().lq&&w.value.trim())setS({lq:w.value})},300)};
w.oninput=type;w.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){keep(w.value);if(ph.matches)w.blur()}};cl.onclick=()=>{w.value='';type();w.focus()};
addEventListener('pagehide',()=>{if(ST().lq&&!ST().ld&&w.value.trim())setS({lq:w.value})});
const sync=s=>{clearTimeout(tm);if(clr){clr=false;if(w.value.trim()){push({lq:w.value,lb:1,ld:null});draw();return}}w.value=s.lq||'';draw()};
subs.push(s=>{if(host.classList.contains('on'))sync(s)});host.lawSync=()=>sync(ST());host.lawRun=v=>(run(v)||{R:[]}).R.map(x=>x[0].id);host.lawRel=id=>rel(by[id]).map(a=>a.map(x=>x.id));$('#lwp').hidden=false;$('#lwl').remove();sync(ST())};
