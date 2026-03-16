const bouton = document.getElementById("btn-couleur");

function accueillirVisiteur() {
  const prenom = prompt("Quel est votre prénom ?");
  if (prenom) {
    document.querySelector("h1").textContent = "Bonjour, je m'appelle " + prenom;
  }
}

bouton.textContent = "Changer le prénom";
bouton.addEventListener("click", accueillirVisiteur);