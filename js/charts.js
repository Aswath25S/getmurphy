// charts.js: comparison-row bar charts, Harvey balls and the shared tooltip. No model logic here.

let tip = null;

export function initTooltip(el) {
  tip = el;
}

function placeTip(e) {
  const r = tip.getBoundingClientRect();
  let x = e.clientX + 14, y = e.clientY + 14;
  if (x + r.width > innerWidth - 8) x = e.clientX - r.width - 14;
  if (y + r.height > innerHeight - 8) y = e.clientY - r.height - 14;
  tip.style.left = Math.max(8, x) + scrollX + 'px';
  tip.style.top = Math.max(8, y) + scrollY + 'px';
}

// Hidden tooltips go back to the corner, so a stale position can't widen the page after a resize.
function hideTip() {
  if (!tip) return;
  tip.style.opacity = 0;
  tip.style.left = tip.style.top = '0px';
}

// Tooltip for any element, on hover and on keyboard focus.
export function attachTip(el, fn) {
  const show = html => { if (!tip) return; tip.innerHTML = html; tip.style.opacity = 1; };
  const hide = hideTip;
  el.addEventListener('mousemove', e => { show(fn()); placeTip(e); });
  el.addEventListener('mouseleave', hide);
  el.addEventListener('focus', () => {
    show(fn());
    const r = el.getBoundingClientRect();
    placeTip({clientX: r.left, clientY: r.bottom - 6});
  });
  el.addEventListener('blur', hide);
}

function bindTip(el) {
  el.addEventListener('mousemove', e => {
    if (!tip || !el._tip) return;
    tip.innerHTML = el._tip();
    tip.style.opacity = 1;
    placeTip(e);
  });
  el.addEventListener('mouseleave', hideTip);
}

function makeRow() {
  const el = document.createElement('div');
  el.className = 'crow';
  el.innerHTML = '<div class="ctop"><span class="nm"><span class="rk"></span><span class="lb"></span></span><span class="vv"></span></div>'
    + '<div class="ctrack"><span class="zero"></span><span class="cfill"></span></div>';
  bindTip(el);
  return {
    el,
    rk: el.querySelector('.rk'), lb: el.querySelector('.lb'), vv: el.querySelector('.vv'),
    zero: el.querySelector('.zero'), fill: el.querySelector('.cfill'),
  };
}

// Render (or update in place) a list of comparison rows: label left, big value right, 8px track underneath.
// items: [{key, label, v, hi, rank?, tip?}]. Rows are keyed so fills animate and re-ranked rows move rather than redraw.
export function barRows(host, items, {min, max, show}) {
  const rows = host._rows || (host._rows = new Map());
  const span = max - min || 1, z = (0 - min) / span * 100;
  items.forEach(it => {
    let r = rows.get(it.key);
    if (!r) { r = makeRow(); rows.set(it.key, r); }
    const w = Math.abs(it.v) / span * 100, left = it.v >= 0 ? z : z - w;
    r.el.classList.toggle('neg', it.v < 0 && show(it.v).includes('−'));
    r.rk.textContent = it.rank ?? '';
    r.rk.hidden = it.rank == null;
    r.lb.textContent = it.label;
    r.vv.textContent = show(it.v);
    r.zero.hidden = min >= 0;
    r.zero.style.left = `calc(${z}% - 1px)`;
    r.fill.classList.toggle('hi', !!it.hi);
    r.fill.style.left = left + '%';
    r.fill.style.width = Math.max(w, 0.6) + '%';
    r.el._tip = it.tip || null;
    host.appendChild(r.el);  // appending an existing node moves it, which keeps the rank order
  });
  // Drop rows whose key is no longer in the list (e.g. a country that left the stage-2 set).
  const keep = new Set(items.map(it => it.key));
  rows.forEach((r, key) => { if (!keep.has(key)) { r.el.remove(); rows.delete(key); } });
}

// Harvey ball, 0–4 quarters. The fills are the only literal colours allowed outside the tokens (spec 4.1).
export function harvey(v) {
  const r = 9, c = 10, a = v / 4 * 2 * Math.PI;
  let wedge = '';
  if (v === 4) wedge = `<circle cx="${c}" cy="${c}" r="${r}" fill="#2F6A4B"/>`;
  else if (v > 0) {
    const x = c + r * Math.sin(a), y = c - r * Math.cos(a);
    wedge = `<path d="M${c} ${c}L${c} ${c - r}A${r} ${r} 0 ${a > Math.PI ? 1 : 0} 1 ${x.toFixed(2)} ${y.toFixed(2)}Z" fill="#2F6A4B"/>`;
  }
  return `<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><circle cx="${c}" cy="${c}" r="${r}" fill="#EEEDE8" stroke="#B8B5AB"/>${wedge}</svg>`;
}
