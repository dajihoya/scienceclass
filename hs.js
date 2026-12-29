(function(){
// 고등학교 탭: 첫 화면 '고등학교'에서 열었을 때(주소에 lv=hs)만 '③ 고등학교' 버튼이 나온다.
// 페이지에서 window.HSX = {sub, intro, tools:[{h, html, init(el)}], bank:[{q, o:[…], a, e}], n} 로 내용을 준다.
if(window.__hsx||!/[?&]lv=hs/.test(location.search))return;window.__hsx=1;
var D=window.HSX;if(!D)return;
var css='.hsx{font-family:inherit;display:flex;flex-direction:column;gap:16px;margin:0 0 20px}'+
'.hsx-card{background:#fff;border:2px solid rgba(40,40,70,.1);border-radius:20px;padding:18px 20px;box-shadow:0 3px 0 rgba(40,40,70,.06);color:#2E3445}'+
'.hsx-card h3{margin:0 0 10px!important;font-size:22px!important;font-weight:700!important;color:#2E3445!important;display:flex;align-items:center;gap:8px;flex-wrap:wrap}'+
'.hsx-b{display:inline-block;background:#C9A24A;color:#fff;border-radius:999px;font-size:14px;padding:3px 11px;font-weight:600}'+
'.hsx-intro{font-size:18px;line-height:1.7;word-break:keep-all}.hsx-intro b{color:var(--hsx-c)}'+
'.hsx-pill{font-family:inherit;font-size:16px;border-radius:999px;padding:7px 16px;border:2px solid var(--hsx-c);background:#fff;color:var(--hsx-c);cursor:pointer;min-height:38px;touch-action:manipulation}'+
'.hsx-pill.on{background:var(--hsx-c);color:#fff}'+
'.hsx-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:6px 0}'+
'.hsx-qh{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:6px}'+
'.hsx-q{border:2px solid rgba(40,40,70,.1);border-radius:16px;padding:14px 16px;margin:10px 0;background:#fff}'+
'.hsx-q .qt{font-size:18px;line-height:1.6;margin-bottom:10px;word-break:keep-all}'+
'.hsx-q .op{display:block;width:100%;text-align:left;font-family:inherit;font-size:17px;padding:10px 14px;margin:6px 0;border-radius:12px;border:2px solid rgba(40,40,70,.12);background:#fff;color:#2E3445;cursor:pointer;line-height:1.45;touch-action:manipulation}'+
'.hsx-q .op.ok{border-color:#2E9E6A;background:#E7F6EE}.hsx-q .op.no{border-color:#D9534F;background:#FBEAEA}'+
'.hsx-q .ex{display:none;margin-top:8px;font-size:16px;line-height:1.6;background:#F7F4EA;border-radius:12px;padding:10px 12px;word-break:keep-all}'+
'.hsx-q.done .ex{display:block}'+
'.hsx-q .bx{border:1.5px solid rgba(40,40,70,.35);padding:10px 14px 8px;margin:4px 0 10px;font-size:17px;line-height:1.75;position:relative;word-break:keep-all}.hsx-q .bxt{text-align:center;font-size:15px;margin-bottom:2px}'+
'.hsx-q table{border-collapse:collapse;margin:4px 0 10px;font-size:16px}.hsx-q td,.hsx-q th{border:1.5px solid rgba(40,40,70,.25);padding:6px 12px;text-align:center}.hsx-q th{background:#F7F4EA}'+
'.hsx-calc .ro{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:6px 0}.hsx-calc .ro b.l{min-width:110px}.hsx-calc input[type=range]{flex:1;min-width:150px}.hsx-calc .v{min-width:90px;font-weight:700}.hsx-calc .out{margin-top:10px;font-size:17px;line-height:1.85;background:#F7F4EA;border-radius:14px;padding:12px 14px;word-break:keep-all}'+
'.hsx-hide{display:none!important}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function build(acc){
  var sec=document.createElement('section');sec.className='hsx hsx-hide';sec.style.setProperty('--hsx-c',acc);
  var h='<div class="hsx-card"><h3><span class="hsx-b">고등학교</span>'+D.sub+'</h3><div class="hsx-intro">'+(D.intro||'')+'</div></div>';
  (D.tools||[]).forEach(function(t,i){if(t.calc&&!t.html){t.html=(t.note?'<div style="font-size:16px;line-height:1.6">'+t.note+'</div>':'')+'<div class="hsx-calc">'+t.calc.map(function(c){
      if(c.opts)return '<div class="ro"><b class="l">'+c.l+'</b>'+c.opts.map(function(o,j){return '<button type="button" class="hsx-pill'+(j==(c.v||0)?' on':'')+'" data-k="'+c.k+'" data-v="'+j+'">'+o+'</button>';}).join('')+'</div>';
      return '<div class="ro"><b class="l">'+c.l+'</b><input type="range" data-k="'+c.k+'" min="'+c.min+'" max="'+c.max+'" step="'+(c.step||1)+'" value="'+c.v+'"><span class="v" data-v="'+c.k+'"></span></div>';}).join('')+'<div class="out"></div></div>';
     var f=t.out;t.init=function(el){function val(){var o={};t.calc.forEach(function(c){if(c.opts){var b=el.querySelector('.hsx-pill.on[data-k="'+c.k+'"]');o[c.k]=b?+b.dataset.v:0;}else{o[c.k]=+el.querySelector('input[data-k="'+c.k+'"]').value;var s=el.querySelector('[data-v="'+c.k+'"]');if(s)s.textContent=(c.f?c.f(o[c.k]):o[c.k])+(c.u?' '+c.u:'');}});return o;}
      function draw(){el.querySelector('.out').innerHTML=f(val());}
      el.addEventListener('input',draw);el.addEventListener('click',function(e){var b=e.target.closest('.hsx-pill[data-k]');if(!b)return;el.querySelectorAll('.hsx-pill[data-k="'+b.dataset.k+'"]').forEach(function(x){x.classList.toggle('on',x==b);});draw();});draw();};}
    h+='<div class="hsx-card" data-t="'+i+'"><h3>'+t.h+'</h3>'+t.html+'</div>';});
  h+='<div class="hsx-card"><div class="hsx-qh"><h3 style="margin:0">고등 확인 퀴즈 <span class="hsx-sc" style="font-size:17px;font-weight:400"></span></h3><button type="button" class="hsx-pill hsx-new">↺ 새 문제 뽑기</button></div><div class="hsx-quiz" id="hsx-quiz"></div></div>';
  sec.innerHTML=h;
  (D.tools||[]).forEach(function(t,i){if(t.init)t.init(sec.querySelector('[data-t="'+i+'"]'));});
  var box=sec.querySelector('#hsx-quiz'),sc=sec.querySelector('.hsx-sc');
  function quiz(){
    var list=shuffle(D.bank).slice(0,Math.min(D.n||6,D.bank.length)),got=0,done=0;
    box.innerHTML='';
    list.forEach(function(q,k){
      var c=document.createElement('div');c.className='hsx-q';
      if(q.b&&!q.o)q.o=['ㄱ','ㄷ','ㄱ, ㄴ','ㄴ, ㄷ','ㄱ, ㄴ, ㄷ'];
      var ord=q.b||q.fix?q.o.map(function(x,i){return i;}):shuffle(q.o.map(function(x,i){return i;}));
      var bx=q.b?'<div class="bx"><div class="bxt">&lt;보 기&gt;</div>'+q.b.map(function(t,i){return '<div>'+'ㄱㄴㄷㄹ'[i]+'. '+t+'</div>';}).join('')+'</div>':'';
      c.innerHTML='<div class="qt"><b>'+(k+1)+'.</b> '+q.q+'</div>'+(q.f||'')+bx+ord.map(function(i,j){return '<button type="button" class="op" data-i="'+i+'">'+'①②③④⑤⑥'[j]+' '+q.o[i]+'</button>';}).join('')+'<div class="ex">'+q.e+'</div>';
      c.addEventListener('click',function(ev){var b=ev.target.closest('.op');if(!b||c.classList.contains('done'))return;
        var ok=+b.dataset.i===q.a;b.classList.add(ok?'ok':'no');
        if(!ok)c.querySelector('.op[data-i="'+q.a+'"]').classList.add('ok');
        c.classList.add('done');done++;if(ok)got++;sc.textContent=got+' / '+list.length;});
      box.appendChild(c);
    });
    sc.textContent='0 / '+list.length;
  }
  sec.querySelector('.hsx-new').onclick=quiz;quiz();
  return sec;
}
function init(){
  var bar=document.querySelector('.tbx'),R=bar&&bar.querySelector('.tbx-r');
  var L0=null;if(!R){R=document.querySelector('.qb-tabs,.maintabs');if(!R)return false;bar=R.closest('.toprow')||R;if(bar!==R)L0=bar.querySelector('.tabs');}
  var acc=(getComputedStyle(bar).getPropertyValue('--tbx-c')||'').trim()||(function(){var h=document.querySelector('h1'),c=h&&(h.dataset.acc||getComputedStyle(h).color),m=c&&c.match(/\d+/g);return m&&Math.max(+m[0],+m[1],+m[2])<170?c:'#2E3445';})();
  var sec=build(acc),L=bar.querySelector('.tbx-l')||L0,hid=[],on=false;
  bar.parentNode.insertBefore(sec,bar.nextSibling);
  var hb=document.createElement('button');hb.type='button';hb.className=(R.querySelector('button')||{}).className||'';hb.classList.remove('on');hb.textContent='③ 고등학교';R.appendChild(hb);
  var others=[].slice.call(R.querySelectorAll('button')).filter(function(b){return b!==hb;});
  function set(v){
    if(v===on)return;on=v;
    if(v){var n=sec.nextElementSibling;while(n){if(!n.classList.contains('hsx-hide')&&n.tagName!=='SCRIPT'&&n.tagName!=='STYLE'){n.classList.add('hsx-hide');hid.push(n);}n=n.nextElementSibling;}
      others.forEach(function(b){b.dataset.hsxOn=b.classList.contains('on')?'1':'';b.classList.remove('on');});if(L)L.classList.add('hsx-hide');}
    else{hid.forEach(function(n){n.classList.remove('hsx-hide');});hid=[];if(L)L.classList.remove('hsx-hide');}
    sec.classList.toggle('hsx-hide',!v);hb.classList.toggle('on',v);
  }
  hb.onclick=function(){set(true);window.scrollTo(0,0);};
  others.forEach(function(b){b.addEventListener('click',function(){set(false);},true);});
  set(true);return true;
}
function go(){if(!init()){var k=0,t=setInterval(function(){if(init()||++k>30)clearInterval(t);},150);}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
