// charts.js: comparison-row bar charts, Harvey balls and the shared tooltip. No model logic here.

let tip = null;
let tipOwner = null;

export function initTooltip(el) {
  tip = el;
  document.addEventListener('keydown', e => { if (e.key === 'Escape') hideTip(); });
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
  tip.setAttribute('aria-hidden', 'true');
  tipOwner?.removeAttribute('aria-describedby');
  tipOwner = null;
  tip.style.left = tip.style.top = '0px';
}

// Tooltip for any element, on hover and on keyboard focus.
export function attachTip(el, fn) {
  const show = html => {
    if (!tip) return;
    tipOwner?.removeAttribute('aria-describedby');
    tipOwner = el;
    tip.innerHTML = html;
    tip.style.opacity = 1;
    tip.setAttribute('aria-hidden', 'false');
    el.setAttribute('aria-describedby', tip.id);
  };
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

function makeRow(withDetails) {
  const el = document.createElement(withDetails ? 'details' : 'div');
  el.className = 'crow';
  const content = '<span class="ctop"><span class="nm"><span class="rk"></span><span class="lb"></span></span><span class="vv"></span></span>'
    + '<span class="ctrack" aria-hidden="true"><span class="zero"></span><span class="cfill"></span></span>';
  el.innerHTML = withDetails ? `<summary>${content}<span class="detail-label">Details</span></summary><div class="chart-detail"></div>` : content;
  if (withDetails) smoothDetails(el);
  return {
    el,
    rk: el.querySelector('.rk'), lb: el.querySelector('.lb'), vv: el.querySelector('.vv'),
    zero: el.querySelector('.zero'), fill: el.querySelector('.cfill'),
    detail: el.querySelector('.chart-detail'),
  };
}

// Open and close a <details> row by sliding its detail panel, instead of snapping. Reduced motion keeps the snap.
function smoothDetails(details) {
  const body = details.querySelector('.chart-detail');
  const shut = {height: '0px', paddingTop: '0px', paddingBottom: '0px', opacity: 0};
  let anim = null;
  details.querySelector('summary').addEventListener('click', e => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    e.preventDefault();
    anim?.cancel();
    const closing = details.open;
    if (!closing) details.open = true;
    const style = getComputedStyle(body);
    const full = {height: body.offsetHeight + 'px', paddingTop: style.paddingTop, paddingBottom: style.paddingBottom, opacity: 1};
    anim = body.animate(closing ? [full, shut] : [shut, full], {duration: 240, easing: 'cubic-bezier(.2,.7,.2,1)'});
    anim.onfinish = () => { anim = null; if (closing) details.open = false; };
  });
}

// Render (or update in place) a list of comparison rows: label left, big value right, 8px track underneath.
// items: [{key, label, v, hi, rank?, tip?}]. Rows are keyed so fills animate and re-ranked rows move rather than redraw.
export function barRows(host, items, {min, max, show}) {
  // Replace pre-rendered rows once, then retain live rows and their expanded state.
  if (!host._rows) host.replaceChildren();
  const rows = host._rows || (host._rows = new Map());
  const span = max - min || 1, z = (0 - min) / span * 100;
  items.forEach(it => {
    let r = rows.get(it.key);
    if (!r) { r = makeRow(!!it.tip); rows.set(it.key, r); }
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
    if (r.detail) r.detail.innerHTML = it.tip();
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
