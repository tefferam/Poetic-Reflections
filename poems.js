// Shows each poem line on its own row, so when a long line wraps on a
// small screen the wrapped part is indented (like printed poetry).
// You never need to edit this file.
document.querySelectorAll('.stanza').forEach(function (stanza) {
  var lines = stanza.textContent.replace(/^\s+|\s+$/g, '').split('\n');
  stanza.textContent = '';
  lines.forEach(function (line) {
    var span = document.createElement('span');
    span.className = 'line';
    span.textContent = line.trim();
    stanza.appendChild(span);
  });
  stanza.classList.add('lined');
});
