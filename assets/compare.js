/* Compare — up to 3 products, specs read from data attributes on the card.
   State lives in sessionStorage so it survives ajax filtering and paging.
   No product data is invented: rows are the union of verified spec labels
   that the cards already carry (see snippets/spec-rows.liquid). */
(function () {
  'use strict';
  var KEY = 'compare:v1', MAX = 3;
  var tray = document.querySelector('[data-compare-tray]');
  if (!tray) return;
  var dialog = document.querySelector('[data-compare-dialog]');
  var itemsEl = tray.querySelector('[data-compare-items]');
  var countEl = tray.querySelector('[data-compare-count]');
  var openBtn = tray.querySelector('[data-compare-open]');
  var L = tray.dataset;

  function read() { try { return JSON.parse(sessionStorage.getItem(KEY)) || []; } catch (e) { return []; } }
  function write(list) { try { sessionStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {} }
  function esc(s) { var d = document.createElement('div'); d.textContent = s == null ? '' : String(s); return d.innerHTML; }

  function fromInput(input) {
    var specs = [];
    try { specs = JSON.parse(input.dataset.specs || '[]'); } catch (e) {}
    return { handle: input.dataset.handle, title: input.dataset.title, url: input.dataset.url, price: input.dataset.price,
      available: input.dataset.available === 'true', image: input.dataset.image, specs: specs };
  }

  function syncInputs() {
    var handles = read().map(function (p) { return p.handle; });
    var full = handles.length >= MAX;
    document.querySelectorAll('[data-compare-toggle]').forEach(function (input) {
      var on = handles.indexOf(input.dataset.handle) > -1;
      input.checked = on;
      input.disabled = !on && full;
      input.closest('.pcard__compare') && input.closest('.pcard__compare').classList.toggle('is-checked', on);
    });
  }

  function renderTray() {
    var list = read();
    tray.hidden = list.length === 0;
    itemsEl.innerHTML = list.map(function (p) {
      var label = L.labelRemove.replace('__TITLE__', p.title);
      return '<li>' + (p.image ? '<img src="' + esc(p.image) + '" alt="" width="40" height="40">' : '') +
        '<span>' + esc(p.title) + '</span><button type="button" data-compare-remove="' + esc(p.handle) + '" aria-label="' + esc(label) + '">&times;</button></li>';
    }).join('');
    countEl.textContent = L.labelCount.replace('__COUNT__', String(list.length));
    openBtn.disabled = list.length < 2;
    syncInputs();
  }

  function renderTable() {
    var list = read(), labels = [];
    list.forEach(function (p) { p.specs.forEach(function (r) { if (labels.indexOf(r[0]) < 0) labels.push(r[0]); }); });
    var head = '<tr><th scope="col"></th>' + list.map(function (p) {
      return '<th scope="col"><a href="' + esc(p.url) + '">' + (p.image ? '<img src="' + esc(p.image) + '" alt="" width="96" height="96">' : '') + '<span>' + esc(p.title) + '</span></a></th>';
    }).join('') + '</tr>';
    function row(name, cell) { return '<tr><th scope="row">' + esc(name) + '</th>' + list.map(function (p) { return '<td>' + cell(p) + '</td>'; }).join('') + '</tr>'; }
    var body = row(L.labelPrice, function (p) { return esc(p.price); }) +
      row(L.labelAvailability, function (p) { return esc(p.available ? L.labelInStock : L.labelSoldOut); }) +
      labels.map(function (name) {
        return row(name, function (p) { var hit = p.specs.filter(function (r) { return r[0] === name; })[0]; return hit ? esc(hit[1]) : '&mdash;'; });
      }).join('');
    var note = labels.length ? '' : '<p class="compare-dialog__note">' + esc(L.labelNoSpecs) + '</p>';
    dialog.querySelector('[data-compare-table]').innerHTML = '<table class="compare-table"><thead>' + head + '</thead><tbody>' + body + '</tbody></table>' + note;
  }

  document.addEventListener('change', function (e) {
    var input = e.target.closest && e.target.closest('[data-compare-toggle]');
    if (!input) return;
    var list = read().filter(function (p) { return p.handle !== input.dataset.handle; });
    if (input.checked) { if (list.length >= MAX) { input.checked = false; return; } list.push(fromInput(input)); }
    write(list); renderTray();
  });
  tray.addEventListener('click', function (e) {
    var rm = e.target.closest('[data-compare-remove]');
    if (rm) { write(read().filter(function (p) { return p.handle !== rm.dataset.compareRemove; })); renderTray(); return; }
    if (e.target.closest('[data-compare-clear]')) { write([]); renderTray(); return; }
    if (e.target.closest('[data-compare-open]') && !openBtn.disabled) {
      renderTable();
      if (dialog.showModal) dialog.showModal(); else dialog.setAttribute('open', '');
    }
  });
  dialog.addEventListener('click', function (e) { if (e.target === dialog || e.target.closest('[data-compare-close]')) dialog.close(); });

  // Ajax filtering swaps the grid wholesale: re-sync checkboxes after any DOM change.
  var queued = false;
  new MutationObserver(function () { if (queued) return; queued = true; requestAnimationFrame(function () { queued = false; syncInputs(); }); })
    .observe(document.body, { childList: true, subtree: true });
  renderTray();
})();
