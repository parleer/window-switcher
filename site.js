// Small behaviours for the website: the switcher demos.
//
// Each demo is a .sw-desk with data-demo="<name>", drawn in HTML (partials/demo*.html) and
// played here as a list of timed steps on a loop. With Reduce Motion on, the same steps play,
// but the CSS turns the fades off, so each step simply appears: nothing slides or fades.
(function () {
  // The pieces every demo shares: the panel, the two keycaps at the bottom, the caption, the
  // menu bar, and which window is in front on which desktop (desktop 2 has the teal wallpaper).
  var Demo = function (el) {
    var $ = function (s) { return el.querySelector(s); };
    var d = {
      el: el, $: $,
      panel: $('[data-panel]'), hint: $('[data-hint]'), caption: $('[data-caption]'),
      k1: $('[data-k]'), k2: $('[data-k2]'),
      barApp: $('[data-bar-app]'), barSpace: $('[data-bar-space]')
    };
    d.hintStart = d.hint && d.hint.textContent;
    d.press = function (a, b) {
      d.k1.textContent = a || ''; d.k1.classList.toggle('off', !a);
      d.k2.textContent = b || ''; d.k2.classList.toggle('off', !b);
    };
    d.say = function (text) { d.caption.textContent = text; };
    d.open = function (on) { d.panel.classList.toggle('off', !on); };
    d.select = function (key) {
      el.querySelectorAll('.sel').forEach(function (s) { s.classList.remove('sel'); });
      var row = key && $('[data-sel="' + key + '"]');
      if (row) row.classList.add('sel');
    };
    // Shows desktop 1 or 2 with `top` in front and its app in the menu bar. Changing desktop
    // slides the old one out and the new one in, as macOS does; `instant` skips that (a loop
    // starting over).
    var wall = $('.sw-wall'), shown = null;
    d.show = function (desktop, top, app, time, instant) {
      var old = null, dir = desktop > shown ? 1 : -1;
      if (shown !== null && shown !== desktop && !instant && wall.animate) {
        old = wall.cloneNode(true);
        wall.parentNode.insertBefore(old, wall);
      }
      wall.classList.add('no-fade');
      wall.classList.toggle('teal', desktop === 2);
      wall.querySelectorAll('[data-front]').forEach(function (w) {
        w.classList.toggle('off', +w.getAttribute('data-desk') !== desktop);
        w.classList.toggle('top', w.getAttribute('data-front') === top);
      });
      d.barApp.textContent = app;
      d.barSpace.textContent = 'Desktop ' + desktop + ' · ' + time;
      el.querySelectorAll('.sw-win[data-desk] .sw-space').forEach(function (icon) {
        icon.hidden = +icon.parentNode.getAttribute('data-desk') === desktop;
      });
      shown = desktop;
      if (old) {
        var timing = { duration: 550, easing: 'cubic-bezier(.45, 0, .2, 1)' };
        old.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(' + (-dir * 100) + '%)' }], timing)
          .onfinish = function () { old.remove(); };
        wall.animate([{ transform: 'translateX(' + (dir * 100) + '%)' }, { transform: 'translateX(0)' }], timing);
      }
      setTimeout(function () { wall.classList.remove('no-fade'); }, 600);
    };
    // Brings another window on the same desktop to the front.
    d.raise = function (top, app) {
      wall.querySelectorAll('[data-front]').forEach(function (w) {
        w.classList.toggle('top', w.getAttribute('data-front') === top);
      });
      d.barApp.textContent = app;
    };
    return d;
  };

  // Plays [time, step] pairs, then starts over.
  var loop = function (reset, steps, length) {
    var run = function () {
      reset();
      steps.forEach(function (s) { setTimeout(s[1], s[0]); });
      setTimeout(run, length);
    };
    run();
  };

  var el;

  // ---- hero: in Mail, ⌥ Tab, t focuses Terminal (the rest dims), b picks its second window,
  // and you land on that window's desktop. Then ⌥ Tab ↩ goes back to Mail on Desktop 1, which
  // is where the loop starts, so it runs on without a jump.
  if ((el = document.querySelector('[data-demo="hero"]'))) (function (d) {
    var groups = d.el.querySelectorAll('.sw-group');
    var focus = function (app) {
      groups.forEach(function (g) {
        var on = g.getAttribute('data-app') === app;
        g.classList.toggle('dim', !!app && !on);
        g.classList.toggle('focus', on);
      });
      d.hint.textContent = app ? 'Terminal: press a window\'s letter · arrows and ↩ to choose · esc back' : d.hintStart;
    };
    loop(function () {
      d.open(false); focus(null); d.select('code'); d.press(null, null);
      d.show(1, 'mail', 'Mail', 'Tue 9:41', true);
      d.say('You\'re reading mail. The server is on another desktop.');
    }, [
      [900, function () { d.press('⌥', 'Tab'); }],
      [1150, function () { d.open(true); d.say('Press ⌥ Tab and let go. Every window, every desktop.'); }],
      [2600, function () { d.press('t'); focus('term'); d.select('term-a'); d.say('t for Terminal. Its windows get letters.'); }],
      [3900, function () { d.press('t', 'b'); d.select('term-b'); }],
      [4350, function () { d.open(false); d.show(2, 'term', 'Terminal', 'Tue 9:41'); d.say('b selects the server window on Desktop 2.'); }],
      [5200, function () { d.press(null, null); }],
      [6600, function () { d.press('⌥', 'Tab'); }],
      [6850, function () { focus(null); d.select('mail'); d.open(true); d.say('⌥ Tab: Mail, where you just were, is already selected.'); }],
      [8300, function () { d.press('↩'); }],
      [8550, function () { d.open(false); d.show(1, 'mail', 'Mail', 'Tue 9:42'); d.say('↩: back to your mail, on Desktop 1.'); }],
      [9500, function () { d.press(null, null); }]
    ], 11500);
  })(Demo(el));

  // ---- search: in Slack, ⌥ Tab, then / and "inbox acme" typed a letter at a time. Rows stay
  // only if every word is in their data-text, as in the app; ↩ opens the Acme inbox.
  if ((el = document.querySelector('[data-demo="search"]'))) (function (d) {
    var field = d.$('[data-search]'), query = d.$('[data-query]');
    var filter = function (q) {
      var words = q.toLowerCase().split(/\s+/).filter(Boolean);
      d.el.querySelectorAll('.sw-col').forEach(function (col) {
        var colShown = false;
        col.querySelectorAll('.sw-group').forEach(function (g) {
          var groupShown = false, label = null, labelShown = false;
          Array.prototype.forEach.call(g.children, function (row) {
            if (row.classList.contains('sw-prof')) {
              if (label) label.hidden = !labelShown;
              label = row; labelShown = false;
              return;
            }
            var text = row.getAttribute('data-text');
            if (text === null) return;
            var hit = words.every(function (w) { return text.indexOf(w) !== -1; });
            row.hidden = !hit;
            if (hit) { groupShown = true; labelShown = true; }
          });
          if (label) label.hidden = !labelShown;
          g.hidden = !groupShown;
          if (groupShown) colShown = true;
        });
        col.hidden = !colShown;
      });
      // The first match is selected.
      var first = d.el.querySelector('.sw-win[data-text]:not([hidden])');
      d.el.querySelectorAll('.sel').forEach(function (s) { s.classList.remove('sel'); });
      if (first && words.length) first.classList.add('sel');
    };
    var typed = 'inbox acme';
    var steps = [
      [900, function () { d.press('⌥', 'Tab'); }],
      [1150, function () { d.open(true); d.say('Four inboxes, one per Chrome profile. You want the Acme one.'); }],
      [2900, function () {
        d.press('/'); field.hidden = false; filter('');
        d.hint.textContent = 'Type to filter · arrows and ↩ to choose · / for shortcut keys · esc clear search';
        d.say('/ to search.');
      }]
    ];
    typed.split('').forEach(function (c, i) {
      steps.push([3500 + i * 140, function () {
        var q = typed.slice(0, i + 1);
        query.textContent = q; d.press('/', q); filter(q);
      }]);
    });
    steps.push([3500 + typed.length * 140 + 300, function () { d.say('Type a few words. Only the Acme inbox is left.'); }]);
    steps.push([6400, function () { d.press('↩'); }]);
    steps.push([6650, function () { d.open(false); d.show(1, 'chrome', 'Google Chrome', 'Mon 10:12'); d.say('↩: the Acme inbox, on Desktop 1.'); }]);
    steps.push([7600, function () { d.press(null, null); }]);
    loop(function () {
      d.open(false); d.press(null, null); field.hidden = true; query.textContent = ''; filter('');
      d.hint.textContent = d.hintStart; d.select('start');
      d.show(2, 'slack', 'Slack', 'Mon 10:12', true);
      d.say('You\'re in Slack. Someone asks about an email.');
    }, steps, 10200);
  })(Demo(el));

  // ---- back: Chrome and Terminal are open on both desktops. From Terminal on Desktop 2, ⌘ Tab
  // to Chrome gives Desktop 2's Chrome; ⌥ Tab opens with the pull request on Desktop 1 selected,
  // and ↩ slides back to it.
  if ((el = document.querySelector('[data-demo="back"]'))) (function (d) {
    var cmdtab = d.$('[data-cmdtab]');
    loop(function () {
      d.open(false); d.press(null, null); d.select('pr'); cmdtab.classList.add('off');
      d.show(1, 'chrome-pr', 'Google Chrome', 'Wed 2:30', true);
      d.say('Desktop 1 has Chrome and Terminal. You\'re reading a pull request.');
    }, [
      [2200, function () { d.show(2, 'term-server', 'Terminal', 'Wed 2:31'); d.say('Over to Terminal on Desktop 2. It has Chrome open too.'); }],
      [4300, function () { d.press('⌘', 'Tab'); cmdtab.classList.remove('off'); d.say('⌘ Tab back to Chrome…'); }],
      [5300, function () { cmdtab.classList.add('off'); d.press(null, null); d.raise('chrome-docs', 'Google Chrome'); d.say('…gives you Desktop 2\'s Chrome. Not your pull request.'); }],
      [7300, function () { d.press('⌥', 'Tab'); }],
      [7550, function () { d.open(true); d.say('⌥ Tab: the pull request is already selected.'); }],
      [9000, function () { d.press('↩'); }],
      [9250, function () { d.open(false); d.show(1, 'chrome-pr', 'Google Chrome', 'Wed 2:31'); d.say('↩: back to the pull request, on Desktop 1.'); }],
      [10300, function () { d.press(null, null); }]
    ], 13000);
  })(Demo(el));
})();
