// 직원 매뉴얼 원문은 여기 두지 않습니다. 이 컴퓨터의 별도 폴더에 있고, 홈페이지에는 비밀번호로 잠근 내용만 올라갑니다.
import {manual,bossOnly,formsBin} from '../../청향홈페이지_비밀/manual.mjs';import {readFileSync,writeFileSync} from 'node:fs';import {fileURLToPath} from 'node:url';import {lock,lockBoss,ITER} from '../../청향홈페이지_비밀/lock.mjs';
// 법 조문은 누구나 볼 수 있는 자료라 잠그지 않고 따로 둠 (받는 도구: 비밀 폴더의 법령받기.py)
writeFileSync(fileURLToPath(new URL('../assets/law.json',import.meta.url)),JSON.stringify(JSON.parse(readFileSync(new URL('../../청향홈페이지_비밀/법령.json',import.meta.url),'utf8'))));
// 서식 한글 파일 묶음: 잠가서 따로 둠
writeFileSync(fileURLToPath(new URL('../assets/forms.bin',import.meta.url)),formsBin);
export const staff=orchid=>`<div class="gate" id="gate">${orchid}<div class="wrap"><form class="login" id="login" novalidate><p class="org">청향심리상담센터 직원 전용</p><h1>직원 로그인</h1><p>센터에서 받은 비밀번호를 넣어 주세요.</p>
<fieldset class="who"><legend>누구신가요?</legend><label><input type="radio" name="role" value="staff" checked><span>직원</span></label><label><input type="radio" name="role" value="boss"><span>센터장</span></label></fieldset>
<div class="f"><label class="t" for="pw">비밀번호 (숫자 6자리)</label><div class="pw"><input type="password" id="pw" inputmode="numeric" autocomplete="current-password" autocapitalize="off" spellcheck="false" aria-describedby="perr"><button type="button" id="eye" aria-pressed="false">보기</button></div><p class="err" id="perr" role="alert"></p></div>
<button class="btn" type="submit">로그인</button><p class="small">비밀번호를 모르면 센터장에게 물어보세요. 함께 쓰는 컴퓨터에서는 다 본 뒤 로그아웃해 주세요.</p><noscript><p class="err">이 화면은 자바스크립트를 켜야 쓸 수 있습니다.</p></noscript></form></div></div>
<div id="vault" data-n="${ITER}" hidden>${lock(manual)}</div>
<div id="vault2" hidden>${lockBoss(bossOnly)}</div>`;
