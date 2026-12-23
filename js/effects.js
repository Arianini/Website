(function () {
  const root = document.documentElement;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(pointer: fine)').matches) return;

  document.body.insertAdjacentHTML('beforeend', '<div class="reticle" aria-hidden="true"><span></span></div>');
  const box = document.body.lastElementChild;
  const label = box.firstElementChild;
  let mx = 0, my = 0, target = null, started = false;
  const now = { x: 0, y: 0, w: 56, h: 56 };

  addEventListener('pointermove', e => {
    mx = e.clientX; my = e.clientY;
    target = e.target.closest('a, button, .cert, .skill-tag');
    if (!started) { started = true; now.x = mx; now.y = my; requestAnimationFrame(follow); }
    box.style.opacity = 1;
  });
  root.addEventListener('mouseleave', () => { box.style.opacity = 0; });

  function follow() {
    let goal = { x: mx, y: my, w: 56, h: 56 };
    if (target && target.isConnected && target.matches(':hover')) {
      const r = target.getBoundingClientRect();
      goal = { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width + 20, h: r.height + 16 };
    } else { target = null; }
    for (const k in now) now[k] += (goal[k] - now[k]) * 0.16;
    box.classList.toggle('locked', !!target);
    label.textContent = target ? 'TARGET LOCKED' : 'SCANNING';
    box.style.width = now.w + 'px';
    box.style.height = now.h + 'px';
    box.style.transform = `translate(${now.x - now.w / 2}px, ${now.y - now.h / 2}px)`;
    requestAnimationFrame(follow);
  }
})();
