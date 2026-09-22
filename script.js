const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.form-card, .step, .price-card, .member, .testi, .faq-item').forEach(el => {
  el.classList.add('reveal');
  io.observe(el);
});

// Formulaire d'inscription : envoi vers Formspree sans rechargement de page
const ctaForm = document.querySelector('.cta__form');
if (ctaForm) {
  ctaForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = ctaForm.querySelector('button[type="submit"]');
    const error = ctaForm.querySelector('.form__error');
    const success = ctaForm.querySelector('.form__success');
    const original = btn.textContent;
    btn.disabled = true;
    btn.textContent = 'Envoi en cours...';
    error.hidden = true;
    try {
      const res = await fetch(ctaForm.action, {
        method: 'POST',
        body: new FormData(ctaForm),
        headers: { 'Accept': 'application/json' }
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      Array.from(ctaForm.children).forEach(el => { el.hidden = (el !== success); });
      ctaForm.reset();
    } catch (err) {
      error.hidden = false;
      btn.disabled = false;
      btn.textContent = original;
    }
  });
}

// FAQ : ferme les autres quand on en ouvre un
document.querySelectorAll('.faq-item').forEach(item => {
  item.addEventListener('toggle', () => {
    if (item.open) {
      document.querySelectorAll('.faq-item').forEach(o => { if (o !== item) o.open = false; });
    }
  });
});

// Menu mobile : ouverture/fermeture du burger (clic, lien, Echap, clic en dehors)
const navBurger = document.querySelector('.nav__burger');
const navRoot = document.querySelector('.nav');
if (navBurger && navRoot) {
  const isOpen = () => navRoot.classList.contains('nav--open');
  const setOpen = (open) => {
    navRoot.classList.toggle('nav--open', open);
    navBurger.setAttribute('aria-expanded', String(open));
    navBurger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  };
  navBurger.addEventListener('click', () => setOpen(!isOpen()));
  navRoot.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen()) { setOpen(false); navBurger.focus(); }
  });
  document.addEventListener('click', (e) => {
    if (isOpen() && !navRoot.contains(e.target)) setOpen(false);
  });
}
