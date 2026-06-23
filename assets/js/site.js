const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const closeLightbox = document.getElementById('closeLightbox');

document.querySelectorAll('[data-full]').forEach(btn => {
  btn.addEventListener('click', () => {
    lightboxImg.src = btn.getAttribute('data-full');
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  });
});

function closeBox(){
  if(!lightbox) return;
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  setTimeout(() => { if(lightboxImg) lightboxImg.src = ''; }, 150);
}

if (closeLightbox) closeLightbox.addEventListener('click', closeBox);
if (lightbox) lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) closeBox();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeBox();
});
