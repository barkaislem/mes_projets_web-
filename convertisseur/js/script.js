"use strict";

// Facteur de chaque unité par rapport à l'unité de base (mètre, gramme)
const FACTEURS = {
  longueur: { mètre: 1, kilomètre: 1000, centimètre: 0.01, mile: 1609.344 },
  masse: { gramme: 1, kilogramme: 1000, tonne: 1000000, livre: 453.59237 }
};
const TEMPERATURES = ["Celsius", "Fahrenheit", "Kelvin"];

const categorie = document.querySelector("#categorie");
const valeur = document.querySelector("#valeur");
const depart = document.querySelector("#depart");
const arrivee = document.querySelector("#arrivee");
const resultat = document.querySelector("#resultat");

function remplirUnites() {
  const unites = categorie.value === "temperature"
    ? TEMPERATURES
    : Object.keys(FACTEURS[categorie.value]);
  [depart, arrivee].forEach((menu) => {
    menu.replaceChildren(...unites.map((unite) => new Option(unite)));
  });
  arrivee.selectedIndex = 1;
  convertir();
}

// Les températures passent par les degrés Celsius
function convertirTemperature(nombre, de, vers) {
  let celsius = nombre;
  if (de === "Fahrenheit") celsius = (nombre - 32) * 5 / 9;
  if (de === "Kelvin") celsius = nombre - 273.15;

  if (vers === "Fahrenheit") return celsius * 9 / 5 + 32;
  if (vers === "Kelvin") return celsius + 273.15;
  return celsius;
}

function convertir() {
  // La virgule décimale est acceptée
  const texte = valeur.value.trim().replace(",", ".");
  const nombre = Number(texte);
  const invalide = texte === "" || !Number.isFinite(nombre);
  resultat.classList.toggle("erreur", invalide);
  if (invalide) {
    resultat.textContent = "Saisissez une valeur numérique.";
    return;
  }

  let converti;
  if (categorie.value === "temperature") {
    converti = convertirTemperature(nombre, depart.value, arrivee.value);
  } else {
    const facteurs = FACTEURS[categorie.value];
    converti = nombre * facteurs[depart.value] / facteurs[arrivee.value];
  }
  const arrondi = converti.toLocaleString("fr-FR", { maximumSignificantDigits: 8 });
  resultat.textContent = arrondi + " " + arrivee.value;
}

categorie.addEventListener("change", remplirUnites);
valeur.addEventListener("input", convertir);
depart.addEventListener("change", convertir);
arrivee.addEventListener("change", convertir);
document.querySelector("#inverser").addEventListener("click", () => {
  [depart.value, arrivee.value] = [arrivee.value, depart.value];
  convertir();
});

remplirUnites();
