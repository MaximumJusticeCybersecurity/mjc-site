(() => {
  const hero = document.querySelector('.hero');
  if (hero && 'IntersectionObserver' in window) {
    document.body.classList.add('home-hero-active');
    const heroObserver = new IntersectionObserver(([entry]) => {
      document.body.classList.toggle('home-hero-active', entry.isIntersecting);
    });
    heroObserver.observe(hero);
  }

  const menuButton = document.querySelector('.nav-toggle');
  const navigation = document.querySelector('.primary-navigation');

  function closeMenu() {
    if (!menuButton || !navigation) return;
    navigation.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    const icon = menuButton.querySelector('[aria-hidden]');
    if (icon) icon.textContent = '+';
  }

  if (menuButton && navigation) {
    menuButton.addEventListener('click', () => {
      const isOpen = navigation.classList.toggle('is-open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      const icon = menuButton.querySelector('[aria-hidden]');
      if (icon) icon.textContent = isOpen ? '−' : '+';
    });

    navigation.addEventListener('click', (event) => {
      if (event.target.closest('a')) closeMenu();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
        closeMenu();
        menuButton.focus();
      }
    });
  }

  const tabs = [...document.querySelectorAll('[data-pathway]')];
  const panels = [...document.querySelectorAll('[data-panel]')];

  function activatePathway(tab, focus = false) {
    const selected = tab.dataset.pathway;

    tabs.forEach((candidate) => {
      const isActive = candidate === tab;
      candidate.classList.toggle('is-active', isActive);
      candidate.setAttribute('aria-selected', String(isActive));
      candidate.tabIndex = isActive ? 0 : -1;
    });

    panels.forEach((panel) => {
      const isActive = panel.dataset.panel === selected;
      panel.hidden = !isActive;
      panel.classList.toggle('is-active', isActive);
    });

    if (focus) tab.focus();
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activatePathway(tab));
    tab.addEventListener('keydown', (event) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      let nextIndex = index;
      if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
      if (event.key === 'Home') nextIndex = 0;
      if (event.key === 'End') nextIndex = tabs.length - 1;
      activatePathway(tabs[nextIndex], true);
    });
  });

  document.querySelectorAll('[data-sky-open]').forEach((button) => {
    button.addEventListener('click', () => {
      if (window.MJCSky?.open) {
        window.MJCSky.open();
      } else {
        window.dispatchEvent(new CustomEvent('mjc:sky:open'));
      }
    });
  });

  document.querySelectorAll('[data-sky-brief]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const need = new FormData(form).get('need')?.toString().trim() || '';
      if (window.MJCSky?.open) {
        window.MJCSky.open({ need });
      } else {
        window.dispatchEvent(new CustomEvent('mjc:sky:open', { detail: { need } }));
      }
    });
  });

  document.querySelectorAll('[data-event]').forEach((link) => {
    link.addEventListener('click', () => {
      const eventName = link.dataset.event;
      window.dispatchEvent(new CustomEvent('mjc:analytics', {
        detail: { event: eventName, path: window.location.pathname }
      }));
      if (typeof window.gtag === 'function') {
        window.gtag('event', eventName, { page_path: window.location.pathname });
      }
    });
  });

  const year = document.getElementById('current-year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
