/* Menú móvil, ampliación de imágenes de proyectos y disponibilidad del PDF. */
const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('#site-nav');

if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Abrir menú' : 'Cerrar menú');
    siteNav.classList.toggle('is-open', !isOpen);
  });

  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Abrir menú');
      siteNav.classList.remove('is-open');
    });
  });
}

function replaceBrokenTechnologyLogo(logo) {
  const fallbackIcon = document.createElement('i');
  fallbackIcon.className = 'generic-icon technology-fallback';
  fallbackIcon.dataset.lucide = logo.dataset.fallback || 'blocks';
  fallbackIcon.setAttribute('aria-hidden', 'true');
  logo.replaceWith(fallbackIcon);
  window.lucide?.createIcons();
}

document.querySelectorAll('.technology-logo').forEach((logo) => {
  logo.addEventListener('error', () => replaceBrokenTechnologyLogo(logo), { once: true });
  if (logo.complete && logo.naturalWidth === 0) replaceBrokenTechnologyLogo(logo);
});

window.lucide?.createIcons();

const portraitPhoto = document.querySelector('.portrait-photo');
if (portraitPhoto) {
  const showPortrait = () => {
    portraitPhoto.classList.add('is-loaded');
    portraitPhoto.closest('.portrait-frame')?.classList.add('has-photo');
  };
  portraitPhoto.addEventListener('load', showPortrait, { once: true });
  if (portraitPhoto.complete && portraitPhoto.naturalWidth > 0) showPortrait();
}

const imageDialog = document.querySelector('.image-dialog');
document.querySelectorAll('[data-image-preview]').forEach((button) => {
  button.addEventListener('click', () => {
    if (!imageDialog) return;
    const image = button.querySelector('img');
    const caption = button.closest('figure')?.querySelector('figcaption')?.textContent ?? '';
    const dialogImage = imageDialog.querySelector('img');
    dialogImage.src = image.src;
    dialogImage.alt = image.alt;
    imageDialog.querySelector('p').textContent = caption;
    imageDialog.showModal();
  });
});

if (imageDialog) {
  imageDialog.querySelector('.dialog-close')?.addEventListener('click', () => imageDialog.close());
  imageDialog.addEventListener('click', (event) => {
    if (event.target === imageDialog) imageDialog.close();
  });
  imageDialog.addEventListener('close', () => imageDialog.querySelector('img').removeAttribute('src'));
}

