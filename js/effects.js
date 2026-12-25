/* Page transitions */
(function () {
  const root = document.documentElement;
  const order = ['index.html', 'works.html', 'about.html'];
  const rank = path => order.indexOf(path.split('/').pop() || 'index.html');

  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const to = rank(a.pathname), from = rank(location.pathname);
    if (a.target === '_blank' || a.host !== location.host || to < 0 || to === from) return;
    e.preventDefault();
    const dir = to > from ? '1' : '-1';
    try { sessionStorage.setItem('dir', dir); } catch (err) {}
    root.dataset.dir = dir;
    root.classList.add('leaving');
    setTimeout(() => { location.href = a.href; }, 260);
  });

  // Show the page again when returning with the Back button
  addEventListener('pageshow', () => root.classList.remove('leaving'));
})();

/* Shield buddy (mouse only) */
(function () {
  const root = document.documentElement;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(pointer: fine)').matches) return;

  document.body.insertAdjacentHTML('beforeend', `<div class="buddy" aria-hidden="true"><svg viewBox="0 0 52 58">
    <path d="M26 2 49 11v18c0 14-10 23-23 27C13 52 3 43 3 29V11z" fill="#38bdf8" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>
    <g class="eyes" fill="#0f172a"><ellipse cx="18" cy="24" rx="3.5" ry="5"/><ellipse cx="34" cy="24" rx="3.5" ry="5"/></g>
    <path class="happy" d="M13 26q5-8 10 0M29 26q5-8 10 0" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
    <circle cx="12" cy="33" r="3.5" fill="#f9a8d4"/><circle cx="40" cy="33" r="3.5" fill="#f9a8d4"/>
    <path d="M21 35q5 6 10 0" fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/>
  </svg></div>`);
  const buddy = document.body.lastElementChild;
  const eyes = buddy.querySelector('.eyes');
  let mx = 0, my = 0, x = 0, y = 0, started = false;

  addEventListener('pointermove', e => {
    mx = e.clientX; my = e.clientY;
    buddy.classList.toggle('excited', !!e.target.closest('a, button, .cert'));
    if (!started) { started = true; x = mx + 40; y = my + 30; requestAnimationFrame(follow); }
    buddy.style.opacity = 1;
  });
  root.addEventListener('mouseleave', () => { buddy.style.opacity = 0; });

  function follow() {
    // Float below and to the right so it never covers what is being clicked
    x += (mx + 24 - x) * 0.09;
    y += (my + 24 - y) * 0.09;
    buddy.style.transform = `translate(${x}px, ${y}px)`;
    const look = v => Math.max(-3, Math.min(3, v / 20));
    eyes.setAttribute('transform', `translate(${look(mx - x - 26)} ${look(my - y - 29)})`);
    requestAnimationFrame(follow);
  }
})();
