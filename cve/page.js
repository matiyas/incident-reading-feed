(function () {
  var rows = [].slice.call(document.querySelectorAll('#all details.c'));
  var words = rows.map(function (row) { return row.querySelector('summary').textContent.toLowerCase(); });
  var tools = document.querySelector('.tools');
  var box = document.getElementById('q');
  var chips = [].slice.call(document.querySelectorAll('.chips button'));
  var count = document.getElementById('n');
  function apply() {
    var query = box.value.trim().toLowerCase();
    var wanted = chips.filter(function (chip) { return chip.getAttribute('aria-pressed') === 'true'; })
      .map(function (chip) { return chip.value; });
    var shown = 0;
    rows.forEach(function (row, number) {
      var flags = row.getAttribute('data-f').split(' ');
      var ok = words[number].indexOf(query) >= 0 &&
        wanted.every(function (flag) { return flags.indexOf(flag) >= 0; });
      row.hidden = !ok;
      shown += ok ? 1 : 0;
    });
    [].forEach.call(document.querySelectorAll('#all section'), function (section) {
      var left = section.querySelectorAll('details.c:not([hidden])').length;
      section.hidden = !left;
      section.querySelector('h2 span').textContent = left;
    });
    count.textContent = query || wanted.length ? shown + ' of ' + rows.length + ' shown' : '';
  }
  function open() {
    var target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target && target.tagName === 'DETAILS') { target.open = true; target.scrollIntoView(); }
  }
  if (tools) {
    tools.hidden = false;
    box.addEventListener('input', apply);
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        chip.setAttribute('aria-pressed', chip.getAttribute('aria-pressed') !== 'true');
        apply();
      });
    });
  }
  window.addEventListener('hashchange', open);
  open();
})();
