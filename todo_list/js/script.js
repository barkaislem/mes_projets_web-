"use strict";

const CLE = "taches";
const formulaire = document.querySelector("#formulaire");
const saisie = document.querySelector("#saisie");
const erreur = document.querySelector("#erreur");
const liste = document.querySelector("#liste");
const restantes = document.querySelector("#restantes");
const boutonsFiltre = document.querySelectorAll("[data-filtre]");

// Tâches relues depuis le navigateur (tableau vide au premier passage)
let taches = JSON.parse(localStorage.getItem(CLE)) || [];
let filtre = "toutes";

function creerBouton(texte, action) {
  const bouton = document.createElement("button");
  bouton.type = "button";
  bouton.textContent = texte;
  bouton.addEventListener("click", action);
  return bouton;
}

function creerLigne(tache) {
  const ligne = document.createElement("li");
  ligne.classList.toggle("terminee", tache.terminee);

  const coche = document.createElement("input");
  coche.type = "checkbox";
  coche.checked = tache.terminee;
  coche.setAttribute("aria-label", "Terminée : " + tache.texte);
  coche.addEventListener("change", () => {
    tache.terminee = coche.checked;
    actualiser();
  });

  // textContent empêche l'injection de HTML
  const texte = document.createElement("span");
  texte.textContent = tache.texte;

  const modifier = creerBouton("Modifier", () => {
    const nouveau = prompt("Modifier la tâche", tache.texte);
    if (nouveau !== null && nouveau.trim() !== "") {
      tache.texte = nouveau.trim();
      actualiser();
    }
  });

  const supprimer = creerBouton("Supprimer", () => {
    taches = taches.filter((autre) => autre !== tache);
    actualiser();
  });

  ligne.append(coche, texte, modifier, supprimer);
  return ligne;
}

// Sauvegarde puis réaffiche la liste
function actualiser() {
  localStorage.setItem(CLE, JSON.stringify(taches));
  const visibles = taches.filter((tache) =>
    filtre === "toutes" || tache.terminee === (filtre === "terminees"));
  liste.replaceChildren(...visibles.map(creerLigne));
  const nombre = taches.filter((tache) => !tache.terminee).length;
  restantes.textContent = "Tâches restantes : " + nombre;
}

// L'événement submit couvre le bouton et la touche Entrée
formulaire.addEventListener("submit", (evenement) => {
  evenement.preventDefault();
  const texte = saisie.value.trim();
  if (texte === "") {
    erreur.textContent = "Écrivez une tâche avant de l’ajouter.";
    return;
  }
  erreur.textContent = "";
  taches.push({ texte: texte, terminee: false });
  saisie.value = "";
  actualiser();
});

boutonsFiltre.forEach((bouton) => {
  bouton.addEventListener("click", () => {
    filtre = bouton.dataset.filtre;
    boutonsFiltre.forEach((b) => b.setAttribute("aria-pressed", b === bouton));
    actualiser();
  });
});

actualiser();
