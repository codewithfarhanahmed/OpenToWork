/*
 * DriftWall: vanilla-JS port of the React Bits <DriftWall /> component (reactbits.dev),
 * adapted for this static site.
 * Usage: mountDriftWall(containerEl, items, options), with items = [{ image, title?, href? }]
 */
const columnFactor = (index, variance) => {
  const pseudo = ((index * 0.6180339887 + 0.35) % 1) * 2 - 1;
  return 1 + variance * pseudo;
};

export function mountDriftWall(container, items, opts = {}) {
  const o = Object.assign({
    columns: 5, tileWidth: 200, tileHeight: 132, gap: 18, radius: 14, tilt: 16, turn: -14, roll: 0,
    perspective: 1200, depth: 120, speed: 42, direction: 'up', variance: 0.45, parallax: 0.6,
    pauseOnHover: false, lift: 64, fade: 0.6, dim: 0.55, grayscale: false, overlayColor: '#060010'
  }, opts);
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reduced = mq.matches;
  mq.addEventListener?.('change', e => { reduced = e.matches; container.classList.toggle('drift-wall--reduced', reduced); });

  container.classList.add('drift-wall');
  container.classList.toggle('drift-wall--reduced', reduced);
  container.setAttribute('role', 'group');
  container.setAttribute('aria-label', container.getAttribute('aria-label') || 'Drifting wall of design work');
  const vars = {
    '--dw-tile-w': o.tileWidth + 'px', '--dw-tile-h': o.tileHeight + 'px', '--dw-gap': o.gap + 'px', '--dw-radius': o.radius + 'px',
    '--dw-perspective': o.perspective + 'px', '--dw-lift': o.lift + 'px', '--dw-dim': o.dim, '--dw-gray': o.grayscale ? 1 : 0,
    '--dw-overlay': o.overlayColor, '--dw-edge': Math.max(0, (1 - o.fade) * 100) + '%'
  };
  for (const k in vars) container.style.setProperty(k, vars[k]);

  const plane = document.createElement('div');
  plane.className = 'drift-wall__plane';
  container.appendChild(plane);

  const cols = Array.from({ length: o.columns }, () => []);
  items.forEach((item, i) => cols[i % o.columns].push(item));
  const columnItems = cols.map(c => (c.length ? c : items.slice(0, 1)));
  const unit = o.tileHeight + o.gap;
  const dirSign = o.direction === 'up' ? 1 : -1;
  const base = columnItems.map((_, c) => o.speed * columnFactor(c, o.variance) * dirSign * (c % 2 === 0 ? 1 : -1));

  let tracks = [], meta = [], offsets = [], vel = [], hoveredCol = -1, wallHovered = false, activeEl = null;
  const pointer = { x: 0, y: 0 }, damped = { x: 0, y: 0 };

  const tile = (item, id, c) => {
    const el = document.createElement(item.href ? 'a' : 'div');
    el.className = 'drift-wall__tile';
    el.dataset.tileId = id; el.dataset.col = c;
    if (item.href) { el.href = item.href; el.target = '_blank'; el.rel = 'noreferrer noopener'; }
    else { el.tabIndex = 0; el.setAttribute('role', 'button'); }
    el.setAttribute('aria-label', item.title || 'tile');
    const inner = document.createElement('span'); inner.className = 'drift-wall__inner';
    const img = document.createElement('img');
    img.src = item.image; img.alt = item.title || ''; img.loading = 'lazy'; img.decoding = 'async'; img.draggable = false;
    const ov = document.createElement('span'); ov.className = 'drift-wall__overlay'; ov.setAttribute('aria-hidden', 'true');
    inner.append(img, ov);
    if (item.title) { const cap = document.createElement('span'); cap.className = 'drift-wall__cap'; cap.textContent = item.title; inner.appendChild(cap); }
    el.appendChild(inner);
    el.addEventListener('focus', () => activate(el));
    el.addEventListener('blur', release);
    return el;
  };

  const build = () => {
    const h = container.clientHeight || 600;
    plane.textContent = '';
    tracks = []; meta = [];
    columnItems.forEach((col, c) => {
      const copyHeight = Math.max(unit, col.length * unit);
      const copies = Math.max(2, Math.ceil((h * 1.6) / copyHeight) + 1);
      meta.push({ copyHeight });
      const colEl = document.createElement('div'); colEl.className = 'drift-wall__col';
      const track = document.createElement('div'); track.className = 'drift-wall__track';
      for (let k = 0; k < copies; k++) col.forEach((item, i) => {
        const t = tile(item, c + '-' + k + '-' + i, c);
        if (k > 0) { t.setAttribute('aria-hidden', 'true'); t.tabIndex = -1; }
        track.appendChild(t);
      });
      colEl.appendChild(track); plane.appendChild(colEl); tracks.push(track);
    });
    offsets = meta.map((m, c) => m.copyHeight * ((c * 0.37) % 1));
    vel = columnItems.map(() => 0);
  };

  function activate(el) {
    if (activeEl === el) return;
    if (activeEl) activeEl.classList.remove('is-active');
    activeEl = el; el.classList.add('is-active'); hoveredCol = Number(el.dataset.col);
  }
  function release() { if (activeEl) activeEl.classList.remove('is-active'); activeEl = null; hoveredCol = -1; }

  container.addEventListener('pointermove', e => {
    const r = container.getBoundingClientRect();
    if (o.parallax > 0 && !reduced) { pointer.x = (e.clientX - r.left) / r.width - 0.5; pointer.y = (e.clientY - r.top) / r.height - 0.5; }
    const hit = document.elementFromPoint(e.clientX, e.clientY);
    const t = hit && hit.closest ? hit.closest('[data-tile-id]') : null;
    if (t && container.contains(t)) activate(t);
  }, { passive: true });
  container.addEventListener('pointerenter', () => { wallHovered = true; });
  container.addEventListener('pointerleave', () => { wallHovered = false; pointer.x = pointer.y = 0; release(); });

  let raf = 0, last = null, visible = false;
  const frame = ts => {
    raf = 0;
    if (last === null) last = ts;
    const dt = Math.min(0.05, Math.max(0, ts - last) / 1000); last = ts;
    const maxTilt = o.parallax * 8, k = 1 - Math.exp(-dt / 0.12);
    damped.x += (pointer.x * maxTilt - damped.x) * k; damped.y += (-pointer.y * maxTilt - damped.y) * k;
    plane.style.transform = `translate(-50%, -50%) scale(1.18) rotateX(${o.tilt + damped.y}deg) rotateY(${o.turn + damped.x}deg) rotateZ(${o.roll}deg) translateZ(${-o.depth}px)`;
    for (let c = 0; c < tracks.length; c++) {
      if (!reduced) {
        const paused = wallHovered && o.pauseOnHover;
        const target = base[c] * (paused || hoveredCol === c ? 0 : 1);
        vel[c] += (target - vel[c]) * (1 - Math.exp(-dt / (target === 0 ? 0.16 : 0.28)));
        let next = offsets[c] + vel[c] * dt;
        next = ((next % meta[c].copyHeight) + meta[c].copyHeight) % meta[c].copyHeight;
        offsets[c] = next;
      }
      tracks[c].style.transform = `translate3d(0, ${-offsets[c]}px, 0)`;
    }
    if (visible) raf = requestAnimationFrame(frame);
  };
  const start = () => { if (!raf && visible) { last = null; raf = requestAnimationFrame(frame); } };

  build();
  let lastH = container.clientHeight;
  new ResizeObserver(() => { const h = container.clientHeight; if (Math.abs(h - lastH) > 40) { lastH = h; build(); } }).observe(container);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); }, { rootMargin: '100px' }).observe(container);
}
