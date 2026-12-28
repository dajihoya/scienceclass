// 문제은행 복습 퀴즈 데이터 만들기
// 사용법(저장소 맨 위 폴더에서): node sync/quiz-bank.js
// 첫 화면(index.html)의 시뮬레이션 카드(학년·단원·고등 단원)와 각 시뮬레이션의 확인 퀴즈·고등 퀴즈 문제를 모아
// helper/quiz-bank-data.js 를 새로 만든다. 시뮬레이션 문제를 고친 뒤 다시 실행하면 복습 퀴즈에도 반영된다.
const fs = require('fs'), vm = require('vm'), path = require('path');
const ROOT = path.join(__dirname, '..');
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

function grab(s, i) { // s[i]==='[' 부터 짝이 맞는 ']' 까지
  let d = 0, q = null, esc = false;
  for (let j = i; j < s.length; j++) {
    const c = s[j];
    if (q) { if (esc) esc = false; else if (c === '\\') esc = true; else if (c === q) q = null; continue; }
    if (c === '"' || c === "'" || c === '`') { q = c; continue; }
    if (c === '/' && s[j + 1] === '/') { j = s.indexOf('\n', j); continue; }
    if ('[{('.includes(c)) d++;
    else if (']})'.includes(c)) { d--; if (d === 0) return s.slice(i, j + 1); }
  }
}

// 1) 첫 화면 카드 정보
const idx = rd('index.html'), topics = [], byFile = {}, late = []; // late: 고등학교 전용(data-hs-only) — 기존 주제 번호가 밀리지 않게 맨 뒤에 붙임
const re = /<a class="note"([^>]*)href="([^"]+\.html)"/g; let m;
while ((m = re.exec(idx))) {
  const a = m[1], g = k => { const x = a.match(new RegExp('data-' + k + '="([^"]*)"')); return x ? x[1] : ''; };
  const only = /\bdata-hs-only\b/.test(a); if (!g('grade') && !only) continue;
  const seg = idx.slice(re.lastIndex, idx.indexOf('</a>', re.lastIndex));
  const t = seg.match(/<b[^>]*>([^<]*)<\/b>/);
  const hs = g('hs').split('|');
  (only ? late : topics).push({ f: m[2], ti: t ? t[1].replace(/&amp;/g, '&') : m[2], g: +g('grade'), u: g('unit'), ar: g('topic'),
    hs: hs[0] ? { s: hs[0], n: hs[1] || '', u: hs[2] || '', ti: g('hs-title') } : null });
}
const onlyHs = new Set(late.map(t => t.f)); topics.push(...late);
topics.forEach((t, i) => { byFile[t.f] = i; });

// 2) 문제 모으기
const SKIP = new Set(['SOL', 'MIS', 'SOLS', 'miss', 'QQ', 'EX', 'SUM', 'MISSIONS']);
const HARD = /옳은 것만|옳지 않은|있는 대로|그래프|표는|표를|자료|비교|계산|몇|비율|예상|추론|까닭|이유|만약|라면|경우/;
const DEF_B = ['ㄱ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'];
function fromFirst(it) {
  it.q = it.q.replace(/<보기>/g, '&lt;보기&gt;');
  if (it.t) it.f = it.t.replace(/<div class="box">/g, '<div class="bx" style="text-align:left">').replace(/<p[^>]*>/g, '<div>').replace(/<\/p>/g, '</div>');
  if (Array.isArray(it.b)) {
    const ans = it.b.map((x, i) => x[1] ? 'ㄱㄴㄷ'[i] : '').filter(Boolean).join(', ');
    it.b = it.b.map(x => x[0]); it.o = DEF_B.includes(ans) ? DEF_B : ['ㄱ', 'ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ']; it.a = it.o.indexOf(ans);
  } else it.a = 0;
}
const qs = [], seen = new Set(), probs = [];
for (const t of topics) {
  const s = rd(t.f), ctx = { Math };
  const kd = s.match(/KD\s*=\s*(\[[^\]]*\])/); if (kd) ctx.KD = vm.runInNewContext(kd[1]);
  // 새 형식(자연선택 등): b=[[내용,참/거짓],…] 또는 o의 첫 번째가 정답, 표는 tb()로 만듦
  const first = /ans=q\.o\[0\]/.test(s), tb = s.match(/const (tb=.*;)\n/); if (first && tb) vm.runInNewContext('var ' + tb[1], ctx);
  const r2 = /(?:const|let|var)\s+([A-Za-z_]+)\s*=\s*\[|bank\s*:\s*\[/g; let mm;
  while ((mm = r2.exec(s))) {
    const name = mm[1] || 'HSX'; if (SKIP.has(name)) continue;
    const lit = grab(s, r2.lastIndex - 1); if (!lit) continue;
    let arr; try { arr = vm.runInNewContext('(' + lit + ')', ctx, { timeout: 300 }); } catch (e) { continue; }
    if (!Array.isArray(arr)) continue;
    const hs = name === 'HSX' || name === 'HQ' || onlyHs.has(t.f);
    for (const it of arr) {
      let q;
      if (first && it && typeof it.q === 'string' && it.a === undefined) fromFirst(it);
      if (Array.isArray(it)) { if (it.length < 4 || typeof it[0] !== 'string' || !Array.isArray(it[1]) || typeof it[2] !== 'number') continue; q = { q: it[0], o: it[1], a: it[2], e: it[3] }; }
      else if (it && typeof it.q === 'string' && (Array.isArray(it.o) || Array.isArray(it.b)) && typeof it.a === 'number') q = { q: it.q, o: it.o, a: it.a, e: it.e, f: it.f, b: it.b, fix: it.fix };
      else continue;
      if (q.b && !q.o) q.o = DEF_B;
      q.o = q.o.map(String);
      const key = hs + '|' + q.q.replace(/<[^>]+>|\s/g, '') + '|' + (q.f || '') + '|' + (q.b || []).join('/') + '|' + q.o.slice().sort().join('/');
      if (seen.has(key)) continue; seen.add(key);
      if (!(Number.isInteger(q.a) && q.a >= 0 && q.a < q.o.length)) { probs.push(t.f + ' 정답 번호 오류: ' + q.q); continue; }
      if (new Set(q.o.map(x => x.trim())).size !== q.o.length) probs.push(t.f + ' 보기 중복: ' + q.q);
      if (!q.e) probs.push(t.f + ' 해설 없음: ' + q.q);
      const o = { t: byFile[t.f], q: q.q, o: q.o, a: q.a, e: q.e || '' };
      if (hs) o.s = 1; else if (q.f || /\d/.test(q.q.replace(/<[^>]+>/g, '')) || HARD.test(q.q)) o.h = 1;
      if (q.f) o.f = q.f; if (q.b) o.b = q.b; if (q.fix || q.b) o.x = 1;
      qs.push(o);
    }
  }
}
fs.writeFileSync(path.join(ROOT, 'helper/quiz-bank-data.js'),
  '/* 자동 생성 파일 — 직접 고치지 말고 node sync/quiz-bank.js 로 다시 만드세요. */\nwindow.QB=' + JSON.stringify({ topics, qs }) + ';\n');
console.log('문제 ' + qs.length + '개 (고등 ' + qs.filter(q => q.s).length + ', 심화 ' + qs.filter(q => q.h).length + ')');
if (probs.length) { console.log('점검 필요 ' + probs.length + '개'); probs.forEach(p => console.log(' - ' + p)); } else console.log('점검: 문제 없음');
