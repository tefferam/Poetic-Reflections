// Art page: rotating slideshow + click-to-enlarge viewer.
// It reads the pieces straight from the gallery in art.html, so to add
// artwork you only ever add a <figure> there. No need to edit this file.
(function () {
  var figures = Array.prototype.slice.call(document.querySelectorAll('.gallery figure'));
  var pieces = figures.map(function (fig) {
    var img = fig.querySelector('img');
    var cap = fig.querySelector('figcaption');
    return { src: img.getAttribute('src'), alt: img.alt, caption: cap ? cap.textContent : img.alt };
  });
  if (!pieces.length) return;

  /* ---------------- Click-to-enlarge viewer ---------------- */

  var box = document.createElement('div');
  box.className = 'lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Artwork viewer');
  box.hidden = true;
  box.innerHTML =
    '<button class="lb-close" aria-label="Close">&times;</button>' +
    '<button class="lb-prev" aria-label="Previous piece">&#8249;</button>' +
    '<figure><img alt=""><figcaption></figcaption></figure>' +
    '<button class="lb-next" aria-label="Next piece">&#8250;</button>';
  document.body.appendChild(box);

  var lbImg = box.querySelector('img');
  var lbCap = box.querySelector('figcaption');
  var lbIndex = 0;
  var lastFocus = null;

  function showInBox(i) {
    lbIndex = (i + pieces.length) % pieces.length;
    var p = pieces[lbIndex];
    lbImg.src = p.src;
    lbImg.alt = p.alt;
    lbCap.textContent = p.caption + '  ·  ' + (lbIndex + 1) + ' / ' + pieces.length;
  }
  function openBox(i) {
    lastFocus = document.activeElement;
    showInBox(i);
    box.hidden = false;
    document.body.style.overflow = 'hidden';
    box.querySelector('.lb-close').focus();
    pause();
  }
  function closeBox() {
    box.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
    play();
  }

  box.querySelector('.lb-close').onclick = closeBox;
  box.querySelector('.lb-prev').onclick = function () { showInBox(lbIndex - 1); };
  box.querySelector('.lb-next').onclick = function () { showInBox(lbIndex + 1); };
  box.addEventListener('click', function (e) { if (e.target === box) closeBox(); });
  document.addEventListener('keydown', function (e) {
    if (box.hidden) return;
    if (e.key === 'Escape') closeBox();
    if (e.key === 'ArrowLeft') showInBox(lbIndex - 1);
    if (e.key === 'ArrowRight') showInBox(lbIndex + 1);
  });
  addSwipe(box, function () { showInBox(lbIndex + 1); }, function () { showInBox(lbIndex - 1); });

  // Make every gallery thumbnail open the viewer (mouse, touch or keyboard)
  figures.forEach(function (fig, i) {
    var img = fig.querySelector('img');
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', 'View ' + pieces[i].caption + ' larger');
    img.addEventListener('click', function () { openBox(i); });
    img.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openBox(i); }
    });
  });

  /* ---------------- Rotating slideshow ---------------- */

  var show = document.getElementById('slideshow');
  var timer = null;
  var current = 0;
  var DELAY = 5000; // milliseconds each piece stays up
  var advance = null;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (show) {
    show.innerHTML =
      '<div class="ss-frame">' +
      '  <img class="ss-img" alt="">' +
      '  <button class="ss-prev" aria-label="Previous piece">&#8249;</button>' +
      '  <button class="ss-next" aria-label="Next piece">&#8250;</button>' +
      '</div>' +
      '<div class="ss-caption"></div>' +
      '<div class="ss-dots"></div>';

    var ssImg = show.querySelector('.ss-img');
    var ssCap = show.querySelector('.ss-caption');
    var dots = show.querySelector('.ss-dots');

    pieces.forEach(function (p, i) {
      var d = document.createElement('button');
      d.setAttribute('aria-label', 'Show ' + p.caption);
      d.onclick = function () { go(i); restart(); };
      dots.appendChild(d);
    });

    function go(i) {
      current = (i + pieces.length) % pieces.length;
      var p = pieces[current];
      ssImg.classList.add('fading');
      setTimeout(function () {
        ssImg.src = p.src;
        ssImg.alt = p.alt;
        ssCap.textContent = p.caption;
        ssImg.classList.remove('fading');
      }, reduceMotion ? 0 : 350);
      Array.prototype.forEach.call(dots.children, function (d, n) {
        d.classList.toggle('active', n === current);
      });
      new Image().src = pieces[(current + 1) % pieces.length].src; // preload next
    }

    advance = function () { go(current + 1); };

    show.querySelector('.ss-prev').onclick = function () { go(current - 1); restart(); };
    show.querySelector('.ss-next').onclick = function () { go(current + 1); restart(); };
    ssImg.onclick = function () { openBox(current); };
    show.addEventListener('mouseenter', pause);
    show.addEventListener('mouseleave', function () { if (box.hidden) play(); });
    addSwipe(show, function () { go(current + 1); restart(); }, function () { go(current - 1); restart(); });

    go(0);
    play();
  }

  // Slideshow timer (does nothing if the page has no slideshow)
  function play() {
    if (!advance || reduceMotion || timer) return;
    timer = setInterval(advance, DELAY);
  }
  function pause() { clearInterval(timer); timer = null; }
  function restart() { pause(); play(); }

  /* ---------------- Swipe on phones ---------------- */

  function addSwipe(el, onLeft, onRight) {
    var x0 = null;
    el.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    el.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) (dx < 0 ? onLeft : onRight)();
      x0 = null;
    });
  }
})();
