'use strict';
// Content and disclosures work without JavaScript. JS enhances the mobile menu only.
const header = document.querySelector('.site-header');
const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
if (header && toggle && navigation) {
  header.classList.add('js-menu');
  toggle.hidden = false;
  function closeMenu() {
    toggle.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
  }
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    navigation.classList.toggle('is-open', open);
  });
  header.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      toggle.focus();
    }
  });
  header.addEventListener('focusout', event => {
    if (!header.contains(event.relatedTarget)) closeMenu();
  });
  document.addEventListener('pointerdown', event => {
    if (!header.contains(event.target) && toggle.getAttribute('aria-expanded') === 'true') {
      if (navigation.contains(document.activeElement)) toggle.focus({ preventScroll: true });
      closeMenu();
    }
  });
  navigation.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });
  matchMedia('(min-width: 601px)').addEventListener('change', closeMenu);
}
