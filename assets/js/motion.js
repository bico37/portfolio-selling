/* Native Motion: Reveal, Marquee-Pause, Nav-Zustand. Keine Abhaengigkeiten,
   keine Scroll-Listener. Vertrag: openspec/changes/native-motion/design.md */
(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('motion-ready');

  var reduce = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasIO = 'IntersectionObserver' in window;

  function start() {
    var items = document.querySelectorAll('[data-reveal]');
    var i;

    // Reduzierte Bewegung: alles sofort zeigen, keine Observer
    if (reduce) {
      for (i = 0; i < items.length; i++) items[i].classList.add('is-in');
      return;
    }

    // Stagger-Index pro Gruppe (CSS kappt bei 6)
    var groups = document.querySelectorAll('[data-reveal-group]');
    for (i = 0; i < groups.length; i++) {
      var kids = groups[i].querySelectorAll('[data-reveal]');
      for (var k = 0; k < kids.length; k++) {
        kids[k].style.setProperty('--mo-i', String(Math.min(k, 6)));
      }
    }

    if (!hasIO) {
      for (i = 0; i < items.length; i++) items[i].classList.add('is-in');
      return;
    }

    // Erster Callback = beim Start bereits sichtbar: ohne Delay einblenden
    var first = true;
    var revealIO = new IntersectionObserver(function (entries, obs) {
      for (var n = 0; n < entries.length; n++) {
        var e = entries[n];
        if (!e.isIntersecting) continue;
        if (first) e.target.classList.add('mo-now');
        e.target.classList.add('is-in');
        obs.unobserve(e.target);
      }
      first = false;
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0 });

    for (i = 0; i < items.length; i++) revealIO.observe(items[i]);

    // Seitenende: Elemente in den letzten 10% koennen sonst nie die Trigger-Linie
    // erreichen. Am Ende einmalig ohne Margin pruefen.
    var end = document.createElement('div');
    end.setAttribute('aria-hidden', 'true');
    end.style.cssText = 'height:1px;pointer-events:none';
    document.body.appendChild(end);
    var endIO = new IntersectionObserver(function (entries) {
      if (!entries[entries.length - 1].isIntersecting) return;
      endIO.disconnect();
      var rest = document.querySelectorAll('[data-reveal]:not(.is-in)');
      var edgeIO = new IntersectionObserver(function (list) {
        for (var q = 0; q < list.length; q++) {
          if (list[q].isIntersecting) list[q].target.classList.add('is-in');
        }
        edgeIO.disconnect();
      });
      for (var r = 0; r < rest.length; r++) edgeIO.observe(rest[r]);
    });
    endIO.observe(end);

    // Marquee nur animieren, solange sichtbar
    var marquees = document.querySelectorAll('.marquee-container');
    if (marquees.length) {
      var marqueeIO = new IntersectionObserver(function (entries) {
        for (var m = 0; m < entries.length; m++) {
          entries[m].target.classList.toggle('is-paused', !entries[m].isIntersecting);
        }
      });
      for (i = 0; i < marquees.length; i++) marqueeIO.observe(marquees[i]);
    }

    // Nav: Sentinel am Seitenanfang statt Scroll-Listener
    var nav = document.querySelector('nav[data-nav]');
    if (nav && document.body) {
      var sentinel = document.createElement('div');
      sentinel.id = 'mo-top';
      sentinel.setAttribute('aria-hidden', 'true');
      sentinel.style.cssText =
        'position:absolute;top:0;left:0;width:1px;height:80px;pointer-events:none';
      document.body.insertBefore(sentinel, document.body.firstChild);
      new IntersectionObserver(function (entries) {
        nav.classList.toggle('is-scrolled', !entries[entries.length - 1].isIntersecting);
      }).observe(sentinel);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
