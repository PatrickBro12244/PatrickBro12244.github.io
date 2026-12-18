/* Portfolio behavior. Vanilla JS, no dependencies. */
(() => {
  'use strict';
  const root = document.documentElement;

  /* ---------- Theme toggle ---------- */
  const themeBtn = document.getElementById('theme-toggle');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
  const currentTheme = () => root.dataset.theme || (prefersDark.matches ? 'dark' : 'light');
  if (themeBtn) {
    themeBtn.setAttribute('aria-pressed', String(currentTheme() === 'dark'));
    themeBtn.addEventListener('click', () => {
      const next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      themeBtn.setAttribute('aria-pressed', String(next === 'dark'));
      try { localStorage.setItem('theme', next); } catch (e) { /* storage unavailable */ }
    });
  }

  /* ---------- Pet Catalog screen viewer ---------- */
  const viewer = document.querySelector('[data-viewer]');
  if (viewer) {
    const img = viewer.querySelector('[data-viewer-img]');
    const screen = viewer.querySelector('.browser-screen');
    const urlEl = viewer.querySelector('[data-viewer-url]');
    const tabs = Array.from(viewer.querySelectorAll('[role="tab"]'));

    const select = (tab, focus) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
      });
      if (focus) tab.focus();
      img.style.opacity = '0';
      window.setTimeout(() => {
        img.srcset = tab.dataset.srcset;
        img.src = tab.dataset.src;
        img.alt = tab.dataset.alt;
        img.width = Number(tab.dataset.w);
        img.height = Number(tab.dataset.h);
        screen.scrollTop = 0;
        urlEl.textContent = tab.dataset.url;
        const show = () => { img.style.opacity = '1'; };
        if (img.complete) show(); else img.addEventListener('load', show, { once: true });
      }, 140);
    };

    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(tab, false));
      tab.addEventListener('keydown', (e) => {
        const key = e.key;
        if (key !== 'ArrowRight' && key !== 'ArrowLeft' && key !== 'Home' && key !== 'End') return;
        e.preventDefault();
        let n = i;
        if (key === 'ArrowRight') n = (i + 1) % tabs.length;
        if (key === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length;
        if (key === 'Home') n = 0;
        if (key === 'End') n = tabs.length - 1;
        select(tabs[n], true);
      });
    });
  }

  /* ---------- Phone gallery: scroll buttons ---------- */
  document.querySelectorAll('[data-strip]').forEach((wrap) => {
    const strip = wrap.querySelector('.strip');
    wrap.querySelectorAll('[data-dir]').forEach((btn) => {
      btn.addEventListener('click', () => {
        strip.scrollBy({ left: Number(btn.dataset.dir) * strip.clientWidth * 0.8, behavior: 'smooth' });
      });
    });
  });

  /* ---------- Lightbox ---------- */
  const dlg = document.getElementById('lightbox');
  const shots = Array.from(document.querySelectorAll('.shot > button'));
  if (dlg && shots.length && typeof dlg.showModal === 'function') {
    const lbImg = dlg.querySelector('[data-lb-img]');
    const lbCap = dlg.querySelector('[data-lb-cap]');
    let idx = 0;

    const show = (i) => {
      idx = (i + shots.length) % shots.length;
      const b = shots[idx];
      lbImg.src = b.dataset.full;
      lbImg.alt = b.dataset.alt;
      lbCap.textContent = b.dataset.caption;
    };

    shots.forEach((b, i) => b.addEventListener('click', () => { show(i); dlg.showModal(); }));
    dlg.querySelector('[data-lb-close]').addEventListener('click', () => dlg.close());
    dlg.querySelector('[data-lb-prev]').addEventListener('click', () => show(idx - 1));
    dlg.querySelector('[data-lb-next]').addEventListener('click', () => show(idx + 1));
    dlg.addEventListener('click', (e) => {
      if (e.target === dlg || e.target.classList.contains('lb-inner')) dlg.close();
    });
    dlg.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });
  }

  /* ---------- Footer year ---------- */
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
