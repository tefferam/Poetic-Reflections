// Light / dark switch. Dark is the default; a visitor's choice is remembered.
// No need to edit this file. The light colours live in style.css.
(function () {
  var root = document.documentElement;
  var nav = document.querySelector('.site-nav');
  if (!nav) return;

  var SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  var MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>';

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'theme-toggle';
  nav.appendChild(btn);

  var meta = document.querySelector('meta[name="theme-color"]');

  function isLight() { return root.getAttribute('data-theme') === 'light'; }
  function update() {
    var light = isLight();
    btn.innerHTML = light ? MOON : SUN;      // shows the mode you'd switch to
    btn.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
    btn.title = btn.getAttribute('aria-label');
    if (meta) meta.setAttribute('content', light ? '#FAF5FA' : '#170F12');
  }

  btn.addEventListener('click', function () {
    var next = isLight() ? 'dark' : 'light';
    if (next === 'light') root.setAttribute('data-theme', 'light');
    else root.removeAttribute('data-theme');
    try { localStorage.setItem('theme', next); } catch (e) {}
    update();
  });

  update();
})();
