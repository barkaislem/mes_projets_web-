"use strict";

const SCORE_GAGNANT = 5;
// Chaque coup est associé à celui qu'il bat
const BAT = { pierre: "ciseaux", feuille: "pierre", ciseaux: "feuille" };

const boutons = document.querySelectorAll("[data-choix]");
const resultat = document.querySelector("#resultat");
const affichageJoueur = document.querySelector("#score-joueur");
const affichageOrdi = document.querySelector("#score-ordi");
const historique = document.querySelector("#historique");

let scoreJoueur = 0;
let scoreOrdi = 0;

function afficher(message) {
  affichageJoueur.textContent = scoreJoueur;
  affichageOrdi.textContent = scoreOrdi;
  resultat.textContent = message;
  // Relance l'animation CSS
  resultat.classList.remove("anime");
  void resultat.offsetWidth;
  resultat.classList.add("anime");
}

function jouer(joueur) {
  const coups = Object.keys(BAT);
  const ordi = coups[Math.floor(Math.random() * coups.length)];

  let issue = "Perdu";
  if (joueur === ordi) {
    issue = "Égalité";
  } else if (BAT[joueur] === ordi) {
    issue = "Gagné";
    scoreJoueur++;
  } else {
    scoreOrdi++;
  }

  const manche = document.createElement("li");
  manche.textContent = `${joueur} contre ${ordi} : ${issue}`;
  historique.prepend(manche);

  let message = `${issue} ! L’ordinateur a choisi ${ordi}.`;
  if (scoreJoueur === SCORE_GAGNANT || scoreOrdi === SCORE_GAGNANT) {
    message += scoreJoueur > scoreOrdi
      ? " Vous remportez la partie."
      : " L’ordinateur remporte la partie.";
    boutons.forEach((bouton) => { bouton.disabled = true; });
  }
  afficher(message);
}

boutons.forEach((bouton) => {
  bouton.addEventListener("click", () => jouer(bouton.dataset.choix));
});

document.querySelector("#reset").addEventListener("click", () => {
  scoreJoueur = 0;
  scoreOrdi = 0;
  historique.replaceChildren();
  boutons.forEach((bouton) => { bouton.disabled = false; });
  afficher("Choisissez un coup.");
});
