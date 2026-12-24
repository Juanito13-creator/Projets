const liens = document.querySelectorAll('nav a:not(.logo)');

function majMenu() {
  let actuelle = '';
  document.querySelectorAll('main section').forEach(section => {
    if (section.getBoundingClientRect().top < window.innerHeight / 2) actuelle = section.id;
  });

  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 5) actuelle = 'contact';
  liens.forEach(lien => lien.classList.toggle('actif', lien.hash === '#' + actuelle));
}
window.addEventListener('scroll', majMenu, { passive: true });
majMenu();

const zoom = document.querySelector('#zoom');
const grandeImage = zoom.querySelector('img');

document.querySelectorAll('figure img').forEach(image => {
  image.tabIndex = 0;
  image.setAttribute('role', 'button');
  const ouvrir = () => {
    grandeImage.src = image.src;
    grandeImage.alt = image.alt;
    zoom.showModal();
  };
  image.addEventListener('click', ouvrir);
  image.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      ouvrir();
    }
  });
});

zoom.addEventListener('click', e => { if (e.target === zoom) zoom.close(); });


const video = document.querySelector('.jeu video');
const bouton = document.querySelector('#pause');
bouton.addEventListener('click', () => video.paused ? video.play() : video.pause());
video.addEventListener('play', () => bouton.textContent = 'Pause');
video.addEventListener('pause', () => bouton.textContent = 'Lecture');

if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  video.autoplay = false;
  video.pause();
  bouton.textContent = 'Lecture';
}


const copier = document.querySelector('#copier');
copier.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(copier.dataset.mail);
    copier.textContent = 'Adresse copiée';
  } catch {
    copier.textContent = copier.dataset.mail; 
  }
});
zoom.addEventListener('click', e => { if (e.target === zoom) zoom.close(); });


const video = document.querySelector('video');
const bouton = document.querySelector('#pause');
bouton.addEventListener('click', () => video.paused ? video.play() : video.pause());
video.addEventListener('play', () => bouton.textContent = 'Pause');
video.addEventListener('pause', () => bouton.textContent = 'Lecture');

if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  video.autoplay = false;
  video.pause();
  bouton.textContent = 'Lecture';
}


const copier = document.querySelector('#copier');
copier.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(copier.dataset.mail);
    copier.textContent = 'Adresse copiée';
  } catch {
    copier.textContent = copier.dataset.mail; 
  }
});
