// Traînée d'étoiles qui suit la souris (ordinateur uniquement)
(function () {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var last = 0;
  var colors = ['#F3C13C', '#E8862A'];
  document.addEventListener('pointermove', function (e) {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    var t = Date.now();
    if (t - last < 45) return;
    last = t;
    var s = 8 + Math.round(Math.random() * 10);
    var wrap = document.createElement('div');
    wrap.className = 'vgb-spark';
    wrap.setAttribute('aria-hidden', 'true');
    wrap.style.left = e.clientX + 'px';
    wrap.style.top = e.clientY + 'px';
    wrap.style.transform = 'rotate(' + Math.round(Math.random() * 360) + 'deg)';
    var c = Math.random() < 0.55 ? colors[0] : colors[1];
    wrap.innerHTML = '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '"><path d="M12 1.5l2.6 7.1 7.4.4-5.8 4.6 2 7.2L12 16.7l-6.2 4.1 2-7.2L2 9l7.4-.4z" fill="' + c + '"/></svg>';
    document.body.appendChild(wrap);
    setTimeout(function () { wrap.remove(); }, 900);
  });
})();
