(function () {
  var root = document.documentElement;
  function lang() { return root.getAttribute('data-lang') === 'es' ? 'es' : 'en'; }

  // Language toggle
  var lb = document.getElementById('langbtn');
  if (lb) lb.addEventListener('click', function () {
    var next = lang() === 'es' ? 'en' : 'es';
    root.setAttribute('data-lang', next);
    root.setAttribute('lang', next);
    try { localStorage.setItem('lang', next); } catch (e) {}
    updateDesc();
  });

  // Cursor + orbs parallax
  var cursor = document.getElementById('cursor');
  var orb1 = document.querySelector('.orb-1');
  var orb2 = document.querySelector('.orb-2');
  if (cursor && window.matchMedia('(pointer:fine)').matches) {
    document.addEventListener('mousemove', function (e) {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
      var x = e.clientX / window.innerWidth - 0.5, y = e.clientY / window.innerHeight - 0.5;
      if (orb1) orb1.style.transform = 'translate(' + x * -40 + 'px,' + y * -40 + 'px)';
      if (orb2) orb2.style.transform = 'translate(' + x * 40 + 'px,' + y * 40 + 'px)';
    });
    document.querySelectorAll('a, button, .card').forEach(function (el) {
      el.addEventListener('mouseenter', function () { cursor.classList.add('hovered'); });
      el.addEventListener('mouseleave', function () { cursor.classList.remove('hovered'); });
    });
  } else if (cursor) { cursor.style.display = 'none'; }

  // Flora (v1 shapes)
  var fc = document.getElementById('flora-container');
  if (fc) {
    var shapes = [
      '<path d="M35,35 h30 v30 h-30 z M35,5 v30 h30 v-30 z M5,35 h30 v30 h-30 z M65,35 h30 v30 h-30 z M35,65 h30 v30 h-30 z" />',
      '<path d="M50,20 C60,0 90,0 80,30 C100,40 100,70 80,80 C90,100 60,100 50,80 C40,100 10,100 20,80 C0,70 0,40 20,30 C10,0 40,0 50,20 Z" />',
      '<polygon points="50,0 63,30 98,35 68,55 79,90 50,70 21,90 32,55 2,35 37,30" />'
    ];
    for (var i = 0; i < 6; i++) {
      var el = document.createElement('div');
      el.className = 'flora';
      el.style.left = Math.random() * 80 + 10 + 'vw';
      el.style.top = Math.random() * 80 + 10 + 'vh';
      el.style.animationDelay = Math.random() * 5 + 's';
      el.innerHTML = '<svg viewBox="0 0 100 100" width="120" height="120" style="overflow:visible" fill="currentColor">' + shapes[Math.floor(Math.random() * shapes.length)] + '</svg>';
      fc.appendChild(el);
    }
  }

  // Works filters
  var btns = document.querySelectorAll('#filters .filter-btn');
  var desc = document.getElementById('desc-text');
  var current = 'all';
  function updateDesc() {
    if (!desc) return;
    var a = document.querySelector('#filters .filter-btn.active');
    if (a) desc.textContent = a.getAttribute('data-' + lang());
  }
  btns.forEach(function (b) {
    b.addEventListener('click', function () {
      current = b.getAttribute('data-f');
      btns.forEach(function (x) { x.classList.toggle('active', x === b); });
      var shown = 0;
      document.querySelectorAll('#grid .card').forEach(function (c) {
        var ok = current === 'all' || (' ' + c.getAttribute('data-lines') + ' ').indexOf(' ' + current + ' ') > -1;
        c.hidden = !ok; if (ok) shown++;
      });
      var em = document.getElementById('empty'); if (em) em.hidden = shown > 0;
      updateDesc();
    });
  });

  // Home: altitude transect
  if (document.body.classList.contains('home')) {
    var altV = document.getElementById('alt-val'), zoneV = document.getElementById('zone-val');
    var zones = {
      paramo: ['var(--bg-paramo)', '#111', '#fff', '#e0e0e0', 'PÁRAMO'],
      bogota: ['var(--bg-bogota)', '#000', 'var(--neon-green)', '#555', 'BOGOTÁ'],
      magdalena: ['var(--bg-barranca)', '#fff', '#ff5e00', '#1a3c34', 'MAGDALENA']
    };
    var last = 'paramo';
    function onScroll() {
      var max = document.body.scrollHeight - window.innerHeight;
      var p = max > 0 ? window.scrollY / max : 0;
      if (altV) altV.textContent = Math.round(3200 - p * 3150);
      var z = p < 0.25 ? 'paramo' : p < 0.6 ? 'bogota' : 'magdalena';
      if (z === last) return; last = z;
      var s = zones[z];
      document.body.style.backgroundColor = s[0];
      document.body.style.color = s[1];
      if (orb1) orb1.style.background = s[2];
      if (orb2) orb2.style.background = s[3];
      if (zoneV) zoneV.textContent = s[4];
      document.body.setAttribute('data-zone', z);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
})();
