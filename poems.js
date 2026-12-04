// Shows each poem line on its own row, so when a long line wraps on a
// small screen the wrapped part is indented (like printed poetry).
// Spaces at the start of a line are kept as indentation, so shaped
// poems keep their shape. You never need to edit this file.
document.querySelectorAll('.stanza').forEach(function (stanza) {
  var lines = stanza.textContent.replace(/^\n+|\s+$/g, '').split('\n');
  stanza.textContent = '';
  lines.forEach(function (line) {
    var indent = line.match(/^ */)[0].length;
    var span = document.createElement('span');
    span.className = 'line';
    span.textContent = line.trim();
    if (indent) span.style.marginLeft = 'min(' + (indent * 0.45) + 'em, ' + (indent * 1) + 'vw)';
    stanza.appendChild(span);
  });
  stanza.classList.add('lined');
});
