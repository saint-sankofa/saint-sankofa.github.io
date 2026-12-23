/* Like buttons. Counts live in a Google Sheet behind an Apps Script web app (like_url in _config.yml).
   One request per page view loads every count; each tap sends one more. */
(function () {
  var API = document.currentScript.getAttribute('data-api');
  var buttons = [].slice.call(document.querySelectorAll('.lk'));
  if (!buttons.length) return;
  if (!API) { buttons.forEach(function (b) { b.hidden = true; }); return; }

  var KEY = 'sankofa-likes', mine = {};
  try { mine = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(mine)); } catch (e) {} }

  function draw(b) {
    var n = Math.max(0, b.count), on = !!mine[b.dataset.likeId];
    b.querySelector('.lk-n').textContent = n;
    b.setAttribute('aria-pressed', on);
    b.setAttribute('aria-label', 'Like, ' + n + (n === 1 ? ' like' : ' likes'));
  }

  buttons.forEach(function (b) {
    var id = b.dataset.likeId, start = +b.dataset.start || 0;
    b.count = start + (mine[id] ? 1 : 0);
    draw(b);
    b.addEventListener('click', function () {
      if (b.busy) return;
      var on = !mine[id], step = on ? 1 : -1;
      function set(liked, change) {
        if (liked) mine[id] = 1; else delete mine[id];
        b.count += change; save(); draw(b);
      }
      b.busy = b.touched = true;
      set(on, step);
      fetch(API, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ id: id, step: step }) })
        .then(function (r) { return r.json(); })
        .then(function (d) { if (!d || !d.ok) throw 0; b.count = start + d.likes; draw(b); })
        .catch(function () { set(!on, -step); })
        .then(function () { b.busy = false; });
    });
  });

  fetch(API).then(function (r) { return r.json(); }).then(function (d) {
    if (!d || !d.ok) return;
    buttons.forEach(function (b) {
      if (b.touched) return;
      var id = b.dataset.likeId;
      b.count = (+b.dataset.start || 0) + Math.max(d.likes[id] || 0, mine[id] ? 1 : 0);
      draw(b);
    });
  }).catch(function () {});
})();
