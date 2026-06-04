function setupReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('in');
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.rv').forEach(el => observer.observe(el));
}

function setupPlanForm() {
  const input = document.querySelector('.plan-input');
  const button = document.getElementById('planBtn');
  if (!input || !button) return;

  const updateButton = () => {
    const email = input.value.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    button.textContent = valid ? 'Suscribirme ahora' : 'Ingresá un email válido';
    button.classList.toggle('valid', valid);
  };

  input.addEventListener('input', updateButton);
  button.addEventListener('click', (event) => {
    const email = input.value.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!valid) {
      event.preventDefault();
      input.focus();
    }
  });

  updateButton();
}

function setupNavToggle() {
  const nav = document.querySelector('nav');
  const button = nav?.querySelector('.hamburger');
  if (!nav || !button) return;

  button.addEventListener('click', () => {
    nav.classList.toggle('nav-open');
  });

  nav.querySelectorAll('.nav-links a, .nav-actions a').forEach(link => {
    link.addEventListener('click', () => nav.classList.remove('nav-open'));
  });
}

function setupSmoothAnchors() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (event) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  setupReveal();
  setupPlanForm();
  setupNavToggle();
  setupSmoothAnchors();
});
