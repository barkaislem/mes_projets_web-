// Mode sombre / clair
const boutonTheme = document.querySelector('#theme');
boutonTheme.addEventListener('click', () => {
  const sombre = document.body.classList.toggle('sombre');
  boutonTheme.textContent = sombre ? 'Mode clair' : 'Mode sombre';
});

// Bouton « retour en haut », visible après défilement
const boutonHaut = document.querySelector('#haut');
window.addEventListener('scroll', () => {
  boutonHaut.hidden = window.scrollY < 300;
});
boutonHaut.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Validation du formulaire (aucun envoi : GitHub Pages n’a pas de serveur)
const formulaire = document.querySelector('#form');
formulaire.addEventListener('submit', (event) => {
  event.preventDefault();
  const vide = [...formulaire.querySelectorAll('input, textarea')].some((champ) => !champ.value.trim());
  let message = 'Message valide (démonstration : il n’est pas envoyé).';
  if (vide) {
    message = 'Remplissez tous les champs.';
  } else if (!document.querySelector('#email').checkValidity()) {
    message = 'Saisissez une adresse e-mail valide.';
  }
  document.querySelector('#retour').textContent = message;
});
