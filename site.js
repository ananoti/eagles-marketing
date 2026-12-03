(function () {
  var doc = document;
  doc.documentElement.classList.add('js');

  var y = doc.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  var toggle = doc.querySelector('.nav-toggle');
  var nav = doc.getElementById('site-nav');
  if (toggle && nav) {
    toggle.hidden = false;
    var close = function () {
      toggle.setAttribute('aria-expanded', 'false');
      nav.classList.remove('is-open');
    };
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
    });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { close(); toggle.focus(); }
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) close();
    });
    if (window.matchMedia) {
      window.matchMedia('(min-width: 56.01rem)').addEventListener('change', close);
    }
  }

  var cv = doc.getElementById('app-cv');
  var cvErr = doc.getElementById('app-cv-error');
  if (cv && cvErr) {
    cv.addEventListener('change', function () {
      var f = cv.files && cv.files[0];
      var tooBig = !!f && f.size > 8 * 1024 * 1024;
      cvErr.hidden = !tooBig;
      cv.setCustomValidity(tooBig ? 'File is larger than 8 MB' : '');
      if (tooBig) cv.value = '';
    });
  }

  doc.querySelectorAll('form[data-form]').forEach(function (form) {
    form.addEventListener('submit', function () {
      var b = form.querySelector('button[type="submit"]');
      if (b && form.checkValidity()) {
        setTimeout(function () { b.disabled = true; b.textContent = 'Sending\u2026'; }, 0);
      }
    });
  });
  window.addEventListener('pageshow', function (e) {
    if (e.persisted) {
      doc.querySelectorAll('form[data-form] button[type="submit"]').forEach(function (b) {
        b.disabled = false;
      });
    }
  });

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var reveals = function () { return doc.querySelectorAll('.reveal'); };
  var showAllReveals = function () {
    reveals().forEach(function (el) { el.classList.add('is-in'); });
    doc.documentElement.classList.remove('reveal-ready');
  };
  if (!reduce && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01, rootMargin: '80px 0px 80px 0px' });
    reveals().forEach(function (el) { io.observe(el); });
    // Hide pending sections only after the observer is attached.
    doc.documentElement.classList.add('reveal-ready');
    // If the observer never fires (some headless / print cases), show everything.
    setTimeout(showAllReveals, 1200);
  } else {
    showAllReveals();
  }
})();
