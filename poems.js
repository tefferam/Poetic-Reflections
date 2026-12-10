// Poems: line layout + one-poem-at-a-time reader.
// You never need to edit this file. Add poems in poems.html as usual
// and they appear in the contents and the reader automatically.

/* ---------- 1. Lay out poem lines ----------
   Each line gets its own row, so a long line that wraps on a small screen
   is indented (like printed poetry). Spaces at the start of a line are kept
   as indentation, so shaped poems keep their shape. */
document.querySelectorAll('.stanza').forEach(function (stanza) {
  var lines = stanza.textContent.replace(/^\n+|\s+$/g, '').split('\n');
  stanza.textContent = '';
  lines.forEach(function (line) {
    var indent = line.match(/^ */)[0].length;
    var span = document.createElement('span');
    span.className = 'line';
    span.textContent = line.trim();
    if (indent) span.style.marginLeft = 'min(' + (indent * 0.45) + 'em, ' + indent + 'vw)';
    stanza.appendChild(span);
  });
  stanza.classList.add('lined');
});

/* ---------- 2. One-poem-at-a-time reader (poems page only) ---------- */
(function () {
  var sections = document.querySelectorAll('.poem-section');
  if (!sections.length) return;

  // Every poem, in book order, with the section it belongs to
  var poems = [];
  sections.forEach(function (sec) {
    var secName = sec.querySelector('.section-title').textContent;
    sec.querySelectorAll('article.poem').forEach(function (art) {
      poems.push({ id: art.id, title: art.querySelector('h3').textContent, section: secName, el: art });
    });
  });
  if (!poems.length) return;

  document.body.classList.add('reader-mode');   // hides the long scroll of poems

  /* Contents: section names in a row at the top; clicking one opens its poem list */
  var openSection = function () {};
  var contents = document.querySelector('.contents');
  if (contents) {
    var groups = Array.prototype.slice.call(contents.querySelectorAll('.contents-section'));
    var tabs = document.createElement('div');
    tabs.className = 'contents-tabs';
    var tabButtons = groups.map(function (group, i) {
      group.id = group.id || 'contents-' + i;
      group.hidden = true;
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = group.querySelector('h2').textContent;
      b.setAttribute('aria-expanded', 'false');
      b.setAttribute('aria-controls', group.id);
      b.onclick = function () { openSection(group.hidden ? i : -1); };
      tabs.appendChild(b);
      return b;
    });
    contents.insertBefore(tabs, contents.firstChild);
    contents.classList.add('is-accordion');

    // Open section i (or close all with -1)
    openSection = function (i) {
      groups.forEach(function (g, n) {
        g.hidden = n !== i;
        tabButtons[n].setAttribute('aria-expanded', n === i ? 'true' : 'false');
      });
    };
  }

  var reader = document.createElement('div');
  reader.className = 'poem-reader';
  reader.hidden = true;
  reader.setAttribute('role', 'dialog');
  reader.setAttribute('aria-modal', 'true');
  reader.innerHTML =
    '<div class="pr-bar">' +
    '  <button class="pr-close">&larr; All poems</button>' +
    '  <span class="pr-count"></span>' +
    '</div>' +
    '<button class="pr-side pr-prev" aria-label="Previous poem">&#8249;</button>' +
    '<button class="pr-side pr-next" aria-label="Next poem">&#8250;</button>' +
    '<div class="pr-page">' +
    '  <p class="pr-section"></p>' +
    '  <div class="pr-poem"></div>' +
    '  <nav class="pr-nav">' +
    '    <button class="pr-prev-link"></button>' +
    '    <button class="pr-next-link"></button>' +
    '  </nav>' +
    '</div>';
  document.body.appendChild(reader);

  var q = function (s) { return reader.querySelector(s); };
  var current = -1;

  function indexOf(id) {
    for (var i = 0; i < poems.length; i++) if (poems[i].id === id) return i;
    return -1;
  }

  function show(i) {
    current = (i + poems.length) % poems.length;
    var p = poems[current];
    var prev = poems[(current - 1 + poems.length) % poems.length];
    var next = poems[(current + 1) % poems.length];

    q('.pr-section').textContent = p.section;
    var copy = p.el.cloneNode(true);
    copy.removeAttribute('id');
    q('.pr-poem').innerHTML = '';
    q('.pr-poem').appendChild(copy);
    q('.pr-count').textContent = (current + 1) + ' / ' + poems.length;
    q('.pr-prev-link').innerHTML = '&larr; ' + escapeHtml(prev.title);
    q('.pr-next-link').innerHTML = escapeHtml(next.title) + ' &rarr;';

    reader.hidden = false;
    reader.scrollTop = 0;
    document.body.style.overflow = 'hidden';
    document.title = p.title + ' — Poetic Reflections';
  }

  function close() {
    reader.hidden = true;
    document.body.style.overflow = '';
    document.title = 'Poems — Poetic Reflections';
    // return to the spot in the contents for this poem
    var link = document.querySelector('.contents a[href="#' + (poems[current] || {}).id + '"]');
    current = -1;
    if (link) {
      // make sure the poem's section is open so its link can be shown
      var group = link.closest('.contents-section');
      var all = Array.prototype.slice.call(document.querySelectorAll('.contents-section'));
      if (group) openSection(all.indexOf(group));
    }
    if (link) { link.focus({ preventScroll: true }); link.scrollIntoView({ block: 'center' }); }
  }

  // Opening/closing follows the address bar (#poem-name), so the browser
  // Back button closes the reader and a poem's link can be shared.
  function fromHash() {
    var i = indexOf(decodeURIComponent(location.hash.slice(1)));
    if (i >= 0) show(i);
    else if (!reader.hidden) close();
  }
  window.addEventListener('hashchange', fromHash);

  function go(i) {
    var id = poems[(i + poems.length) % poems.length].id;
    history.replaceState(null, '', '#' + id);   // don't fill up the Back history
    show(i);
  }
  function exit() {
    if (location.hash) history.pushState(null, '', location.pathname + location.search);
    close();
  }

  q('.pr-close').onclick = exit;
  q('.pr-prev').onclick = q('.pr-prev-link').onclick = function () { go(current - 1); };
  q('.pr-next').onclick = q('.pr-next-link').onclick = function () { go(current + 1); };

  document.addEventListener('keydown', function (e) {
    if (reader.hidden) return;
    if (e.key === 'Escape') exit();
    if (e.key === 'ArrowLeft') go(current - 1);
    if (e.key === 'ArrowRight') go(current + 1);
  });

  // Swipe left/right on phones
  var x0 = null, y0 = null;
  reader.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  reader.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) go(current + (dx < 0 ? 1 : -1));
    x0 = null;
  });

  // "Begin reading" button opens the first poem
  var begin = document.querySelector('.begin-reading');
  if (begin) begin.onclick = function (e) { e.preventDefault(); location.hash = poems[0].id; };

  function escapeHtml(s) {
    return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }

  fromHash();   // if the page was opened with a #poem link
})();
