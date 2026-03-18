const competences = ["HTML", "CSS", "JavaScript", "VS Code", "Git", "React"];

const conteneur = document.querySelector(".flex-conteneur");
conteneur.innerHTML = "";

competences.forEach(function(competence) {
  const carte = document.createElement("div");
  carte.classList.add("carte");
  carte.textContent = competence;
  conteneur.appendChild(carte);
});
const projets = [
  {
    titre: "Mon portfolio",
    technos: ["HTML", "CSS", "JavaScript"],
    lien: "https://emiliebonnier.github.io" 
  },
  { titre: "Mon deuxième projet",
    technos: ["HTML", "CSS"],
    lien: "https://exemple.com"
  }
];
const sectionProjets = document.createElement("section");
sectionProjets.innerHTML = "<h2>Mes Projets</h2>";

projets.forEach(function(projet) {
  const carte = document.createElement("div");
  carte.classList.add("carte-projet");
  carte.innerHTML = `
    <h3>${projet.titre}</h3>
    <p>${projet.technos.join(", ")}</p>
    <a href="${projet.lien}">Voir le projet</a>
  `;
  sectionProjets.appendChild(carte)
});

document.querySelector("body").appendChild(sectionProjets);