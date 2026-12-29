(() => {
  'use strict';
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#main-nav');
  const mobile = window.matchMedia('(max-width: 900px)');
  let menuOpen = false;

  function updateMenu(open = false) {
    menuOpen = Boolean(open && mobile.matches);
    menu.hidden = !mobile.matches;
    menu.setAttribute('aria-expanded', String(menuOpen));
    menu.setAttribute('aria-label', menuOpen ? 'Zatvori meni' : 'Otvori meni');
    nav.hidden = mobile.matches && !menuOpen;
  }
  updateMenu();
  mobile.addEventListener('change', () => updateMenu());
  menu.addEventListener('click', () => updateMenu(!menuOpen));
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    if (mobile.matches) {
      updateMenu();
      const target = a.getAttribute('href').startsWith('#') ? document.getElementById(a.hash.slice(1)) : null;
      if (target) {
        target.setAttribute('tabindex', '-1');
        target.focus({preventScroll: true});
      }
    }
  }));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menuOpen) {
      updateMenu();
      menu.focus();
    }
  });

  const navLinks = [...nav.querySelectorAll('a')];
  const sections = navLinks.filter(link => link.getAttribute('href').startsWith('#')).map(link => document.getElementById(link.hash.slice(1))).filter(Boolean);
  function updateNav() {
    if (!sections.length) return;
    const offset = window.scrollY + 150;
    const sorted = [...sections].sort((a,b) => a.offsetTop - b.offsetTop);
    let active = sorted[0]?.id;
    for (const section of sorted) if (section.offsetTop <= offset) active = section.id;
    navLinks.forEach(link => link.hash === '#' + active ? link.setAttribute('aria-current','location') : link.removeAttribute('aria-current'));
  }
  window.addEventListener('scroll', updateNav, { passive:true });
  updateNav();

  const year = document.querySelector('#year');
  if (year) year.textContent = String(new Date().getFullYear());
  const cards = [...document.querySelectorAll('.gallery-item')];
  const controls = document.querySelector('.gallery-controls');
  if (!controls || !cards.length) return;
  const buttons = [...controls.querySelectorAll('.filter-button')];
  const more = document.querySelector('.gallery-more');
  const status = document.querySelector('#gallery-status');
  let category = 'interior';
  let count = 3;
  controls.hidden = false;

  function updateGallery() {
    const matching = cards.filter(card => card.dataset.category === category);
    cards.forEach(card => {card.hidden = card.dataset.category !== category || matching.indexOf(card) >= count;});
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === category)));
    more.hidden = matching.length <= count;
    status.textContent = 'Prikazano ' + Math.min(count, matching.length) + ' od ' + matching.length + ' fotografija.';
  }
  function selectCategory(next) {category = next; count = 3; updateGallery();}
  buttons.forEach(button => button.addEventListener('click', () => selectCategory(button.dataset.filter)));
  document.querySelectorAll('[data-show-gallery]').forEach(a => a.addEventListener('click', () => selectCategory(a.dataset.showGallery)));
  more.addEventListener('click', () => {count += 6; updateGallery();});
  updateGallery();

  const dialog = document.querySelector('#lightbox');
  const image = document.querySelector('#lightbox-image');
  const caption = document.querySelector('#lightbox-caption');
  const counter = document.querySelector('#lightbox-counter');
  const close = dialog.querySelector('.lightbox-close');
  let photos = [];
  let index = 0;
  let lastFocus;

  function renderImage() {
    if (!photos.length) return;
    const link = photos[index];
    image.src = link.getAttribute('href');
    image.alt = link.querySelector('img').alt;
    caption.textContent = link.dataset.caption;
    counter.textContent = (index + 1) + ' / ' + photos.length;
  }
  function move(delta) {
    index = (index + delta + photos.length) % photos.length;
    renderImage();
  }
  if (typeof dialog.showModal === 'function') {
    cards.forEach(card => {
      const link = card.querySelector('.gallery-open');
      link.addEventListener('click', event => {
        event.preventDefault();
        photos = cards.filter(c => c.dataset.category === category).map(c => c.querySelector('.gallery-open'));
        index = photos.indexOf(link);
        lastFocus = link;
        renderImage();
        dialog.showModal();
        document.body.classList.add('lightbox-open');
        close.focus();
      });
    });
    close.addEventListener('click', () => dialog.close());
    dialog.querySelector('.lightbox-prev').addEventListener('click', () => move(-1));
    dialog.querySelector('.lightbox-next').addEventListener('click', () => move(1));
    dialog.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft') {event.preventDefault(); move(-1);}
      if (event.key === 'ArrowRight') {event.preventDefault(); move(1);}
    });
    dialog.addEventListener('click', event => {if (event.target === dialog) dialog.close();});
    dialog.addEventListener('close', () => {
      document.body.classList.remove('lightbox-open');
      if (lastFocus) lastFocus.focus({preventScroll:true});
    });
  }
})();
