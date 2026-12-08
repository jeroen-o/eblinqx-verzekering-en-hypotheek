/* Verbeteringen op de kopie: toegankelijke namen en focusvolgorde */
(function () {
  function naam(a) {
    var h = (a.getAttribute('href') || '').toLowerCase();
    var map = [['linkedin', 'LinkedIn'], ['facebook', 'Facebook'], ['instagram', 'Instagram'], ['youtube', 'YouTube'], ['twitter', 'X (Twitter)'], ['x.com', 'X'], ['mailto:', 'E-mail'], ['tel:', 'Bellen']];
    for (var i = 0; i < map.length; i++) if (h.indexOf(map[i][0]) > -1) {
      var p = a.closest('.wtfy-person, .et_pb_team_member'); var n = p && p.querySelector('h3, h4, .wtfy-person-name, .et_pb_module_header');
      return map[i][1] + (n ? ' van ' + n.textContent.trim() : '');
    }
    var img = a.querySelector('img[alt]'); if (img && img.alt) return img.alt;
    var last = h.replace(/\/$/, '').split('/').pop().replace(/\.html$/, '').replace(/[-_]/g, ' ');
    return last || 'Link';
  }
  function skiplink() {
    var wrap = document.querySelector('.skip-link-wrap');
    document.querySelectorAll('a.skip-link').forEach(function (a) {
      if (wrap && a.parentElement !== wrap) { while (a.firstChild) a.parentNode.insertBefore(a.firstChild, a); a.remove(); }
    });
    if (wrap && !wrap.querySelector('a.skip-link')) wrap.innerHTML = '<a class="skip-link" href="#main-content">Ga naar de inhoud</a>';
  }
  function lum(c) { var m = c.match(/\d+(\.\d+)?/g); if (!m) return 1; var a = m.slice(0, 3).map(function (v) { v = v / 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * a[0] + .7152 * a[1] + .0722 * a[2]; }
  function bgOf(el) { while (el && el.nodeType === 1) { var b = getComputedStyle(el).backgroundColor; var m = b.match(/[\d.]+/g); if (m && (m.length < 4 || +m[3] > .5)) return b; el = el.parentElement; } return 'rgb(255,255,255)'; }
  function contrast() { /* lichtblauwe tekst (#6da6b9) op lichte achtergrond donkerder maken */
    document.querySelectorAll('a, p, span, h1, h2, h3, h4, h5, li, strong').forEach(function (el) {
      var c = getComputedStyle(el).color; if (c !== 'rgb(109, 166, 185)') return;
      if (lum(bgOf(el)) > .5) el.style.setProperty('color', '#2c6a80', 'important');
    });
  }
  function fix() {
    skiplink(); contrast();
    document.querySelectorAll('a[href]').forEach(function (a) {
      if (!a.textContent.trim() && !a.getAttribute('aria-label') && !a.querySelector('img[alt]:not([alt=""])')) a.setAttribute('aria-label', naam(a));
    });
    document.querySelectorAll('select:not([aria-label]):not([id])').forEach(function (s, i) { s.setAttribute('aria-label', 'Filter ' + (i + 1)); });
    document.querySelectorAll('[aria-hidden="true"]').forEach(function (el) {
      if (el.matches('[tabindex]:not([tabindex="-1"]), a, button')) el.setAttribute('tabindex', '-1');
      el.querySelectorAll('a, button, input, [tabindex]').forEach(function (c) { c.setAttribute('tabindex', '-1'); });
    });
  }
  document.addEventListener('DOMContentLoaded', fix); window.addEventListener('load', function () { fix(); setTimeout(fix, 1500); });
})();
