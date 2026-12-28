(function () {
  'use strict';
  var WA = '5493872105761';

  /* Year */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* Sticky header shadow */
  var header = document.getElementById('header');
  window.addEventListener('scroll', function () {
    header.classList.toggle('scrolled', window.scrollY > 10);
  }, { passive: true });

  /* Mobile menu */
  var menuBtn = document.getElementById('menuBtn');
  var nav = document.getElementById('mainNav');
  menuBtn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }
  });

  /* Reveal on scroll + counters + bars */
  function animateCount(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    if (!target) return;
    var dur = 1400, start = null;
    function tick(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString('es-AR');
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      en.target.classList.add('visible');
      en.target.querySelectorAll('[data-count]').forEach(animateCount);
      if (en.target.hasAttribute('data-count')) animateCount(en.target);
      en.target.querySelectorAll('.bar span').forEach(function (b) { b.style.width = getComputedStyle(b).getPropertyValue('--w'); });
      io.unobserve(en.target);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });

  /* Active nav link */
  var links = nav.querySelectorAll('a[href^="#"]');
  var secIo = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) {
        links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id); });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  ['inicio','materiales','como-funciona','impacto','servicios','nosotros','contacto'].forEach(function (id) {
    var s = document.getElementById(id); if (s) secIo.observe(s);
  });

  /* Material filters */
  var filterBtns = document.querySelectorAll('.filter-btn');
  var cards = document.querySelectorAll('#materialCards .card');
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var f = btn.getAttribute('data-filter');
      cards.forEach(function (c) {
        var show = f === 'all' || (c.getAttribute('data-cat') || '').split(' ').indexOf(f) !== -1;
        c.classList.toggle('hidden', !show);
      });
    });
  });

  /* Delivery builder -> WhatsApp */
  var form = document.getElementById('deliveryForm');
  var preview = document.getElementById('preview');
  var waSend = document.getElementById('waSend');
  function buildMessage() {
    var name = document.getElementById('fName').value.trim();
    var mat = document.getElementById('fMaterial').value;
    var qty = document.getElementById('fQty').value.trim();
    var zone = document.getElementById('fZone').value.trim();
    var note = document.getElementById('fNote').value.trim();
    var modeEl = form.querySelector('input[name="fMode"]:checked');
    var mode = modeEl ? modeEl.value : '';
    var lines = ['Hola La Flia, quiero reciclar ♻️'];
    if (name) lines.push('Soy ' + name + '.');
    lines.push('Material: ' + mat + (qty ? ' · Cantidad aprox.: ' + qty : ''));
    if (mode) lines.push('Forma de entrega: ' + mode);
    if (zone) lines.push('Zona: ' + zone);
    if (note) lines.push('Detalle: ' + note);
    lines.push('¿Me confirman cómo seguimos? ¡Gracias!');
    return lines.join('\n');
  }
  function refresh() {
    var msg = buildMessage();
    preview.textContent = msg;
    waSend.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg);
  }
  form.addEventListener('input', refresh);
  form.addEventListener('change', refresh);
  form.addEventListener('submit', function (e) { e.preventDefault(); refresh(); window.open(waSend.href, '_blank'); });
  refresh();

  /* Carrusel de fotos */
  var carousel = document.getElementById('carousel');
  if (carousel) {
    var track = document.getElementById('carouselTrack');
    var viewport = document.getElementById('carouselViewport');
    var dots = carousel.querySelectorAll('.car-dot');
    var counter = document.getElementById('carCounter');
    var total = track.children.length;
    var idx = 0, timer = null, startX = null;
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function go(i) {
      idx = ((i % total) + total) % total;
      track.style.transform = 'translateX(-' + (idx * 100) + '%)';
      dots.forEach(function (d, di) { d.classList.toggle('active', di === idx); });
      if (counter) counter.textContent = (idx + 1) + ' / ' + total;
    }
    function startAuto() { if (!reduced && !timer) timer = setInterval(function () { go(idx + 1); }, 5000); }
    function stopAuto() { if (timer) { clearInterval(timer); timer = null; } }
    function manual(i) { go(i); stopAuto(); startAuto(); }
    document.getElementById('carPrev').addEventListener('click', function () { manual(idx - 1); });
    document.getElementById('carNext').addEventListener('click', function () { manual(idx + 1); });
    dots.forEach(function (d) { d.addEventListener('click', function () { manual(parseInt(d.getAttribute('data-slide'), 10)); }); });
    viewport.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); manual(idx - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); manual(idx + 1); }
    });
    carousel.addEventListener('mouseenter', stopAuto);
    carousel.addEventListener('mouseleave', startAuto);
    carousel.addEventListener('focusin', stopAuto);
    carousel.addEventListener('focusout', startAuto);
    viewport.addEventListener('pointerdown', function (e) { startX = e.clientX; stopAuto(); });
    viewport.addEventListener('pointerup', function (e) {
      if (startX === null) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 40) go(idx + (dx < 0 ? 1 : -1));
      startX = null; startAuto();
    });
    document.addEventListener('visibilitychange', function () { document.hidden ? stopAuto() : startAuto(); });
    go(0); startAuto();
  }

  /* Lightbox de fotos */
  var lightbox = document.getElementById('lightbox');
  if (lightbox) {
    var lbImg = document.getElementById('lightboxImg');
    var lbCap = document.getElementById('lightboxCap');
    document.querySelectorAll('[data-full]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        lbImg.src = btn.getAttribute('data-full');
        lbImg.alt = btn.getAttribute('data-caption') || '';
        lbCap.textContent = btn.getAttribute('data-caption') || '';
        if (typeof lightbox.showModal === 'function') lightbox.showModal();
        else lightbox.setAttribute('open', '');
      });
    });
    document.getElementById('lightboxClose').addEventListener('click', function () { lightbox.close(); });
    lightbox.addEventListener('click', function (e) { if (e.target === lightbox) lightbox.close(); });
  }

  /* Copy button + toast */
  var toast = document.getElementById('toast');
  document.getElementById('copyBtn').addEventListener('click', function () {
    var msg = buildMessage();
    function done() {
      toast.classList.add('show');
      setTimeout(function () { toast.classList.remove('show'); }, 2600);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(msg).then(done, done);
    } else {
      var ta = document.createElement('textarea');
      ta.value = msg; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta); done();
    }
  });
})();
