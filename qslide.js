(function(){
// 확인 퀴즈 문제 카드를 한 장씩 옆으로 넘기는 방식으로 보여 준다 (원본 퀴즈 코드는 그대로 둠)
if(window.__qslide)return;window.__qslide=1;
var css='.qs-hide,.qb-badge{display:none!important}'+
'.qs-card{zoom:1.25;grid-column:1/-1}'+
'.qs-nav{grid-column:1/-1;display:flex;align-items:center;justify-content:space-between;gap:10px;margin:14px 0 4px;font-family:inherit;user-select:none;-webkit-user-select:none}'+
'.qs-nav button{font-family:inherit;font-size:19px;border-radius:999px;padding:11px 22px;cursor:pointer;background:#fff;color:#2E3445;border:2px solid var(--qs-c,#ccc);min-width:92px;touch-action:manipulation}'+
'.qs-nav button:disabled{opacity:.35;cursor:default}'+
'.qs-mid{display:flex;flex-direction:column;align-items:center;gap:6px;flex:1;min-width:0}'+
'.qs-cnt{font-size:19px}'+
'.qs-dots{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}'+
'.qs-dots i{width:9px;height:9px;border-radius:50%;background:var(--qs-c,#ccc);opacity:.28;cursor:pointer}'+
'.qs-dots i.on{opacity:1;transform:scale(1.25)}'+
'.qs-in-l{animation:qsl .28s ease}.qs-in-r{animation:qsr .28s ease}'+
'@keyframes qsl{from{opacity:0;transform:translateX(-40px)}to{opacity:1;transform:none}}'+
'@keyframes qsr{from{opacity:0;transform:translateX(40px)}to{opacity:1;transform:none}}';
var st=document.createElement('style');st.textContent=css;(document.head||document.documentElement).appendChild(st);
var RX=/quiz|qz|qb|\bqs\b|qlist/i,NO=/m-quiz/;
function inQuiz(el){for(var e=el;e&&e!==document.body;e=e.parentElement){if(NO.test(typeof e.className==='string'?e.className:''))return false;if(RX.test(e.id||'')||RX.test(typeof e.className==='string'?e.className:''))return true;}return false;}
function isCard(el){if(el.classList.contains('qs-nav'))return false;var b=el.querySelectorAll('button,input[type=radio],label');return b.length>=2&&(el.textContent||'').trim().length>8;}
function sig(el){return el.tagName+'.'+((typeof el.className==='string'?el.className:'').replace(/\bqs-[\w-]+/g,'').trim().split(/\s+/)[0]||'');}
function groups(){var out=[],seen=new Set();
 document.querySelectorAll('button,input[type=radio]').forEach(function(b){
  var c=b.parentElement;while(c&&c!==document.body){var p=c.parentElement;if(!p)break;
   if(!seen.has(p)){var kids=[].slice.call(p.children).filter(function(k){return !k.classList.contains('qs-nav')&&k.tagName!=='SCRIPT'&&k.tagName!=='STYLE'});
    var by={};kids.forEach(function(k){var s=sig(k);(by[s]=by[s]||[]).push(k)});
    for(var s in by){var g=by[s];if(g.length>=3&&g.every(isCard)&&inQuiz(p)){seen.add(p);out.push({p:p,cards:g});break;}}}
   if(seen.has(p))break;c=p;}
 });
 return out.filter(function(o){return !out.some(function(x){return x!==o&&x.p.contains(o.p)&&x.cards.some(function(k){return k.contains(o.p)})})});}
function setup(o){var p=o.p,cards=o.cards,S=p.__qs;
 if(S&&S.cards.length===cards.length&&S.cards.every(function(c,i){return c===cards[i]})&&S.nav.isConnected){return;}
 if(S&&S.nav.parentNode)S.nav.parentNode.removeChild(S.nav);
 var col=getComputedStyle(cards[0]).borderTopColor;
 var nav=document.createElement('div');nav.className='qs-nav';
 nav.innerHTML='<button type="button">‹ 이전</button><div class="qs-mid"><div class="qs-cnt"></div><div class="qs-dots"></div></div><button type="button">다음 ›</button>';
 var pr=nav.children[0],nx=nav.children[2],cnt=nav.querySelector('.qs-cnt'),dots=nav.querySelector('.qs-dots');
 var acc=col;var btns=[].slice.call(p.querySelectorAll('button')).concat([].slice.call(document.querySelectorAll('button,[class*=badge],[class*=tab]')));for(var i=0;i<btns.length;i++){var bg=getComputedStyle(btns[i]).backgroundColor;if(/^rgb\(/.test(bg)){var m=bg.match(/\d+/g).map(Number);if(Math.max(m[0],m[1],m[2])<200&&Math.max(m[0],m[1],m[2])-Math.min(m[0],m[1],m[2])>25){acc=bg;break;}}}
 nav.style.setProperty('--qs-c',acc);
 cards.forEach(function(c,i){var d=document.createElement('i');d.onclick=function(){go(i)};dots.appendChild(d)});
 cards.forEach(function(c){c.classList.add('qs-card')});p.insertBefore(nav,cards[cards.length-1].nextSibling);
 S=p.__qs={cards:cards,nav:nav,i:0};
 function go(i,dir){if(i<0||i>=cards.length)return;var from=S.i;S.i=i;cards.forEach(function(c,k){c.classList.toggle('qs-hide',k!==i);c.classList.remove('qs-in-l','qs-in-r')});
  if(dir!==0&&i!==from){void cards[i].offsetWidth;cards[i].classList.add(i>from?'qs-in-r':'qs-in-l');}
  pr.disabled=i===0;nx.disabled=i===cards.length-1;cnt.textContent=(i+1)+' / '+cards.length;
  [].forEach.call(dots.children,function(d,k){d.classList.toggle('on',k===i)});
  var r=cards[i].getBoundingClientRect();if(dir!==0&&r.top<0)cards[i].scrollIntoView({block:'start',behavior:'smooth'});}
 pr.onclick=function(){go(S.i-1)};nx.onclick=function(){go(S.i+1)};
 if(!p.__qsTouch){p.__qsTouch=1;var sx,sy;
  p.addEventListener('touchstart',function(e){var t=e.touches[0];sx=t.clientX;sy=t.clientY},{passive:true});
  p.addEventListener('touchend',function(e){if(sx==null||!p.__qs)return;var t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;sx=null;
   if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5){var Q=p.__qs;Q.go(Q.i+(dx<0?1:-1));}},{passive:true});}
 S.go=go;go(0,0);}
var tm;function scan(){clearTimeout(tm);tm=setTimeout(function(){mo.disconnect();try{groups().forEach(setup)}catch(e){}mo.observe(document.body,{childList:true,subtree:true});},60);}
var mo=new MutationObserver(scan);
if(document.body){scan()}else{document.addEventListener('DOMContentLoaded',scan)}
})();
