(function(){
// 시뮬레이션 위쪽 탭을 '금속 물체가 전기를 띠는 현상'처럼 통일한다.
// 왼쪽: 내용 탭(① ② ③ …), 오른쪽: ① 모의실험 · ② 확인 퀴즈. 원래 탭은 숨기고 대신 눌러 준다.
if(window.__tabbar)return;window.__tabbar=1;
var NUM='①②③④⑤⑥⑦⑧⑨';
var css='.tbx{box-sizing:border-box;width:100%;flex:1 1 100%;min-width:0;display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:0 0 12px;font-family:inherit}'+
'.tbx button{font-family:inherit;font-weight:600;cursor:pointer;white-space:nowrap;touch-action:manipulation;line-height:1.2}'+
'.tbx-l{display:inline-flex;flex-wrap:wrap;gap:3px;background:rgba(40,40,70,.07);border-radius:15px;padding:4px;box-shadow:inset 0 2px 0 rgba(40,40,70,.06)}'+
'.tbx-l button{border:0;background:transparent;color:#6F6A85;border-radius:12px;font-size:17px;padding:6px 13px;min-height:36px}'+
'.tbx-l button.on{background:#fff;color:#2E3445;box-shadow:0 2px 0 rgba(40,40,70,.14),0 0 0 1.5px rgba(40,40,70,.08)}'+
'.tbx-r{margin-left:auto;display:inline-flex;gap:4px;background:#fff;border:2px solid rgba(40,40,70,.1);border-radius:999px;padding:3px;box-shadow:0 3px 0 rgba(40,40,70,.08)}'+
'.tbx-r button{border:0;background:transparent;color:#6F6A85;border-radius:999px;font-size:17px;padding:6px 18px;min-height:36px}'+
'.tbx-r button.on{background:var(--tbx-c,#2E3445);color:#fff;box-shadow:0 2px 0 rgba(0,0,0,.25)}'+
'.tbx-l.off{visibility:hidden}'+
'.tbx-hide{display:none!important}'+
'@media(max-width:700px){.tbx-l button,.tbx-r button{font-size:15px;padding:6px 10px}.tbx-r{margin-left:0}}';
var st=document.createElement('style');st.textContent=css;(document.head||document.documentElement).appendChild(st);
function txt(b){return (b.textContent||'').replace(/\s+/g,' ').trim();}
function isQuiz(b){return /퀴즈/.test(txt(b));}
function isOn(b){return b.getAttribute('aria-selected')==='true'||b.getAttribute('aria-pressed')==='true'||/(^|\s)(on|active|selected|is-active|cur|current)(\s|$)/.test(typeof b.className==='string'?b.className:'');}
function shown(b){return !b.hidden&&getComputedStyle(b).display!=='none';}
function strip(t){return t.replace(/^[①②③④⑤⑥⑦⑧⑨]\s*/,'').replace(/^[^\w가-힣(]+/,'').trim();}
function findNav(){
  var all=[].slice.call(document.querySelectorAll('button,[role=tab]'));
  for(var i=0;i<all.length;i++){var b=all[i];if(!isQuiz(b)||txt(b).length>20)continue;var p=b.parentElement;
    if(!p||p.closest('.tbx,.qb,.qs-card,[class*=quiz],[id*=quiz]'))continue;
    var bs=[].slice.call(p.children).filter(function(x){return /BUTTON|A/.test(x.tagName)||x.getAttribute('role')==='tab';});
    if(bs.length>=2&&bs.every(function(x){return txt(x).length<=24;}))return {nav:p,btns:bs};}
  return null;}
function accent(){var h=document.querySelector('h1');var c=h&&(h.dataset.acc||getComputedStyle(h).color);
  if(c){var m=c.match(/\d+/g).map(Number);if(Math.max(m[0],m[1],m[2])<170)return c;}return '#2E3445';}
function init(){
  var f=findNav();if(!f)return false;
  var nav=f.nav,btns=f.btns,quiz=btns.filter(isQuiz),cont=btns.filter(function(b){return !isQuiz(b);});
  var simBtn=cont.length===1?cont[0]:null;
  var bar=document.createElement('div');bar.className='tbx';
  var L=document.createElement('div');L.className='tbx-l';var R=document.createElement('div');R.className='tbx-r';
  var lp=[];
  if(cont.length>=2){cont.forEach(function(b){var x=document.createElement('button');x.type='button';x.__o=b;
    x.onclick=function(){last=b;b.click();setTimeout(sync,0);};L.appendChild(x);lp.push(x);});bar.appendChild(L);}
  var sb=document.createElement('button');sb.type='button';sb.textContent='① 모의실험';
  var qb=document.createElement('button');qb.type='button';qb.textContent='② 확인 퀴즈';
  R.appendChild(sb);R.appendChild(qb);bar.appendChild(R);
  bar.style.setProperty('--tbx-c',accent());
  var last=cont.filter(isOn)[0]||cont.filter(shown)[0];
  sb.onclick=function(){var t=simBtn||(last&&shown(last)?last:cont.filter(shown)[0]);if(t)t.click();setTimeout(sync,0);};
  qb.onclick=function(){var t=quiz.filter(shown)[0];if(t)t.click();setTimeout(sync,0);};
  var a=nav.closest('header')||document.querySelector('h1');while(a&&a.parentNode&&!a.parentNode.contains(nav))a=a.parentNode;
  if(a&&a.parentNode&&(a.tagName==='HEADER'||!a.contains(nav))){a.parentNode.insertBefore(bar,a.nextSibling);}else{nav.parentNode.insertBefore(bar,nav);}
  nav.classList.add('tbx-hide');
  var qOn=false;
  function sync(){
    var anyQ=quiz.some(function(b){return shown(b)&&isOn(b);});
    if(anyQ)qOn=true;
    var n=0;lp.forEach(function(x){var o=x.__o,v=shown(o);x.classList.toggle('tbx-hide',!v);if(v){var t=strip(txt(o));if(t==='모의실험')t='탐구 실험';x.textContent=NUM[n++]+' '+t;}
      x.classList.toggle('on',v&&isOn(o));if(v&&isOn(o))last=o;});
    sb.classList.toggle('on',!qOn);qb.classList.toggle('on',qOn);L.classList.toggle('off',qOn);
  }
  // 원래 탭에 누른 상태 표시가 없는 페이지: 누른 버튼으로 판단
  btns.forEach(function(b){b.addEventListener('click',function(){qOn=isQuiz(b);if(!isQuiz(b))last=b;setTimeout(sync,0);});});
  new MutationObserver(sync).observe(nav,{attributes:true,subtree:true,childList:true});
  sync();return true;}
function go(){if(!init()){var k=0,t=setInterval(function(){if(init()||++k>20)clearInterval(t);},150);}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
