// The wayward mouse. A web page cannot move the real pointer, so this hides it and draws another
// whose position is the real one mirrored, swapped or turned about the middle of the window.
// Touch and keyboard are never affected. Escape, or the Sober up button, puts everything right.
const mouse = (() => {
  // x and y run from -1 to 1 across the window.
  const MIXES = [
    { says: 'left is right, and right is left', to: (x, y) => [-x, y] },
    { says: 'up is down, and down is up', to: (x, y) => [x, -y] },
    { says: 'everything is backwards', to: (x, y) => [-x, -y] },
    { says: 'up is left, and right is down', to: (x, y) => [y, x] },
    { says: 'up is right, and left is down', to: (x, y) => [-y, -x] },
    { says: 'up is right, and right is down', to: (x, y) => [-y, x] },
    { says: 'up is left, and left is down', to: (x, y) => [y, -x] },
  ];
  const root = document.documentElement;
  const mix = MIXES[Math.floor(Math.random() * MIXES.length)];
  const stats = { travelled: 0, misses: 0, hits: 0, used: false, lingered: {} };
  const nose = document.createElement('div');
  nose.id = 'nose';
  nose.innerHTML = '<svg viewBox="0 0 34 40" width="34" height="40" aria-hidden="true"><path d="M1 1l22 13-9 3 6 12-6 3-6-12-6 7z" fill="#C9A84C" stroke="#0D0D0D" stroke-width="1.5"/><circle cx="26" cy="31" r="6" fill="#6B1A2A" stroke="#F5EDD6"/></svg>';
  document.body.append(nose);

  let drunk = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  try { if (sessionStorage.sober) drunk = sessionStorage.sober === 'no'; } catch {}
  let fx = 0, fy = 0, last = null, lit = [], over = null, since = 0, onChange = () => {};

  const unlight = () => { lit.forEach(e => e.classList.remove('hov')); lit = []; };
  const leaveDoor = () => {
    if (over) stats.lingered[over] = (stats.lingered[over] || 0) + performance.now() - since;
    over = null;
  };
  const look = () => {
    const el = drunk ? document.elementFromPoint(fx, fy) : last && document.elementFromPoint(last[0], last[1]);
    const door = el?.closest('.door');
    if ((door?.dataset.name || null) !== over) { leaveDoor(); over = door?.dataset.name || null; since = performance.now(); }
    unlight();
    if (!drunk) return;
    lit = [el?.closest('a,button'), door].filter(Boolean);
    lit.forEach(e => e.classList.add('hov'));
  };
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') { root.classList.remove('drunk'); return; }
    if (last) stats.travelled += Math.hypot(e.clientX - last[0], e.clientY - last[1]);
    last = [e.clientX, e.clientY];
    stats.used = true;
    if (drunk) {
      const w = root.clientWidth, h = innerHeight;
      const [x, y] = mix.to(e.clientX / w * 2 - 1, e.clientY / h * 2 - 1);
      fx = Math.min(w - 1, Math.max(0, (x + 1) / 2 * w));
      fy = Math.min(h - 1, Math.max(0, (y + 1) / 2 * h));
      nose.style.transform = `translate(${fx}px,${fy}px)`;
      root.classList.add('drunk');
    }
    look();
  }, { passive: true });
  addEventListener('scroll', () => last && look(), { passive: true });
  root.addEventListener('mouseleave', () => { root.classList.remove('drunk'); unlight(); leaveDoor(); });

  // While drunk, a real mouse click is caught and handed to whatever the drawn pointer is on.
  // Keyboard clicks have detail 0 and touch clears the drunk class, so both pass untouched.
  const caught = e => e.isTrusted && root.classList.contains('drunk');
  for (const type of ['mousedown', 'mouseup', 'auxclick', 'contextmenu', 'dblclick']) {
    addEventListener(type, e => { if (caught(e)) { e.preventDefault(); e.stopPropagation(); } }, true);
  }
  addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') root.classList.remove('drunk'); }, true);
  addEventListener('click', e => {
    if (!e.isTrusted || e.detail === 0) return;
    const hitting = caught(e);
    const target = (hitting ? document.elementFromPoint(fx, fy) : e.target)?.closest?.('a,button');
    target ? stats.hits++ : stats.misses++;
    if (!hitting) return;
    e.preventDefault(); e.stopPropagation();
    target?.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window, ctrlKey: e.ctrlKey, metaKey: e.metaKey, shiftKey: e.shiftKey }));
  }, true);

  const set = value => {
    drunk = value;
    try { sessionStorage.sober = drunk ? 'no' : 'yes'; } catch {}
    root.classList.remove('drunk'); unlight(); onChange();
  };
  addEventListener('keydown', e => { if (e.key === 'Escape' && drunk) set(false); });
  return {
    mix, stats,
    get drunk() { return drunk; },
    toggle: () => set(!drunk),
    watch: f => { onChange = f; f(); },
    settle: () => { leaveDoor(); since = performance.now(); },
  };
})();
