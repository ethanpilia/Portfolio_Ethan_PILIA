const conteneur = document.querySelector(".flocons");
const nbFlocons = 50;

function aleatoire(min, max) {
    return Math.random() * (max - min) + min;
}

for (let i = 0; i < nbFlocons; i++) {
    const flocon = document.createElement("span");
    flocon.className = "flocon";

    const duree = aleatoire(8, 16);   // temps de chute en secondes

    flocon.style.setProperty("--taille", aleatoire(3, 7) + "px");
    flocon.style.setProperty("--gauche", aleatoire(0, 100) + "%");
    flocon.style.setProperty("--duree", duree + "s");
    // Délai négatif : le flocon est déjà en train de tomber au chargement
    flocon.style.setProperty("--delai", -aleatoire(0, duree) + "s");

    conteneur.appendChild(flocon);
}