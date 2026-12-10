'use strict';

/* ── Nav scroll ── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('nav--scrolled', window.scrollY > 60);
}, { passive: true });

/* ── Mobile menu ── */
const burger  = document.getElementById('navBurger');
const mobileMenu = document.getElementById('mobileMenu');
burger.addEventListener('click', () => {
  nav.classList.toggle('nav--open');
  mobileMenu.classList.toggle('open');
  document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});
mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    nav.classList.remove('nav--open');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* ── Fade-up scroll observer ── */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

/* ── Lightbox ── */
const lb      = document.getElementById('lightbox');
const lbImg   = document.getElementById('lbImg');
const lbClose = document.getElementById('lbClose');
const lbPrev  = document.getElementById('lbPrev');
const lbNext  = document.getElementById('lbNext');

const items = Array.from(document.querySelectorAll('.gallery-item[data-src]'));
let current = 0;

function openLb(index) {
  current = index;
  lbImg.src = items[current].dataset.src;
  lbImg.alt = items[current].dataset.alt || '';
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLb() {
  lb.classList.remove('open');
  document.body.style.overflow = '';
}
function navigate(dir) {
  current = (current + dir + items.length) % items.length;
  lbImg.src = items[current].dataset.src;
  lbImg.alt = items[current].dataset.alt || '';
}

items.forEach((item, i) => item.addEventListener('click', () => openLb(i)));
lbClose.addEventListener('click', closeLb);
lbPrev.addEventListener('click', () => navigate(-1));
lbNext.addEventListener('click', () => navigate(1));
lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });

/* Swipe su mobile: sinistra/destra cambia foto, giù chiude */
let tx = 0, ty = 0;
lb.addEventListener('touchstart', e => {
  tx = e.touches[0].clientX; ty = e.touches[0].clientY;
}, { passive: true });
lb.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - tx;
  const dy = e.changedTouches[0].clientY - ty;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) navigate(dx < 0 ? 1 : -1);
  else if (dy > 80 && Math.abs(dy) > Math.abs(dx)) closeLb();
}, { passive: true });
document.addEventListener('keydown', e => {
  if (!lb.classList.contains('open')) return;
  if (e.key === 'Escape') closeLb();
  if (e.key === 'ArrowLeft') navigate(-1);
  if (e.key === 'ArrowRight') navigate(1);
});

/* ── Contact form ── */
const form = document.getElementById('contactForm');
if (form) {
  const ok  = document.getElementById('formSuccess');
  const err = document.getElementById('formError');
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const btn = form.querySelector('button[type="submit"]');
    ok.classList.remove('show'); err.classList.remove('show');
    btn.disabled = true;
    // Netlify Forms: i messaggi arrivano nella dashboard Netlify (e via email se attivata)
    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(new FormData(form)).toString(),
    })
      .then(res => {
        if (!res.ok) throw new Error(res.status);
        ok.classList.add('show');
        form.reset();
      })
      .catch(() => err.classList.add('show'))
      .finally(() => { btn.disabled = false; });
  });
}
