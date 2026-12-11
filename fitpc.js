/* 컴퓨터(마우스) 화면에서 시뮬레이션의 실험 화면이 한 화면에 다 보이도록 배율을 맞춘다.
   아이패드·폰(터치 화면)에서는 아무것도 바꾸지 않는다. */
(function () {
  if (window.__fitpc) return; window.__fitpc = 1;
  if (!matchMedia('(pointer:fine) and (min-width:1000px)').matches) return;
  var de = document.documentElement, t;
  function main() {
    var best = null, area = 0;
    document.querySelectorAll('canvas,three-d-stage,iframe,svg,video').forEach(function (el) {
      var r = el.getBoundingClientRect(); if (!r.width || !r.height) return;
      if (el.tagName.toLowerCase() === 'svg' && r.width < 300) return;
      var a = r.width * r.height; if (a > area) { area = a; best = el; }
    });
    return best;
  }
  function fit() {
    de.style.zoom = 1;
    var el = main(); if (!el) return;
    var r = el.getBoundingClientRect(), bottom = r.bottom + scrollY;
    var p = el.closest('.card,.panel,section,div'); if (p) { var c = p.getBoundingClientRect(); bottom = Math.max(bottom, Math.min(c.bottom, r.bottom + 160) + scrollY); }
    var z = Math.max(0.6, Math.min(1, (innerHeight - 8) / (bottom + 12)));
    de.style.zoom = z;
  }
  function later() { clearTimeout(t); t = setTimeout(fit, 120); }
  addEventListener('load', later); addEventListener('resize', later);
  document.addEventListener('click', function (e) { if (e.target.closest('button,[role=tab]')) later(); }, true);
  later();
})();
