// Menu hamburger
const burger = document.querySelector('#burger');
const menu = document.querySelector('#menu');

function basculerMenu(ouvert) {
  menu.classList.toggle('ouvert', ouvert);
  burger.setAttribute('aria-expanded', ouvert);
}
burger.addEventListener('click', () => basculerMenu(!menu.classList.contains('ouvert')));
menu.addEventListener('click', () => basculerMenu(false));

// Validation de la réservation
document.querySelector('#form').addEventListener('submit', (event) => {
  event.preventDefault();
  const nom = document.querySelector('#nom').value.trim();
  const date = document.querySelector('#date').value;
  const personnes = Number(document.querySelector('#personnes').value);
  // Date du jour au format AAAA-MM-JJ (heure locale)
  const aujourdhui = new Date().toLocaleDateString('en-CA');
  let message = `Demande valide pour ${nom}, ${personnes} personne(s) (démonstration, sans envoi).`;

  if (!nom) {
    message = 'Indiquez votre nom.';
  } else if (!date || date < aujourdhui) {
    message = 'Choisissez une date à partir d’aujourd’hui.';
  } else if (!Number.isInteger(personnes) || personnes < 1 || personnes > 12) {
    message = 'Indiquez entre 1 et 12 personnes.';
  }
  document.querySelector('#retour').textContent = message;
});
