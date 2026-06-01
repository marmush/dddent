document.addEventListener('DOMContentLoaded', () => {

  // скрол
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  // моб меню
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    nav.classList.toggle('open');
  });

  // Close nav on link click (mobile)
  nav.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      burger.classList.remove('open');
      nav.classList.remove('open');
    });
  });

  // Close nav on outside click
  document.addEventListener('click', (e) => {
    if (!header.contains(e.target)) {
      burger.classList.remove('open');
      nav.classList.remove('open');
    }
  });

  // фильтр цен
  const catBtns = document.querySelectorAll('.price-cat-btn');
  const priceGroups = document.querySelectorAll('.price-group');

  catBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      catBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const cat = btn.dataset.cat;
      priceGroups.forEach(group => {
        if (cat === 'all' || group.dataset.cat === cat) {
          group.classList.remove('hidden');
        } else {
          group.classList.add('hidden');
        }
      });
    });
  });

  // Раскрывающиеся пункты цен
  const parentRows = document.querySelectorAll('.price-row--parent');

  parentRows.forEach(row => {
    row.addEventListener('click', () => {
      const targetId = row.dataset.expandable;
      const childList = document.getElementById(targetId);
      if (!childList) return;

      const isOpen = childList.classList.contains('open');
      childList.classList.toggle('open', !isOpen);
      row.classList.toggle('open', !isOpen);
    });
  });

  // появление при прокрутке
  const revealEls = document.querySelectorAll(
    '.about-text, .about-visual, .staff-card, .tech-card, ' +
    '.price-group, .contact-text, .contact-form-wrap, .section-title, .section-label'
  );

  revealEls.forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger within groups
        const siblings = [...entry.target.parentNode.children].filter(c => c.classList.contains('reveal'));
        const idx = siblings.indexOf(entry.target);
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, idx * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));

  // Активная навигация
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link:not(.nav-cta)');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.style.color = link.getAttribute('href') === `#${id}`
            ? 'var(--teal)'
            : '';
        });
      }
    });
  }, { threshold: 0.35 });

  sections.forEach(s => sectionObserver.observe(s));
});