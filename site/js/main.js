(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* menu */
  var burger = $('#burger'), nav = $('#nav');
  function menu(open) { nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen'); document.body.style.overflow = open ? 'hidden' : ''; }
  burger.addEventListener('click', function () { menu(!nav.classList.contains('open')); });
  $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { menu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); burger.focus(); } });

  /* situation selector: tabs with arrow-key support */
  var tabs = $$('[role=tab]');
  function select(t, focus) {
    tabs.forEach(function (x) { var on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; });
    $$('.panel').forEach(function (p) { p.classList.toggle('on', p.id === t.getAttribute('aria-controls')); });
    if (focus) t.focus();
    if (window.gsap && !reduce) gsap.from('.panel.on .panel-bd > *', { y: 16, opacity: 0, duration: .45, stagger: .07, ease: 'power2.out' }); /* situation-swap */
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(t); });
    t.addEventListener('keydown', function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); select(tabs[(i + d + tabs.length) % tabs.length], true); } });
  });

  /* "schriftlich schildern" preselects the topic in the form */
  $$('[data-pick]').forEach(function (a) { a.addEventListener('click', function () { $$('input[name=anliegen]').forEach(function (r) { if (r.value === a.dataset.pick) r.checked = true; }); }); });

  /* rights card: save as PNG or print */
  var save = $('#card-save');
  if (save) {
    save.addEventListener('click', function () {
      var w = 1013, h = 638, c = document.createElement('canvas'), x = c.getContext('2d'); c.width = w; c.height = h;
      var card = $('#card'), lines = $('.card-s', card).innerText.split('\n').filter(Boolean), v = $('.card-v', card).innerText.split('\n').filter(Boolean);
      var draw = function () {
        x.fillStyle = '#121316'; x.fillRect(0, 0, w, h); x.fillStyle = '#C7301F'; x.fillRect(0, 0, 22, h);
        x.fillStyle = '#FF7A68'; x.font = '700 26px Public, sans-serif'; x.fillText('MEINE RECHTE', 70, 90);
        x.fillStyle = '#fff'; x.font = '800 48px Schibsted, sans-serif'; var y = 190;
        lines.forEach(function (l) { var words = l.split(' '), cur = ''; words.forEach(function (wd) { if (x.measureText(cur + wd).width > w - 130) { x.fillText(cur, 70, y); y += 62; cur = ''; } cur += wd + ' '; }); x.fillText(cur, 70, y); y += 74; });
        x.font = '400 28px Public, sans-serif'; y = h - 40 - (v.length - 1) * 40; v.forEach(function (l, i) { x.fillStyle = i === 1 ? '#fff' : '#C4C7CE'; x.fillText(l, 70, y + i * 40); });
        c.toBlob(function (b) { var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'meine-rechte-eisenberg.png'; document.body.appendChild(a); a.click(); a.remove(); });
      };
      (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(draw);
    });
    $('#card-print').addEventListener('click', function () { window.print(); });
  }

  /* objection deadline: two weeks from service, moved to the next working day (§ 43 StPO), Bavarian holidays */
  function key(d) { return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function plus(d, n) { var r = new Date(d.getFullYear(), d.getMonth(), d.getDate()); r.setDate(r.getDate() + n); return r; }
  function easter(y) { var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451); return new Date(y, Math.floor((h + l - 7 * m + 114) / 31) - 1, ((h + l - 7 * m + 114) % 31) + 1); }
  function holidays(y) { var e = easter(y), s = {}; [[0, 1], [0, 6], [4, 1], [7, 15], [9, 3], [10, 1], [11, 25], [11, 26]].forEach(function (p) { s[key(new Date(y, p[0], p[1]))] = 1; }); [-2, 1, 39, 50, 60].forEach(function (n) { s[key(plus(e, n))] = 1; }); return s; }
  function deadline(served) { var d = plus(served, 14); while (d.getDay() === 0 || d.getDay() === 6 || holidays(d.getFullYear())[key(d)]) d = plus(d, 1); return d; }
  var fr = $('#fr');
  if (fr) fr.addEventListener('submit', function (e) {
    e.preventDefault();
    var inp = $('#fr-d'), err = $('#fr-e'), res = $('#fr-r'), m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(inp.value), today = new Date(); today.setHours(0, 0, 0, 0);
    var d = m ? new Date(+m[1], +m[2] - 1, +m[3]) : null, msg = !d || d.getFullYear() < 2000 ? 'Bitte geben Sie das Zustelldatum ein.' : d > today ? 'Das Zustelldatum kann nicht in der Zukunft liegen.' : '';
    err.textContent = msg; err.hidden = !msg; if (msg) { res.hidden = true; inp.focus(); return; }
    var end = deadline(d), left = Math.round((end - today) / 864e5);
    var date = end.toLocaleDateString('de-DE', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' });
    res.innerHTML = left < 0 ? '<p class="big">Die Frist ist rechnerisch abgelaufen.</p><p>Sie endete am ' + date + '. In Ausnahmefällen kommt Wiedereinsetzung in Betracht (§ 44 StPO), auch dafür gilt eine kurze Frist. Rufen Sie sofort an.</p>'
      : '<p>Letzter Tag für den Einspruch</p><p class="big">' + date + '</p><p><span class="left">' + (left === 0 ? 'Heute, bis 24 Uhr' : left === 1 ? 'Noch 1 Tag' : 'Noch ' + left + ' Tage') + '</span></p><p>Der Einspruch muss bis dahin beim Gericht eingegangen sein.</p>';
    res.hidden = false;
    if (window.gsap && !reduce) gsap.from(res.children, { y: 12, opacity: 0, duration: .4, stagger: .08 }); /* deadline-reveal */
  });

  /* practice areas: case files that stack while scrolling; the tabs jump to a file */
  var files = $$('.file'), stacked = window.matchMedia('(min-width: 901px) and (min-height: 620px)');
  function fileOn(i) { files.forEach(function (f, j) { f.classList.toggle('on', i === j); }); }
  function fileSpy() {
    if (!stacked.matches || !files.length) return;
    var cur = 0; files.forEach(function (f, i) { if (f.getBoundingClientRect().top <= 130) cur = i; }); fileOn(cur);
  }
  window.addEventListener('scroll', fileSpy, { passive: true }); fileSpy();
  files.forEach(function (f, i) {
    $('.file-tab', f).addEventListener('click', function () {
      if (!stacked.matches) return;
      var list = f.parentElement, gap = parseFloat(getComputedStyle(f).marginBottom) || 0;
      var top = list.getBoundingClientRect().top + window.scrollY + i * (files[0].offsetHeight + gap) - 92;
      window.scrollTo({ top: top, behavior: reduce ? 'auto' : 'smooth' }); fileOn(i);
    });
  });

  /* parallax: photo and text of each case file drift at different speeds */
  function parallax() {
    if (reduce || !files.length) return;
    var vh = window.innerHeight, on = stacked.matches, listTop = files[0].parentElement.getBoundingClientRect().top + window.scrollY;
    var step = files[0].offsetHeight + (parseFloat(getComputedStyle(files[0]).marginBottom) || 0);
    files.forEach(function (f, i) {
      var t;
      if (on) t = (window.scrollY - (listTop + i * step - 92)) / (vh * .9);
      else { var r = f.getBoundingClientRect(); t = (vh / 2 - (r.top + r.height / 2)) / vh; }
      t = Math.max(-1, Math.min(1, t));
      var img = f.querySelector('.file-img img, .file-img .ph'), tx = f.querySelector('.file-tx');
      if (img) img.style.transform = 'translate3d(0,' + (t * 52).toFixed(1) + 'px,0)';
      tx.style.transform = on ? 'translate3d(0,' + (t * -22).toFixed(1) + 'px,0)' : '';
    });
  }
  window.addEventListener('scroll', parallax, { passive: true }); window.addEventListener('resize', parallax); parallax();

  /* stages: hover or focus highlights as well as scroll */
  var st = $$('.stage');
  function stage(i) { st.forEach(function (x, j) { x.classList.toggle('on', i === j); x.classList.toggle('done', j < i); }); }
  st.forEach(function (s, i) { s.addEventListener('focus', function () { stage(i); }); });

  /* scroll-driven sections */
  function scrollStory() {
    if (!$('#verfahren')) return;
    var mm = gsap.matchMedia(), procSec = $('#verfahren'), line = $('.line i');

    /* stage-steps (wide screens): the timeline holds still, the line runs and one card after another changes colour */
    mm.add('(min-width: 1101px) and (min-height: 620px)', function () {
      procSec.classList.add('pinned'); stage(0);
      ScrollTrigger.create({ trigger: procSec, start: 'top top+=76', end: 'bottom bottom', onUpdate: function (s) { line.style.setProperty('--p', s.progress); stage(Math.min(st.length - 1, Math.floor(s.progress * st.length))); } });
      line.style.setProperty('--p', 0);
      return function () { procSec.classList.remove('pinned'); };
    });

    /* stage-steps (smaller screens): the card in the middle of the screen changes colour */
    mm.add('(max-width: 1100px), (max-height: 619px)', function () {
      var pick = function () {
        var vh = window.innerHeight, r = $('.stages').getBoundingClientRect(), row = st[0].offsetTop === st[st.length - 1].offsetTop;
        var p = row ? (vh * .8 - r.top) / (vh * .55) : (vh * .65 - r.top) / r.height;
        p = Math.max(0, Math.min(1, p));
        line.style.setProperty('--p', p); stage(Math.min(st.length - 1, Math.floor(p * st.length)));
      };
      window.addEventListener('scroll', pick, { passive: true }); pick();
      return function () { window.removeEventListener('scroll', pick); };
    });
  }

  /* enquiry form */
  var kf = $('#kf');
  if (kf) kf.addEventListener('submit', function (e) {
    e.preventDefault(); if (kf.website.value) return;
    var bad = function (el, m) { var p = el.closest('.fl').querySelector('.err'); p.textContent = m; p.hidden = !m; m ? el.setAttribute('aria-invalid', 'true') : el.removeAttribute('aria-invalid'); return !m; };
    var ok = bad(kf.elements.name, kf.elements.name.value.trim().length < 2 ? 'Bitte geben Sie Ihren Namen an.' : '');
    ok = bad(kf.elements.tel, /^[+()\d][\d\s\/()+\-]{5,}$/.test(kf.elements.tel.value.trim()) ? '' : 'Bitte geben Sie eine gültige Telefonnummer an.') && ok;
    ok = bad(kf.elements.consent, kf.elements.consent.checked ? '' : 'Bitte stimmen Sie der Verarbeitung zu.') && ok;
    if (!ok) { var f = $('[aria-invalid]', kf); if (f) f.focus(); return; }
    location.href = kf.getAttribute('action'); /* no mail endpoint configured yet */
  });

  /* topic handed over in the link preselects the form */
  var want = new URLSearchParams(location.search).get('anliegen');
  if (want) $$('input[name=anliegen]').forEach(function (r) { if (r.value === want) r.checked = true; });

  /* services page: mark the section being read */
  var sn = $('.subnav');
  if (sn) {
    var links = $$('a', sn), secs = $$('[data-sec]'), bar = sn.firstElementChild;
    var spy = function () {
      var cur = null; secs.forEach(function (x) { if (x.getBoundingClientRect().top <= window.innerHeight * .4) cur = x.id; });
      links.forEach(function (a) { var on = a.getAttribute('href') === '#' + cur; if (on && !a.classList.contains('on')) bar.scrollTo({ left: a.offsetLeft - bar.clientWidth / 2 + a.offsetWidth / 2 }); a.classList.toggle('on', on); });
    };
    window.addEventListener('scroll', spy, { passive: true }); spy();
  }

  function init() {
    if (!window.gsap || !window.ScrollTrigger || reduce) { $$('[data-stagger]>*').forEach(function (x) { x.style.opacity = 1; x.style.transform = 'none'; }); return; }
    gsap.registerPlugin(ScrollTrigger);
    var tb = $$('.tabs button'); if (tb.length) gsap.from(tb, { y: 24, opacity: 0, duration: .6, stagger: .07, delay: .5, ease: 'power3.out' }); /* tabs-intro */
    $$('[data-reveal]').forEach(function (el) { gsap.from(el, { y: 30, opacity: 0, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } }); });
    $$('[data-stagger]').forEach(function (el) { gsap.to(el.children, { y: 0, opacity: 1, duration: .6, stagger: .1, scrollTrigger: { trigger: el, start: 'top 85%', once: true } }); });
    var card = $('#card'); if (card) gsap.from(card, { rotate: 6, y: 60, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: card, start: 'top 85%', once: true } }); /* card-deal */
    $$('[data-par]').forEach(function (par) { gsap.fromTo(par.querySelector('img,.ph'), { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: par, start: 'top bottom', end: 'bottom top', scrub: true } }); }); /* image-parallax */
    scrollStory();
  }
  if (document.readyState === 'complete') init(); else window.addEventListener('load', init);
})();
