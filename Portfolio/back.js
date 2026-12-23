// 1. Met en évidence dans le menu la section qu'on regarde
const liens = document.querySelectorAll('nav a:not(.logo)');

function majMenu() {
  let actuelle = '';
  document.querySelectorAll('main section').forEach(section => {
    if (section.getBoundingClientRect().top < window.innerHeight / 2) actuelle = section.id;
  });
  // Tout en bas de page, on active la dernière rubrique (Contact)
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 5) actuelle = 'contact';
  liens.forEach(lien => lien.classList.toggle('actif', lien.hash === '#' + actuelle));
}
window.addEventListener('scroll', majMenu, { passive: true });
majMenu();

// 2. Agrandit une image au clic (ou avec la touche Entrée)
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
// Un clic à côté ferme la fenêtre (Échap marche déjà tout seul)
zoom.addEventListener('click', e => { if (e.target === zoom) zoom.close(); });

// 3. Bouton pause / lecture de la vidéo
const video = document.querySelector('video');
const bouton = document.querySelector('#pause');
bouton.addEventListener('click', () => video.paused ? video.play() : video.pause());
video.addEventListener('play', () => bouton.textContent = 'Pause');
video.addEventListener('pause', () => bouton.textContent = 'Lecture');
// Respecte les personnes qui ont désactivé les animations
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  video.autoplay = false;
  video.pause();
  bouton.textContent = 'Lecture';
}

// 4. Copie l'adresse mail
const copier = document.querySelector('#copier');
copier.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(copier.dataset.mail);
    copier.textContent = 'Adresse copiée';
  } catch {
    copier.textContent = copier.dataset.mail; // si la copie est bloquée, on l'affiche
  }
});