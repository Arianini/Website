(function () {
  const root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const order = ['index.html', 'works.html', 'about.html'];
  const names = ['Home', 'Works', 'About'];
  const indexOf = path => order.indexOf(path.split('/').pop() || 'index.html');

  /* Page transition */
  const wipe = document.createElement('div');
  wipe.className = 'wipe';
  document.body.appendChild(wipe);

  let saved = null;
  try { saved = JSON.parse(sessionStorage.getItem('wipe')); sessionStorage.removeItem('wipe'); } catch (e) {}
  if (saved) {
    wipe.textContent = saved.name;
    wipe.style.setProperty('--dir', saved.dir);
    wipe.classList.add('reveal');
    wipe.addEventListener('animationend', () => wipe.classList.remove('reveal'), { once: true });
  }
  root.classList.remove('arriving');

  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || calm || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const to = indexOf(a.pathname), from = indexOf(location.pathname);
    if (a.target === '_blank' || a.origin !== location.origin || to < 0 || to === from) return;
    e.preventDefault();
    const dir = to > from ? 1 : -1;
    try { sessionStorage.setItem('wipe', JSON.stringify({ name: names[to], dir })); } catch (err) {}
    wipe.textContent = names[to];
    wipe.style.setProperty('--dir', dir);
    wipe.className = 'wipe cover';
    setTimeout(() => { location.href = a.href; }, 420);
  });

  // Clear the panel when returning with the Back button
  addEventListener('pageshow', e => { if (e.persisted) wipe.className = 'wipe'; });

  /* Arrow that trails the mouse and points where it is heading */
  if (calm || !matchMedia('(pointer: fine)').matches) return;
  document.body.insertAdjacentHTML('beforeend',
    '<svg class="follower" viewBox="0 0 64 64" aria-hidden="true"><path d="M60 32 34 8v14H4v20h30v14z"/></svg>');
  const arrow = document.body.lastElementChild;
  let mx = 0, my = 0, x = 0, y = 0, angle = 0, started = false;

  addEventListener('pointermove', e => {
    mx = e.clientX; my = e.clientY;
    if (!started) { started = true; x = mx - 80; y = my; requestAnimationFrame(follow); }
    arrow.style.opacity = .9;
  });
  root.addEventListener('mouseleave', () => { arrow.style.opacity = 0; });

  function follow() {
    const dx = mx - x, dy = my - y, distance = Math.hypot(dx, dy);
    if (distance > 1) angle = Math.atan2(dy, dx);
    // Stop just short of the cursor so the arrow never covers it
    const step = Math.max(distance - 55, 0) * 0.12;
    if (distance) { x += dx / distance * step; y += dy / distance * step; }
    arrow.style.transform = `translate(${x}px, ${y}px) rotate(${angle}rad)`;
    requestAnimationFrame(follow);
  }
})();
