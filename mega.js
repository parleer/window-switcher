// The mega hero: plays the slides in site-src/mega/mega-hero.md on the screen drawn in
// partials/mega.html. Change the script first, then the steps here to match.
//
// With #still=<name> in the URL it shows one state and stops, for rendering pictures:
// desktop-1, desktop-2, switcher, letters, search.
(function () {
  var root = document.querySelector('[data-mega]');
  if (!root) return;
  var screen = root.querySelector('.mega-screen');
  var $ = function (s) { return root.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(root.querySelectorAll(s)); };

  // The screen is 1440 × 900 points, scaled to fit its box.
  var fit = function () { screen.style.transform = 'scale(' + root.clientWidth / 1440 + ')'; };
  fit();
  window.addEventListener('resize', fit);

  // The heading and text above the screen: one part of the story at a time.
  var copy = function (part) {
    Array.prototype.forEach.call(document.querySelectorAll('[data-copy]'), function (c) {
      c.classList.toggle('on', c.getAttribute('data-copy') === part);
    });
  };
  var keys = $('[data-keys]'), panel = $('[data-panel]'), hint = $('[data-hint]');
  var field = $('[data-search]'), query = $('[data-query]');
  var hintStart = hint.textContent;

  // Windows back to front on each desktop; the one shown in front moves to the end.
  var stack = { 1: ['m1', 's1', 'i1', 'c2', 'c1', 'i2', 's2'], 2: ['n1', 'f1', 'l1', 'c4', 'c3', 'i3'] };
  var apps = {
    s: ['Safari', 'File Edit View History Bookmarks Window Help'],
    c: ['Google Chrome', 'File Edit View History Bookmarks Profiles Tab Window Help'],
    i: ['iTerm2', 'Shell Edit View Session Scripts Profiles Window Help']
  };
  var time = { 1: 'Thu Nov 26  9:41 AM', 2: 'Thu Nov 26  9:42 AM' };
  var current = 1;

  // Desktop 1 or 2, with `top` in front. The desktops slide unless `instant`.
  var show = function (desk, top, instant) {
    screen.classList.toggle('instant', !!instant);
    $$('.mg-desk').forEach(function (d) {
      var n = +d.getAttribute('data-desk');
      d.style.transform = 'translateX(' + (n - desk) * 100 + '%)';
    });
    var order = stack[desk].filter(function (w) { return w !== top; }).concat(top);
    order.forEach(function (name, z) {
      var w = $('[data-win="' + name + '"]');
      w.style.zIndex = z + 1;
      w.classList.toggle('back', name !== top);
    });
    var app = apps[top.charAt(0)];
    $('[data-menu-app]').textContent = app[0];
    $('[data-menu-items]').innerHTML = app[1].split(' ').map(function (m) { return '<span>' + m + '</span>'; }).join('');
    $('[data-menu-space]').textContent = 'Desktop ' + desk;
    $('[data-menu-time]').textContent = time[desk];
    $$('.mg-switcher .sw-win[data-desk] .sw-space').forEach(function (icon) {
      icon.hidden = +icon.parentNode.getAttribute('data-desk') === desk;
    });
    current = desk;
    if (instant) setTimeout(function () { screen.classList.remove('instant'); }, 50);
  };

  var press = function () {
    keys.innerHTML = Array.prototype.map.call(arguments, function (k) { return '<kbd>' + k + '</kbd>'; }).join('');
  };
  var open = function (on) { panel.classList.toggle('off', !on); };
  var select = function (key) {
    $$('.mg-switcher .sel').forEach(function (s) { s.classList.remove('sel'); });
    var row = key && $('.mg-switcher [data-sel="' + key + '"]');
    if (row) row.classList.add('sel');
  };
  var focus = function (app) {
    $$('.mg-switcher .sw-group').forEach(function (g) {
      var on = g.getAttribute('data-app') === app;
      g.classList.toggle('dim', !!app && !on);
      g.classList.toggle('focus', on);
    });
    hint.textContent = app ? 'iTerm2: press a window\'s letter · arrows and ↩ to choose · esc back' : hintStart;
  };
  // Keeps the rows whose data-text has every word, as the app's search does.
  var filter = function (q) {
    var words = q.toLowerCase().split(/\s+/).filter(Boolean);
    $$('.mg-switcher .sw-col').forEach(function (col) {
      var colShown = false;
      Array.prototype.forEach.call(col.querySelectorAll('.sw-group'), function (g) {
        var shown = false, label = null, labelShown = false;
        Array.prototype.forEach.call(g.children, function (r) {
          if (r.classList.contains('sw-prof')) { if (label) label.hidden = !labelShown; label = r; labelShown = false; return; }
          if (r.classList.contains('sw-div')) { r.hidden = words.length > 0; return; }
          var text = r.getAttribute('data-text');
          if (text === null) return;
          var hit = words.every(function (w) { return text.indexOf(w) !== -1; });
          r.hidden = !hit;
          if (hit) { shown = true; labelShown = true; }
        });
        if (label) label.hidden = !labelShown;
        g.hidden = !shown;
        if (shown) colShown = true;
      });
      col.hidden = !colShown;
    });
    if (words.length) {
      $$('.mg-switcher .sel').forEach(function (s) { s.classList.remove('sel'); });
      var first = $('.mg-switcher .sw-win[data-text]:not([hidden])');
      if (first) first.classList.add('sel');
    }
  };
  var search = function (on) {
    field.hidden = !on; query.textContent = ''; filter('');
    hint.textContent = on ? 'Type to filter · arrows and ↩ to choose · / for shortcut keys · esc clear search' : hintStart;
  };

  // ---- the slides (mega-hero.md) ----------------------------------------------------------
  // Three parts, each long enough to read its heading: pick a window (with a quiet go-back at
  // the end), search, and go back.
  var start = function () {
    open(false); focus(null); search(false); press(); select('inbox');
    show(1, 's2', true);
    copy('pick');
  };
  var steps = [
    // Pick: ⌥ Tab, i, f → the server tab on Desktop 2
    [2000, function () { press('⌥', 'Tab'); }],
    [2300, function () { open(true); }],
    [4300, function () { press('i'); focus('iterm'); select('tests'); }],
    [5800, function () { press('i', 'f'); select('server'); }],
    [6100, function () { open(false); focus(null); show(2, 'i3'); }],
    [7200, function () { press(); }],
    // (a quiet go-back to Safari, so the next part starts from Desktop 1)
    [8600, function () { press('⌥', 'Tab'); select('hn'); open(true); }],
    [9700, function () { press('↩'); }],
    [9950, function () { open(false); show(1, 's2'); }],
    [10900, function () { press(); }],
    // Search: ⌥ Tab, /, acme, ↩ → the Acme inbox on Desktop 2
    [11800, function () { copy('search'); }],
    [13300, function () { press('⌥', 'Tab'); select('server'); open(true); }],
    [14600, function () { press('/'); search(true); }]
  ];
  'acme'.split('').forEach(function (c, i) {
    steps.push([15100 + i * 200, function () { var q = 'acme'.slice(0, i + 1); query.textContent = q; press('/', q); filter(q); }]);
  });
  steps = steps.concat([
    [17300, function () { press('↩'); }],
    [17550, function () { open(false); search(false); show(2, 'c3'); }],
    [18600, function () { press(); }],
    // Back: ⌥ Tab ↩ → Hacker News on Desktop 1, where the loop started
    [19800, function () { copy('back'); }],
    [21300, function () { press('⌥', 'Tab'); select('hn'); open(true); }],
    [23300, function () { press('↩'); }],
    [23550, function () { open(false); show(1, 's2'); }],
    [24600, function () { press(); }]
  ]);
  var length = 27500;

  // Stills, for rendering pictures of single states.
  var still = (location.hash.match(/still=([\w-]+)/) || [])[1];
  if (still) {
    start();
    if (still === 'desktop-2') show(2, 'i3', true);
    if (still === 'switcher') open(true);
    if (still === 'letters') { open(true); focus('iterm'); select('tests'); }
    if (still === 'search') { open(true); search(true); query.textContent = 'acme'; filter('acme'); }
    return;
  }

  // The three parts, where each starts, and the screen at that moment (so a dot can jump there).
  var parts = [
    { name: 'pick', at: 0, set: function () { start(); } },
    { name: 'search', at: 11800, set: function () { start(); copy('search'); } },
    { name: 'back', at: 19800, set: function () { start(); show(2, 'c3', true); copy('back'); } }
  ];

  // Plays from `from` ms into the loop, then the whole loop again, and again.
  var timers = [], loopStart = 0;
  var play = function (from) {
    timers.forEach(clearTimeout);
    timers = [];
    var part = parts.filter(function (p) { return p.at <= from; }).pop();
    part.set();
    loopStart = performance.now() - from;
    steps.forEach(function (s) {
      if (s[0] >= from) timers.push(setTimeout(s[1], s[0] - from));
    });
    timers.push(setTimeout(function () { play(0); }, length - from));
  };

  // The dots: the current part's stretches and fills as it plays; clicking one jumps there.
  var dots = Array.prototype.slice.call(document.querySelectorAll('.mega-dots [data-part]'));
  dots.forEach(function (dot) {
    dot.addEventListener('click', function () {
      var part = parts.filter(function (p) { return p.name === dot.getAttribute('data-part'); })[0];
      play(part.at);
    });
  });
  var tick = function () {
    var t = Math.min(performance.now() - loopStart, length);
    parts.forEach(function (p, i) {
      var end = i + 1 < parts.length ? parts[i + 1].at : length;
      var on = t >= p.at && t < end;
      var dot = dots[i];
      if (!dot) return;
      if (on) dot.setAttribute('aria-current', 'step'); else dot.removeAttribute('aria-current');
      dot.firstElementChild.style.width = on ? ((t - p.at) / (end - p.at) * 100) + '%' : '0';
    });
    requestAnimationFrame(tick);
  };
  // ‹ › and swipes: the part before or after the one playing, wrapping round.
  // (Not `current`: that's the desktop being shown.)
  var playingPart = function () {
    var t = performance.now() - loopStart, i = 0;
    parts.forEach(function (p, n) { if (t >= p.at) i = n; });
    return i;
  };
  var step = function (by) { play(parts[(playingPart() + by + parts.length) % parts.length].at); };
  Array.prototype.forEach.call(document.querySelectorAll('.mega-arrow'), function (b) {
    b.addEventListener('click', function () { step(+b.getAttribute('data-step')); });
  });
  var laptop = document.querySelector('.mbp'), touch = null;
  if (laptop) {
    laptop.addEventListener('touchstart', function (e) {
      touch = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
    }, { passive: true });
    laptop.addEventListener('touchend', function (e) {
      if (!touch) return;
      var dx = e.changedTouches[0].clientX - touch.x, dy = e.changedTouches[0].clientY - touch.y;
      touch = null;
      // A sideways swipe of 40 points or more; anything mostly vertical is a scroll.
      if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
    }, { passive: true });
  }

  play(0);
  requestAnimationFrame(tick);
})();
