// Device-flow tabs and step highlighting. No network, no storage.
(() => {
  document.documentElement.classList.add('js');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tabs = [...document.querySelectorAll('.tabs [role=tab]')];
  const panels = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls')));
  let timer = 0, held = false;
  const mark = (panel, n) => {
    panel.dataset.at = n;
    for (const el of panel.querySelectorAll('[data-step]')) {
      const s = +el.dataset.step;
      // Devices and wires stay lit once reached; the text step shows only the current one.
      el.classList.toggle('on', el.closest('.steps') ? s === n : s <= n);
    }
  };
  const run = (panel) => {
    clearInterval(timer);
    mark(panel, calm ? 4 : 1);
    if (calm) return;
    timer = setInterval(() => { if (!held && !document.hidden) mark(panel, (+panel.dataset.at % 4) + 1); }, 2600);
  };
  const show = (i, focus) => {
    tabs.forEach((t, k) => { t.setAttribute('aria-selected', k === i); t.tabIndex = k === i ? 0 : -1; panels[k].hidden = k !== i; });
    if (focus) tabs[i].focus();
    run(panels[i]);
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => show(i));
    t.addEventListener('keydown', (e) => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { e.preventDefault(); show((i + d + tabs.length) % tabs.length, true); }
    });
  });
  for (const panel of panels) {
    panel.addEventListener('pointerenter', () => { held = true; });
    panel.addEventListener('pointerleave', () => { held = false; });
    for (const li of panel.querySelectorAll('.steps li')) li.addEventListener('click', () => { held = true; mark(panel, +li.dataset.step); });
  }
  if (tabs.length) show(0);
})();
